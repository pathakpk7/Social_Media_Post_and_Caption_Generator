"""
API endpoints for combined generation (both caption and image).
"""
from fastapi import APIRouter, HTTPException
from app.schemas.generate import GenerateRequest, GenerateResponse
from app.services.gemini_service import generate_caption_from_keywords
from app.services.image_service import generate_image_from_caption, image_to_base64
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/generate", tags=["generate"])


@router.post("/both", response_model=GenerateResponse)
async def generate_both(request: GenerateRequest):
    """Generate both caption and image from keywords."""
    try:
        logger.info(f"Combined generation request: keywords={request.keywords[:50]}...")
        
        # Generate caption first
        caption = generate_caption_from_keywords(
            keywords=request.keywords,
            tone=request.tone,
            platform=request.platform,
            hashtag_count=request.hashtag_count,
            length_pref=request.length_pref
        )
        
        # Generate image from caption
        image, download_links = generate_image_from_caption(caption)
        
        # Convert image to base64
        image_base64 = image_to_base64(image, format="PNG")
        
        return GenerateResponse(
            success=True,
            message="Caption and image generated successfully",
            data={
                "caption": caption,
                "image_base64": image_base64,
                "download_links": download_links,
                "keywords": request.keywords,
                "tone": request.tone,
                "platform": request.platform,
                "hashtag_count": request.hashtag_count,
                "length_pref": request.length_pref
            }
        )
    except Exception as e:
        logger.error(f"Error in combined generation: {e}")
        raise HTTPException(status_code=500, detail=str(e))
