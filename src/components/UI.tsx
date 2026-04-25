import React from 'react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children?: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  loading, 
  children, 
  ...props 
}: ButtonProps) => {
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
    outline: 'border border-slate-200 text-slate-600 hover:bg-slate-50',
    ghost: 'text-slate-600 hover:bg-slate-50',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-6 py-2.5 rounded-xl font-medium',
    lg: 'px-8 py-3.5 rounded-xl text-lg font-bold'
  };

  return (
    <button 
      className={cn(
        'inline-flex items-center justify-center transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <div className="h-4 w-4 border-2 border-current border-t-transparent animate-spin rounded-full mr-2" />
      ) : null}
      {children}
    </button>
  );
};

export const Card = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('glass-card p-6 rounded-2xl', className)} {...props}>
    {children}
  </div>
);

export const Input = ({ className, label, error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }) => (
  <div className="space-y-1.5">
    {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
    <input 
      className={cn(
        'w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400',
        error && 'border-red-500 focus:ring-red-500/20 focus:border-red-500',
        className
      )}
      {...props}
    />
    {error && <p className="text-xs font-medium text-red-500 mt-1">{error}</p>}
  </div>
);

export const Badge = ({ children, variant = 'info', className, ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: 'info' | 'success' | 'warning' | 'danger' }) => {
  const styles = {
    info: 'bg-blue-50 text-blue-600',
    success: 'bg-emerald-50 text-emerald-600',
    warning: 'bg-amber-50 text-amber-600',
    danger: 'bg-rose-50 text-rose-600'
  };
  return (
    <span 
      className={cn('px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider', styles[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
};
