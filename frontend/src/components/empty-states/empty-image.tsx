import { Image as ImageIcon } from 'lucide-react';
import { EmptyCard } from '@/components/cards/empty-card';

export const EmptyImage = () => {
  return (
    <EmptyCard
      icon={<ImageIcon className="w-16 h-16" />}
      title="No Image Generated"
      description="Generate an image from your caption to see it here."
    />
  );
};
