import { useState } from 'react';
import { Gem } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-velvet-violet via-aubergine to-midnight-ink text-warm-gold/70 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Gem className="w-6 h-6" strokeWidth={1.25} />
        {fallbackLabel && (
          <span className="font-display text-sm text-champagne/80 text-center px-2">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface BackgroundVideoProps {
  src: string;
  poster?: string;
  className?: string;
  ariaLabel?: string;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
}

export function BackgroundVideo({
  src,
  poster,
  className = '',
  ariaLabel,
  videoRef,
}: BackgroundVideoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(58,34,110,0.45)_0%,rgba(26,16,51,0.85)_50%,rgba(11,8,20,1)_100%)]"
      />
      {!failed && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
          aria-hidden={!ariaLabel}
          aria-label={ariaLabel}
          onError={() => setFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover z-0 pointer-events-none ${className}`}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
    </>
  );
}
