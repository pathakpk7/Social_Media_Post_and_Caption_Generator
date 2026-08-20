"""
API endpoints for image generation and poster creation.
"""
from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from typing import Optional
from app.schemas.image import ImageRequest, ImageResponse
from app.services.image_service import (
    generate_image_from_caption,
    create_poster_from_uploaded_image,
    image_to_base64
)
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/image", tags=["image"])


@router.post("/from-caption", response_model=ImageResponse)
async def generate_image(request: ImageRequest):
    """Generate image from caption or prompt."""
    try:
        logger.info(f"Image generation request: caption={request.caption[:50]}..., platform={request.platform}, style={request.style}")
        
        image, download_links = generate_image_from_caption(
            caption=request.caption,
            platform=request.platform or "instagram-post",
            style=request.style or "modern"
        )
        image_base64 = image_to_base64(image, format="PNG")
        
        return ImageResponse(
            success=True,
            message="Image generated successfully",
            data={
                "image_base64": image_base64,
                "download_links": download_links,
                "caption": request.caption
            }
        )
    except Exception as e:
        logger.error(f"Error generating image: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/from-uploaded-image", response_model=ImageResponse)
async def generate_poster_from_uploaded(
    prompt: Optional[str] = Form(""),
    style: Optional[str] = Form("modern"),
    platform: Optional[str] = Form("instagram-post"),
    image: Optional[UploadFile] = File(None)
):
    """Create professional social media poster from uploaded user image or prompt."""
    try:
        logger.info(f"Poster from uploaded image request: prompt={prompt}, style={style}, platform={platform}")
        image_bytes = b""
        if image is not None:
            image_bytes = await image.read()
        
        poster_img, download_links = create_poster_from_uploaded_image(
            image_bytes=image_bytes,
            prompt=prompt or "",
            style=style or "modern",
            platform=platform or "instagram-post"
        )
        
        image_base64 = image_to_base64(poster_img, format="PNG")
        
        return ImageResponse(
            success=True,
            message="Poster creative generated successfully",
            data={
                "image_base64": image_base64,
                "download_links": download_links,
                "caption": prompt or "Uploaded Poster"
            }
        )
    except Exception as e:
        logger.error(f"Error creating poster from uploaded image: {e}")
        raise HTTPException(status_code=500, detail=str(e))
