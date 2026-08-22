import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface MotionEffectProps extends HTMLMotionProps<'div'> {
  effect?: 'fade' | 'slideUp' | 'scale' | 'hoverScale';
  children: React.ReactNode;
}

export const MotionEffect: React.FC<MotionEffectProps> = ({
  effect = 'fade',
  children,
  className,
  ...props
}) => {
  const effects = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.3 },
    },
    slideUp: {
      initial: { opacity: 0, y: 15 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3 },
    },
    scale: {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.2 },
    },
    hoverScale: {
      whileHover: { scale: 1.02 },
      whileTap: { scale: 0.98 },
    },
  };

  return (
    <motion.div className={className} {...effects[effect]} {...props}>
      {children}
    </motion.div>
  );
};
