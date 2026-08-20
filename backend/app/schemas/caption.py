"""
Pydantic schemas for caption generation requests and responses.
"""
from pydantic import BaseModel, Field
from typing import Optional, Union, Any


class CaptionRequest(BaseModel):
    """Request model for caption generation."""
    
    keywords: str = Field(..., description="Keywords for caption generation")
    tone: Optional[str] = Field(default="Casual", description="Tone of the caption")
    platform: Optional[str] = Field(default="Instagram", description="Social media platform")
    hashtag_count: Optional[Union[str, int]] = Field(default="5", description="Number of hashtags")
    length_pref: Optional[str] = Field(default="Medium (50–120)", description="Caption length preference")
    caption_length: Optional[str] = Field(default=None, description="Alternative key for length")
    emoji_level: Optional[str] = Field(default=None, description="Emoji level")
    call_to_action: Optional[str] = Field(default=None, description="Call to action")
    brand_voice: Optional[str] = Field(default=None, description="Brand voice")
    custom_instructions: Optional[str] = Field(default=None, description="Custom instructions")
    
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


class CaptionResponse(BaseModel):
    """Response model for caption generation."""
    
    success: bool
    message: str
    content: Optional[str] = None
    hashtags: Optional[str] = None
    data: Optional[dict] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "success": True,
                "message": "Caption generated successfully",
                "data": {
                    "caption": "Here's your generated caption with hashtags...",
                    "keywords": "coffee morning vibes",
                    "tone": "Casual",
                    "platform": "Instagram"
                }
            }
        }


class ImageCaptionRequest(BaseModel):
    """Request model for caption generation from image."""
    
    description: Optional[str] = Field(None, description="Short description of the image")
    tone: Optional[str] = Field(default="Casual", description="Tone of the caption")
    platform: Optional[str] = Field(default="Instagram", description="Social media platform")
    hashtag_count: Optional[Union[str, int]] = Field(default="5", description="Number of hashtags")
    length_pref: Optional[str] = Field(default="Medium (50–120)", description="Caption length preference")
