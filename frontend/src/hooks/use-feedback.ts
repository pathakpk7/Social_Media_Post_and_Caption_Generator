import { useMutation } from '@tanstack/react-query';
import { feedbackApi } from '@/services/api/endpoints';
import type { FeedbackRequest, FeedbackResponse } from '@/types/api';

export const useFeedback = () => {
  return useMutation({
    mutationFn: (data: FeedbackRequest) => feedbackApi.submit(data),
    onSuccess: (data: FeedbackResponse) => {
      console.log('Feedback submitted:', data);
    },
    onError: (error) => {
      console.error('Feedback submission failed:', error);
    },
  });
};
