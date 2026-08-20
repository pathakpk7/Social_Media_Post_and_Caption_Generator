import { Skeleton } from '@/components/loading/skeleton';

export const WorkspaceSkeleton = () => {
  return (
    <div className="flex flex-col h-full space-y-4 p-4">
      <div className="flex items-center gap-4">
        <Skeleton variant="circular" width={40} height={40} />
        <div className="flex-1 space-y-2">
          <Skeleton variant="rectangular" width="60%" height={20} />
          <Skeleton variant="rectangular" width="40%" height={16} />
        </div>
      </div>
      
      <div className="space-y-3">
        <Skeleton variant="rectangular" width="100%" height={48} />
        <Skeleton variant="rectangular" width="100%" height={120} />
      </div>
      
      <div className="flex items-center gap-2">
        <Skeleton variant="rectangular" width={80} height={36} />
        <Skeleton variant="rectangular" width={80} height={36} />
      </div>
    </div>
  );
};

export const SidebarSkeleton = () => {
  return (
    <div className="w-64 h-screen flex flex-col p-3 space-y-2">
      <div className="flex items-center gap-2 p-3">
        <Skeleton variant="circular" width={32} height={32} />
        <Skeleton variant="rectangular" width={100} height={20} />
      </div>
      
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3">
          <Skeleton variant="circular" width={20} height={20} />
          <Skeleton variant="rectangular" width={120} height={16} />
        </div>
      ))}
    </div>
  );
};

export const PreviewSkeleton = () => {
  return (
    <div className="flex flex-col h-full p-4 space-y-4">
      <Skeleton variant="rectangular" width="40%" height={24} />
      
      <div className="space-y-3">
        <Skeleton variant="rectangular" width="100%" height={200} />
        <Skeleton variant="rectangular" width="100%" height={60} />
        <Skeleton variant="rectangular" width="80%" height={20} />
      </div>
    </div>
  );
};

export const HeroSkeleton = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 p-8">
      <Skeleton variant="rectangular" width={200} height={32} />
      <Skeleton variant="rectangular" width={400} height={24} />
      <div className="flex items-center gap-4">
        <Skeleton variant="rectangular" width={120} height={44} />
        <Skeleton variant="rectangular" width={120} height={44} />
      </div>
    </div>
  );
};
