"""
Image generation service.
Integrates Hugging Face API & Pollinations AI for free full AI image poster generation,
with fallback to synthetic PIL poster generation and image-to-poster compositing.
"""
import io
import os
import base64
import urllib.request
import urllib.parse
import urllib.error
import json
import random
import re
from typing import Tuple
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter
import logging

logger = logging.getLogger(__name__)

HF_API_KEY = os.getenv("HUGGINGFACE_API_KEY", "")
HF_MODEL_URL = "https://api-inference.huggingface.co/models/black-forest-labs/FLUX.1-schnell"


def resize_image(image: Image.Image, size: Tuple[int, int]) -> Image.Image:
    """Resize image to specified dimensions while maintaining aspect ratio."""
    return ImageOps.contain(image, size, Image.Resampling.LANCZOS)


def image_to_base64(image: Image.Image, format: str = "PNG") -> str:
    """Convert PIL Image to base64 string."""
    buffered = io.BytesIO()
    image.save(buffered, format=format)
    return base64.b64encode(buffered.getvalue()).decode()


def get_image_download_links(image: Image.Image, filename: str = "social_post") -> dict:
    """Generate download links for different image sizes and formats."""
    if not image:
        return {}
        
    sizes = {
        "Instagram Post": (1080, 1080),
        "Instagram Story": (1080, 1920),
        "Twitter Post": (1200, 675),
        "Pinterest Pin": (1000, 1500),
        "Facebook Post": (1200, 630),
        "LinkedIn Post": (1200, 627)
    }
    
    formats = ["PNG", "JPEG"]
    download_links = {}
    
    for size_name, dimensions in sizes.items():
        resized_img = resize_image(image, dimensions)
        for fmt in formats:
            img_copy = resized_img.copy()
            buffered = io.BytesIO()
            
            if fmt == "JPEG":
                if img_copy.mode in ('RGBA', 'LA'):
                    background = Image.new('RGB', img_copy.size, (255, 255, 255))
                    background.paste(img_copy, mask=img_copy.split()[-1])
                    img_copy = background
                img_copy.save(buffered, format=fmt, quality=95)
                ext = "jpg"
            else:
                img_copy.save(buffered, format=fmt)
                ext = fmt.lower()
                
            img_str = base64.b64encode(buffered.getvalue()).decode()
            data_url = f"data:image/{ext};base64,{img_str}"
            key = f"{size_name.lower().replace(' ', '_')}_{ext}"
            download_links[key] = data_url
    
    return download_links


def _wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.ImageFont, max_w: int):
    """Wrap text to fit within max width."""
    words = (text or "").split()
    line = []
    for w in words:
        test = " ".join(line + [w])
        if draw.textlength(test, font=font) <= max_w:
            line.append(w)
        else:
            if line:
                yield " ".join(line)
            line = [w]
    if line:
        yield " ".join(line)


def _create_synthetic_image(text: str, size=(1080, 1080)) -> Image.Image:
    """Create a high-quality graphic poster with dynamic gradients and modern design layout."""
    img = Image.new("RGB", size, (15, 23, 42))
    draw = ImageDraw.Draw(img)
    
    # Draw vibrant background gradient shapes
    w, h = size
    glow1 = Image.new("RGBA", size, (0, 0, 0, 0))
    glow_draw1 = ImageDraw.Draw(glow1)
    glow_draw1.ellipse([(-100, -100), (600, 600)], fill=(99, 102, 241, 140))
    glow_draw1.ellipse([(w - 500, h - 500), (w + 100, h + 100)], fill=(236, 72, 153, 120))
    glow1 = glow1.filter(ImageFilter.GaussianBlur(80))
    img.paste(glow1, (0, 0), glow1)

    draw = ImageDraw.Draw(img)

    # Decorative top border line
    draw.rectangle([(0, 0), (w, 12)], fill=(99, 102, 241))

    try:
        title_font = ImageFont.truetype("arial.ttf", 48)
        badge_font = ImageFont.truetype("arial.ttf", 24)
    except Exception:
        title_font = ImageFont.load_default()
        badge_font = title_font

    # Top Brand Badge
    badge_w, badge_h = 340, 50
    draw.rounded_rectangle([(48, 64), (48 + badge_w, 64 + badge_h)], radius=25, fill=(30, 41, 59), outline=(99, 102, 241), width=2)
    draw.text((68, 76), "✨ AI CREATIVE POSTER", font=badge_font, fill=(244, 244, 245))

    # Center Glass Card for Text Content
    card_margin = 64
    card_top = 160
    card_bottom = h - 140
    draw.rounded_rectangle(
        [(card_margin, card_top), (w - card_margin, card_bottom)],
        radius=30,
        fill=(15, 23, 42),
        outline=(51, 65, 85),
        width=3
    )

    # Poster Heading / Main Prompt Copy
    margin = card_margin + 40
    y = card_top + 50
    max_w = w - (margin * 2)

    lines = list(_wrap_text(draw, text, title_font, max_w))
    for line in lines:
        draw.text((margin, y), line, font=title_font, fill=(255, 255, 255))
        y += 65
        if y > card_bottom - 100:
            break

    # Call to Action Accent Box inside Card
    cta_y = min(y + 30, card_bottom - 80)
    draw.rounded_rectangle([(margin, cta_y), (margin + 280, cta_y + 54)], radius=14, fill=(99, 102, 241))
    draw.text((margin + 36, cta_y + 14), "EXPLORE NOW →", font=badge_font, fill=(255, 255, 255))

    # Footer Watermark
    draw.line([(48, h - 80), (w - 48, h - 80)], fill=(51, 65, 85), width=2)
    draw.text((48, h - 60), "Designed with AI Social Studio", font=badge_font, fill=(148, 163, 184))
    
    return img


