import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { feedbackApi } from '@/services/api/endpoints';
import type { FeedbackRequest } from '@/types/api';

export const useHistory = () => {
  return useQuery({
    queryKey: ['history'],
    queryFn: () => feedbackApi.history(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useSubmitFeedback = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: FeedbackRequest) => feedbackApi.submit(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['history'] });
    },
    onError: (error) => {
      console.error('Feedback submission failed:', error);
    },
  });
};
