import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

export interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  hoverEffect?: boolean;
  glowColor?: 'blue' | 'emerald' | 'amber' | 'purple' | 'rose' | 'cyan' | 'none';
  variant?: 'default' | 'gradient' | 'dark';
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  hoverEffect = true,
  glowColor = 'none',
  variant = 'default',
  children,
  className = '',
  ...props
}) => {
  const glowClasses = {
    none: '',
    blue: 'hover:shadow-blue-500/10 hover:border-blue-500/40 dark:hover:shadow-blue-500/20',
    emerald: 'hover:shadow-emerald-500/10 hover:border-emerald-500/40 dark:hover:shadow-emerald-500/20',
    amber: 'hover:shadow-amber-500/10 hover:border-amber-500/40 dark:hover:shadow-amber-500/20',
    purple: 'hover:shadow-purple-500/10 hover:border-purple-500/40 dark:hover:shadow-purple-500/20',
    rose: 'hover:shadow-rose-500/10 hover:border-rose-500/40 dark:hover:shadow-rose-500/20',
    cyan: 'hover:shadow-cyan-500/10 hover:border-cyan-500/40 dark:hover:shadow-cyan-500/20',
  };

  const variantClasses = {
    default:
      'bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-md shadow-zinc-950/5 dark:shadow-black/20',
    gradient:
      'bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 border border-zinc-700/60 shadow-lg shadow-black/30',
    dark:
      'bg-zinc-900 dark:bg-zinc-950 border border-zinc-800 shadow-lg shadow-black/30',
  };

  return (
    <motion.div
      whileHover={hoverEffect ? { y: -2 } : undefined}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`relative rounded-2xl p-6 overflow-hidden transition-all duration-300 ${variantClasses[variant]} ${glowClasses[glowColor]} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
