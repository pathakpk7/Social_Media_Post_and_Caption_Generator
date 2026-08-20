# 🎨 AI Social Studio — Social Media Post & Poster Generator

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?logo=vite)](https://vitejs.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Google Gemini AI](https://img.shields.io/badge/Google_Gemini-1.5_Flash-4285F4?logo=google)](https://ai.google.dev/)

A modern, high-performance web platform for generating engaging social media captions, hashtag strategies, multi-channel campaigns, and AI poster graphics. Built with a decoupled **FastAPI** backend and a **React + TypeScript + Vite** frontend styled with TailwindCSS and glassmorphism UI principles.

---

## ✨ Key Features & Pages

### 🏠 1. Interactive Landing & Navigation
- **Floating Navbar**: Smooth section navigation to **Home**, **Features** (`#features`), **Workspace** (`/studio`), and **About** (`#about`).
- **Hero Section**: High-converting hero banner with direct CTA triggers (*Generate Content*, *Explore Features*).
- **Interactive Feature Showcase**: Clickable feature cards launching live generator modules.

### 🪄 2. AI Content Studio (`/studio`)
- **All-in-One Creative Hub**: Integrated studio for combining caption generation, prompt engineering, and visual design.
- **Smart Form Handling**: Smooth keyword inputs, tone selectors, and quick prompt templates without unwanted input resets.

### 📝 3. Caption Generator (`/caption`)
- **3 Distinct Caption Variants**: Generates 3 clean, ready-to-publish caption options with integrated emojis and formatted hashtags.
- **Gemini Scratchpad Cleaning**: Automatically strips internal reasoning text (*Option 1*, *Option 2*, internal thoughts) to return polished copy.

### 🎨 4. AI Poster Generator (`/poster`)
- **Dual AI Poster Engine**:
  - **Text-to-Poster**: Renders high-resolution social media graphics from text descriptions.
  - **Image-to-Poster**: Analyzes uploaded reference photos using **Gemini Vision** to generate brand-new AI graphic designs.
- **Instant Response Fallback**: Capped at 3-second network timeouts with an instant PIL graphic canvas engine fallback for zero timeouts.

### 📚 5. Content Library (`/library`)
- **Horizontal Filter Topbar**: Scrollable type pills (`All`, `📝 Caption`, `🎨 Poster`, `🚀 Campaign`, `🎨 Brand Kit`, `📋 Template`, `💡 Prompt`) with inline dropdowns for Platforms and Collections.
- **Dynamic Full-Width Grid**: Grid layout (`1 to 4 columns`) with glassmorphism asset cards, action toolbars (*Copy*, *Favorite*, *Duplicate*, *Export*, *Delete*), and search.

### 🎨 6. Brand Kit & Settings (`/brand-kit`, `/settings`)
- Custom color palettes, typography guidelines, brand voice definitions, and system preferences.

---

## 🛠️ Technical Architecture

### **Frontend**
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS, Glassmorphism design system, Lucide React icons
- **Animations**: Framer Motion
- **State & HTTP**: Axios, React Query (`@tanstack/react-query`), React Router v6

### **Backend**
- **Framework**: FastAPI (Python 3.10+)
- **AI Models**: Google Gemini API (`gemini-1.5-flash`), Gemini Vision
- **Image Processing**: Pollinations AI, HuggingFace Inference API, PIL (Pillow) Canvas Engine

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- Node.js 18+
- Google Gemini API Key ([Get API Key](https://ai.google.dev/))

---

### 1️⃣ Backend Setup (FastAPI)

```bash
# 1. Navigate to backend directory
cd backend

# 2. Create and activate virtual environment
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create .env file
echo GEMINI_API_KEY=your_gemini_api_key_here > .env

# 5. Start FastAPI backend server on port 8001
python -m uvicorn app.main:app --port 8001 --reload
```
📍 **Backend API Health Check**: `http://127.0.0.1:8001/api/health`

---

### 2️⃣ Frontend Setup (React + Vite)

```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Start Vite development server
npm run dev
```
📍 **Web Application**: `http://localhost:5173`

---

## 📂 Project Structure

```
Social_media_post_and_caption_generator/
├── backend/
│   ├── app/
│   │   ├── api/             # FastAPI API endpoints (/caption, /image, /health)
│   │   ├── schemas/         # Pydantic data schemas
│   │   ├── services/        # Gemini AI & Image generation services
│   │   └── main.py          # FastAPI application entrypoint
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # API Keys
└── frontend/
    ├── src/
    │   ├── app/             # Router & App context
    │   ├── components/      # UI components (Navbar, Hero, Canvas, Cards, Filters)
    │   ├── pages/           # Pages (Studio, Caption, Poster, Library, BrandKit)
    │   ├── services/        # Axios API client & endpoints
    │   └── utils/           # Helper utilities
    ├── package.json
    └── vite.config.ts
```

---

## 📝 License
Distributed under the **MIT License**. See `LICENSE` for details.