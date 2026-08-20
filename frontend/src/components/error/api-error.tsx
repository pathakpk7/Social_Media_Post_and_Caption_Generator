import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export interface ApiErrorProps {
  onRetry?: () => void;
  message?: string;
  statusCode?: number;
}

export const ApiError = ({ onRetry, message, statusCode }: ApiErrorProps) => {
  const getErrorMessage = () => {
    if (message) return message;
    
    switch (statusCode) {
      case 400:
        return 'Invalid request. Please check your input.';
      case 401:
        return 'Unauthorized. Please log in again.';
      case 403:
        return 'Access denied. You don\'t have permission.';
      case 404:
        return 'Resource not found.';
      case 429:
        return 'Too many requests. Please try again later.';
      case 500:
        return 'Server error. Please try again later.';
      default:
        return 'An error occurred while processing your request.';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4 text-center">
      <div className="w-16 h-16 rounded-full bg-danger/10 flex items-center justify-center">
        <AlertTriangle className="w-8 h-8 text-danger" />
      </div>
      
      <div className="space-y-2">
        <h3 className="text-title font-semibold text-text-primary">
          API Error
        </h3>
        <p className="text-small text-text-secondary">
          {getErrorMessage()}
        </p>
        {statusCode && (
          <p className="text-caption text-text-muted">
            Status: {statusCode}
          </p>
        )}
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