def _generate_pollinations_image(prompt: str) -> Image.Image:
    """Generate image via Pollinations AI (free high-res image generation without API key)."""
    clean_text = re.sub(r'[^a-zA-Z0-9\s,.-]', '', prompt).strip()
    clean_text = re.sub(r'\s+', ' ', clean_text)
    if not clean_text:
        clean_text = "modern social media advertising poster graphic design"
        
    encoded_prompt = urllib.parse.quote(f"HD professional social media advertisement poster graphic design, {clean_text}")
    seed = random.randint(1, 999999)
    url = f"https://image.pollinations.ai/prompt/{encoded_prompt}?width=1080&height=1080&seed={seed}&nologo=true"

    logger.info(f"Calling Pollinations AI API: {url[:100]}...")
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
    )

    with urllib.request.urlopen(req, timeout=3) as response:
        if response.status == 200:
            img_bytes = response.read()
            return Image.open(io.BytesIO(img_bytes))
        else:
            raise RuntimeError(f"Pollinations AI returned status {response.status}")


def _generate_huggingface_image(caption: str) -> Image.Image:
    """Call Hugging Face Inference API for image generation."""
    if not HF_API_KEY:
        raise ValueError("HUGGINGFACE_API_KEY not configured")
        
    payload = json.dumps({"inputs": f"High quality promotional social media poster for: {caption}"}).encode('utf-8')
    req = urllib.request.Request(
        HF_MODEL_URL,
        data=payload,
        headers={
            "Authorization": f"Bearer {HF_API_KEY}",
            "Content-Type": "application/json"
        }
    )
    
    with urllib.request.urlopen(req, timeout=3) as response:
        if response.status == 200:
            img_bytes = response.read()
            return Image.open(io.BytesIO(img_bytes))
        else:
            raise RuntimeError(f"Hugging Face API returned status {response.status}")


def generate_image_from_caption(
    caption: str,
    platform: str = "instagram-post",
    style: str = "modern"
) -> Tuple[Image.Image, dict]:
    """Generate full AI poster graphic from text prompt. Used by AI Studio and Poster Generator."""
    if not caption:
        caption = "Creative Social Media Launch Poster"
        
    full_prompt = f"Professional {style} social media advertisement graphic design poster for {platform}. Concept: {caption}"
    logger.info(f"Generating AI poster from caption: {full_prompt}")

    try:
        base_image = _generate_pollinations_image(full_prompt)
    except Exception as e:
        logger.warning(f"Pollinations AI failed: {e}. Trying Hugging Face...")
        try:
            base_image = _generate_huggingface_image(full_prompt)
        except Exception as hf_err:
            logger.warning(f"Hugging Face failed: {hf_err}. Generating synthetic poster...")
            base_image = _create_synthetic_image(caption)

    download_links = get_image_download_links(base_image, "ai_poster")
    return base_image, download_links


# Alias for backward compatibility
generate_poster_from_text = generate_image_from_caption


def create_poster_from_uploaded_image(
    image_bytes: bytes,
    prompt: str = "",
    style: str = "modern",
    platform: str = "instagram-post"
) -> Tuple[Image.Image, dict]:
    """Generate a brand NEW AI poster graphic using AI Studio image generation pipeline."""
    from app.services.gemini_service import describe_image_with_gemini
    
    # 1. Analyze reference photo with Gemini Vision
    try:
        image_desc = describe_image_with_gemini(image_bytes)
    except Exception as vision_err:
        logger.warning(f"Gemini Vision failed to describe image: {vision_err}")
        image_desc = "creative achievement presentation"
    
    # 2. Construct AI prompt combining visual theme + user instructions + style
    user_instruction = prompt if prompt.strip() else "Featured high-tech social media campaign poster"
    full_prompt = f"Professional social media promotional poster graphic design, {style} style, inspired by {image_desc}. Concept: {user_instruction}"
    
    logger.info(f"Generating NEW AI poster graphic from photo reference: {full_prompt[:120]}...")
    
    # 3. Use the exact AI Studio image generation pipeline
    return generate_image_from_caption(full_prompt, platform=platform, style=style)
