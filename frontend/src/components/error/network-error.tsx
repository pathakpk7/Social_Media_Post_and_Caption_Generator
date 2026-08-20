import { Button } from '@/components/ui/button';
import { WifiOff, RefreshCw } from 'lucide-react';

export interface NetworkErrorProps {
  onRetry?: () => void;
  message?: string;
}

export const NetworkError = ({ onRetry, message }: NetworkErrorProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4 text-center">
      <div className="w-16 h-16 rounded-full bg-warning/10 flex items-center justify-center">
        <WifiOff className="w-8 h-8 text-warning" />
      </div>
      
      <div className="space-y-2">
        <h3 className="text-title font-semibold text-text-primary">
          Network Error
        </h3>
        <p className="text-small text-text-secondary">
          {message || 'Unable to connect to the server. Please check your internet connection.'}
        </p>
      </div>
      
      {onRetry && (
        <Button onClick={onRetry} variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          Retry
        </Button>
      )}
    </div>
  );
};
