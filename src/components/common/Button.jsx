import { Link } from 'react-router-dom';

const VARIANT_STYLES = {
  primary:
    'bg-btn-primary text-btn-primary-ink hover:bg-btn-primary-hover border border-btn-primary',
  silver:
    'bg-surface-secondary text-ink hover:bg-line border border-line',
  outline:
    'bg-transparent text-ink border border-line hover:border-ink hover:bg-surface-secondary',
  outlineLight:
    'bg-transparent text-white border border-white/30 hover:border-white hover:bg-white/10',
  ghost:
    'bg-transparent text-ink-muted hover:text-ink hover:bg-surface-secondary border border-transparent',
};

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-sm sm:text-base',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
