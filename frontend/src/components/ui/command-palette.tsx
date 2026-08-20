import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Search, FileText, Image as ImageIcon, Sparkles, History, Layout, Settings, Command } from 'lucide-react';

export interface CommandItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  shortcut?: string;
}

const defaultCommands: CommandItem[] = [
  { id: 'caption', label: 'Generate Caption', icon: FileText, action: () => {}, shortcut: '⌘C' },
  { id: 'poster', label: 'Generate Poster', icon: ImageIcon, action: () => {}, shortcut: '⌘P' },
  { id: 'studio', label: 'AI Studio', icon: Sparkles, action: () => {}, shortcut: '⌘S' },
  { id: 'history', label: 'View History', icon: History, action: () => {}, shortcut: '⌘H' },
  { id: 'templates', label: 'Templates', icon: Layout, action: () => {}, shortcut: '⌘T' },
  { id: 'settings', label: 'Settings', icon: Settings, action: () => {}, shortcut: '⌘,' },
];

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commands?: CommandItem[];
}

export const CommandPalette = ({ open, onOpenChange, commands = defaultCommands }: CommandPaletteProps) => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const filteredCommands = React.useMemo(() => {
    if (!searchQuery) return commands;
    return commands.filter(cmd =>
      cmd.label.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, commands]);

  React.useEffect(() => {
    if (open) {
      searchInputRef.current?.focus();
      setSelectedIndex(0);
    }
  }, [open]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
      
      if (open) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
        } else if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
          e.preventDefault();
          filteredCommands[selectedIndex].action();
          onOpenChange(false);
        } else if (e.key === 'Escape') {
          onOpenChange(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange, filteredCommands, selectedIndex]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
            onClick={() => onOpenChange(false)}
          />
          
          {/* Command Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg z-50"
          >
            <div className="bg-card border border-border rounded-2xl shadow-glass overflow-hidden">
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
                <Search className="w-5 h-5 text-text-muted" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search commands..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-text-primary placeholder:text-text-muted"
                />
                <kbd className="px-2 py-1 text-xs font-medium bg-card border border-border rounded text-text-muted">
                  ESC
                </kbd>
              </div>
              
              {/* Commands List */}
              <div className="max-h-80 overflow-y-auto py-2">
                {filteredCommands.length === 0 ? (
                  <div className="px-4 py-8 text-center text-text-muted text-small">
                    No commands found
                  </div>
                ) : (
                  filteredCommands.map((command, index) => {
                    const Icon = command.icon;
                    const isSelected = index === selectedIndex;
                    
                    return (
                      <button
                        key={command.id}
                        onClick={() => {
                          command.action();
                          onOpenChange(false);
                        }}
                        className={cn(
                          'w-full flex items-center gap-3 px-4 py-3 transition-colors',
                          isSelected ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:bg-card/50'
                        )}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="flex-1 text-left text-small font-medium">
                          {command.label}
                        </span>
                        {command.shortcut && (
                          <kbd className="px-2 py-1 text-xs font-medium bg-card border border-border rounded text-text-muted">
                            {command.shortcut}
                          </kbd>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
              
              {/* Footer */}
              <div className="px-4 py-3 border-t border-border flex items-center justify-between text-caption text-text-muted">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Command className="w-3 h-3" />
                    K to open
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 py-0.5 bg-card border border-border rounded">↑↓</kbd>
                    to navigate
                  </span>
                </div>
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 bg-card border border-border rounded">↵</kbd>
                  to select
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
