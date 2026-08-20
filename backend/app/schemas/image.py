"""
Pydantic schemas for image generation requests and responses.
"""
from pydantic import BaseModel, Field
from typing import Optional


class ImageRequest(BaseModel):
    """Request model for image generation from caption."""
    
    caption: str = Field(..., description="Caption to generate image from")
    
    class Config:
        json_schema_extra = {
            "example": {
                "caption": "A beautiful sunset over the ocean with vibrant colors"
            }
        }


class ImageResponse(BaseModel):
    """Response model for image generation."""
    
    success: bool
    message: str
    data: Optional[dict] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "success": True,
                "message": "Image generated successfully",
                "data": {
                    "image_base64": "base64_encoded_image_string",
                    "download_links": {
                        "png": "url_to_png",
                        "jpg": "url_to_jpg"
                    },
                    "caption": "A beautiful sunset over the ocean..."
                }
            }
        }
