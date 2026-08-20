/**
 * TypeScript types for API requests and responses
 * Matches the backend Pydantic schemas
 */

// Caption Generation
export interface CaptionRequest {
  keywords: string;
  tone: string;
  platform: string;
  hashtag_count: string;
  length_pref?: string;
  caption_length?: string;
  emoji_level?: string;
  call_to_action?: string;
  brand_voice?: string;
  custom_instructions?: string;
  language?: string;
  audience?: string;
}

export interface CaptionResponse {
  success: boolean;
  message: string;
  content?: string;
  hashtags?: string;
  data?: {
    caption: string;
    keywords: string;
    tone: string;
    platform: string;
    hashtag_count: string;
    length_pref: string;
  };
}

export interface ImageCaptionRequest {
  description?: string;
  tone: string;
  platform: string;
  hashtag_count: string;
  length_pref: string;
}

// Image Generation
export interface ImageRequest {
  caption: string;
  platform?: string;
  style?: string;
}

export interface ImageResponse {
  success: boolean;
  message: string;
  data: {
    image_base64: string;
    download_links: Record<string, string>;
    caption: string;
  };
}

// Combined Generation
export interface GenerateRequest {
  keywords: string;
  tone: string;
  platform: string;
  hashtag_count: string;
  length_pref: string;
}

export interface GenerateResponse {
  success: boolean;
  message: string;
  data: {
    caption: string;
    image_base64: string;
    download_links: Record<string, string>;
    keywords: string;
    tone: string;
    platform: string;
    hashtag_count: string;
    length_pref: string;
  };
}

// Feedback
export interface FeedbackRequest {
  feeling: string;
  context?: string;
  source?: string;
}

export interface FeedbackResponse {
  success: boolean;
  message: string;
  data: {
    feeling: string;
    context?: string;
    source: string;
  };
}

export interface FeedbackEntry {
  feeling: string;
  context?: string;
  timestamp: string;
  source: string;
}

export interface HistoryResponse {
  success: boolean;
  message: string;
  data: FeedbackEntry[];
}

// Health Check
export interface HealthResponse {
  success: boolean;
  message: string;
  data: {
    app_name: string;
    version: string;
    gemini_status: string;
    huggingface_status: string;
    environment: string;
  };
}

export interface ModelsResponse {
  success: boolean;
  message: string;
  data: {
    caption_generation: string;
    image_generation: string;
    feedback_storage: string;
  };
}
