import { Input } from '@/components/forms/input';
import { Search } from 'lucide-react';

interface AssetSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const AssetSearch = ({ value, onChange, placeholder = 'Search assets...' }: AssetSearchProps) => {
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-11 pr-10"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
        >
        </button>
      )}
    </div>
  );
};
