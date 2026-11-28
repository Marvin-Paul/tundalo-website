'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { screenUrl, screenshots } from '@/data/site';
import { PixelPhone } from './PixelPhone';

const slides = [
  { file: '07-dashboard-indigo.png', label: 'Dashboard' },
  { file: '08-sales-list.png', label: 'Sales' },
  { file: '11-customers.png', label: 'Customers' },
  { file: '14-store-products.png', label: 'Store' },
  { file: '17-settings-appearance.png', label: 'Settings' },
  { file: '20-settings-plans-data.png', label: 'Plans' },
].map((slide) => ({
  ...slide,
  src: screenUrl(slide.file),
  alt: screenshots.find((item) => item.file === slide.file)?.alt ?? `Tundalo ${slide.label} screen.`,
}));

const CYCLE_MS = 4200;
const TRANSITION_MS = 720;

type HeroPhoneProps = {
  className?: string;
  style?: CSSProperties;
};

export function HeroPhone({ className, style }: HeroPhoneProps) {
  const [index, setIndex] = useState(0);
  const [outgoing, setOutgoing] = useState<number | null>(null);
  const [switching, setSwitching] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const goTo = useCallback((next: number) => {
    const current = indexRef.current;
    if (next === current) return;
    indexRef.current = next;
    setOutgoing(current);
    setIndex(next);
    setSwitching(true);
  }, []);

  const advance = useCallback(() => goTo((indexRef.current + 1) % slides.length), [goTo]);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(advance, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [advance, reducedMotion]);

  useEffect(() => {
    if (outgoing === null) return;
    const timer = window.setTimeout(() => setOutgoing(null), TRANSITION_MS);
    return () => window.clearTimeout(timer);
  }, [outgoing]);

  useEffect(() => {
    if (!switching) return;
    const timer = window.setTimeout(() => setSwitching(false), TRANSITION_MS);
    return () => window.clearTimeout(timer);
  }, [switching]);

  useEffect(() => {
    const upcoming = new window.Image();
    upcoming.src = slides[(index + 1) % slides.length].src;
  }, [index]);

  const screen = (
    <>
      {outgoing !== null && (
        <img
          key={`out-${outgoing}`}
          src={slides[outgoing].src}
          alt=""
          aria-hidden="true"
          width={1080}
          height={2424}
          className="phone-screen screen-out"
        />
      )}
      <img
        key={`in-${index}`}
        src={slides[index].src}
        alt={slides[index].alt}
        width={1080}
        height={2424}
        loading={index === 0 ? 'eager' : undefined}
        fetchPriority={index === 0 ? 'high' : undefined}
        className="phone-screen screen-in"
      />
      {outgoing !== null && <span key={`edge-${index}`} className="screen-edge" aria-hidden="true" />}
    </>
  );

  return (
    <PixelPhone
      className={`${className ?? ''} pixel-float`}
      style={style}
      deviceClassName={`cursor-pointer ${switching ? 'is-switching' : ''}`}
      ariaLabel="Show the next app screen"
      onClick={advance}
      screen={screen}
    >
      <div className="mt-4 flex flex-col items-center gap-2">
        <span aria-live="polite" className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
          {slides[index].label}
        </span>
        <div className="flex items-center gap-1.5" role="group" aria-label="Choose an app section">
          {slides.map((slide, i) => (
            <button
              key={slide.file}
              type="button"
              aria-label={`Show ${slide.label}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => goTo(i)}
              className="h-1.5 rounded-full border-0 transition-all duration-300"
              style={{
                width: i === index ? '1.5rem' : '0.375rem',
                background: i === index ? 'var(--accent)' : 'color-mix(in srgb, var(--muted) 45%, transparent)',
              }}
            />
          ))}
        </div>
        <span className="text-[0.65rem] text-[var(--faint-text)]">Tap the phone to explore</span>
      </div>
    </PixelPhone>
  );
}
