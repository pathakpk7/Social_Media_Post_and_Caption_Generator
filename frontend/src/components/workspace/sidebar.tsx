import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { 
  FileText, 
  Image as ImageIcon, 
  Sparkles, 
  History, 
  Layout, 
  Settings,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';

export interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  badge?: string;
}

const sidebarItems: SidebarItem[] = [
  { id: 'caption', label: 'Caption Generator', icon: FileText, href: '/caption' },
  { id: 'poster', label: 'Poster Generator', icon: ImageIcon, href: '/poster' },
  { id: 'studio', label: 'AI Studio', icon: Sparkles, href: '/studio' },
  { id: 'brand-kit', label: 'Brand Kit', icon: Layout, href: '/brand-kit' },
  { id: 'library', label: 'Content Library', icon: History, href: '/library' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/settings' },
];

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
  onClose?: () => void;
  isMobile?: boolean;
}

export const Sidebar = ({ collapsed = false, onToggle, onClose, isMobile = false }: SidebarProps) => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = React.useState(collapsed);

  React.useEffect(() => {
    setIsCollapsed(collapsed);
  }, [collapsed]);

  const handleToggle = () => {
    setIsCollapsed(!isCollapsed);
    onToggle?.();
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={{ x: isMobile ? -300 : 0 }}
        animate={{ x: 0 }}
        exit={{ x: -300 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={cn(
          'fixed md:sticky top-0 left-0 h-screen z-50 bg-card border-r border-border',
          isMobile ? 'w-64' : isCollapsed ? 'w-20' : 'w-64',
          'flex flex-col'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-title font-semibold text-text-primary">
                AI Studio
              </span>
            </div>
          )}
          
          <div className="flex items-center gap-1">
            {!isMobile && (
              <button
                onClick={handleToggle}
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-card/50 transition-colors"
                aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {isCollapsed ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
              </button>
            )}
            
            {isMobile && (
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-card/50 transition-colors"
                aria-label="Close sidebar"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href || location.pathname.startsWith(`${item.href}/`);
            
            return (
              <Link
                key={item.id}
                to={item.href}
                onClick={isMobile ? onClose : undefined}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-card/50'
                )}
              >
                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full"
                  />
                )}
                
                <Icon className={cn('w-5 h-5 flex-shrink-0', isCollapsed && 'mx-auto')} />
                
                {!isCollapsed && (
                  <>
                    <span className="text-small font-medium flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 text-xs font-medium bg-primary/20 text-primary rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                
                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-card border border-border rounded-lg text-small text-text-primary opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          {!isCollapsed && (
            <div className="text-caption text-text-muted">
              v1.0.0
            </div>
          )}
        </div>
      </motion.aside>
    </>
  );
};
