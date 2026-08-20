import os
import time
import io
import base64
from typing import Optional, List, Dict, Tuple
from PIL import Image, ImageDraw, ImageFont, ImageOps  # pyright: ignore[reportMissingImports]
import google.generativeai as genai  # pyright: ignore[reportMissingImports]
import gradio as gr  # pyright: ignore[reportMissingImports]
from gradio.components import HTML  # pyright: ignore[reportMissingImports]
from dotenv import load_dotenv  # pyright: ignore[reportMissingImports]

# Custom CSS for Premium AI Creative Studio
custom_css = """
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

:root {
    /* Premium Dark Color System */
    --background: #0B1020;
    --surface: #141C2F;
    --card: #1A2338;
    --card-hover: #242F4A;
    
    /* Primary Accent - Purple */
    --primary: #7C5CFC;
    --primary-dark: #6B4CE8;
    --primary-light: #9B7BFF;
    --primary-gradient: linear-gradient(135deg, #7C5CFC 0%, #34D3FF 100%);
    --primary-gradient-hover: linear-gradient(135deg, #6B4CE8 0%, #2BC2EE 100%);
    
    /* Secondary Accent - Cyan */
    --secondary: #34D3FF;
    --secondary-dark: #2BC2EE;
    --secondary-light: #5DE3FF;
    
    /* Status Colors */
    --success: #00D084;
    --success-dark: #00B874;
    --warning: #FFB547;
    --warning-dark: #FFA537;
    --danger: #FF5A7A;
    --danger-dark: #FF4A6A;
    
    /* Text Colors */
    --text-primary: #F7F9FC;
    --text-secondary: #A7B1C5;
    --text-muted: #7D879A;
    --text-disabled: #5A6478;
    
    /* Borders */
    --border: #2A3550;
    --border-light: #3A4560;
    --border-glow: rgba(124, 92, 252, 0.3);
    
    /* Shadows - Premium layered */
    --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.3);
    --shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    --shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.5);
    --shadow-xl: 0 16px 64px rgba(0, 0, 0, 0.6);
    --shadow-glow: 0 0 24px rgba(124, 92, 252, 0.15);
    --shadow-glow-strong: 0 0 40px rgba(124, 92, 252, 0.25);
    
    /* Glassmorphism */
    --glass-bg: rgba(26, 35, 56, 0.6);
    --glass-border: rgba(255, 255, 255, 0.1);
    --glass-blur: blur(20px);
    
    /* Border Radius */
    --radius-sm: 8px;
    --radius: 12px;
    --radius-md: 16px;
    --radius-lg: 20px;
    --radius-xl: 24px;
    --radius-full: 9999px;
    
    /* Transitions */
    --transition-fast: 0.15s ease;
    --transition: 0.25s ease;
    --transition-slow: 0.4s ease;
    --transition-bounce: 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

div#component-0 {
    max-width: 1600px !important;
    margin: 0 auto !important;
    padding: 0 !important;
}

.gradio-container {
    background: var(--background) !important;
    background-image: 
        radial-gradient(ellipse at 0% 0%, rgba(124, 92, 252, 0.08) 0%, transparent 50%),
        radial-gradient(ellipse at 100% 100%, rgba(52, 211, 255, 0.08) 0%, transparent 50%) !important;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
    color: var(--text-primary) !important;
    line-height: 1.6 !important;
    min-height: 100vh !important;
    --body-text-color: var(--text-primary) !important;
    --body-text-size: 16px !important;
    --body-line-height: 1.6 !important;
    padding: 0 !important;
    max-width: 100% !important;
    margin: 0 auto !important;
}

/* ===== HERO SECTION ===== */
.hero-section {
    text-align: center !important;
    padding: 4rem 2rem 3rem 2rem !important;
    position: relative !important;
    overflow: hidden !important;
}

.hero-section::before {
    content: '' !important;
    position: absolute !important;
    top: -50% !important;
    left: -50% !important;
    width: 200% !important;
    height: 200% !important;
    background: 
        radial-gradient(circle at 20% 80%, rgba(124, 92, 252, 0.1) 0%, transparent 40%),
        radial-gradient(circle at 80% 20%, rgba(52, 211, 255, 0.1) 0%, transparent 40%) !important;
    animation: heroGlow 15s ease-in-out infinite !important;
    pointer-events: none !important;
}

@keyframes heroGlow {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    33% { transform: translate(2%, 2%) rotate(1deg); }
    66% { transform: translate(-1%, 1%) rotate(-1deg); }
}

.hero-title {
    font-size: 3.5rem !important;
    font-weight: 800 !important;
    background: var(--primary-gradient) !important;
    -webkit-background-clip: text !important;
    -webkit-text-fill-color: transparent !important;
    background-clip: text !important;
    margin-bottom: 1rem !important;
    letter-spacing: -0.02em !important;
    position: relative !important;
    z-index: 1 !important;
}

.hero-subtitle {
    font-size: 1.25rem !important;
    color: var(--text-secondary) !important;
    max-width: 600px !important;
    margin: 0 auto 2rem auto !important;
    line-height: 1.7 !important;
    position: relative !important;
    z-index: 1 !important;
}

.hero-cta {
    display: flex !important;
    gap: 1rem !important;
    justify-content: center !important;
    flex-wrap: wrap !important;
    position: relative !important;
    z-index: 1 !important;
}

.hero-btn {
    padding: 1rem 2rem !important;
    border-radius: var(--radius) !important;
    font-weight: 700 !important;
    font-size: 1rem !important;
    cursor: pointer !important;
    transition: var(--transition) !important;
    border: none !important;
    box-shadow: var(--shadow-glow) !important;
    font-family: 'Inter', sans-serif !important;
    background: var(--primary-gradient) !important;
    color: #ffffff !important;
}

.hero-btn:hover {
    background: var(--primary-gradient-hover) !important;
    transform: translateY(-3px) !important;
    box-shadow: var(--shadow-glow-strong) !important;
}

.hero-btn.secondary {
    background: var(--card) !important;
    color: var(--text-primary) !important;
    border: 2px solid var(--border) !important;
}

.hero-btn.secondary:hover {
    background: var(--card-hover) !important;
    border-color: var(--primary) !important;
}

/* ===== MODE CARDS ===== */
.mode-switch {
    padding: 1.5rem !important;
    background: var(--glass-bg) !important;
    backdrop-filter: var(--glass-blur) !important;
    border-radius: var(--radius-lg) !important;
    border: 1px solid var(--glass-border) !important;
    margin-bottom: 2rem !important;
    box-shadow: var(--shadow) !important;
}

.mode-switch .gradio-radio-item {
    flex: 1 !important;
    min-width: 0 !important;
}

.mode-switch .gradio-radio-item label {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 0.75rem !important;
    min-height: 100px !important;
    padding: 1.5rem !important;
    border-radius: var(--radius) !important;
    border: 2px solid var(--border) !important;
    background: var(--card) !important;
    color: var(--text-secondary) !important;
    font-weight: 600 !important;
    font-size: 0.95rem !important;
    transition: var(--transition) !important;
    cursor: pointer !important;
    text-align: center !important;
    position: relative !important;
    overflow: hidden !important;
}

.mode-switch .gradio-radio-item label::before {
    content: '' !important;
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    background: var(--primary-gradient) !important;
    opacity: 0 !important;
    transition: var(--transition) !important;
    z-index: 0 !important;
}

.mode-switch .gradio-radio-item label > * {
    position: relative !important;
    z-index: 1 !important;
}

.mode-switch .gradio-radio-item label:hover {
    border-color: var(--primary) !important;
    background: var(--card-hover) !important;
    transform: translateY(-4px) !important;
    box-shadow: var(--shadow-glow) !important;
    color: var(--text-primary) !important;
}

.mode-switch .gradio-radio-item input[type="radio"]:checked + label {
    border-color: var(--primary) !important;
    background: var(--primary-gradient) !important;
    color: #ffffff !important;
    transform: translateY(-4px) !important;
    box-shadow: var(--shadow-glow-strong) !important;
}

.mode-switch .gradio-radio-item input[type="radio"]:checked + label::before {
    opacity: 1 !important;
}

.mode-switch .gradio-radio-item input[type="radio"] {
    display: none !important;
}

/* ===== BUTTON STYLES ===== */
button {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 0.5rem !important;
    padding: 0.875rem 1.75rem !important;
    border-radius: var(--radius) !important;
    font-weight: 600 !important;
    font-size: 1rem !important;
    line-height: 1.5 !important;
    cursor: pointer !important;
    transition: var(--transition) !important;
    border: none !important;
    box-shadow: var(--shadow-sm) !important;
    min-width: 140px !important;
    text-align: center !important;
    font-family: 'Inter', sans-serif !important;
}

/* Primary Button */
button.variant-primary {
    background: var(--primary-gradient) !important;
    color: #ffffff !important;
    font-weight: 700 !important;
    border-radius: var(--radius) !important;
    padding: 1rem 2rem !important;
    transition: var(--transition) !important;
    box-shadow: var(--shadow-glow) !important;
    position: relative !important;
    overflow: hidden !important;
}

button.variant-primary::before {
    content: '' !important;
    position: absolute !important;
    top: 0 !important;
    left: -100% !important;
    width: 100% !important;
    height: 100% !important;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent) !important;
    transition: var(--transition-slow) !important;
}

button.variant-primary:hover {
    background: var(--primary-gradient-hover) !important;
    transform: translateY(-3px) !important;
    box-shadow: var(--shadow-glow-strong) !important;
}

button.variant-primary:hover::before {
    left: 100% !important;
}

button.variant-primary:active {
    transform: translateY(-1px) !important;
}

/* Secondary Button */
button.variant-secondary {
    background: var(--card) !important;
    color: var(--text-primary) !important;
    border: 2px solid var(--border) !important;
    font-weight: 600 !important;
    transition: var(--transition) !important;
}

button.variant-secondary:hover {
    background: var(--card-hover) !important;
    border-color: var(--primary) !important;
    transform: translateY(-2px) !important;
    box-shadow: var(--shadow-glow) !important;
}

button.variant-secondary:active {
    transform: translateY(0) !important;
}

/* Success Button */
button.variant-success {
    background: var(--success) !important;
    color: #ffffff !important;
    border-color: var(--success) !important;
    transition: var(--transition) !important;
}

button.variant-success:hover {
    background: var(--success-dark) !important;
    border-color: var(--success-dark) !important;
    transform: translateY(-2px) !important;
    box-shadow: 0 8px 24px rgba(0, 208, 132, 0.3) !important;
}

/* Button States */
button:disabled {
    opacity: 0.5 !important;
    cursor: not-allowed !important;
    transform: none !important;
}

button:active {
    transform: translateY(0) !important;
}

/* ===== FORM ELEMENTS ===== */
input, textarea, select {
    width: 100% !important;
    padding: 1rem 1.25rem !important;
    border: 2px solid var(--border) !important;
    border-radius: var(--radius) !important;
    background: var(--card) !important;
    color: var(--text-primary) !important;
    font-size: 1rem !important;
    line-height: 1.5 !important;
    transition: var(--transition) !important;
    box-shadow: var(--shadow-sm) !important;
    margin-bottom: 1rem !important;
    font-family: 'Inter', sans-serif !important;
}

input:hover, textarea:hover, select:hover {
    border-color: var(--border-light) !important;
    box-shadow: var(--shadow) !important;
}

input:focus, textarea:focus, select:focus {
    outline: none !important;
    border-color: var(--primary) !important;
    box-shadow: 0 0 0 4px rgba(124, 92, 252, 0.15), var(--shadow-glow) !important;
    background: var(--card-hover) !important;
}

/* Labels */
label {
    display: block !important;
    margin-bottom: 0.625rem !important;
    font-weight: 600 !important;
    color: var(--text-primary) !important;
    font-size: 0.9375rem !important;
}

/* Textarea */
textarea {
    min-height: 120px !important;
    resize: vertical !important;
    line-height: 1.6 !important;
}

/* Select Dropdown */
select {
    appearance: none !important;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%237C5CFC'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E") !important;
    background-repeat: no-repeat !important;
    background-position: right 1rem center !important;
    background-size: 1.25rem !important;
    padding-right: 3rem !important;
}

/* Checkboxes and Radios */
input[type='radio'], input[type='checkbox'] {
    width: auto !important;
    margin-right: 0.5rem !important;
    transform: scale(1.2) !important;
    accent-color: var(--primary) !important;
}

/* ===== CARDS & CONTAINERS ===== */
.card {
    background: var(--card) !important;
    border-radius: var(--radius-lg) !important;
    padding: 2rem !important;
    box-shadow: var(--shadow) !important;
    margin-bottom: 1.5rem !important;
    border: 1px solid var(--border) !important;
    transition: var(--transition) !important;
    position: relative !important;
    overflow: hidden !important;
}

.card::before {
    content: '' !important;
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    height: 3px !important;
    background: var(--primary-gradient) !important;
    transform: scaleX(0) !important;
    transition: var(--transition) !important;
}

.card:hover {
    transform: translateY(-4px) !important;
    box-shadow: var(--shadow-lg) !important;
    border-color: var(--border-glow) !important;
}

.card:hover::before {
    transform: scaleX(1) !important;
}

.card-header {
    margin-bottom: 1.5rem !important;
    padding-bottom: 1rem !important;
    border-bottom: 1px solid var(--border) !important;
}

.card-title {
    font-size: 1.5rem !important;
    font-weight: 700 !important;
    margin: 0 0 0.5rem 0 !important;
    color: var(--text-primary) !important;
}

.card-body {
    padding: 0.5rem 0 !important;
}

.result-card {
    background: var(--card) !important;
    border-radius: var(--radius-lg) !important;
    padding: 2rem !important;
    box-shadow: var(--shadow) !important;
    margin: 1rem 0 !important;
    border: 1px solid var(--border) !important;
    transition: var(--transition) !important;
}

.result-card:hover {
    box-shadow: var(--shadow-lg) !important;
    border-color: var(--border-glow) !important;
    transform: translateY(-4px) !important;
}

.preview-container {
    position: relative !important;
    border-radius: var(--radius-lg) !important;
    overflow: hidden !important;
    box-shadow: var(--shadow) !important;
    background: var(--card) !important;
    border: 1px solid var(--border) !important;
    transition: var(--transition) !important;
}

.preview-container:hover {
    transform: translateY(-4px) !important;
    box-shadow: var(--shadow-lg) !important;
    border-color: var(--border-glow) !important;
}

.download-btn {
    display: inline-flex !important;
    align-items: center !important;
    gap: 0.5rem !important;
    background: var(--primary-gradient) !important;
    color: #ffffff !important;
    padding: 0.75rem 1.5rem !important;
    border-radius: var(--radius) !important;
    text-decoration: none !important;
    margin: 0.25rem !important;
    font-size: 0.875rem !important;
    font-weight: 600 !important;
    transition: var(--transition) !important;
    box-shadow: var(--shadow-glow) !important;
    border: none !important;
}

.download-btn:hover {
    background: var(--primary-gradient-hover) !important;
    color: #ffffff !important;
    transform: translateY(-2px) !important;
    box-shadow: var(--shadow-glow-strong) !important;
}

.download-options {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 0.75rem !important;
    margin-top: 1.5rem !important;
    justify-content: center !important;
}

.feedback-emoji {
    font-size: 2rem !important;
    cursor: pointer !important;
    transition: var(--transition-bounce) !important;
    padding: 0.5rem !important;
}

.feedback-emoji:hover {
    transform: scale(1.3) !important;
}

.hidden {
    display: none !important;
}

/* ===== WORKSPACE & PANELS ===== */
.workspace {
    background: var(--glass-bg) !important;
    backdrop-filter: var(--glass-blur) !important;
    border-radius: var(--radius-lg) !important;
    border: 1px solid var(--glass-border) !important;
    padding: 2rem !important;
    box-shadow: var(--shadow) !important;
}

.panel {
    background: var(--card) !important;
    border-radius: var(--radius-md) !important;
    padding: 1.5rem !important;
    border: 1px solid var(--border) !important;
    box-shadow: var(--shadow-sm) !important;
    transition: var(--transition) !important;
}

.panel:hover {
    border-color: var(--border-light) !important;
    box-shadow: var(--shadow) !important;
}

/* ===== CAPTION SETTINGS ===== */
.caption-settings-row {
    gap: 1.5rem !important;
    margin-bottom: 1.5rem !important;
}

.caption-settings-row > div {
    flex: 1 !important;
    min-width: 0 !important;
}

.caption-settings-row label {
    font-weight: 600 !important;
    color: var(--text-primary) !important;
    margin-bottom: 0.625rem !important;
    display: block !important;
}

/* ===== KEYWORD CHIPS ===== */
.keyword-chips {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 0.5rem !important;
    margin-bottom: 1rem !important;
    align-items: center !important;
}

.chip-label {
    font-size: 0.875rem !important;
    font-weight: 600 !important;
    color: var(--text-secondary) !important;
    margin-right: 0.5rem !important;
}

.chip {
    padding: 0.5rem 1rem !important;
    border-radius: var(--radius-full) !important;
    background: var(--card) !important;
    border: 1px solid var(--border) !important;
    color: var(--text-secondary) !important;
    font-size: 0.875rem !important;
    font-weight: 500 !important;
    cursor: pointer !important;
    transition: var(--transition) !important;
    font-family: 'Inter', sans-serif !important;
}

.chip:hover {
    background: var(--primary-gradient) !important;
    color: #ffffff !important;
    border-color: transparent !important;
    transform: translateY(-2px) !important;
    box-shadow: var(--shadow-glow) !important;
}

/* ===== GENERATED CAPTION ===== */
.generated-caption {
    background: var(--card) !important;
    border-left: 4px solid var(--primary) !important;
    padding: 1.5rem !important;
    border-radius: var(--radius) !important;
    line-height: 1.8 !important;
    color: var(--text-primary) !important;
    box-shadow: var(--shadow-sm) !important;
}

/* ===== MARKDOWN STYLES ===== */
.gradio-container .prose h1,
.gradio-container .prose h2,
.gradio-container .prose h3 {
    color: var(--text-primary) !important;
    font-weight: 700 !important;
}

.gradio-container .prose p,
.gradio-container .prose li {
    color: var(--text-secondary) !important;
}

.gradio-container .prose strong {
    color: var(--text-primary) !important;
}

/* ===== IMAGE COMPONENTS ===== */
.result-image {
    border-radius: var(--radius-lg) !important;
    box-shadow: var(--shadow) !important;
    border: 2px solid var(--border) !important;
    transition: var(--transition) !important;
}

.result-image:hover {
    border-color: var(--border-glow) !important;
    box-shadow: var(--shadow-lg) !important;
}

/* ===== PREMIUM UPLOAD COMPONENT ===== */
.premium-upload {
    border: 2px dashed var(--border-light) !important;
    border-radius: var(--radius-lg) !important;
    padding: 2rem !important;
    background: var(--card) !important;
    transition: var(--transition) !important;
    position: relative !important;
}

.premium-upload:hover {
    border-color: var(--primary) !important;
    background: var(--card-hover) !important;
    box-shadow: var(--shadow-glow) !important;
}

.premium-upload::before {
    content: '📷' !important;
    font-size: 3rem !important;
    display: block !important;
    text-align: center !important;
    margin-bottom: 1rem !important;
    opacity: 0.5 !important;
}

.premium-upload::after {
    content: 'Drag & drop or click to upload' !important;
    display: block !important;
    text-align: center !important;
    color: var(--text-muted) !important;
    font-size: 0.875rem !important;
}

/* ===== RESPONSIVE DESIGN ===== */
@media (max-width: 768px) {
    .hero-title {
        font-size: 2.5rem !important;
    }
    
    .hero-subtitle {
        font-size: 1rem !important;
    }
    
    .mode-switch .gradio-radio-item label {
        min-height: 80px !important;
        padding: 1rem !important;
        font-size: 0.875rem !important;
    }
    
    .workspace {
        padding: 1.5rem !important;
    }
    
    .card {
        padding: 1.5rem !important;
    }
}

@media (max-width: 480px) {
    .hero-title {
        font-size: 2rem !important;
    }
    
    .hero-cta {
        flex-direction: column !important;
    }
    
    .hero-cta button {
        width: 100% !important;
    }
    
    .mode-switch {
        padding: 1rem !important;
    }
    
    .mode-switch .gradio-radio-item {
        min-width: 100% !important;
    }
}

/* ===== ANIMATIONS ===== */
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}

@keyframes slideIn {
    from { opacity: 0; transform: translateX(-20px); }
    to { opacity: 1; transform: translateX(0); }
}

@keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}

.animate-fade-in {
    animation: fadeIn 0.4s ease-out !important;
}

.animate-slide-in {
    animation: slideIn 0.4s ease-out !important;
}

.animate-pulse {
    animation: pulse 2s ease-in-out infinite !important;
}

/* ===== SCROLLBAR ===== */
::-webkit-scrollbar {
    width: 10px !important;
    height: 10px !important;
}

::-webkit-scrollbar-track {
    background: var(--surface) !important;
    border-radius: var(--radius) !important;
}

::-webkit-scrollbar-thumb {
    background: var(--border-light) !important;
    border-radius: var(--radius) !important;
}

::-webkit-scrollbar-thumb:hover {
    background: var(--border-glow) !important;
}

/* Responsive Helpers */
@media (max-width: 768px) {
    .row {
        flex-direction: column !important;
    }
    
    .col {
        width: 100% !important;
        margin-bottom: 1.5rem !important;
    }
}

/* ===== TYPOGRAPHY ===== */
h1, h2, h3, h4, h5, h6 {
    color: var(--text) !important;
    font-weight: 700 !important;
    margin: 0 0 1.5rem 0 !important;
    line-height: 1.2 !important;
    letter-spacing: -0.025em !important;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
}

h1 { 
    font-size: 2.25rem !important;
    font-weight: 800 !important;
    margin-bottom: 1.5rem !important;
}

h2 { 
    font-size: 1.75rem !important;
    margin-bottom: 1.25rem !important;
    padding-bottom: 0.75rem;
    border-bottom: 2px solid var(--border);
    background: linear-gradient(to right, var(--primary), var(--secondary)) !important;
    -webkit-background-clip: text !important;
    -webkit-text-fill-color: transparent !important;
    background-clip: text !important;
}

h3 { 
    font-size: 1.5rem !important;
    margin-bottom: 1rem !important;
    color: var(--text-secondary) !important;
    font-weight: 700 !important;
}

h4 { 
    font-size: 1.25rem !important;
    margin-bottom: 0.75rem !important;
    color: var(--text-light) !important;
    font-weight: 600 !important;
}

p {
    margin: 0 0 1rem 0 !important;
    line-height: 1.7 !important;
    color: var(--text) !important;
}

a {
    color: var(--primary) !important;
    text-decoration: none !important;
    transition: var(--transition) !important;
    font-weight: 500 !important;
    position: relative !important;
}

a::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--primary-gradient);
    transition: var(--transition);
}

a:hover {
    color: var(--primary-dark) !important;
}

a:hover::after {
    width: 100%;
}

/* Code and Pre */
code, pre {
    font-family: 'Fira Code', 'Courier New', monospace !important;
    background: var(--primary-lighter) !important;
    padding: 0.2rem 0.4rem !important;
    border-radius: var(--radius-sm) !important;
    font-size: 0.9em !important;
    color: var(--primary-dark) !important;
    border: 1px solid var(--border) !important;
}

pre {
    padding: 1.25rem !important;
    overflow-x: auto !important;
    margin: 1rem 0 !important;
    border-radius: var(--radius) !important;
    border: 1px solid var(--border-dark) !important;
    background: var(--surface-elevated) !important;
    box-shadow: var(--shadow-sm) !important;
}
"""

