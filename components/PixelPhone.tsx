import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';

type PixelPhoneProps = {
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

/** Front-view Pixel-style device built entirely in CSS around a real app screenshot. */
export function PixelPhone({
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
}: PixelPhoneProps) {
  const interactive = Boolean(onClick);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    onClick?.();
  };

  return (
    <div className={`phone-stage ${className}`} style={style}>
      <div
        className={`pixel-device ${deviceClassName}`}
        onClick={onClick}
        onKeyDown={onKeyDown}
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        aria-label={ariaLabel}
      >
        <div className="phone-viewport">
          {screen ?? (
            <img
              src={src ?? ''}
              alt={alt ?? ''}
              width={1080}
              height={2424}
              loading={loading}
              className={`phone-screen ${imageClassName}`}
            />
          )}
        </div>
        <span className="pixel-camera" aria-hidden="true" />
        <span className="pixel-glare" aria-hidden="true" />
        <span className="pixel-volume" aria-hidden="true" />
        <span className="pixel-power" aria-hidden="true" />
        <span className="pixel-sim" aria-hidden="true" />
        <span className="pixel-port" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}
