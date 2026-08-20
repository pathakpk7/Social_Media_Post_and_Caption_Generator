/**
 * Accessibility utilities for keyboard navigation and screen reader support
 */

export const focusableElements = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export const trapFocus = (element: HTMLElement) => {
  const focusableContent = element.querySelectorAll(focusableElements);
  const firstFocusable = focusableContent[0] as HTMLElement;
  const lastFocusable = focusableContent[focusableContent.length - 1] as HTMLElement;

  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  });
};

export const announceToScreenReader = (message: string) => {
  const announcement = document.createElement('div');
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', 'polite');
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  
  document.body.appendChild(announcement);
  
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
};

export const setFocus = (element: HTMLElement | null) => {
  if (element) {
    element.focus();
  }
};

export const getFocusableElements = (container: HTMLElement) => {
  return Array.from(container.querySelectorAll(focusableElements)) as HTMLElement[];
};

export const isFocusable = (element: HTMLElement) => {
  return element.matches(focusableElements);
};
