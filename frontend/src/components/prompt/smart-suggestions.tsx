import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Sparkles } from 'lucide-react';

const suggestionKeywords = [
  'instagram', 'linkedin', 'facebook', 'twitter', 'pinterest', 'youtube', 'threads',
  'reel', 'carousel', 'post', 'story', 'video', 'image',
  'professional', 'casual', 'funny', 'inspiring', 'educational', 'promotional',
  'launch', 'announcement', 'tutorial', 'review', 'behind-the-scenes',
  'target audience', 'call to action', 'engagement', 'viral', 'trending',
  'minimal', 'modern', 'luxury', 'bold', 'colorful', 'monochrome',
  'for', 'about', 'with', 'including', 'featuring', 'showcasing',
];

const getSuggestions = (text: string) => {
  const words = text.toLowerCase().split(/\s+/);
  const lastWord = words[words.length - 1];
  
  if (lastWord.length < 2) return [];

  return suggestionKeywords.filter(keyword =>
    keyword.toLowerCase().startsWith(lastWord) &&
    !words.includes(keyword.toLowerCase())
  ).slice(0, 5);
};

interface SmartSuggestionsProps {
  text: string;
  onSelectSuggestion: (suggestion: string) => void;
  isVisible: boolean;
}

export const SmartSuggestions = ({ text, onSelectSuggestion, isVisible }: SmartSuggestionsProps) => {
  const suggestions = React.useMemo(() => getSuggestions(text), [text]);

  if (!isVisible || suggestions.length === 0) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute top-full left-0 right-0 mt-2 z-50"
      >
        <div className="bg-card border-2 border-border rounded-xl shadow-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 border-b border-border">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-small font-medium text-text-primary">Suggestions</span>
          </div>
          <div className="max-h-48 overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <motion.button
                key={suggestion}
                type="button"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSelectSuggestion(suggestion)}
                className={cn(
                  'w-full px-4 py-3 text-left text-small text-text-primary',
                  'hover:bg-primary/10 transition-colors',
                  'flex items-center gap-2'
                )}
              >
                <span className="text-primary font-medium">{suggestion}</span>
                <span className="text-text-muted text-caption">Press Tab to accept</span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
