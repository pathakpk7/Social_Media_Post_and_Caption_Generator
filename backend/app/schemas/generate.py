"""
Pydantic schemas for combined generation (both caption and image).
"""
from pydantic import BaseModel, Field
from typing import Optional


class GenerateRequest(BaseModel):
    """Request model for generating both caption and image from keywords."""
    
    keywords: str = Field(..., description="Keywords for generation")
    tone: str = Field(default="Casual", description="Tone of the caption")
    platform: str = Field(default="Instagram", description="Social media platform")
    hashtag_count: str = Field(default="5", description="Number of hashtags")
    length_pref: str = Field(default="Medium (50–120)", description="Caption length preference")
    
    class Config:
        json_schema_extra = {
            "example": {
                "keywords": "coffee morning vibes",
                "tone": "Casual",
                "platform": "Instagram",
                "hashtag_count": "5",
                "length_pref": "Medium (50–120)"
            }
        }


class GenerateResponse(BaseModel):
    """Response model for combined generation."""
    
    success: bool
    message: str
    data: Optional[dict] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "success": True,
                "message": "Caption and image generated successfully",
                "data": {
                    "caption": "Here's your generated caption...",
                    "image_base64": "base64_encoded_image_string",
                    "download_links": {
                        "png": "url_to_png",
                        "jpg": "url_to_jpg"
                    },
                    "keywords": "coffee morning vibes",
                    "tone": "Casual",
                    "platform": "Instagram"
                }
            }
        }