# Premium dark AI SaaS override CSS
custom_css = """
:root {
    --app-bg: #0B1120;
    --app-bg-secondary: #111827;
    --card-bg: #1A2234;
    --card-bg-elevated: #202B42;
    --border: #2D3B55;
    --border-strong: #374151;
    --text: #F8FAFC;
    --text-secondary: #94A3B8;
    --text-muted: #64748B;
    --primary: #6366F1;
    --primary-hover: #4F46E5;
    --primary-glow: rgba(99, 102, 241, 0.35);
    --success: #10B981;
    --warning: #F59E0B;
    --danger: #EF4444;
    --radius: 16px;
    --shadow-card: 0 10px 30px rgba(0, 0, 0, 0.25);
    --shadow-card-hover: 0 20px 40px rgba(0, 0, 0, 0.35);
    --transition: all 0.25s ease;
}

html, body,
.gradio-app,
#root,
.app,
.main,
.gradio-container,
.gradio-container .main {
    background:
        radial-gradient(circle at top left, rgba(99, 102, 241, 0.16), transparent 26%),
        radial-gradient(circle at top right, rgba(99, 102, 241, 0.08), transparent 30%),
        linear-gradient(180deg, #0B1120 0%, #0F172A 100%) !important;
    color: var(--text) !important;
    font-family: Inter, Poppins, 'Segoe UI', sans-serif !important;
}

.gradio-container {
    min-height: 100vh !important;
    background: transparent !important;
    color: var(--text) !important;
    font-family: Inter, Poppins, 'Segoe UI', sans-serif !important;
    padding: 28px 24px 40px !important;
    --body-text-color: var(--text) !important;
    --body-line-height: 1.7 !important;
    animation: app-fade-in 0.45s ease both;
}

.gradio-container::before {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    background:
        linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
    background-size: 72px 72px;
    opacity: 0.35;
    mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.55), transparent 85%);
}

#component-0,
.gradio-container {
    max-width: 1440px !important;
    margin: 0 auto !important;
}

.gradio-container h1,
.gradio-container h2,
.gradio-container h3,
.gradio-container h4,
.gradio-container h5,
.gradio-container h6,
.gradio-container .markdown h1,
.gradio-container .markdown h2,
.gradio-container .markdown h3,
.gradio-container .markdown h4 {
    color: var(--text) !important;
    font-weight: 700 !important;
    letter-spacing: -0.02em !important;
}

.gradio-container p,
.gradio-container span,
.gradio-container label,
.gradio-container li,
.gradio-container .markdown {
    color: var(--text-secondary) !important;
}

.gradio-header {
    display: none !important;
}

.gradio-container .gr-box,
.gradio-container .gr-panel,
.gradio-container .gr-group,
.gradio-container .gr-form,
.gradio-container .block,
.gradio-container .panel,
.gradio-container .group,
.preview-container,
.generated-caption,
.feedback-board,
.download-section,
.premium-upload {
    background: var(--card-bg) !important;
    border: 1px solid var(--border) !important;
    border-radius: var(--radius) !important;
    box-shadow: var(--shadow-card) !important;
    transition: var(--transition) !important;
}

.gradio-container .gr-box:hover,
.gradio-container .gr-panel:hover,
.gradio-container .gr-group:hover,
.gradio-container .block:hover,
.gradio-container .panel:hover,
.gradio-container .group:hover,
.preview-container:hover,
.generated-caption:hover,
.feedback-board:hover,
.download-section:hover,
.premium-upload:hover {
    transform: translateY(-3px) !important;
    box-shadow: var(--shadow-card-hover) !important;
    border-color: rgba(99, 102, 241, 0.45) !important;
}

.gradio-container .gr-box,
.gradio-container .gr-panel,
.gradio-container .gr-group,
.gradio-container .block,
.gradio-container .panel,
.gradio-container .group {
    overflow: hidden !important;
}

.gradio-container .gr-box > .wrap,
.gradio-container .gr-panel > .wrap,
.gradio-container .gr-group > .wrap,
.gradio-container .block > .wrap,
.gradio-container .panel > .wrap,
.gradio-container .group > .wrap {
    padding: 20px !important;
}

.mode-switch .gradio-radio-item,
.feedback-radio .gradio-radio-item {
    flex: 1 1 auto !important;
}

.mode-switch {
    padding: 1rem !important;
    background: var(--card-bg-elevated) !important;
    border-radius: var(--radius) !important;
    border: 2px solid var(--border) !important;
    margin-bottom: 1.5rem !important;
}

.mode-switch .gradio-radio-item label,
.feedback-radio .gradio-radio-item label {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    min-height: 52px !important;
    padding: 14px 16px !important;
    border-radius: 12px !important;
    border: 2px solid var(--border) !important;
    background: var(--card-bg) !important;
    color: var(--text-secondary) !important;
    font-weight: 700 !important;
    font-size: 0.95rem !important;
    transition: var(--transition) !important;
    cursor: pointer !important;
}

.mode-switch [role="radio"],
.mode-switch [aria-checked],
.mode-switch button,
.mode-switch label,
.feedback-radio [role="radio"],
.feedback-radio [aria-checked],
.feedback-radio button,
.feedback-radio label {
    background: var(--card-bg-elevated) !important;
    color: var(--text-secondary) !important;
    border: 1px solid var(--border) !important;
    border-radius: 999px !important;
    box-shadow: none !important;
}

.mode-switch .gradio-radio-item input[type="radio"]:checked + label,
.feedback-radio .gradio-radio-item input[type="radio"]:checked + label {
    background: rgba(99, 102, 241, 0.18) !important;
    color: var(--text) !important;
    border-color: var(--primary) !important;
    box-shadow: 0 0 0 1px rgba(99, 102, 241, 0.3) inset, 0 0 20px rgba(99, 102, 241, 0.15) !important;
}

.mode-switch [aria-checked="true"],
.feedback-radio [aria-checked="true"],
.mode-switch input:checked + label,
.feedback-radio input:checked + label {
    background: rgba(99, 102, 241, 0.18) !important;
    color: var(--text) !important;
    border-color: var(--primary) !important;
}

.mode-switch .gradio-radio-item label:hover,
.feedback-radio .gradio-radio-item label:hover {
    transform: translateY(-1px) scale(1.01) !important;
    border-color: rgba(99, 102, 241, 0.55) !important;
    box-shadow: 0 0 30px rgba(99, 102, 241, 0.18) !important;
}

button,
.gradio-container button,
.gradio-container .gr-button {
    border-radius: 14px !important;
    border: 1px solid transparent !important;
    font-weight: 700 !important;
    letter-spacing: 0.01em !important;
    transition: var(--transition) !important;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18) !important;
}

button.variant-primary,
.gradio-container .gr-button-primary {
    background: var(--primary) !important;
    color: white !important;
    border-color: rgba(255, 255, 255, 0.06) !important;
}

button.variant-primary:hover,
.gradio-container .gr-button-primary:hover {
    background: var(--primary-hover) !important;
    transform: translateY(-2px) !important;
    box-shadow: 0 0 25px rgba(99, 102, 241, 0.45), 0 16px 32px rgba(0, 0, 0, 0.28) !important;
}

button.variant-secondary,
.gradio-container .gr-button-secondary {
    background: var(--card-bg-elevated) !important;
    color: var(--text) !important;
    border-color: var(--border) !important;
}

button.variant-secondary:hover,
.gradio-container .gr-button-secondary:hover {
    border-color: rgba(99, 102, 241, 0.55) !important;
    transform: translateY(-2px) !important;
    box-shadow: 0 0 25px rgba(99, 102, 241, 0.18), 0 16px 28px rgba(0, 0, 0, 0.28) !important;
}

input,
textarea,
select,
.gradio-container input,
.gradio-container textarea,
.gradio-container select {
    background: var(--app-bg-secondary) !important;
    color: var(--text) !important;
    border: 1px solid var(--border) !important;
    border-radius: 14px !important;
    transition: var(--transition) !important;
    box-shadow: none !important;
}

input::placeholder,
textarea::placeholder {
    color: var(--text-muted) !important;
}

input:focus,
textarea:focus,
select:focus,
.gradio-container input:focus,
.gradio-container textarea:focus,
.gradio-container select:focus {
    outline: none !important;
    border-color: var(--primary) !important;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.25) !important;
}

.premium-upload {
    background: #111827 !important;
    border: 2px dashed var(--border-strong) !important;
    border-radius: 18px !important;
}

.premium-upload:hover {
    border-color: var(--primary) !important;
    box-shadow: var(--shadow-glow) !important;
}

.premium-upload svg,
.premium-upload img {
    transition: transform 0.25s ease, filter 0.25s ease !important;
}

.premium-upload:hover svg,
.premium-upload:hover img {
    transform: translateY(-2px) scale(1.02) !important;
    filter: drop-shadow(0 0 14px rgba(99, 102, 241, 0.35)) !important;
}

.generated-caption {
    border-left: 4px solid var(--primary) !important;
    padding: 24px !important;
    line-height: 1.8 !important;
}

.caption-settings-row {
    gap: 1.5rem !important;
    margin-bottom: 1rem !important;
}

.caption-settings-row > div {
    flex: 1 !important;
    min-width: 0 !important;
}

.caption-settings-row label {
    font-weight: 600 !important;
    color: var(--text) !important;
    margin-bottom: 0.5rem !important;
    display: block !important;
}

.generated-caption textarea,
.generated-caption input {
    background: transparent !important;
    border: 0 !important;
    box-shadow: none !important;
    color: var(--text) !important;
    line-height: 1.8 !important;
}

.generated-caption span,
.generated-caption code,
.generated-caption .hashtag {
    color: #818CF8 !important;
}

.preview-container,
.download-section {
    background: linear-gradient(180deg, rgba(26, 34, 52, 0.96), rgba(17, 24, 39, 0.96)) !important;
}

.download-section {
    border-left: 4px solid var(--primary) !important;
    padding: 18px !important;
}

.download-options {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 10px !important;
    margin-top: 12px !important;
}

.download-btn {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 12px 16px !important;
    border-radius: 999px !important;
    background: rgba(99, 102, 241, 0.16) !important;
    color: var(--text) !important;
    border: 1px solid rgba(99, 102, 241, 0.35) !important;
    font-size: 0.875rem !important;
    font-weight: 600 !important;
    transition: var(--transition) !important;
    text-decoration: none !important;
}

.download-btn:hover {
    background: rgba(99, 102, 241, 0.28) !important;
    transform: translateY(-2px) !important;
    box-shadow: var(--shadow-glow) !important;
}

.feedback-board,
.feedback-item {
    background: var(--card-bg) !important;
}

.feedback-board {
    padding: 22px !important;
}

.feedback-item {
    border-left: 4px solid var(--primary) !important;
    padding: 16px !important;
}

.feedback-meta {
    color: var(--text-muted) !important;
    font-size: 0.8rem !important;
}

.feedback-body {
    color: var(--text-secondary) !important;
    line-height: 1.8 !important;
}

code, pre {
    font-family: 'IBM Plex Mono', 'Cascadia Mono', Consolas, monospace !important;
    background: rgba(17, 24, 39, 0.95) !important;
    color: var(--text) !important;
    border: 1px solid var(--border) !important;
    border-radius: 12px !important;
}

pre {
    padding: 18px !important;
    overflow-x: auto !important;
    box-shadow: var(--shadow-card) !important;
}

::-webkit-scrollbar {
    width: 10px;
    height: 10px;
}

::-webkit-scrollbar-track {
    background: #0F172A;
}

::-webkit-scrollbar-thumb {
    background: #334155;
    border-radius: 999px;
    border: 2px solid #0F172A;
}

::-webkit-scrollbar-thumb:hover {
    background: #475569;
}

::selection {
    background: rgba(99, 102, 241, 0.35);
    color: white;
}

*:focus-visible {
    outline: 2px solid rgba(99, 102, 241, 0.75);
    outline-offset: 2px;
}

@keyframes app-fade-in {
    from {
        opacity: 0;
        transform: translateY(12px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@media (max-width: 768px) {
    .gradio-container {
        padding: 18px 14px 30px !important;
    }

    .mode-switch .gradio-radio-item,
    .feedback-radio .gradio-radio-item {
        flex: 1 1 100% !important;
    }

    button,
    .gradio-container .gr-button,
    .download-btn {
        width: 100% !important;
    }
}
"""

