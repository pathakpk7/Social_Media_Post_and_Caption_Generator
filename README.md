# Social Media Post and Caption Generator

## 📝 Project Overview
A comprehensive AI-powered tool that helps content creators, marketers, and social media managers generate engaging posts and captions for various social media platforms. The application combines the power of Google's Gemini and Hugging Face models to create compelling content.

## ✨ Key Features

### Content Generation
- **AI-Powered Captions**: Generate creative and engaging captions from keywords or topics
- **Image Generation**: Create relevant images based on text descriptions
- **Dual-Mode Functionality**:
  - Keywords → Caption → Image workflow
  - Image → Caption → Enhanced Caption workflow

### Customization Options
- **Tone Selection**: Choose from various tones (Professional, Friendly, Humorous, etc.)
- **Length Control**: Customize caption length (Short, Medium, Long)
- **Platform-Specific Optimization**: Tailor content for different social media platforms
- **Hashtag Generation**: Automatically generate relevant hashtags

### User Experience
- **Modern, Responsive UI**: Clean interface that works on all devices
- **Real-time Preview**: See changes and results instantly
- **Feedback System**: Rate and provide feedback on generated content
- **Download Options**: Save generated content in multiple formats

## 🛠️ Technical Stack

### Backend
- **Python 3.8+**: Core programming language
- **Gradio**: For building the web interface
- **Google Gemini API**: For text generation and content understanding
- **Hugging Face**: For image generation and processing
- **Pillow (PIL)**: For image manipulation and processing

### Frontend
- **HTML/CSS**: Custom styling with modern design principles
- **JavaScript**: For interactive elements
- **Responsive Design**: Works on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Google Gemini API Key
- Hugging Face API Key

### Installation
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Social_media_post_and_caption_generator
   ```

2. **Set up a virtual environment (recommended)**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**
   - Create a `.env` file in the root directory
   - Add your API keys:
     ```
     GEMINI_API_KEY=your_gemini_api_key_here
     HUGGINGFACE_API_KEY=your_huggingface_api_key_here
     ```

## 🏃‍♂️ Running the Application
  Here are the exact commands to run the project step-by-step:

1️⃣ Start Backend (FastAPI)
Open terminal #1:

powershell


cd backend
python -m uvicorn app.main:app --port 8000 --reload

📍 Backend runs at: http://localhost:8000

2️⃣ Start Frontend (React)
Open terminal #2:

powershell


cd frontend
npm run dev
📍 Web App opens at: http://localhost:5173

3️⃣ Open in Browser
Visit http://localhost:5173 to access AI Social Studio.

## 📖 Usage Guide

### 1. Generating Content from Keywords
1. Select the "Keywords" tab
2. Enter your main topic or keywords
3. Choose your preferences:
   - Tone (Professional, Friendly, etc.)
   - Platform (Instagram, Twitter, etc.)
   - Content length
4. Click "Generate Caption"
5. Optionally generate an image based on the caption
6. Download or copy the results

### 2. Generating Captions from Images
1. Select the "Photo" tab
2. Upload an image
3. Let the AI analyze and generate a caption
4. Edit or enhance the caption as needed
5. Download or copy the results

### 3. Feedback System
- Rate generated content using the emoji feedback system
- Submit detailed feedback to help improve the AI
- View feedback history in the "View Feedback" section

## 🔑 API Integration

### Required API Keys
- **Google Gemini API Key**: 
  - Get it from: [Google AI Studio](https://ai.google.dev/)
  - Used for: Text generation and content understanding
  
- **Hugging Face API Key**: 
  - Get it from: [Hugging Face](https://huggingface.co/settings/tokens)
  - Used for: Image generation and processing

## 📂 Project Structure

```
Social_media_post_and_caption_generator/
├── .env                    # Environment variables
├── .gitignore             # Git ignore file
├── README.md              # Project documentation
├── app.py                 # Main application file
├── requirements.txt       # Python dependencies
├── user_feedback.json     # Stores user feedback
└── utils.py              # Utility functions
```

## 🔄 Development

### Adding New Features
1. Create a new branch for your feature
2. Make your changes
3. Test thoroughly
4. Submit a pull request

### Running Tests
```bash
# Add test commands here
```

## 📝 License
[Specify License - e.g., MIT, Apache, etc.]

## 🙏 Acknowledgments
- Google for the Gemini API
- Hugging Face for their open-source models
- The Gradio team for the amazing UI framework

## 📧 Contact
For support or queries, please contact [Your Email] or open an issue on the repository.