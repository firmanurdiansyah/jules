import React from 'react';
import * as Icons from 'lucide-react';
import { clsx } from 'clsx';

export interface AnimatedIconProps {
  name: keyof typeof Icons;
  size?: number;
  className?: string;
  animation?: 'pulse' | 'spin' | 'bounce' | 'glow' | 'none';
}

export const AnimatedIcon: React.FC<AnimatedIconProps> = ({
  name,
  size = 20,
  className,
  animation = 'none',
}) => {
  const IconComponent = (Icons[name] as React.ComponentType<{ size?: number; className?: string }>) || Icons.HelpCircle;

  const animationStyles = {
    none: '',
    pulse: 'animate-pulse text-cyan-400',
    spin: 'animate-spin text-indigo-500',
    bounce: 'animate-bounce text-amber-500',
    glow: 'drop-shadow-[0_0_8px_rgba(0,255,194,0.8)] text-[#00ffc2]',
  };

  return (
    <span className={clsx('inline-flex items-center justify-center shrink-0', animationStyles[animation], className)}>
      <IconComponent size={size} />
    </span>
  );
};