app_theme = gr.themes.Base(
    primary_hue=gr.themes.colors.indigo,
    secondary_hue=gr.themes.colors.indigo,
    neutral_hue=gr.themes.colors.slate,
    radius_size="lg",
    spacing_size="md",
    font=(
        gr.themes.GoogleFont("Inter"),
        gr.themes.GoogleFont("Poppins"),
    ),
    font_mono=(
        gr.themes.GoogleFont("IBM Plex Mono"),
    ),
)

def resize_image(image: Image.Image, size: Tuple[int, int]) -> Image.Image:
    """Resize image to specified dimensions while maintaining aspect ratio."""
    return ImageOps.contain(image, size, Image.Resampling.LANCZOS)

def get_image_download_links(image: Image.Image, filename: str = "social_post") -> str:
    """Generate download links for different image sizes and formats."""
    if not image:
        return ""
        
    # Define sizes (width, height)
    sizes = {
        "Instagram Post": (1080, 1080),
        "Instagram Story": (1080, 1920),
        "Twitter Post": (1200, 675),
        "Pinterest Pin": (1000, 1500),
        "Facebook Post": (1200, 630),
        "LinkedIn Post": (1200, 627)
    }
    
    formats = ["PNG", "JPEG"]
    
    html = '<div class="download-options">'
    
    for size_name, dimensions in sizes.items():
        resized_img = resize_image(image, dimensions)
        for fmt in formats:
            # Create a copy to avoid modifying the original
            img_copy = resized_img.copy()
            buffered = io.BytesIO()
            
            # Save in the appropriate format
            if fmt == "JPEG":
                # Convert to RGB if needed (JPEG doesn't support transparency)
                if img_copy.mode in ('RGBA', 'LA'):
                    background = Image.new('RGB', img_copy.size, (255, 255, 255))
                    background.paste(img_copy, mask=img_copy.split()[-1])
                    img_copy = background
                img_copy.save(buffered, format=fmt, quality=95)
                ext = "jpg"
            else:
                img_copy.save(buffered, format=fmt)
                ext = fmt.lower()
                
            # Create data URL
            img_str = base64.b64encode(buffered.getvalue()).decode()
            data_url = f"data:image/{ext};base64,{img_str}"
            
            # Create download link
            download_name = f"{filename}_{size_name.lower().replace(' ', '_')}.{ext}"
            html += f'''
            <a href="{data_url}" 
               download="{download_name}" 
               class="download-btn"
               title="Download {size_name} ({fmt})">
                {size_name} ({fmt})
            </a>
            '''
    
    html += '</div>'
    return html

