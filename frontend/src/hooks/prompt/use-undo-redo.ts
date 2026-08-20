import * as React from 'react';

export interface UndoRedoOptions<T> {
  maxHistory?: number;
  onUndo?: (state: T) => void;
  onRedo?: (state: T) => void;
}

export const useUndoRedo = <T extends any>(
  initialState: T,
  options: UndoRedoOptions<T> = {}
) => {
  const { maxHistory = 50, onUndo, onRedo } = options;
  
  const [state, setState] = React.useState<T>(initialState);
  const [history, setHistory] = React.useState<T[]>([initialState]);
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const canUndo = currentIndex > 0;
  const canRedo = currentIndex < history.length - 1;

  const pushState = React.useCallback((newState: T) => {
    setHistory(prev => {
      const newHistory = prev.slice(0, currentIndex + 1);
      if (newHistory.length >= maxHistory) {
        newHistory.shift();
      }
      return [...newHistory, newState];
    });
    setCurrentIndex(prev => Math.min(prev + 1, maxHistory - 1));
    setState(newState);
  }, [currentIndex, maxHistory]);

  const undo = React.useCallback(() => {
    if (canUndo) {
      const newIndex = currentIndex - 1;
      const prevState = history[newIndex];
      setCurrentIndex(newIndex);
      setState(prevState);
      onUndo?.(prevState);
    }
  }, [canUndo, currentIndex, history, onUndo]);

  const redo = React.useCallback(() => {
    if (canRedo) {
      const newIndex = currentIndex + 1;
      const nextState = history[newIndex];
      setCurrentIndex(newIndex);
      setState(nextState);
      onRedo?.(nextState);
    }
  }, [canRedo, currentIndex, history, onRedo]);

  const reset = React.useCallback((newState: T) => {
    setHistory([newState]);
    setCurrentIndex(0);
    setState(newState);
  }, []);

  const clear = React.useCallback(() => {
    setHistory([initialState]);
    setCurrentIndex(0);
    setState(initialState);
  }, [initialState]);

  return {
    state,
    setState: pushState,
    undo,
    redo,
    canUndo,
    canRedo,
    reset,
    clear,
    historyLength: history.length,
    currentIndex,
  };
};
