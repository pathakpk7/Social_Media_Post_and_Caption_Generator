import * as React from 'react';
import { memo, lazy, Suspense } from 'react';

/**
 * Performance utilities for memoization and lazy loading
 */

export const createMemoizedComponent = <P extends object,>(
  Component: React.ComponentType<P>,
  arePropsEqual?: (prevProps: P, nextProps: P) => boolean
) => {
  return memo(Component, arePropsEqual);
};

export const createLazyComponent = <P extends object,>(
  importFn: () => Promise<{ default: React.ComponentType<P> }>,
  fallback?: React.ReactNode
) => {
  const LazyComponent = lazy(importFn);
  
  return (props: P) => (
    <Suspense fallback={fallback || <div>Loading...</div>}>
      <LazyComponent {...props} />
    </Suspense>
  );
};

export const debounce = <T extends (...args: any[]) => any,>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout>;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const throttle = <T extends (...args: any[]) => any,>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

export const useCallbackMemo = <T extends (...args: any[]) => any,>(
  callback: T,
  deps: React.DependencyList
) => {
  return React.useCallback(callback, deps);
};

export const useMemoMemo = <T,>(factory: () => T, deps: React.DependencyList) => {
  return React.useMemo(factory, deps);
};
