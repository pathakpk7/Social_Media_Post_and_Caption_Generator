import { MessageSquare } from 'lucide-react';
import { EmptyCard } from '@/components/cards/empty-card';

export const EmptyFeedback = () => {
  return (
    <EmptyCard
      icon={<MessageSquare className="w-16 h-16" />}
      title="No Feedback Yet"
      description="Be the first to share your thoughts and help shape the experience."
    />
  );
};
