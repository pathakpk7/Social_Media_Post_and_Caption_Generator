import json
import os
from datetime import datetime
from typing import Dict, Any, List

FEEDBACK_FILE = "user_feedback.json"

def save_feedback(feedback_data: Dict[str, Any]) -> None:
    """
    Save user feedback to a JSON file with timestamp.
    
    Args:
        feedback_data: Dictionary containing feedback data
    """
    try:
        # Add timestamp
        feedback_data["timestamp"] = datetime.now().isoformat()
        
        # Get the absolute path for the feedback file
        feedback_dir = os.path.dirname(os.path.abspath(__file__))
        feedback_path = os.path.join(feedback_dir, FEEDBACK_FILE)
        
        print("\n" + "="*50)
        print(f"DEBUG: Attempting to save feedback to: {feedback_path}")
        print(f"DEBUG: Current working directory: {os.getcwd()}")
        print(f"DEBUG: Directory exists: {os.path.exists(os.path.dirname(feedback_path))}")
        print(f"DEBUG: File exists: {os.path.exists(feedback_path)}")
        
        # Try to create the directory if it doesn't exist
        try:
            os.makedirs(os.path.dirname(feedback_path), exist_ok=True)
            print(f"DEBUG: Directory created or already exists: {os.path.dirname(feedback_path)}")
        except Exception as dir_error:
            print(f"DEBUG: Failed to create directory: {dir_error}")
        
        # Initialize feedback list
        feedback_list = []
        
        # Check if file exists and is not empty
        if os.path.exists(feedback_path):
            print(f"DEBUG: File exists, size: {os.path.getsize(feedback_path)} bytes")
            if os.path.getsize(feedback_path) > 0:
                try:
                    with open(feedback_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                        print(f"DEBUG: File content (first 200 chars): {content[:200]}...")
                        if content.strip():
                            feedback_list = json.loads(content)
                            if not isinstance(feedback_list, list):
                                print("WARNING: Existing feedback file is not a list, initializing new list")
                                feedback_list = []
                except json.JSONDecodeError as je:
                    print(f"ERROR: Failed to parse JSON: {je}")
                    print(f"DEBUG: Problematic content: {content[:200]}...")
                    feedback_list = []
                except Exception as e:
                    print(f"ERROR: Failed to read feedback file: {e}")
                    feedback_list = []
        else:
            print("DEBUG: Feedback file does not exist, will create new one")
        
        # Append new feedback
        feedback_list.append(feedback_data)
        print(f"DEBUG: Feedback list now has {len(feedback_list)} entries")
        
        # Try to write to a temporary file first
        temp_path = f"{feedback_path}.tmp"
        try:
            with open(temp_path, 'w', encoding='utf-8') as f:
                json.dump(feedback_list, f, indent=2, ensure_ascii=False)
            print(f"DEBUG: Successfully wrote to temporary file: {temp_path}")
            
            # On Windows, we need to handle file replacement carefully
            if os.name == 'nt':
                if os.path.exists(feedback_path):
                    try:
                        os.remove(feedback_path)
                        print("DEBUG: Removed existing feedback file")
                    except Exception as remove_error:
                        print(f"WARNING: Could not remove existing file: {remove_error}")
                
                try:
                    os.rename(temp_path, feedback_path)
                    print(f"DEBUG: Successfully renamed temp file to {feedback_path}")
                except Exception as rename_error:
                    print(f"ERROR: Failed to rename temp file: {rename_error}")
                    raise
            else:
                # On Unix-like systems, atomic replace is sufficient
                os.replace(temp_path, feedback_path)
                print(f"DEBUG: Successfully replaced file with temp file")
            
            # Verify the file was created and is readable
            if os.path.exists(feedback_path):
                print(f"SUCCESS: Feedback file created successfully at {feedback_path}")
                print(f"File size: {os.path.getsize(feedback_path)} bytes")
            else:
                print("ERROR: Feedback file was not created successfully")
                
        except Exception as write_error:
            print(f"ERROR: Failed to write feedback: {write_error}")
            # Try to write to a fallback location in the user's home directory
            try:
                fallback_dir = os.path.expanduser('~')
                fallback_path = os.path.join(fallback_dir, 'feedback_fallback.json')
                with open(fallback_path, 'a', encoding='utf-8') as f:
                    f.write(json.dumps(feedback_data) + '\n')
                print(f"WARNING: Saved feedback to fallback location: {fallback_path}")
            except Exception as fallback_error:
                print(f"CRITICAL: Failed to save feedback to fallback location: {fallback_error}")
                raise
                
    except Exception as e:
        print(f"\nCRITICAL ERROR in save_feedback: {str(e)}")
        print(f"Feedback data that failed to save: {feedback_data}")
        import traceback
        traceback.print_exc()

def get_all_feedback() -> List[Dict[str, Any]]:
    """
    Retrieve all feedback entries with enhanced error handling and debugging.
    
    Returns:
        List of all feedback entries, empty list if none found or on error
    """
    print("\n" + "="*50)
    print("DEBUG: get_all_feedback() called")
    
    try:
        # Get the absolute path for the feedback file
        feedback_dir = os.path.dirname(os.path.abspath(__file__))
        feedback_path = os.path.join(feedback_dir, FEEDBACK_FILE)
        
        print(f"DEBUG: Looking for feedback file at: {feedback_path}")
        print(f"DEBUG: File exists: {os.path.exists(feedback_path)}")
        
        if not os.path.exists(feedback_path):
            print(f"DEBUG: Feedback file not found at {feedback_path}")
            # Check for fallback file in home directory
            fallback_path = os.path.join(os.path.expanduser('~'), 'feedback_fallback.json')
            print(f"DEBUG: Checking for fallback file at: {fallback_path}")
            
            if os.path.exists(fallback_path):
                print(f"DEBUG: Found fallback feedback file at {fallback_path}")
                feedback_path = fallback_path
            else:
                print("DEBUG: No feedback files found")
                return []
        
        # Check if file is empty
        file_size = os.path.getsize(feedback_path)
        print(f"DEBUG: File size: {file_size} bytes")
        
        if file_size == 0:
            print("DEBUG: Feedback file is empty")
            return []
            
        # Read and parse the file
        try:
            with open(feedback_path, 'r', encoding='utf-8') as f:
                content = f.read().strip()
                print(f"DEBUG: Read {len(content)} characters from file")
                
                if not content:
                    print("DEBUG: File is empty after reading")
                    return []
                
                try:
                    feedback = json.loads(content)
                    print(f"DEBUG: Successfully parsed JSON, type: {type(feedback)}")
                    
                    if not isinstance(feedback, list):
                        print("WARNING: Feedback file does not contain a list, converting to list")
                        feedback = [feedback] if feedback else []
                    
                    print(f"DEBUG: Returning {len(feedback)} feedback entries")
                    return feedback
                    
                except json.JSONDecodeError as je:
                    print(f"ERROR: Failed to parse JSON: {je}")
                    print(f"DEBUG: Problematic content (first 500 chars): {content[:500]}...")
                    # Try to recover by reading line by line for fallback file
                    if 'fallback' in feedback_path:
                        print("DEBUG: Attempting to read fallback file line by line")
                        feedback_list = []
                        with open(feedback_path, 'r', encoding='utf-8') as f:
                            for line in f:
                                line = line.strip()
                                if line:
                                    try:
                                        entry = json.loads(line)
                                        feedback_list.append(entry)
                                    except json.JSONDecodeError:
                                        print(f"DEBUG: Skipping malformed line: {line[:100]}...")
                        print(f"DEBUG: Recovered {len(feedback_list)} entries from fallback file")
                        return feedback_list
                    return []
                    
        except IOError as io_error:
            print(f"ERROR: Failed to read feedback file: {io_error}")
            return []
        except Exception as read_error:
            print(f"ERROR: Unexpected error reading feedback file: {read_error}")
            import traceback
            traceback.print_exc()
            return []
            
    except Exception as e:
        print(f"\nCRITICAL ERROR in get_all_feedback: {str(e)}")
        import traceback
        traceback.print_exc()
        return []
    finally:
        print("="*50 + "\n")
