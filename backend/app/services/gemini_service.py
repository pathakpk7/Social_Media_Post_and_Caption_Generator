"""
Gemini AI service for caption generation.
Wraps existing Gemini logic without changing prompts or implementation.
"""
import os
import time
import re
import google.generativeai as genai
from typing import Optional
import logging

logger = logging.getLogger(__name__)

# Global model instance (reused across requests)
gemini_model = None

def _get_api_key():
    return os.getenv("GEMINI_API_KEY", "")


def _pick_model():
    """Pick an available Gemini model without blocking ping loops."""
    api_key = _get_api_key()
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY is not set in environment")
    
    genai.configure(api_key=api_key)
    logger.info("Configured Gemini API model gemini-1.5-flash")
    return genai.GenerativeModel("gemini-1.5-flash")


def initialize_model():
    """Initialize the Gemini model (called once at startup)."""
    global gemini_model
    try:
        gemini_model = _pick_model()
        logger.info("Gemini model initialized successfully")
    except Exception as e:
        logger.warning(f"Gemini model initialization postponed/warning: {e}")
        gemini_model = None


def get_model():
    """Get the global model instance, initializing if needed."""
    global gemini_model
    if gemini_model is None:
        gemini_model = _pick_model()
    return gemini_model


def _length_instruction(length_pref: str) -> str:
    lp = (length_pref or "").lower()
    if lp.startswith("short"):
        return "Aim for 30–60 characters per caption (concise)."
    if lp.startswith("medium"):
        return "Aim for 60–140 characters per caption (medium length)."
    if lp.startswith("long"):
        return "Aim for 140+ characters per caption (detailed narrative)."
    return "Prefer concise, scroll-stopping social copy."


def clean_caption_response(raw_text: str) -> str:
    """Strips internal chain-of-thought, scratchpads, and evaluation notes from Gemini response."""
    if not raw_text:
        return ""

    lines = raw_text.splitlines()
    filtered_lines = []
    
    skip_phrases = [
        "topic:", "key features:", "constraint 1", "constraint 2", "constraint 3", "constraint 4",
        "let's go with", "length check:", "wait,", "check constraints", "one small tweak",
        "final selection", "char count", "aim for", "usually refers to", "good.", "strong.", "classic.",
        "evaluating options", "let's refine"
    ]

    for line in lines:
        l_strip = line.strip()
        l_lower = l_strip.lower()
        
        if not l_strip:
            filtered_lines.append("")
            continue

        # Skip lines wrapped in asterisks (e.g. *Option 1:* Good. *Option 2:*)
        if l_strip.startswith("*") and l_strip.endswith("*") and len(l_strip) > 2:
            continue

        # Skip scratchpad evaluation lines
        if any(phrase in l_lower for phrase in skip_phrases):
            continue

        filtered_lines.append(line)

    result = "\n".join(filtered_lines).strip()
    # Remove multiple consecutive blank lines
    result = re.sub(r'\n{3,}', '\n\n', result)
    return result if result else raw_text


def describe_image_with_gemini(image_bytes: bytes) -> str:
    """Analyze an uploaded image using Gemini Vision to get a descriptive visual summary."""
    try:
        from PIL import Image
        import io
        gm = get_model()
        img = Image.open(io.BytesIO(image_bytes))
        buf = io.BytesIO()
        img.save(buf, format="PNG")
        img_part = {"mime_type": "image/png", "data": buf.getvalue()}
        prompt = "Describe the visual subject, color palette, setting, and key aesthetic elements in this image in 1-2 concise sentences for generating a new AI advertisement poster graphic."
        res = gm.generate_content([prompt, img_part])
        if getattr(res, "text", None):
            return res.text.strip()
    except Exception as e:
        logger.warning(f"Could not describe image with Gemini Vision: {e}")
    return "creative product presentation"


