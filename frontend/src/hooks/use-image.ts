import { useMutation } from '@tanstack/react-query';
import { imageApi } from '@/services/api/endpoints';
import type { ImageRequest, ImageResponse } from '@/types/api';

export const useImageFromCaption = () => {
  return useMutation({
    mutationFn: (data: ImageRequest) => imageApi.fromCaption(data),
    onSuccess: (data: ImageResponse) => {
      console.log('Image generated:', data);
    },
    onError: (error) => {
      console.error('Image generation failed:', error);
    },
  });
};