# Load .env (if present) and then read from environment
load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise RuntimeError("GEMINI_API_KEY is not set. Please set it in your environment before running.")

genai.configure(api_key=GEMINI_API_KEY)

# Ensure the symbol exists even under odd import/reload scenarios
if 'gemini_model' not in globals():
    gemini_model = None

def _pick_model():
    # Prefer 1.5 family models known to support generateContent
    candidates = [
        "gemini-1.5-flash",
        "gemini-1.5-flash-8b",
        "gemini-1.5-pro",
    ]
    last_err = None
    for name in candidates:
        try:
            m = genai.GenerativeModel(name)
            # quick ping
            _ = m.generate_content("ping")
            print(f"Using model: {name}")
            return m
        except Exception as e:
            last_err = e
            continue

    # Fallback: query available models and pick a supported one dynamically
    try:
        models = list(getattr(genai, "list_models")())
        # Model names may be returned as 'models/<name>'
        def normalize(n: str) -> str:
            return n.split("/", 1)[1] if n.startswith("models/") else n

        # Prefer 1.5 models that support generateContent
        for md in models:
            methods = getattr(md, "supported_generation_methods", []) or []
            if "generateContent" in methods:
                name = normalize(getattr(md, "name", ""))
                if name.startswith("gemini-1.5-"):
                    try:
                        m = genai.GenerativeModel(name)
                        _ = m.generate_content("ping")
                        print(f"Using model (fallback): {name}")
                        return m
                    except Exception as e:
                        last_err = e
                        continue

        # Final fallback: any model that supports generateContent
        for md in models:
            methods = getattr(md, "supported_generation_methods", []) or []
            if "generateContent" in methods:
                name = normalize(getattr(md, "name", ""))
                try:
                    m = genai.GenerativeModel(name)
                    _ = m.generate_content("ping")
                    print(f"Using model (final fallback): {name}")
                    return m
                except Exception as e:
                    last_err = e
                    continue
    except Exception as e:
        last_err = e

    raise RuntimeError(f"No available Gemini model from candidates or list_models. Last error: {last_err}")