def generate_caption_from_keywords(
    keywords: str,
    tone: str,
    platform: str,
    hashtag_count: str,
    length_pref: str
) -> str:
    """Generate 3 clean caption options from keywords without internal scratchpads."""
    if not keywords:
        return "Please enter some keywords."

    try:
        gm = get_model()
    except Exception as e:
        logger.error(f"Failed to get Gemini model: {e}")
        return f"Service configuration issue: {e}"

    prompt = f"""
You are an expert social media copywriter and brand strategist.
Task: Create 3 distinct caption options for {platform} with a {tone} tone based on keywords: "{keywords}".
{_length_instruction(length_pref)}

CRITICAL INSTRUCTIONS:
1. Output EXACTLY 3 distinct, ready-to-publish caption options (labeled Option 1, Option 2, Option 3).
2. Integrate fitting emojis inside each caption option.
3. Provide exactly {hashtag_count} relevant hashtags at the bottom under a "Hashtags:" header.
4. STRICTION: DO NOT output any internal chain-of-thought, option evaluations, character checks, or meta-reasoning! Output ONLY the final captions and hashtags!

Example Output Format:
Option 1:
[Caption variation 1 with emojis]

Option 2:
[Caption variation 2 with emojis]

Option 3:
[Caption variation 3 with emojis]

Hashtags:
#tag1 #tag2 #tag3 #tag4 #tag5
"""

    logger.info(f"Generating 3 caption options: tone={tone}, platform={platform}, hashtags={hashtag_count}")

    try:
        last_err = None
        for _ in range(2):
            try:
                response = gm.generate_content(prompt)
                raw_text = ""
                if hasattr(response, "text") and response.text:
                    raw_text = response.text
                else:
                    cands = getattr(response, "candidates", []) or []
                    parts = []
                    for c in cands:
                        content = getattr(c, "content", None)
                        if content and hasattr(content, "parts"):
                            for p in content.parts:
                                if hasattr(p, "text") and p.text:
                                    parts.append(p.text)
                    if parts:
                        raw_text = "\n".join(parts)

                if raw_text:
                    return clean_caption_response(raw_text)

                return "The model returned an empty response. Please try different inputs or try again."
            except Exception as e:
                last_err = e
                time.sleep(2)
        return f"Failed to generate content after retries. Error: {last_err}"
    except Exception as e:
        logger.error(f"Unexpected error: {e}")
        return f"Unexpected error: {e}"


def generate_caption_from_image(
    image_data: bytes,
    description: Optional[str],
    tone: str,
    platform: str,
    hashtag_count: str,
    length_pref: str
) -> str:
    """Generate 3 clean caption options from an image."""
    from PIL import Image
    import io
    
    if not image_data:
        return "Please provide an image."

    try:
        gm = get_model()
    except Exception as e:
        logger.error(f"Failed to get Gemini model: {e}")
        return f"Service configuration issue: {e}"

    image = Image.open(io.BytesIO(image_data))
    
    prompt = f"""
You are a social media copywriter. Using the provided image and description, write 3 distinct {tone} caption options for {platform}.
{_length_instruction(length_pref)}
Include exactly {hashtag_count} hashtags and fitting emojis.

CRITICAL RULE: DO NOT output any internal reasoning or evaluation scratchpads. Output ONLY:
Option 1: [Caption]
Option 2: [Caption]
Option 3: [Caption]
Hashtags: #tag1 #tag2 ...
"""
    
    try:
        buf = io.BytesIO()
        image.save(buf, format="PNG")
        img_part = {"mime_type": "image/png", "data": buf.getvalue()}
        parts = [prompt]
        if description:
            parts.append(f"Description / Notes: {description}")
        parts.append(img_part)
        r = gm.generate_content(parts)
        if getattr(r, "text", None):
            return clean_caption_response(r.text)
        return "No caption produced. Try another image."
    except Exception as e:
        logger.error(f"Failed to generate caption: {e}")
        return f"Failed to generate caption: {e}"
