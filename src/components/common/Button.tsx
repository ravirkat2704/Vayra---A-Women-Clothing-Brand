import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

type ButtonAsLink = BaseProps & {
  to: string;
  onClick?: () => void;
  'aria-label'?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#54202C] text-[#F7F3ED] border border-[#54202C] hover:bg-[#3C151E] hover:border-[#3C151E] shadow-sm',
  secondary:
    'bg-[#242122] text-[#FFFFFF] border border-[#242122] hover:bg-[#3B3638]',
  outline:
    'bg-transparent text-[#242122] border border-[#242122]/30 hover:border-[#54202C] hover:text-[#54202C]',
  ghost:
    'bg-transparent text-[#242122] border border-transparent hover:bg-[#DCCDBB]/35',
  gold:
    'bg-[#B18A55] text-[#FFFFFF] border border-[#B18A55] hover:bg-[#9C7745]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[11px] tracking-[0.16em]',
  md: 'px-6 py-3 text-xs tracking-[0.18em]',
  lg: 'px-8 py-3.5 text-xs tracking-[0.2em]',
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
  } = props;

  const base = `inline-flex items-center justify-center gap-2 uppercase font-medium transition-all duration-300 rounded-none disabled:opacity-45 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} aria-label={props['aria-label']} className={base}>
        {children}
      </Link>
    );
  }

  const { to: _unused, variant: _v, size: _s, ...buttonProps } = props as ButtonAsButton;
  return (
    <button {...buttonProps} className={base}>
      {children}
    </button>
  );
}
