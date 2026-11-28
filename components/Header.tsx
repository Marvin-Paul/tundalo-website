'use client';

import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '#features', label: 'Features' },
  { href: '#screenshots', label: 'Screenshots' },
  { href: '#windows', label: 'Windows' },
  { href: '#themes', label: 'Themes' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#download', label: 'Download' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    document.querySelector<HTMLAnchorElement>('#mobile-nav a')?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="glass-header sticky top-0 z-50">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-3">
        <a href="#top" className="flex items-center rounded-xl no-underline" aria-label="Tundalo home">
          <img src="/tundalo-logo.webp" alt="Tundalo" width={356} height={273} loading="eager" className="brand-logo" />
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--ink-soft)] no-underline transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#download" className="btn btn-primary hidden sm:inline-flex">
            Get Tundalo
          </a>

          <button
            ref={menuTriggerRef}
            type="button"
            className="pill px-3 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" className="flex h-4 w-4 flex-col justify-center gap-1">
              <span className="block h-0.5 w-full rounded bg-current" />
              <span className="block h-0.5 w-full rounded bg-current" />
              <span className="block h-0.5 w-full rounded bg-current" />
            </span>
            Menu
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="panel-in glass-header border-t border-[var(--line)] px-4 pb-4 pt-2 lg:hidden">
          <div className="shell grid gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--ink-soft)] no-underline hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
