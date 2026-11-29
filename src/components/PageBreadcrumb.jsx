export default function PageBreadcrumb({ items, tone = 'light' }) {
  const toneClass = tone === 'dark' ? 'text-ink/55' : 'text-ivory/60';
  return (
    <nav aria-label="Breadcrumb" className={`font-mono text-[10px] uppercase tracking-[0.18em] sm:text-[11px] ${toneClass}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href ? (
              <a href={item.href} className="transition-colors hover:text-champagne focus-visible:text-champagne">
                {item.label}
              </a>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
            {index < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
