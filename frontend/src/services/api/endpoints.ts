import api from './api';
import type {
  CaptionRequest,
  CaptionResponse,
  ImageRequest,
  ImageResponse,
  GenerateRequest,
  GenerateResponse,
  FeedbackRequest,
  FeedbackResponse,
  HistoryResponse,
  HealthResponse,
  ModelsResponse,
} from '@/types/api';

/**
 * API Service Layer
 * Typed endpoints for all backend API calls
 */

export const captionApi = {
  // Generate caption from keywords
  fromKeywords: async (data: CaptionRequest): Promise<CaptionResponse> => {
    const response = await api.post<CaptionResponse>('/api/caption/from-keywords', data);
    return response.data;
  },

  // Generate caption from image
  fromImage: async (
    file: File,
    data: {
      description?: string;
      tone: string;
      platform: string;
      hashtag_count: string;
      length_pref: string;
    }
  ): Promise<CaptionResponse> => {
    const formData = new FormData();
    formData.append('image', file);
    if (data.description) formData.append('description', data.description);
    formData.append('tone', data.tone);
    formData.append('platform', data.platform);
    formData.append('hashtag_count', data.hashtag_count);
    formData.append('length_pref', data.length_pref);

    const response = await api.post<CaptionResponse>('/api/caption/from-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

export const imageApi = {
  // Generate image from caption
  fromCaption: async (data: ImageRequest): Promise<ImageResponse> => {
    const response = await api.post<ImageResponse>('/api/image/from-caption', data);
    return response.data;
  },

  // Create poster from uploaded image
  fromUploadedImage: async (file: File, prompt?: string, style?: string, platform?: string): Promise<ImageResponse> => {
    const formData = new FormData();
    formData.append('image', file);
    if (prompt) formData.append('prompt', prompt);
    if (style) formData.append('style', style);
    if (platform) formData.append('platform', platform);

    const response = await api.post<ImageResponse>('/api/image/from-uploaded-image', formData);
    return response.data;
  },
};

export const generateApi = {
  // Generate both caption and image from keywords
  both: async (data: GenerateRequest): Promise<GenerateResponse> => {
    const response = await api.post<GenerateResponse>('/api/generate/both', data);
    return response.data;
  },
};

export const feedbackApi = {
  // Submit feedback
  submit: async (data: FeedbackRequest): Promise<FeedbackResponse> => {
    const response = await api.post<FeedbackResponse>('/api/feedback/submit', data);
    return response.data;
  },

  // Get feedback history
  history: async (): Promise<HistoryResponse> => {
    const response = await api.get<HistoryResponse>('/api/feedback/history');
    return response.data;
  },
};

export const healthApi = {
  // Health check
  check: async (): Promise<HealthResponse> => {
    const response = await api.get<HealthResponse>('/api/health');
    return response.data;
  },

  // Get available models
  models: async (): Promise<ModelsResponse> => {
    const response = await api.get<ModelsResponse>('/api/models');
    return response.data;
  },
};
