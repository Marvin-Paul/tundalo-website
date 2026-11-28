const links = [
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#download', label: 'Download' },
  { href: '#screenshots', label: 'Screenshots' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface-2)]">
      <div className="shell py-9">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a href="#top" className="inline-flex items-center rounded-xl no-underline" aria-label="Tundalo home">
              <img src="/tundalo-logo.webp" alt="Tundalo" width={356} height={273} loading="lazy" className="brand-logo brand-logo-footer" />
            </a>
            <p className="mt-3 text-sm text-[var(--ink-soft)]">Built for small businesses in Uganda.</p>
            <p className="mt-1 text-xs font-semibold text-[var(--muted)]">Tundalo v1.4</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-[var(--ink-soft)] no-underline hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-8 border-t border-[var(--line)] pt-5 text-xs text-[var(--muted)]">
          Records stay on your Android phone or Windows PC.
        </p>
      </div>
    </footer>
  );
}
