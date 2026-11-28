'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { desktopScreens } from '@/data/site';
import { HpLaptop } from './HpLaptop';

const slides = desktopScreens;
const CYCLE_MS = 3800;
const TRANSITION_MS = 720;

type DesktopShowcaseProps = {
  className?: string;
  style?: CSSProperties;
};

export function DesktopShowcase({ className, style }: DesktopShowcaseProps) {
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
          width={960}
          height={540}
          className="laptop-screen screen-out"
        />
      )}
      <img
        key={`in-${index}`}
        src={slides[index].src}
        alt={slides[index].alt}
        width={960}
        height={540}
        loading={index === 0 ? 'eager' : undefined}
        fetchPriority={index === 0 ? 'high' : undefined}
        className="laptop-screen screen-in"
      />
      {outgoing !== null && <span key={`edge-${index}`} className="screen-edge" aria-hidden="true" />}
    </>
  );

  return (
    <HpLaptop
      className={`${className ?? ''} laptop-float`}
      style={style}
      deviceClassName={`cursor-pointer ${switching ? 'is-switching' : ''}`}
      ariaLabel="Show the next Windows app screen"
      onClick={advance}
      screen={screen}
    >
      <div className="mt-5 flex flex-col items-center gap-2">
        <span aria-live="polite" className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
          {slides[index].label}
          <span className="ml-2 font-medium tracking-normal text-[var(--muted)]">
            {index + 1} / {slides.length}
          </span>
        </span>
        <div className="flex max-w-full flex-wrap justify-center gap-1.5" role="group" aria-label="Choose a Windows app screen">
          {slides.map((slide, i) => (
            <button
              key={slide.file}
              type="button"
              aria-label={`Show ${slide.label}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => goTo(i)}
              className="h-1.5 rounded-full border-0 transition-all duration-300"
              style={{
                width: i === index ? '1.25rem' : '0.375rem',
                background: i === index ? 'var(--accent)' : 'color-mix(in srgb, var(--muted) 45%, transparent)',
              }}
            />
          ))}
        </div>
        <span className="text-[0.65rem] text-[var(--faint-text)]">Tap the laptop to explore</span>
      </div>
    </HpLaptop>
  );
}
