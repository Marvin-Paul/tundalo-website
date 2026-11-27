'use client';

import { useEffect, useRef, useState } from 'react';
import { themes, type ThemeId } from '@/data/site';
import { CheckIcon, LogoMark, PaletteIcon } from './Icons';
import { useTheme } from './ThemeProvider';

const links = [
  { href: '#features', label: 'Features' },
  { href: '#screenshots', label: 'Screenshots' },
  { href: '#themes', label: 'Themes' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#download', label: 'Download' },
];

export function Header() {
  const { theme, setTheme } = useTheme();
  const [themeOpen, setThemeOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const themeRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!themeOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!themeRef.current?.contains(event.target as Node)) setThemeOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setThemeOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [themeOpen]);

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

  const activeTheme = themes.find((option) => option.id === theme) ?? themes[0];

  const chooseTheme = (id: ThemeId) => {
    setTheme(id);
    setThemeOpen(false);
    triggerRef.current?.focus();
  };

  const onThemeKeys = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const current = optionRefs.current.findIndex((node) => node === document.activeElement);
    const delta = event.key === 'ArrowDown' ? 1 : -1;
    const next = (current + delta + themes.length) % themes.length;
    optionRefs.current[next]?.focus();
  };

  return (
    <header className="glass-header sticky top-0 z-50">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 rounded-xl no-underline" aria-label="Tundalo home">
          <LogoMark className="h-9 w-9 shrink-0" />
          <span className="text-[1.05rem] font-bold tracking-[-0.02em]">Tundalo</span>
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
          <div className="relative hidden sm:block" ref={themeRef}>
            <button
              ref={triggerRef}
              type="button"
              className="pill"
              aria-haspopup="menu"
              aria-expanded={themeOpen}
              aria-controls="header-theme-menu"
              onClick={() => {
                setThemeOpen((open) => !open);
                if (!themeOpen) {
                  window.setTimeout(() => optionRefs.current[themes.findIndex((t) => t.id === theme)]?.focus(), 0);
                }
              }}
            >
              <span
                aria-hidden="true"
                className="inline-block h-4 w-4 rounded-full ring-2 ring-[var(--surface)]"
                style={{ background: activeTheme.brand[activeTheme.brand.length - 1] }}
              />
              {activeTheme.name}
              <PaletteIcon className="h-4 w-4 opacity-70" />
            </button>

            {themeOpen && (
              <div
                id="header-theme-menu"
                role="menu"
                aria-label="Choose a theme"
                onKeyDown={onThemeKeys}
                className="panel-in card absolute right-0 top-[calc(100%+0.75rem)] z-50 w-64 p-2"
              >
                {themes.map((option, index) => (
                  <button
                    key={option.id}
                    ref={(node) => {
                      optionRefs.current[index] = node;
                    }}
                    type="button"
                    role="menuitemradio"
                    aria-checked={theme === option.id}
                    onClick={() => chooseTheme(option.id)}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors hover:bg-[var(--accent-soft)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-6 w-6 shrink-0 rounded-full border border-[var(--line)]"
                      style={{ background: `linear-gradient(135deg, ${option.brand.join(', ')})` }}
                    />
                    <span className="flex-1">{option.name}</span>
                    {theme === option.id && <CheckIcon className="h-4 w-4 text-[var(--accent)]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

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
            <div className="mt-2 sm:hidden">
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Theme</span>
              <div className="flex flex-wrap gap-2">
                {themes.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={theme === option.id}
                    onClick={() => chooseTheme(option.id)}
                    className="pill"
                  >
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full"
                      style={{ background: `linear-gradient(135deg, ${option.brand.join(', ')})` }}
                    />
                    {option.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
