"""
Feedback service for storing and retrieving user feedback.
Wraps existing feedback logic from utils.py without changing implementation.
"""
import os
import json
from datetime import datetime
from typing import Dict, Any, List
import logging

logger = logging.getLogger(__name__)

# Feedback file path - use the same location as the original app
FEEDBACK_FILE = "user_feedback.json"


def save_feedback(feedback_data: Dict[str, Any]) -> str:
    """
    Save user feedback to a JSON file with timestamp.
    Wraps existing save_feedback function from utils.py.
    
    Args:
        feedback_data: Dictionary containing feedback data
        
    Returns:
        str: Confirmation message
    """
    try:
        feedback_data["timestamp"] = datetime.now().isoformat()
        
        feedback_dir = os.path.dirname(os.path.abspath(__file__))
        feedback_path = os.path.join(feedback_dir, FEEDBACK_FILE)
        
        logger.info(f"Saving feedback to: {feedback_path}")
        
        os.makedirs(os.path.dirname(feedback_path), exist_ok=True)
        
        feedback_list = []
        
        if os.path.exists(feedback_path):
            if os.path.getsize(feedback_path) > 0:
                try:
                    with open(feedback_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                        if content.strip():
                            feedback_list = json.loads(content)
                            if not isinstance(feedback_list, list):
                                feedback_list = []
                except json.JSONDecodeError:
                    feedback_list = []
                except Exception as e:
                    logger.error(f"Error reading feedback file: {e}")
                    feedback_list = []
        
        feedback_list.append(feedback_data)
        
        temp_path = f"{feedback_path}.tmp"
        with open(temp_path, 'w', encoding='utf-8') as f:
            json.dump(feedback_list, f, indent=2, ensure_ascii=False)
        
        if os.name == 'nt':
            if os.path.exists(feedback_path):
                try:
                    os.remove(feedback_path)
                except Exception:
                    pass
            os.rename(temp_path, feedback_path)
        else:
            os.replace(temp_path, feedback_path)
        
        logger.info("Feedback saved successfully")
        return "Thank you for your feedback! It has been recorded."
        
    except Exception as e:
        logger.error(f"Error saving feedback: {e}")
        return "There was an error saving your feedback. Please try again later."


def get_all_feedback() -> List[Dict[str, Any]]:
    """
    Retrieve all feedback entries.
    Wraps existing get_all_feedback function from utils.py.
    
    Returns:
        List of all feedback entries, empty list if none found or on error
    """
    try:
        feedback_dir = os.path.dirname(os.path.abspath(__file__))
        feedback_path = os.path.join(feedback_dir, FEEDBACK_FILE)
        
        if not os.path.exists(feedback_path):
            return []
        
        file_size = os.path.getsize(feedback_path)
        if file_size == 0:
            return []
            
        with open(feedback_path, 'r', encoding='utf-8') as f:
            content = f.read().strip()
            
            if not content:
                return []
            
            feedback = json.loads(content)
            
            if not isinstance(feedback, list):
                feedback = [feedback] if feedback else []
            
            logger.info(f"Retrieved {len(feedback)} feedback entries")
            return feedback
            
    except Exception as e:
        logger.error(f"Error retrieving feedback: {e}")
        return []
