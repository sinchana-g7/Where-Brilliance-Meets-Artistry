import { useState } from 'react';
import { MEDIA_URLS } from '../data/catalog';
import { BackgroundVideo } from './Media';

interface HeroSectionProps {
  onDiscoverCollections: () => void;
  onWatchCraft: () => void;
  onLookCloser: () => void;
}

export function HeroSection({
  onDiscoverCollections,
  onWatchCraft,
  onLookCloser,
}: HeroSectionProps) {
  const [loupeOffset, setLoupeOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.65;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setLoupeOffset({
      x: Math.max(-48, Math.min(48, relX * 80)),
      y: Math.max(-40, Math.min(40, relY * 68)),
    });
  };

  const handleMouseLeave = () => {
    setLoupeOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-screen bg-midnight-ink overflow-hidden flex flex-col justify-between pt-20"
    >
      <BackgroundVideo src={MEDIA_URLS.videos.hero} poster={MEDIA_URLS.images.rings} />

      {/* Subtle dark gradient scrim only where text sits over the video */}
      <div aria-hidden="true" className="hero-text-scrim absolute inset-0 z-10 pointer-events-none" />

      {/* Main Hero Content */}
      <div className="relative z-20 flex-1 w-full px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-lg">
        {/* Left-Centre Editorial Column */}
        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg py-section">
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-champagne text-balance font-normal">
            Jewellery, <em className="italic text-warm-gold font-normal">revealed</em> by light.
          </h1>

          <p className="font-body text-body-lg text-muted-lavender-grey max-w-prose text-pretty">
            Hand-finished in 18k gold. Set to catch every flicker.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              onClick={onDiscoverCollections}
              className="lumen-glow inline-flex items-center justify-center bg-warm-gold text-midnight-ink border border-warm-gold rounded-sm px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-champagne transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              Discover the Collection
            </button>

            <button
              type="button"
              onClick={onWatchCraft}
              className="lumen-glow inline-flex items-center justify-center bg-velvet-violet/40 backdrop-blur-md text-champagne border border-warm-gold/70 hover:border-warm-gold hover:bg-velvet-violet/70 rounded-sm px-gutter-xl py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold"
            >
              Watch the Craft
            </button>
          </div>
        </div>

        {/* Right-Centre Signature Element: Interactive Loupe Cursor Ring */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-56 lg:min-h-72">
          <button
            type="button"
            onClick={onLookCloser}
            aria-label="Inspect featured piece closer"
            style={{
              transform: `translate3d(${loupeOffset.x + 16}px, ${loupeOffset.y + 8}px, 0)`,
            }}
            className="group relative flex flex-col items-center gap-gutter-sm transition-transform duration-loupe-glide ease-loupe-glide cursor-pointer focus-visible:outline-none"
          >
            <div className="relative w-28 h-28 rounded-full border border-warm-gold/90 bg-velvet-violet/10 backdrop-blur-xs loupe-ring-shadow flex items-center justify-center group-hover:scale-105 transition-transform duration-state-change">
              <div className="w-24 h-24 rounded-full border border-warm-gold/25 group-hover:border-warm-gold/55 transition-colors" />
              <span aria-hidden="true" className="absolute top-3 right-5 w-1 h-1 rounded-full bg-glint-ice" />
              <span aria-hidden="true" className="absolute bottom-4 left-4 w-1 h-1 rounded-full bg-glint-rose" />
            </div>
            <span className="font-label text-label-sm text-champagne uppercase tracking-widest bg-midnight-ink/60 backdrop-blur-sm px-gutter-sm py-gutter-xs rounded-sm border border-warm-gold/30 group-hover:border-warm-gold group-hover:text-warm-gold transition-colors">
              Look closer
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 w-full px-gutter-lg md:px-page-margin pb-gutter-xl pt-gutter-md grid grid-cols-3 items-end">
        <div className="flex items-center">
          <span className="font-label text-label-sm text-muted-lavender-grey whitespace-nowrap">
            The Light Edit, 2027
          </span>
        </div>

        <button
          type="button"
          onClick={onDiscoverCollections}
          className="group flex flex-col items-center justify-end gap-gutter-sm cursor-pointer focus-visible:outline-none"
        >
          <div aria-hidden="true" className="w-px h-8 bg-warm-gold/70 group-hover:h-10 transition-all duration-200" />
          <span className="font-label text-label-sm text-champagne/90 group-hover:text-warm-gold transition-colors whitespace-nowrap">
            Scroll to reveal
          </span>
        </button>

        <div />
      </div>
    </section>
  );
}
