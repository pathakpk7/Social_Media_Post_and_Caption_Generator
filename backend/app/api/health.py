"""
Health check endpoint.
"""
from fastapi import APIRouter
from app.core.config import settings
from app.services.gemini_service import get_model
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["health"])


@router.get("/health")
async def health_check():
    """Health check endpoint returning system status."""
    try:
        # Check Gemini model status
        gemini_status = "connected"
        try:
            model = get_model()
            gemini_status = "connected"
        except Exception as e:
            gemini_status = f"disconnected: {str(e)}"
            logger.warning(f"Gemini model check failed: {e}")
        
        return {
            "success": True,
            "message": "System healthy",
            "data": {
                "app_name": settings.APP_NAME,
                "version": settings.APP_VERSION,
                "gemini_status": gemini_status,
                "huggingface_status": "available",
                "environment": "development" if settings.DEBUG else "production"
            }
        }
    except Exception as e:
        logger.error(f"Health check failed: {e}")
        return {
            "success": False,
            "message": f"Health check failed: {str(e)}",
            "data": None
        }


@router.get("/models")
async def get_available_models():
    """Get information about available AI models."""
    return {
        "success": True,
        "message": "Available models",
        "data": {
            "caption_generation": "Google Gemini (gemini-1.5-flash, gemini-1.5-pro)",
            "image_generation": "Synthetic image generation (PIL)",
            "feedback_storage": "JSON file storage"
        }
    }
