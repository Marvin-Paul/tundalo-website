import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';

type HpLaptopProps = {
  src?: string;
  alt?: string;
  loading?: 'eager' | 'lazy';
  className?: string;
  deviceClassName?: string;
  imageClassName?: string;
  style?: CSSProperties;
  screen?: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
  children?: ReactNode;
};

/** Front-view HP-style laptop built in CSS around a real Windows app screenshot. */
export function HpLaptop({
  src,
  alt,
  loading = 'lazy',
  className = '',
  deviceClassName = '',
  imageClassName = '',
  style,
  screen,
  onClick,
  ariaLabel,
  children,
}: HpLaptopProps) {
  const interactive = Boolean(onClick);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    onClick?.();
  };

  return (
    <div className={`laptop-stage ${className}`} style={style}>
      <div
        className={`hp-laptop ${deviceClassName}`}
        onClick={onClick}
        onKeyDown={onKeyDown}
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        aria-label={ariaLabel}
      >
        <div className="laptop-lid">
          <div className="laptop-screen-wrap">
            {screen ?? (
              <img
                src={src ?? ''}
                alt={alt ?? ''}
                width={960}
                height={540}
                loading={loading}
                className={`laptop-screen ${imageClassName}`}
              />
            )}
            <span className="laptop-glare" aria-hidden="true" />
          </div>
          <span className="laptop-camera" aria-hidden="true" />
          <span className="hp-badge" aria-hidden="true">hp</span>
        </div>
        <div className="laptop-hinge" aria-hidden="true" />
        <div className="laptop-base" aria-hidden="true">
          <span className="laptop-keyboard" />
          <span className="laptop-trackpad" />
        </div>
      </div>
      {children}
    </div>
  );
}
