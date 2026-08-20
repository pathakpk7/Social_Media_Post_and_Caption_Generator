import type { Variants } from 'framer-motion';

export const workspaceVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

export const sidebarVariants: Variants = {
  expanded: { width: '16rem', opacity: 1 },
  collapsed: { width: '5rem', opacity: 1 },
  hidden: { width: 0, opacity: 0 },
};

export const previewVariants: Variants = {
  hidden: { opacity: 0, width: 0 },
  visible: { opacity: 1, width: '24rem' },
  exit: { opacity: 0, width: 0 },
};

export const panelVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
};

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const shimmerVariants: Variants = {
  initial: { x: '-100%' },
  animate: { x: '100%' },
};
