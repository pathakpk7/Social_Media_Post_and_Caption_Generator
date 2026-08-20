import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from '@/context/theme-context';
import { WorkspaceProvider } from '@/context/workspace-context';
import { PreviewProvider } from '@/context/preview-context';
import { SelectionProvider } from '@/context/selection-context';
import { ErrorBoundary } from '@/components/error/error-boundary';
import { Toaster } from '@/components/ui/toast';
import { router } from '@/app/router';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <WorkspaceProvider>
            <PreviewProvider>
              <SelectionProvider>
                <RouterProvider router={router} />
                <Toaster />
              </SelectionProvider>
            </PreviewProvider>
          </WorkspaceProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