try:
    gemini_model = _pick_model()
    print("Gemini model initialized successfully.")
except Exception as e:
    print(f"Error initializing Gemini: {e}")


def _length_instruction(length_pref: str) -> str:
    lp = (length_pref or "").lower()
    if lp.startswith("short"):
        return "Aim for 0–50 characters (short)."
    if lp.startswith("medium"):
        return "Aim for 50–120 characters (medium)."
    if lp.startswith("long"):
        return "Aim for 120+ characters (long)."
    return "Prefer concise, scroll-stopping copy."


def generate_social_media_post(keywords, tone, platform, hashtag_count, length_pref):
    # Access and set via globals to avoid NameError under threaded contexts
    gm = globals().get('gemini_model', None)
    if gm is None:
        try:
            gm = _pick_model()
            globals()['gemini_model'] = gm
        except Exception as e:
            return f"Model initialization failed: {e}"
    # Basic validation
    if not keywords:
        return "Please enter some keywords."

    prompt = (
        f"Generate a {tone} social media caption for {platform} with keywords: {keywords}. "
        f"{_length_instruction(length_pref)} "
        f"Include exactly {hashtag_count} hashtags and a few emojis. Format as Caption, Hashtags, Emojis."
    )

    # Server-side diagnostics (visible in terminal)
    try:
        print("Calling Gemini with:", {
            "tone": tone,
            "platform": platform,
            "hashtag_count": hashtag_count,
            "keywords_len": len(keywords or "")
        })
    except Exception:
        pass

    try:
        last_err = None
        for _ in range(2):
            try:
                response = gm.generate_content(prompt)
                # Handle different response shapes defensively
                if hasattr(response, "text") and response.text:
                    return response.text
                # Fallback: try to extract from candidates
                try:
                    cands = getattr(response, "candidates", []) or []
                    parts = []
                    for c in cands:
                        content = getattr(c, "content", None)
                        if content and hasattr(content, "parts"):
                            for p in content.parts:
                                if hasattr(p, "text") and p.text:
                                    parts.append(p.text)
                    if parts:
                        return "\n".join(parts)
                except Exception:
                    pass
                # If still nothing, return a friendly message
                return "The model returned an empty response. Please try different inputs or try again."
            except Exception as e:
                last_err = e
                time.sleep(2)
        return f"Failed to generate content after retries. Error: {last_err}"
    except Exception as e:
        return f"Unexpected error: {e}"


