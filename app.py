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

# Custom CSS for better UI/UX
custom_css = """
:root {
    /* Modern Premium Color Palette - Purple/Indigo Theme */
    --primary: #6366f1;           /* Indigo-500 - Vibrant indigo */
    --primary-dark: #4f46e5;      /* Indigo-600 - Deeper indigo */
    --primary-darker: #4338ca;    /* Indigo-700 - Darkest indigo */
    --primary-light: #818cf8;     /* Indigo-400 - Lighter indigo */
    --primary-lighter: #e0e7ff;   /* Indigo-100 - Very light for backgrounds */
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    
    /* Accent Colors */
    --secondary: #8b5cf6;         /* Violet-500 - Purple accent */
    --secondary-dark: #7c3aed;    /* Violet-600 */
    --secondary-light: #a78bfa;   /* Violet-400 */
    
    /* Status Colors - Modern & Vibrant */
    --success: #10b981;           /* Emerald-500 */
    --success-dark: #059669;      /* Emerald-600 */
    --success-light: #d1fae5;     /* Emerald-100 */
    
    --warning: #f59e0b;           /* Amber-500 */
    --warning-dark: #d97706;      /* Amber-600 */
    --warning-light: #fef3c7;     /* Amber-100 */
    
    --error: #ef4444;             /* Red-500 */
    --error-dark: #dc2626;        /* Red-600 */
    --error-light: #fee2e2;       /* Red-100 */
    
    --info: #06b6d4;              /* Cyan-500 - Fresh cyan */
    --info-dark: #0891b2;         /* Cyan-600 */
    --info-light: #cffafe;        /* Cyan-100 */
    
    /* Text Colors - High Contrast */
    --text: #0f172a;              /* Slate-900 - Deep charcoal */
    --text-secondary: #1e293b;    /* Slate-800 */
    --text-light: #475569;        /* Slate-600 - Medium gray */
    --text-lighter: #64748b;      /* Slate-500 - Light gray */
    --text-disabled: #94a3b8;     /* Slate-400 */
    --text-inverse: #ffffff;      /* White text for dark backgrounds */
    
    /* Backgrounds - Soft & Sophisticated */
    --background: #f8fafc;        /* Slate-50 - Soft off-white */
    --background-secondary: #f1f5f9; /* Slate-100 */
    --card-bg: #ffffff;           /* Pure white */
    --card-bg-hover: #fafafa;     /* Slightly off-white for hover */
    --hover-bg: #f1f5f9;          /* Slate-100 */
    --surface: #ffffff;           /* Surface white */
    --surface-elevated: #ffffff;  /* Elevated surface */
    
    /* Borders & Dividers */
    --border: #e2e8f0;            /* Slate-200 */
    --border-light: #f1f5f9;      /* Slate-100 */
    --border-dark: #cbd5e1;       /* Slate-300 */
    --divider: #e2e8f0;           /* Divider color */
    
    /* Shadows - Modern & Layered */
    --shadow-xs: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    --shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
    --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
    --shadow-md: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    --shadow-colored: 0 10px 15px -3px rgba(99, 102, 241, 0.3), 0 4px 6px -4px rgba(99, 102, 241, 0.2);
    
    /* Border Radius */
    --radius-sm: 0.375rem;        /* 6px */
    --radius: 0.5rem;             /* 8px */
    --radius-md: 0.75rem;         /* 12px */
    --radius-lg: 1rem;            /* 16px */
    --radius-xl: 1.5rem;          /* 24px */
    --radius-full: 9999px;        /* Full rounded */
    
    /* Transitions */
    --transition-fast: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);
    --transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-bounce: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

div#component-0 {
    max-width: 1400px !important;
    margin: 0 auto !important;
}

.gradio-container {
    background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%) !important;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
    color: var(--text) !important;
    line-height: 1.6 !important;
    min-height: 100vh !important;
    --body-text-color: var(--text) !important;
    --body-text-size: 16px !important;
    --body-line-height: 1.6 !important;
    padding: 2rem 1.5rem !important;
    max-width: 1400px !important;
    margin: 0 auto !important;
}

.gradio-header {
    border-bottom: 2px solid var(--border) !important;
    padding: 2rem 0 1.5rem 0 !important;
    background: rgba(255, 255, 255, 0.8) !important;
    backdrop-filter: blur(10px) !important;
    margin-bottom: 2rem !important;
}

.gradio-tabitem {
    padding: 0 !important;
    background: transparent !important;
}

.gradio-tabitem--selected {
    border-bottom: 3px solid var(--primary) !important;
    color: var(--primary) !important;
    font-weight: 700 !important;
    background: linear-gradient(to top, var(--primary-lighter) 0%, transparent 100%) !important;
}

.gradio-radio-item input[type="radio"]:checked + label {
    color: var(--primary) !important;
    font-weight: 600 !important;
    background: var(--primary-lighter) !important;
    padding: 0.25rem 0.75rem !important;
    border-radius: var(--radius) !important;
}

.gradio-radio-item label:hover {
    color: var(--primary-dark) !important;
    background: var(--primary-lighter) !important;
    padding: 0.25rem 0.75rem !important;
    border-radius: var(--radius) !important;
    transition: var(--transition) !important;
}

.gradio-group {
    gap: 0.75rem !important;
}

.gradio-radio-group .gr-group-title {
    color: white !important;
}

.gr-accordion {
    background: var(--card-bg) !important;
    border: 1px solid var(--border) !important;
    border-radius: var(--radius-md) !important;
    margin: 1rem 0 !important;
    overflow: hidden !important;
    box-shadow: var(--shadow-sm) !important;
    transition: var(--transition) !important;
}

.gr-accordion:hover {
    box-shadow: var(--shadow) !important;
    border-color: var(--primary-light) !important;
}

.gr-accordion .gr-group-title {
    color: var(--text-inverse) !important;
    background: var(--primary-gradient) !important;
    padding: 1rem 1.25rem !important;
    margin: 0 !important;
    border-radius: var(--radius-md) var(--radius-md) 0 0 !important;
    font-weight: 600 !important;
    transition: var(--transition) !important;
}

.gr-accordion .gr-group-title:hover {
    background: linear-gradient(135deg, #5a5fd9 0%, #6a3f8f 100%) !important;
}

.gr-accordion .gr-group-content {
    padding: 1.5rem !important;
    background: var(--card-bg) !important;
}

/* ===== BUTTON STYLES ===== */
button {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 0.5rem !important;
    padding: 0.75rem 1.5rem !important;
    border-radius: var(--radius) !important;
    font-weight: 600 !important;
    font-size: 1rem !important;
    line-height: 1.5 !important;
    cursor: pointer !important;
    transition: var(--transition) !important;
    border: 2px solid transparent !important;
    box-shadow: var(--shadow-sm) !important;
    min-width: 120px !important;
    text-align: center !important;
}

/* Primary Button */
button.variant-primary {
    background: var(--primary-gradient) !important;
    color: var(--text-inverse) !important;
    border: none !important;
    font-weight: 600 !important;
    border-radius: var(--radius) !important;
    padding: 0.875rem 1.75rem !important;
    transition: var(--transition) !important;
    box-shadow: var(--shadow-sm) !important;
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
    background: linear-gradient(135deg, #4f46e5 0%, #6a3f8f 100%) !important;
    transform: translateY(-2px) !important;
    box-shadow: var(--shadow-colored) !important;
}

button.variant-primary:hover::before {
    left: 100% !important;
}

button.variant-primary:active {
    transform: translateY(0) !important;
    box-shadow: var(--shadow-sm) !important;
}

/* Secondary Button */
button.variant-secondary {
    background: var(--card-bg) !important;
    color: var(--primary) !important;
    border: 2px solid var(--primary) !important;
    font-weight: 600 !important;
    transition: var(--transition) !important;
}

button.variant-secondary:hover {
    background: var(--primary-lighter) !important;
    color: var(--primary-dark) !important;
    border-color: var(--primary-dark) !important;
    transform: translateY(-2px) !important;
    box-shadow: var(--shadow) !important;
}

button.variant-secondary:active {
    transform: translateY(0) !important;
}

/* Success Button */
button.variant-success {
    background: var(--success) !important;
    color: var(--text-inverse) !important;
    border-color: var(--success) !important;
    transition: var(--transition) !important;
}

button.variant-success:hover {
    background: var(--success-dark) !important;
    border-color: var(--success-dark) !important;
    transform: translateY(-2px) !important;
    box-shadow: 0 10px 15px -3px rgba(16, 185, 129, 0.3) !important;
}

/* Warning Button */
button.variant-warning {
    background: var(--warning) !important;
    color: var(--text-inverse) !important;
    border-color: var(--warning) !important;
    transition: var(--transition) !important;
}

button.variant-warning:hover {
    background: var(--warning-dark) !important;
    border-color: var(--warning-dark) !important;
    transform: translateY(-2px) !important;
    box-shadow: 0 10px 15px -3px rgba(245, 158, 11, 0.3) !important;
}

/* Error Button */
button.variant-error {
    background: var(--error) !important;
    color: var(--text-inverse) !important;
    border-color: var(--error) !important;
    transition: var(--transition) !important;
}

button.variant-error:hover {
    background: var(--error-dark) !important;
    border-color: var(--error-dark) !important;
    transform: translateY(-2px) !important;
    box-shadow: 0 10px 15px -3px rgba(239, 68, 68, 0.3) !important;
}

/* Button Icons */
button i, button svg {
    width: 1.25rem !important;
    height: 1.25rem !important;
    flex-shrink: 0 !important;
}

/* Button States */
button:disabled {
    opacity: 0.5 !important;
    cursor: not-allowed !important;
    transform: none !important;
    filter: grayscale(0.3) !important;
}

button:active {
    transform: translateY(0) !important;
    box-shadow: var(--shadow-sm) !important;
}

/* Button Groups */
.button-group {
    display: flex !important;
    gap: 0.75rem !important;
    flex-wrap: wrap !important;
    margin: 1rem 0 !important;
}

.button-group button {
    margin: 0 !important;
}

/* ===== FORM ELEMENTS ===== */
input, textarea, select {
    width: 100% !important;
    padding: 0.875rem 1.25rem !important;
    border: 2px solid var(--border) !important;
    border-radius: var(--radius) !important;
    background: var(--card-bg) !important;
    color: var(--text) !important;
    font-size: 1rem !important;
    line-height: 1.5 !important;
    transition: var(--transition) !important;
    box-shadow: var(--shadow-xs) !important;
    margin-bottom: 1rem !important;
}

input:hover, textarea:hover, select:hover {
    border-color: var(--border-dark) !important;
    box-shadow: var(--shadow-sm) !important;
}

input:focus, textarea:focus, select:focus {
    outline: none !important;
    border-color: var(--primary) !important;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15), var(--shadow-sm) !important;
    background: var(--card-bg) !important;
}

/* Input Groups */
.input-group {
    margin-bottom: 1.5rem !important;
}

/* Labels */
label {
    display: block !important;
    margin-bottom: 0.5rem !important;
    font-weight: 600 !important;
    color: var(--text) !important;
    font-size: 0.9375rem !important;
}

/* Textarea */
textarea {
    min-height: 150px !important;
    resize: vertical !important;
    line-height: 1.6 !important;
}

/* Select Dropdown */
select {
    appearance: none !important;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E") !important;
    background-repeat: no-repeat !important;
    background-position: right 0.75rem center !important;
    background-size: 1.25rem !important;
    padding-right: 2.5rem !important;
}

/* Checkboxes and Radios */
input[type='radio'], input[type='checkbox'] {
    width: auto !important;
    margin-right: 0.5rem !important;
    transform: scale(1.15) !important;
}

/* Form Groups */
.form-group {
    margin-bottom: 1.5rem !important;
}

.form-group label {
    margin-bottom: 0.5rem !important;
    display: block !important;
}


.label {
    font-weight: 500 !important;
    margin-bottom: 0.25rem !important;
    color: var(--text) !important;
}

.feedback-emoji {
    font-size: 1.5rem;
    cursor: pointer;
    transition: transform 0.2s;
}

.feedback-emoji:hover {
    transform: scale(1.2);
}

.download-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: var(--primary-gradient) !important;
    color: var(--text-inverse) !important;
    padding: 0.625rem 1.25rem !important;
    border-radius: var(--radius) !important;
    text-decoration: none !important;
    margin: 0.25rem;
    font-size: 0.875rem !important;
    font-weight: 600 !important;
    transition: var(--transition) !important;
    box-shadow: var(--shadow-sm) !important;
    border: none !important;
}

.download-btn:hover {
    background: linear-gradient(135deg, #4f46e5 0%, #6a3f8f 100%) !important;
    color: var(--text-inverse) !important;
    transform: translateY(-2px) !important;
    box-shadow: var(--shadow) !important;
}

.preview-container {
    position: relative;
    border-radius: var(--radius-md);
    overflow: hidden;
    box-shadow: var(--shadow-md);
    background: var(--card-bg);
    border: 1px solid var(--border);
    transition: var(--transition);
}

.preview-container:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
    border-color: var(--primary-light);
}

.download-options {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
    justify-content: center;
}

.result-card {
    background: var(--card-bg);
    border-radius: var(--radius-md);
    padding: 1.75rem;
    box-shadow: var(--shadow);
    margin: 1rem 0;
    border: 1px solid var(--border);
    transition: var(--transition);
}

.result-card:hover {
    box-shadow: var(--shadow-md);
    border-color: var(--primary-light);
    transform: translateY(-2px);
}

.hidden {
    display: none !important;
}

/* ===== CARDS & CONTAINERS ===== */
.card {
    background: var(--card-bg);
    border-radius: var(--radius-md);
    padding: 2rem;
    box-shadow: var(--shadow);
    margin-bottom: 1.5rem;
    border: 1px solid var(--border);
    transition: var(--transition);
    position: relative;
    overflow: hidden;
}

.card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--primary-gradient);
    transform: scaleX(0);
    transition: var(--transition);
}

.card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
    border-color: var(--primary-light);
}

.card:hover::before {
    transform: scaleX(1);
}

.card-header {
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border);
}

.card-title {
    font-size: 1.25rem;
    font-weight: 700;
    margin: 0 0 0.5rem 0;
    color: var(--text);
}

.card-body {
    padding: 0.5rem 0;
}

/* ===== TABS ===== */
.gradio-tabs {
    border-bottom: 2px solid var(--border);
    margin-bottom: 2rem !important;
    background: rgba(255, 255, 255, 0.6) !important;
    backdrop-filter: blur(10px) !important;
    border-radius: var(--radius-md) var(--radius-md) 0 0 !important;
    padding: 0.5rem 1rem 0 1rem !important;
}

.gradio-tabitem {
    padding: 0.875rem 1.5rem !important;
    font-weight: 600 !important;
    color: var(--text-light) !important;
    border-bottom: 3px solid transparent !important;
    margin-right: 0.5rem !important;
    transition: var(--transition) !important;
    border-radius: var(--radius) var(--radius) 0 0 !important;
    position: relative !important;
}

.gradio-tabitem:hover {
    color: var(--primary) !important;
    background: var(--primary-lighter) !important;
}

.gradio-tabitem--selected {
    color: var(--primary) !important;
    border-bottom: 3px solid var(--primary) !important;
    background: linear-gradient(to bottom, var(--primary-lighter) 0%, transparent 100%) !important;
    font-weight: 700 !important;
}

/* ===== LAYOUT UTILITIES ===== */
.container {
    max-width: 1200px !important;
    margin: 0 auto !important;
    padding: 0 1.5rem !important;
    width: 100% !important;
}

.row {
    display: flex !important;
    flex-wrap: wrap !important;
    margin: 0 -1rem !important;
}

.col {
    flex: 1 !important;
    padding: 0 1rem !important;
    min-width: 280px !important;
}

/* Spacing Utilities */
.mt-1 { margin-top: 0.5rem !important; }
.mt-2 { margin-top: 1rem !important; }
.mt-3 { margin-top: 1.5rem !important; }
.mt-4 { margin-top: 2rem !important; }
.mb-1 { margin-bottom: 0.5rem !important; }
.mb-2 { margin-bottom: 1rem !important; }
.mb-3 { margin-bottom: 1.5rem !important; }
.mb-4 { margin-bottom: 2rem !important; }
.p-2 { padding: 1rem !important; }
.p-3 { padding: 1.5rem !important; }
.p-4 { padding: 2rem !important; }

/* Flex Utilities */
.d-flex { display: flex !important; }
.flex-col { flex-direction: column !important; }
.items-center { align-items: center !important; }
.justify-between { justify-content: space-between !important; }
.gap-1 { gap: 0.5rem !important; }
.gap-2 { gap: 1rem !important; }
.gap-3 { gap: 1.5rem !important; }
.gap-4 { gap: 2rem !important; }

/* Text Utilities */
.text-center { text-align: center !important; }
.text-muted { color: var(--text-light) !important; }
.font-medium { font-weight: 500 !important; }
.font-bold { font-weight: 700 !important; }
.w-full { width: 100% !important; }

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

with gr.Blocks(title="Social Media Post Generator") as demo:
    with gr.Column():
        gr.Markdown("## 🌐 Social Media Post & Image Generator")
        gr.Markdown("Caption length varies — Short (0–50): 22% • Medium (50–120): 55% • Long (120+): 23%")

        mode = gr.Radio(
            ["Photo → Caption", "Caption → Photo", "Keywords → Both", "View Feedback"],
            value="Keywords → Both",
            label="Mode",
            elem_classes=["mode-switch"]
        )

    with gr.Group(visible=True) as kw_group:
        with gr.Row():
            with gr.Column(scale=2):
                # Input Section
                with gr.Column(variant="panel"):
                    gr.Markdown("### 🎯 Input Parameters")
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
                with gr.Column(variant="panel"):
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
                with gr.Column(variant="panel", elem_classes=["preview-container"]):
                    out_image_kw = gr.Image(
                        label="Generated Image", 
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
                caption_in = gr.Textbox(label="Caption / Prompt", 
                                     placeholder="Describe the desired image",
                                     lines=4,
                                     elem_classes=["generated-caption"])
                with gr.Row():
                    btn_cap = gr.Button("✨ Generate Image", variant="primary")
                    fb_cap = gr.Radio(["😡 Poor", "😕 Average", "🙂 Good", "😊 Great", "❤️ Love it"], 
                                   value="🙂 Good", 
                                   label="Rate this tool",
                                   elem_classes=["feedback-radio"])
            
            with gr.Column(scale=3):
                with gr.Column(variant="panel", elem_classes=["preview-container"]):
                    out_image_cap = gr.Image(label="Generated Image", 
                                          type="pil",
                                          show_label=False,
                                          elem_classes=["result-image"])
                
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
                with gr.Column(variant="panel"):
                    gr.Markdown("### 📷 Upload & Describe")
                    img_in = gr.Image(
                        label="Upload Photo", 
                        type="pil",
                        show_label=False,
                        elem_classes=["premium-upload"]
                    )
                    desc_in = gr.Textbox(
                        label="Short Description (optional)",
                        placeholder="Add context about the image (optional)",
                        lines=2
                    )
                
                with gr.Column(variant="panel"):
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
                with gr.Column(variant="panel"):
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
    
    # Try port 8080 (different from default to avoid conflicts)
    try:
        print("Starting application on port 8080...")
        demo.launch(
            theme=app_theme,
            css=custom_css,
            server_name="127.0.0.1",
            server_port=8080,
            debug=False,
            show_error=True,
            share=False,
            inbrowser=True,
            quiet=True
        )
    except Exception as e:
        print(f"Error: {e}")
        print("Trying with port 8081...")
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
