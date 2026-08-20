import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Sidebar } from '@/components/workspace/sidebar';
import { WorkspaceHeader } from '@/components/workspace/workspace-header';
import { PreviewPanel } from '@/components/workspace/preview-panel';
import { WorkspaceToolbar } from '@/components/workspace/workspace-toolbar';
import { useWorkspace } from '@/context/workspace-context';
import { usePreview } from '@/context/preview-context';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface WorkspaceLayoutProps {
  children: React.ReactNode;
  headerProps?: Parameters<typeof WorkspaceHeader>[0];
  toolbarProps?: Parameters<typeof WorkspaceToolbar>[0];
  className?: string;
}

export const WorkspaceLayout = ({
  children,
  headerProps,
  toolbarProps,
  className,
}: WorkspaceLayoutProps) => {
  const { isSidebarOpen, setIsSidebarOpen } = useWorkspace();
  const { isPreviewVisible } = usePreview();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = React.useState(false);
  const [isMobilePreviewOpen, setIsMobilePreviewOpen] = React.useState(false);

  const handleToggleSidebar = () => {
    if (window.innerWidth < 768) {
      setIsMobileSidebarOpen(!isMobileSidebarOpen);
    } else {
      setIsSidebarOpen(!isSidebarOpen);
    }
  };

  return (
    <div className={cn('flex h-screen overflow-hidden bg-background', className)} role="main" aria-label="AI Workspace">
      {/* Desktop Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 'auto', opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="hidden md:block z-30"
            role="navigation"
            aria-label="Main navigation"
          >
            <Sidebar
              collapsed={false}
              onToggle={() => setIsSidebarOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Drawer */}
      {isMobileSidebarOpen && (
        <Sidebar
          isMobile
          collapsed={false}
          onClose={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Universal Top Header with Hamburger Toggle */}
        <div className="flex items-center border-b border-border bg-card/50">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleToggleSidebar}
            className="ml-3 my-auto text-text-primary hover:bg-card shrink-0"
            aria-label="Toggle navigation menu"
            title="Toggle Menu"
          >
            <Menu className="w-5 h-5 text-text-primary" />
          </Button>

          {headerProps && (
            <div className="flex-1 min-w-0">
              <WorkspaceHeader {...headerProps} />
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Workspace */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className={cn(
              'flex-1 flex flex-col overflow-hidden',
              isPreviewVisible && 'lg:flex-1'
            )}
          >
            <div className="flex-1 overflow-y-auto p-4" role="region" aria-label="Workspace content">
              {children}
            </div>

            {/* Toolbar */}
            {toolbarProps && <WorkspaceToolbar {...toolbarProps} />}
          </motion.div>

          {/* Desktop Preview Panel */}
          <AnimatePresence>
            {isPreviewVisible && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="hidden lg:block w-96"
                role="complementary"
                aria-label="Preview panel"
              >
                <PreviewPanel />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Preview Toggle */}
        <div className="lg:hidden fixed bottom-4 right-4 z-40">
          <Button
            variant="primary"
            size="icon"
            onClick={() => setIsMobilePreviewOpen(true)}
            aria-label="Open preview"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Preview Drawer */}
      <div className="lg:hidden fixed inset-0 z-50 pointer-events-none">
        {isMobilePreviewOpen && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm pointer-events-auto" onClick={() => setIsMobilePreviewOpen(false)} />
        )}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: isMobilePreviewOpen ? 0 : '100%' }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-card border-l border-border shadow-glass pointer-events-auto"
          role="dialog"
          aria-label="Preview"
        >
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="text-title font-semibold text-text-primary">Preview</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobilePreviewOpen(false)}
              aria-label="Close preview"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
          <div className="h-full overflow-y-auto">
            <PreviewPanel />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