def _create_synthetic_image(text: str, size=(768, 768)) -> Image.Image:
    img = Image.new("RGB", size, (245, 245, 245))
    draw = ImageDraw.Draw(img)
    try:
        font = ImageFont.truetype("arial.ttf", 22)
    except Exception:
        font = ImageFont.load_default()
    margin = 24
    y = margin
    max_w = size[0] - margin * 2
    for line in _wrap_text(draw, text, font, max_w):
        draw.text((margin, y), line, font=font, fill=(20, 20, 20))
        y += 28
        if y > size[1] - margin:
            break
    return img

def _wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.ImageFont, max_w: int):
    words = (text or "").split()
    line = []
    for w in words:
        test = " ".join(line + [w])
        if draw.textlength(test, font=font) <= max_w:
            line.append(w)
        else:
            if line:
                yield " ".join(line)
            line = [w]
    if line:
        yield " ".join(line)

def caption_from_image(image: Optional[Image.Image], description: str, tone: str, platform: str, hashtag_count: str, length_pref: str) -> str:
    gm = globals().get('gemini_model', None)
    if gm is None:
        try:
            gm = _pick_model()
            globals()['gemini_model'] = gm
        except Exception as e:
            return f"Model initialization failed: {e}"
    if image is None:
        return "Please upload an image."
    prompt = (
        f"You are a social media assistant. Using the provided image and hints, write a {tone} caption for {platform}. "
        f"{_length_instruction(length_pref)} "
        f"Include exactly {hashtag_count} hashtags and a few emojis. If a short description is given, incorporate it."
    )
    try:
        buf = io.BytesIO()
        image.save(buf, format="PNG")
        img_part = {"mime_type": "image/png", "data": buf.getvalue()}
        parts = [prompt]
        if description:
            parts.append(f"Description: {description}")
        parts.append(img_part)
        r = gm.generate_content(parts)
        if getattr(r, "text", None):
            return r.text
        return "No caption produced. Try another image."
    except Exception as e:
        return f"Failed to generate caption: {e}"

def image_from_caption(caption: str) -> Tuple[Image.Image, str]:
    """Generate an image from a caption and return both the image and download links."""
    if not caption:
        img = _create_synthetic_image("No caption provided")
        return img, ""
    try:
        img = _create_synthetic_image(caption)
        download_links = get_image_download_links(img, "generated_image")
        return img, download_links
    except Exception as e:
        print(f"Error generating image: {e}")
        img = _create_synthetic_image("Error generating image")
        return img, ""

def both_from_keywords(keywords: str, tone: str, platform: str, hashtag_count: str, length_pref: str) -> Tuple[str, Image.Image, str]:
    """Generate both caption and image from keywords, returning caption, image, and download links."""
    cap = generate_social_media_post(keywords, tone, platform, hashtag_count, length_pref)
    img, download_links = image_from_caption(cap)
    return cap, img, download_links


def submit_feedback(feeling: str, context: str = "") -> str:
    """
    Save user feedback to a JSON file.
    
    Args:
        feeling: User's sentiment/feeling about the app
        context: Additional context or comments from the user
        
    Returns:
        str: Confirmation message
    """
    from utils import save_feedback
    
    feedback_data = {
        "feeling": feeling,
        "context": context,
        "source": "feedback_form"
    }
    
    try:
        save_feedback(feedback_data)
        return "Thank you for your feedback! It has been recorded."
    except Exception as e:
        print(f"Error saving feedback: {e}")
        return "There was an error saving your feedback. Please try again later."


def view_feedback():
    """Display all feedback entries in a formatted HTML block with enhanced error handling."""
    from utils import get_all_feedback
    
    try:
        # Get feedback entries
        feedback_entries = get_all_feedback()
        print(f"Retrieved {len(feedback_entries) if feedback_entries else 0} feedback entries")
        
        if not feedback_entries:
            return """
            <div class='feedback-board' style='padding: 24px; text-align: center;'>
                <div style='font-size: 1.05rem; color: #f8fafc; font-weight: 700; margin-bottom: 8px;'>No feedback entries yet</div>
                <div style='color: #94a3b8;'>Be the first to leave feedback and help shape the experience.</div>
            </div>
            """
        
        # Sort feedback by timestamp (newest first)
        try:
            feedback_entries.sort(key=lambda x: x.get('timestamp', ''), reverse=True)
        except Exception as sort_error:
            print(f"Error sorting feedback: {sort_error}")
        
        # Start building the HTML
        html = """
        <div class='feedback-board' style='font-family: Inter, Poppins, Segoe UI, sans-serif; max-width: 880px; margin: 0 auto; padding: 24px;'>
            <div style='display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 18px;'>
                <h2 style='margin: 0; color: #f8fafc; font-weight: 700;'>
                    <span style='vertical-align: middle; margin-right: 10px;'>📝</span>
                    User Feedback
                </h2>
                <span style='font-size: 0.8rem; color: #94a3b8; background: rgba(255,255,255,0.04); border: 1px solid #2d3b55; padding: 8px 12px; border-radius: 999px;'>{total_entries} entries</span>
            </div>
        """.format(total_entries=len(feedback_entries))
        
        # Add each feedback entry
        for entry in feedback_entries:
            timestamp = entry.get('timestamp', 'No timestamp')
            feeling = entry.get('feeling', 'No rating')
            context = entry.get('context', 'No additional context')
            
            # Clean up the feeling emoji
            if isinstance(feeling, str) and ' ' in feeling:
                feeling = feeling.split(' ')[0]  # Get just the emoji if it's in format "😊 Happy"
            
            # Determine color based on feeling
            feeling_color = {
                '😡': '#ef4444',
                '😞': '#f59e0b',
                '🙂': '#6366f1',
                '😊': '#10b981',
                '❤️': '#8b5cf6',
            }.get(str(feeling).strip(), '#64748b')
            
            html += f"""
            <div class='feedback-item' style='margin-bottom: 16px; border-left-color: {feeling_color};'>
                <div style='display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 10px;'>
                    <span style='font-size: 1.4rem;'>{feeling}</span>
                    <span class='feedback-meta'>{timestamp}</span>
                </div>
                
                <div class='feedback-body' style='white-space: pre-wrap;'>
                    {context if context else '<span style="color: #64748b; font-style: italic;">No additional comments</span>'}
                </div>
            </div>
            """
        
        html += "</div>"  # Close main container
        return html
        
    except Exception as e:
        error_msg = str(e)
        print(f"Error in view_feedback: {error_msg}")
        import traceback
        traceback.print_exc()
        
        return f"""
        <div style='padding: 20px; background: #1a2234; border-radius: 16px; color: #f8fafc; border: 1px solid #2d3b55; border-left: 4px solid #ef4444;'>
            <strong>Error loading feedback:</strong> {error_msg}
            <div style='margin-top: 10px; font-size: 0.9rem; color: #94a3b8;'>
                Please check the console for more details.
            </div>
        </div>
        """

