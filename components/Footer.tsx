import { LogoMark } from './Icons';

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
            <a href="#top" className="inline-flex items-center gap-2.5 rounded-xl no-underline" aria-label="Tundalo home">
              <LogoMark className="h-9 w-9" />
              <span className="text-base font-bold tracking-[-0.02em]">Tundalo</span>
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
          Records stay on your device.
        </p>
      </div>
    </footer>
  );
}
