"""
API endpoints for feedback submission and retrieval.
"""
from fastapi import APIRouter, HTTPException
from app.schemas.feedback import FeedbackRequest, FeedbackResponse, HistoryResponse, FeedbackEntry
from app.services.feedback_service import save_feedback, get_all_feedback
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/feedback", tags=["feedback"])


@router.post("/submit", response_model=FeedbackResponse)
async def submit_feedback_endpoint(request: FeedbackRequest):
    """Submit user feedback."""
    try:
        logger.info(f"Feedback submission: feeling={request.feeling}")
        
        feedback_data = {
            "feeling": request.feeling,
            "context": request.context,
            "source": request.source
        }
        
        message = save_feedback(feedback_data)
        
        return FeedbackResponse(
            success=True,
            message=message,
            data={
                "feeling": request.feeling,
                "context": request.context,
                "source": request.source
            }
        )
    except Exception as e:
        logger.error(f"Error submitting feedback: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/history", response_model=HistoryResponse)
async def get_feedback_history():
    """Retrieve all feedback entries."""
    try:
        logger.info("Retrieving feedback history")
        
        feedback_entries = get_all_feedback()
        
        # Convert to schema format
        feedback_list = [
            FeedbackEntry(
                feeling=entry.get("feeling", ""),
                context=entry.get("context"),
                timestamp=entry.get("timestamp", ""),
                source=entry.get("source", "api")
            )
            for entry in feedback_entries
        ]
        
        return HistoryResponse(
            success=True,
            message="Feedback history retrieved",
            data=feedback_list
        )
    except Exception as e:
        logger.error(f"Error retrieving feedback history: {e}")
        raise HTTPException(status_code=500, detail=str(e))
