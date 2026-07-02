export function Tag({ children, variant = 'service' }) {
  if (variant === 'dark') {
    return (
      <span className="rounded-[20px] bg-dark-surface px-3.5 py-1.5 font-sans text-xs font-medium tracking-[0.06em] text-muted uppercase">
        {children}
      </span>
    );
  }

  return (
    <span className="rounded-[20px] border border-tag-border bg-tag-bg px-3.5 py-1.5 font-sans text-xs font-medium tracking-[0.06em] text-tag-text uppercase">
      {children}
    </span>
  );
}
