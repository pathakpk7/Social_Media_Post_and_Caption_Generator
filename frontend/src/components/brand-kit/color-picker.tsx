import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Copy, Check } from 'lucide-react';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  label?: string;
  showPreview?: boolean;
}

const presetColors = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e',
  '#f97316', '#eab308', '#22c55e', '#10b981',
  '#06b6d4', '#3b82f6', '#1f2937', '#ffffff',
];

export const ColorPicker = ({ value, onChange, label, showPreview = true }: ColorPickerProps) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-caption text-text-muted block">{label}</label>
      )}
      <div className="flex items-center gap-3">
        {/* Color Input */}
        <div className="relative">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-12 h-12 rounded-lg cursor-pointer border-2 border-border hover:border-primary transition-colors"
          />
        </div>

        {/* HEX Input */}
        <div className="flex-1 relative">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="#000000"
            className="w-full px-4 py-3 rounded-lg bg-card border-2 border-border text-body text-text-primary font-mono focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            maxLength={7}
          />
          <button
            onClick={handleCopy}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Preview */}
        {showPreview && (
          <div
            className="w-12 h-12 rounded-lg border-2 border-border"
            style={{ backgroundColor: value }}
          />
        )}
      </div>

      {/* Preset Colors */}
      <div className="flex flex-wrap gap-2 mt-3">
        {presetColors.map((color) => (
          <motion.button
            key={color}
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onChange(color)}
            className={cn(
              'w-8 h-8 rounded-lg border-2 transition-all',
              value === color ? 'border-primary ring-2 ring-primary/50' : 'border-border hover:border-primary'
            )}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
};
