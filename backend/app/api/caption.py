"""
API endpoints for caption generation.
"""
from fastapi import APIRouter, HTTPException, UploadFile, File
from app.schemas.caption import CaptionRequest, CaptionResponse, ImageCaptionRequest
from app.services.gemini_service import generate_caption_from_keywords, generate_caption_from_image
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/caption", tags=["caption"])


@router.post("/from-keywords", response_model=CaptionResponse)
async def generate_caption_keywords(request: CaptionRequest):
    """Generate caption from keywords."""
    try:
        logger.info(f"Caption generation request: keywords={request.keywords[:50]}...")
        
        length_preference = request.caption_length or request.length_pref or "Medium (50–120)"
        hashtag_num = str(request.hashtag_count) if request.hashtag_count is not None else "5"
        
        caption_result = generate_caption_from_keywords(
            keywords=request.keywords,
            tone=request.tone or "Casual",
            platform=request.platform or "Instagram",
            hashtag_count=hashtag_num,
            length_pref=length_preference
        )
        
        # Separate caption and hashtags if present
        caption_text = caption_result
        hashtags_text = ""
        if "\nHashtags:" in caption_result:
            parts = caption_result.split("\nHashtags:")
            caption_text = parts[0].replace("Caption:", "").strip()
            hashtags_text = parts[1].strip()
        elif "Hashtags:" in caption_result:
            parts = caption_result.split("Hashtags:")
            caption_text = parts[0].replace("Caption:", "").strip()
            hashtags_text = parts[1].strip()

        return CaptionResponse(
            success=True,
            message="Caption generated successfully",
            content=caption_text,
            hashtags=hashtags_text,
            data={
                "caption": caption_text,
                "hashtags": hashtags_text,
                "full_output": caption_result,
                "keywords": request.keywords,
                "tone": request.tone,
                "platform": request.platform,
            }
        )
    except Exception as e:
        logger.error(f"Error generating caption: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/from-image", response_model=CaptionResponse)
async def generate_caption_image(
    description: str = None,
    tone: str = "Casual",
    platform: str = "Instagram",
    hashtag_count: str = "5",
    length_pref: str = "Medium (50–120)",
    image: UploadFile = File(...)
):
    """Generate caption from uploaded image."""
    try:
        logger.info(f"Caption from image request: platform={platform}")
        
        image_data = await image.read()
        
        caption_result = generate_caption_from_image(
            image_data=image_data,
            description=description,
            tone=tone,
            platform=platform,
            hashtag_count=str(hashtag_count),
            length_pref=length_pref
        )
        
        return CaptionResponse(
            success=True,
            message="Caption generated successfully",
            content=caption_result,
            hashtags="",
            data={
                "caption": caption_result,
                "description": description,
                "tone": tone,
                "platform": platform,
            }
        )
    except Exception as e:
        logger.error(f"Error generating caption from image: {e}")
        raise HTTPException(status_code=500, detail=str(e))
