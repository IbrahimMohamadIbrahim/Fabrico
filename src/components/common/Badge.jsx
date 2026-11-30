export default function Badge({ children, variant = 'default', className = '' }) {
  const styles = {
    default: 'bg-cream border border-border text-charcoal',
    gold: 'bg-gold/15 border border-gold/40 text-charcoal bg-twill',
    dark: 'bg-charcoal text-cream border border-charcoal',
  };

  return (
    <span
      className={[
        'inline-flex items-center px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] font-medium rounded-[1px]',
        styles[variant] || styles.default,
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}
