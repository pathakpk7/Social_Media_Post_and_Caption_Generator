import { FileText } from 'lucide-react';
import { EmptyCard } from '@/components/cards/empty-card';

export const EmptyCaption = () => {
  return (
    <EmptyCard
      icon={<FileText className="w-16 h-16" />}
      title="No Caption Generated"
      description="Generate a caption from keywords or an image to see it here."
    />
  );
};
