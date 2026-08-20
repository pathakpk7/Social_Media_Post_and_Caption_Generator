import { useMutation } from '@tanstack/react-query';
import { captionApi } from '@/services/api/endpoints';
import type { CaptionRequest, CaptionResponse } from '@/types/api';

export const useCaptionFromKeywords = () => {
  return useMutation({
    mutationFn: (data: CaptionRequest) => captionApi.fromKeywords(data),
  });
};

export const useCaptionFromImage = () => {
  return useMutation({
    mutationFn: ({ file, data }: { file: File; data: any }) => 
      captionApi.fromImage(file, data),
    onSuccess: (data: CaptionResponse) => {
      console.log('Caption from image generated:', data);
    },
    onError: (error) => {
      console.error('Caption from image generation failed:', error);
    },
  });
};
