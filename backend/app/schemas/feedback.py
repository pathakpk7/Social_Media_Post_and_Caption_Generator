"""
Pydantic schemas for feedback requests and responses.
"""
from pydantic import BaseModel, Field
from typing import Optional


class FeedbackRequest(BaseModel):
    """Request model for feedback submission."""
    
    feeling: str = Field(..., description="User's sentiment/feeling emoji")
    context: Optional[str] = Field(None, description="Additional context or comments")
    source: Optional[str] = Field("api", description="Source of feedback")
    
    class Config:
        json_schema_extra = {
            "example": {
                "feeling": "😊",
                "context": "Great tool, very helpful!",
                "source": "api"
            }
        }


class FeedbackResponse(BaseModel):
    """Response model for feedback submission."""
    
    success: bool
    message: str
    data: Optional[dict] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "success": True,
                "message": "Feedback submitted successfully",
                "data": {
                    "feeling": "😊",
                    "timestamp": "2024-01-01T12:00:00Z"
                }
            }
        }


class FeedbackEntry(BaseModel):
    """Model for a single feedback entry."""
    
    feeling: str
    context: Optional[str]
    timestamp: str
    source: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "feeling": "😊",
                "context": "Great tool!",
                "timestamp": "2024-01-01T12:00:00Z",
                "source": "api"
            }
        }


class HistoryResponse(BaseModel):
    """Response model for feedback history."""
    
    success: bool
    message: str
    data: Optional[list[FeedbackEntry]] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "success": True,
                "message": "Feedback history retrieved",
                "data": [
                    {
                        "feeling": "😊",
                        "context": "Great tool!",
                        "timestamp": "2024-01-01T12:00:00Z",
                        "source": "api"
                    }
                ]
            }
        }
