import type { Variants } from 'framer-motion';
import { motion } from 'framer-motion';

/**
 * Framer Motion animation presets
 * Reusable animation variants for consistent animations across the app
 */

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.3 }
  },
};

export const fadeOut: Variants = {
  visible: { opacity: 1 },
  hidden: { 
    opacity: 0,
    transition: { duration: 0.3 }
  },
};

export const slideUp: Variants = {
  hidden: { 
    opacity: 0,
    y: 20,
  },
  visible: { 
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' }
  },
};

export const slideDown: Variants = {
  hidden: { 
    opacity: 0,
    y: -20,
  },
  visible: { 
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' }
  },
};

export const slideLeft: Variants = {
  hidden: { 
    opacity: 0,
    x: 20,
  },
  visible: { 
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: 'easeOut' }
  },
};

export const slideRight: Variants = {
  hidden: { 
    opacity: 0,
    x: -20,
  },
  visible: { 
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: 'easeOut' }
  },
};

export const scaleIn: Variants = {
  hidden: { 
    opacity: 0,
    scale: 0.95,
  },
  visible: { 
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: 'easeOut' }
  },
};

export const scaleOut: Variants = {
  visible: { 
    opacity: 1,
    scale: 1,
  },
  hidden: { 
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.3, ease: 'easeOut' }
  },
};

export const hoverLift: Variants = {
  rest: { 
    y: 0,
    transition: { duration: 0.2 }
  },
  hover: { 
    y: -4,
    transition: { duration: 0.2 }
  },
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
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 }
  },
};

export const glow: Variants = {
  rest: { 
    boxShadow: '0 0 20px rgba(124, 92, 252, 0.3)',
    transition: { duration: 0.3 }
  },
  hover: { 
    boxShadow: '0 0 40px rgba(124, 92, 252, 0.5)',
    transition: { duration: 0.3 }
  },
};

export const pageTransition: Variants = {
  hidden: { 
    opacity: 0,
    y: 10,
  },
  visible: { 
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' }
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.3 }
  },
};

export const thinking: Variants = {
  animate: {
    opacity: [0.3, 1, 0.3],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

/**
 * Motion components with preset animations
 */
export const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={fadeIn}
    transition={{ delay }}
  >
    {children}
  </motion.div>
);

export const SlideUp = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={slideUp}
    transition={{ delay }}
  >
    {children}
  </motion.div>
);

export const ScaleIn = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={scaleIn}
  >
    {children}
  </motion.div>
);
