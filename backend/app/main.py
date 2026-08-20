"""
FastAPI application for AI Social Studio backend.
"""
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from app.core.config import settings
from app.core.security import setup_security_middleware
from app.api import caption, image, generate, feedback, health
from app.services.gemini_service import initialize_model
import logging

# Configure logging
logging.basicConfig(
    level=getattr(logging, settings.LOG_LEVEL),
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler(f'{settings.LOG_DIR}/app.log'),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)

# Create FastAPI app
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="AI Social Studio API - Generate captions, images, and social media content"
)

# Setup security middleware
setup_security_middleware(app, settings.CORS_ORIGINS)

# Include API routers
app.include_router(caption.router)
app.include_router(image.router)
app.include_router(generate.router)
app.include_router(feedback.router)
app.include_router(health.router)


@app.on_event("startup")
async def startup_event():
    """Initialize services on startup."""
    logger.info(f"Starting {settings.APP_NAME} v{settings.APP_VERSION}")
    logger.info(f"Environment: {'development' if settings.DEBUG else 'production'}")
    
    # Initialize Gemini model
    try:
        initialize_model()
        logger.info("Gemini model initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize Gemini model: {e}")


@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown."""
    logger.info("Shutting down application")


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "message": f"Welcome to {settings.APP_NAME}",
        "version": settings.APP_VERSION,
        "docs": "/docs",
        "health": "/api/health"
    }


@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    """Global exception handler."""
    logger.error(f"Unhandled exception: {exc}")
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "message": "Internal server error",
            "data": None
        }
    )
