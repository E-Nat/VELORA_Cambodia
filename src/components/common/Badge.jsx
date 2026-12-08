const TONE_STYLES = {
  neutral: 'bg-surface-secondary text-ink-muted border-line',
  obsidian: 'bg-btn-primary text-btn-primary-ink border-btn-primary',
  silver: 'bg-surface-card text-ink border-line',
};

export default function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium tracking-wider uppercase ${TONE_STYLES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
