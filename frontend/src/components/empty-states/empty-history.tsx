import { History } from 'lucide-react';
import { EmptyCard } from '@/components/cards/empty-card';
import { Button } from '@/components/ui/button';

export const EmptyHistory = () => {
  return (
    <EmptyCard
      icon={<History className="w-16 h-16" />}
      title="No History Yet"
      description="Your generated captions and images will appear here. Start creating to see your history."
      action={<Button variant="primary">Start Creating</Button>}
    />
  );
};
