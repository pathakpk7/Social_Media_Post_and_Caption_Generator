import * as React from 'react';

export interface AutosaveOptions {
  key: string;
  interval?: number;
  onSave?: (data: any) => void;
  onRestore?: (data: any) => void;
}

export const useAutosave = <T extends any>(
  data: T,
  options: AutosaveOptions
) => {
  const { key, interval = 5000, onSave, onRestore } = options;
  const [lastSaved, setLastSaved] = React.useState<Date | null>(null);
  const [isSaving, setIsSaving] = React.useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = React.useState(false);

  // Restore saved data on mount
  React.useEffect(() => {
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        const parsedData = JSON.parse(saved);
        onRestore?.(parsedData);
        setLastSaved(new Date());
      } catch (error) {
        console.error('Failed to restore autosaved data:', error);
      }
    }
  }, [key, onRestore]);

  // Autosave on interval
  React.useEffect(() => {
    if (!hasUnsavedChanges) return;

    const timer = setTimeout(() => {
      setIsSaving(true);
      try {
        localStorage.setItem(key, JSON.stringify(data));
        onSave?.(data);
        setLastSaved(new Date());
        setHasUnsavedChanges(false);
      } catch (error) {
        console.error('Failed to autosave:', error);
      } finally {
        setIsSaving(false);
      }
    }, interval);

    return () => clearTimeout(timer);
  }, [data, key, interval, hasUnsavedChanges, onSave]);

  // Track changes
  React.useEffect(() => {
    setHasUnsavedChanges(true);
  }, [data]);

  const saveNow = React.useCallback(() => {
    setIsSaving(true);
    try {
      localStorage.setItem(key, JSON.stringify(data));
      onSave?.(data);
      setLastSaved(new Date());
      setHasUnsavedChanges(false);
    } catch (error) {
      console.error('Failed to save:', error);
    } finally {
      setIsSaving(false);
    }
  }, [data, key, onSave]);

  const clearSaved = React.useCallback(() => {
    localStorage.removeItem(key);
    setLastSaved(null);
    setHasUnsavedChanges(false);
  }, [key]);

  return {
    lastSaved,
    isSaving,
    hasUnsavedChanges,
    saveNow,
    clearSaved,
  };
};
