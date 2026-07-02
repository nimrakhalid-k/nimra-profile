import { Tag } from './tag';

export function SubscribeForm({ buttonLabel = 'Subscribe', className = '', nested = false, maxWidth = '480px' }) {
  const form = (
    <form
      className={`flex overflow-hidden rounded-[30px] p-1 pl-[22px] ${nested ? 'bg-dark-surface' : 'bg-ink'}`}
      style={{ maxWidth }}
      action="#"
      method="post"
    >
      <input
        type="email"
        name="email"
        required
        placeholder="your@email.com"
        className="min-w-0 flex-1 border-none bg-transparent text-[15px] text-cream outline-none placeholder:text-muted-light"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-3xl border-none bg-terracotta px-6 py-3 text-sm font-medium whitespace-nowrap text-cream"
      >
        {buttonLabel}
      </button>
    </form>
  );

  return <div className={className}>{form}</div>;
}

export function ServiceTags({ tags, variant = 'light' }) {
  const isDark = variant === 'dark';

  return (
    <div className="mt-auto flex flex-wrap gap-2 pt-1">
      {tags.map((tag) => (
        <Tag key={tag} variant={isDark ? 'dark' : 'service'}>
          {tag}
        </Tag>
      ))}
    </div>
  );
}
