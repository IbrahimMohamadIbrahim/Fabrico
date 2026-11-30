import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-charcoal text-cream border border-charcoal hover:bg-charcoal/90 active:bg-charcoal/95',
  secondary:
    'bg-transparent text-charcoal border border-charcoal hover:bg-charcoal hover:text-cream',
  gold:
    'bg-gold text-white border border-gold hover:bg-gold-dark hover:border-gold-dark',
  ghost:
    'bg-transparent text-charcoal border border-transparent hover:border-border hover:bg-white/60',
  danger:
    'bg-transparent text-red-700 border border-red-300 hover:bg-red-50',
};

const SIZES = {
  sm: 'px-4 py-2 text-[11px] tracking-[0.18em]',
  md: 'px-6 py-3 text-[11px] tracking-[0.2em]',
  lg: 'px-8 py-3.5 text-xs tracking-[0.22em]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2 uppercase font-medium rounded-[2px]',
    'transition-colors duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed',
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className,
  ].join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
}