with gr.Blocks(title="AI Social Studio") as demo:
    with gr.Column(elem_classes=["hero-section"]):
        gr.HTML("""
        <div class="hero-content">
            <h1 class="hero-title">AI Social Studio</h1>
            <p class="hero-subtitle">Generate captions, hashtags, posters and social-ready content using AI.</p>
            <div class="hero-cta">
                <button class="hero-btn" onclick="document.querySelector('input[value=\"Keywords → Both\"]').click();">
                    🚀 Generate Both
                </button>
                <button class="hero-btn secondary" onclick="document.querySelector('input[value=\"Caption → Photo\"]').click();">
                    📝 Generate Caption
                </button>
                <button class="hero-btn secondary" onclick="document.querySelector('input[value=\"Photo → Caption\"]').click();">
                    🖼️ Generate Poster
                </button>
            </div>
        </div>
        """)

    with gr.Column():
        mode = gr.Radio(
            [
                {"label": "📷 Photo → Caption", "value": "Photo → Caption"},
                {"label": "✍️ Caption → Photo", "value": "Caption → Photo"},
                {"label": "🎯 Keywords → Both", "value": "Keywords → Both"},
                {"label": "📊 View Feedback", "value": "View Feedback"}
            ],
            value="Keywords → Both",
            label="",
            elem_classes=["mode-switch"]
        )

    with gr.Group(visible=True) as kw_group:
        with gr.Row():
            with gr.Column(scale=2):
                # Input Section
                with gr.Column(variant="panel", elem_classes=["workspace"]):
                    gr.Markdown("### 🎯 Input Parameters")
                    
                    # Keyword suggestion chips
                    gr.HTML("""
                    <div class="keyword-chips">
                        <span class="chip-label">Quick suggestions:</span>
                        <button class="chip" onclick="document.querySelector('input[placeholder*=\\'coffee\\']').value = 'Travel adventure sunset vibes';">Travel</button>
                        <button class="chip" onclick="document.querySelector('input[placeholder*=\\'coffee\\']').value = 'Fitness workout motivation';">Fitness</button>
                        <button class="chip" onclick="document.querySelector('input[placeholder*=\\'coffee\\']').value = 'Coffee morning aesthetic';">Coffee</button>
                        <button class="chip" onclick="document.querySelector('input[placeholder*=\\'coffee\\']').value = 'Startup tech innovation';">Startup</button>
                        <button class="chip" onclick="document.querySelector('input[placeholder*=\\'coffee\\']').value = 'Coding programming developer';">Coding</button>
                        <button class="chip" onclick="document.querySelector('input[placeholder*=\\'coffee\\']').value = 'Photography nature landscape';">Photography</button>
                        <button class="chip" onclick="document.querySelector('input[placeholder*=\\'coffee\\']').value = 'Marketing brand growth';">Marketing</button>
                        <button class="chip" onclick="document.querySelector('input[placeholder*=\\'coffee\\']').value = 'Food culinary delicious';">Food</button>
                    </div>
                    """)
                    
                    with gr.Row():
                        keywords_input = gr.Textbox(
                            label="Keywords", 
                            placeholder="e.g., coffee morning vibes",
                            lines=2
                        )
                    
                    with gr.Row():
                        tone_input = gr.Dropdown(
                            ["Funny", "Professional", "Motivational", "Casual", "Inspirational"], 
                            value="Casual", 
                            label="Tone"
                        )
                        platform_input = gr.Dropdown(
                            ["Instagram", "LinkedIn", "Twitter"], 
                            value="Instagram", 
                            label="Platform"
                        )
                    
                    with gr.Row():
                        hashtag_input = gr.Dropdown(
                            ["3", "5", "10"], 
                            value="5", 
                            label="Number of Hashtags"
                        )
                        length_kw = gr.Dropdown(
                            ["Short (0–50)", "Medium (50–120)", "Long (120+)"], 
                            value="Medium (50–120)", 
                            label="Caption Length"
                        )
                
                # Generate Button
                with gr.Row():
                    btn_kw = gr.Button("✨ Generate Post", variant="primary")
                    fb_kw = gr.Radio(
                        ["😡 Poor", "😕 Average", "🙂 Good", "😊 Great", "❤️ Love it"], 
                        value="🙂 Good", 
                        label="Rate this tool",
                        elem_classes=["feedback-radio"]
                    )
                
                # Caption Output
                with gr.Column(variant="panel", elem_classes=["panel"]):
                    gr.Markdown("### 📝 Generated Caption")
                    out_caption_kw = gr.Textbox(
                        label="",
                        lines=6,
                        show_label=False,
                        interactive=True,
                        elem_classes=["generated-caption"]
                    )
                
                # Transfer Button
                with gr.Row():
                    transfer_btn_kw = gr.Button("🔄 Use in Caption → Photo", variant="secondary")
                
                # Feedback Section
                with gr.Row():
                    fb_btn_kw = gr.Button("Submit Feedback", variant="secondary")
                    fb_ack_kw = gr.Markdown("", visible=False)
            
            # Right Column - Image Preview and Downloads
            with gr.Column(scale=3):
                with gr.Column(variant="panel", elem_classes=["panel preview-container"]):
                    gr.Markdown("### 🖼️ Generated Image")
                    out_image_kw = gr.Image(
                        label="", 
                        type="pil",
                        show_label=False,
                        elem_classes=["result-image"]
                    )
                
                # Download Section
                download_section_kw = gr.HTML(visible=False, elem_classes=["download-section"])
        
        # Connect the generate button
        btn_kw.click(
            fn=both_from_keywords,
            inputs=[keywords_input, tone_input, platform_input, hashtag_input, length_kw],
            outputs=[out_caption_kw, out_image_kw, download_section_kw],
        )
        
        # Show/hide download section when image is generated
        out_image_kw.change(
            fn=lambda img: gr.update(visible=img is not None),
            inputs=[out_image_kw],
            outputs=[download_section_kw],
            show_progress=False
        )
        
        # Update download links when image changes
        out_image_kw.change(
            fn=lambda img: get_image_download_links(img, "generated_post") if img else "",
            inputs=[out_image_kw],
            outputs=[download_section_kw],
            show_progress=False
        )
        
        # Handle feedback submission
        fb_btn_kw.click(
            fn=lambda f, c: (submit_feedback(f, c), gr.update(value="✅ Thanks for your feedback!", visible=True)),
            inputs=[fb_kw, out_caption_kw],
            outputs=[fb_ack_kw],
            show_progress=False
        )
        

    with gr.Group(visible=False) as cap_group:
        with gr.Row():
            with gr.Column(scale=2):
                with gr.Column(variant="panel", elem_classes=["workspace"]):
                    gr.Markdown("### ✍️ Caption / Prompt")
                    caption_in = gr.Textbox(
                        label="", 
                        placeholder="Describe the desired image",
                        lines=4,
                        show_label=False
                    )
                with gr.Row():
                    btn_cap = gr.Button("✨ Generate Image", variant="primary")
                    fb_cap = gr.Radio(["😡 Poor", "😕 Average", "🙂 Good", "😊 Great", "❤️ Love it"], 
                                   value="🙂 Good", 
                                   label="Rate this tool",
                                   elem_classes=["feedback-radio"])
            
            with gr.Column(scale=3):
                with gr.Column(variant="panel", elem_classes=["panel preview-container"]):
                    gr.Markdown("### 🖼️ Generated Image")
                    out_image_cap = gr.Image(
                        label="", 
                        type="pil",
                        show_label=False,
                        elem_classes=["result-image"]
                    )
                
                # Download section
                download_section_cap = gr.HTML(visible=False, elem_classes=["download-section"])
                
                # Feedback submission
                with gr.Row():
                    fb_btn_cap = gr.Button("Submit Feedback", variant="secondary")
                    fb_ack_cap = gr.Markdown("", visible=False)
        
        # Connect the generate button
        btn_cap.click(
            fn=image_from_caption,
            inputs=[caption_in],
            outputs=[out_image_cap, download_section_cap],
        )
        
        # Show/hide download section when image is generated
        out_image_cap.change(
            fn=lambda img: gr.update(visible=img is not None),
            inputs=[out_image_cap],
            outputs=[download_section_cap]
        )
        
        # Handle feedback submission
        fb_btn_cap.click(
            fn=lambda f, c: (submit_feedback(f, c), gr.update(value="✅ Thanks for your feedback!", visible=True)),
            inputs=[fb_cap, caption_in],
            outputs=[fb_ack_cap],
            show_progress=False
        )
        
        # Update download links when image changes
        out_image_cap.change(
            fn=lambda img: get_image_download_links(img, "generated_image") if img else "",
            inputs=[out_image_cap],
            outputs=[download_section_cap]
        )

    with gr.Group(visible=False) as img_group:
        with gr.Row():
            # Left Column - Inputs
            with gr.Column(scale=2):
                with gr.Column(variant="panel", elem_classes=["workspace"]):
                    gr.Markdown("### 📷 Upload & Describe")
                    img_in = gr.Image(
                        label="", 
                        type="pil",
                        show_label=False,
                        elem_classes=["premium-upload"]
                    )
                    desc_in = gr.Textbox(
                        label="Short Description (optional)",
                        placeholder="Add context about the image (optional)",
                        lines=2
                    )
                
                with gr.Column(variant="panel", elem_classes=["panel"]):
                    gr.Markdown("### ⚙️ Caption Settings")
                    with gr.Row(elem_classes="caption-settings-row"):
                        tone_in2 = gr.Dropdown(
                            ["Funny", "Professional", "Motivational", "Casual", "Inspirational"], 
                            value="Casual", 
                            label="Tone",
                            scale=1
                        )
                        platform_in2 = gr.Dropdown(
                            ["Instagram", "LinkedIn", "Twitter"], 
                            value="Instagram", 
                            label="Platform",
                            scale=1
                        )
                    
                    with gr.Row(elem_classes="caption-settings-row"):
                        hashtag_in2 = gr.Dropdown(
                            ["3", "5", "10"], 
                            value="5", 
                            label="Number of Hashtags",
                            scale=1
                        )
                        length_in2 = gr.Dropdown(
                            ["Short (0–50)", "Medium (50–120)", "Long (120+)"], 
                            value="Medium (50–120)", 
                            label="Caption Length",
                            scale=1
                        )
                
                with gr.Row():
                    btn_img = gr.Button("✨ Generate Caption", variant="primary")
                    fb_img = gr.Radio(
                        ["😡 Poor", "😕 Average", "🙂 Good", "😊 Great", "❤️ Love it"], 
                        value="🙂 Good", 
                        label="Rate this tool",
                        elem_classes=["feedback-radio"]
                    )
                
                # Feedback Section
                with gr.Row():
                    fb_btn_img = gr.Button("Submit Feedback", variant="secondary")
                    fb_ack_img = gr.Markdown("", visible=False)
            
            # Right Column - Results
            with gr.Column(scale=3):
                with gr.Column(variant="panel", elem_classes=["panel"]):
                    gr.Markdown("### 📝 Generated Caption")
                    out_caption_img = gr.Textbox(
                        label="",
                        lines=10,
                        show_label=False,
                        interactive=True,
                        elem_classes=["generated-caption"]
                    )
                
                # Copy to Clipboard and Transfer Buttons
                with gr.Row():
                    copy_btn = gr.Button("📋 Copy to Clipboard", variant="secondary", scale=1)
                    transfer_btn = gr.Button("🔄 Use in Caption → Photo", variant="secondary", scale=1)
                    
                    copy_btn.click(
                        fn=None,
                        js="""() => {
                            const textarea = document.querySelector('#component-2 textarea');
                            textarea.select();
                            document.execCommand('copy');
                            return [''];
                        }""",
                        inputs=[],
                        outputs=[out_caption_img],
                        show_progress=False
                    )
        
        # Connect the generate button
        btn_img.click(
            fn=caption_from_image,
            inputs=[img_in, desc_in, tone_in2, platform_in2, hashtag_in2, length_in2],
            outputs=[out_caption_img],
            show_progress=True
        )
        
        # Handle feedback submission
        fb_btn_img.click(
            fn=lambda f, c: (submit_feedback(f, c), gr.update(value="✅ Thanks for your feedback!", visible=True)),
            inputs=[fb_img, out_caption_img],
            outputs=[fb_ack_img],
            show_progress=False
        )

    def _switch(u_mode):
        if u_mode == "View Feedback":
            feedback_html = view_feedback()
            return (
                gr.update(visible=False),  # kw_group
                gr.update(visible=False),  # cap_group
                gr.update(visible=False),  # img_group
            )
        
        return (
            gr.update(visible=(u_mode == "Keywords → Both")),  # kw_group
            gr.update(visible=(u_mode == "Caption → Photo")),  # cap_group
            gr.update(visible=(u_mode == "Photo → Caption")),  # img_group
        )

    # Feedback display area
    feedback_display = gr.HTML(label="Feedback Entries")
    
    def update_feedback_display():
        return view_feedback()
    
    # Update feedback display when mode changes to View Feedback
    mode.change(
        fn=lambda m: (view_feedback() if m == "View Feedback" else ""),
        inputs=[mode],
        outputs=[feedback_display],
        show_progress=False
    )
    
    # Initial load of feedback
    demo.load(update_feedback_display, inputs=[], outputs=[feedback_display])
    
    mode.change(_switch, inputs=[mode], outputs=[kw_group, cap_group, img_group])
    
    # Transfer button handlers (added after all groups are defined for scope)
    transfer_btn_kw.click(
        fn=lambda caption: (caption, gr.update(value="Caption → Photo")),
        inputs=[out_caption_kw],
        outputs=[caption_in, mode],
        show_progress=False
    )
    
    transfer_btn.click(
        fn=lambda caption: (caption, gr.update(value="Caption → Photo")),
        inputs=[out_caption_img],
        outputs=[caption_in, mode],
        show_progress=False
    )
 
if __name__ == "__main__":
    # Disable Gradio's local API to avoid connection errors
    os.environ["GRADIO_ANALYTICS_ENABLED"] = "False"
    
    # Try port 8083 (different from default to avoid conflicts)
    try:
        print("Starting application on port 8083...")
        demo.launch(
            theme=app_theme,
            css=custom_css,
            server_name="127.0.0.1",
            server_port=8083,
            debug=False,
            show_error=True,
            share=False,
            inbrowser=True,
            quiet=True
        )
    except Exception as e:
        print(f"Error: {e}")
        print("Trying with port 8083...")
        demo.launch(
            theme=app_theme,
            css=custom_css,
            server_name="127.0.0.1",
            server_port=8081,
            debug=False,
            show_error=True,
            inbrowser=True,
            quiet=True
        )
