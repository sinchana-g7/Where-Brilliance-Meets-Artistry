import { useState } from 'react';
import { CRAFT_CHAPTERS, MEDIA_URLS } from '../data/catalog';
import { BackgroundVideo } from './Media';

export function CraftsmanshipSection() {
  const [activeIndex, setActiveIndex] = useState(1); // Default Chapter 02 Polished by hand

  const activeChapter = CRAFT_CHAPTERS[activeIndex];
  const otherChapters = CRAFT_CHAPTERS.filter((_, idx) => idx !== activeIndex);

  return (
    <section
      id="craft"
      className="relative w-full min-h-screen bg-midnight-ink overflow-hidden flex flex-col justify-between border-t border-warm-gold/15 pt-24 scroll-mt-0"
    >
      <BackgroundVideo src={MEDIA_URLS.videos.craft} poster={MEDIA_URLS.images.pendantClasp} />

      {/* Subtle dark gradient scrim only where text sits over the video */}
      <div aria-hidden="true" className="craft-text-scrim absolute inset-0 z-10 pointer-events-none" />

      {/* Main Scroll-Driven Story Area */}
      <div className="relative z-20 flex-1 w-full px-gutter-lg md:px-page-margin grid grid-cols-12 items-center py-gutter-xl gap-gutter-md">
        {/* Left Edge: Vertical Progress Line with Three Interactive Gold Dots */}
        <aside aria-label="Craftsmanship chapters progress" className="col-span-2 lg:col-span-1 flex items-center justify-start">
          <div className="relative flex flex-col items-center justify-between h-48 py-gutter-xs">
            <div aria-hidden="true" className="absolute inset-y-2 w-px bg-warm-gold/35" />

            {CRAFT_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View chapter ${chapter.number}: ${chapter.shortLabel}`}
                  aria-current={isActive ? 'step' : undefined}
                  className={`relative z-10 flex items-center justify-center rounded-full transition-all duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold ${
                    isActive
                      ? 'w-6 h-6 border border-warm-gold bg-midnight-ink/70'
                      : 'w-5 h-5 hover:scale-110'
                  }`}
                >
                  <span
                    className={`rounded-full transition-all duration-state-change ${
                      isActive
                        ? 'w-2.5 h-2.5 bg-warm-gold dot-glow'
                        : 'w-2 h-2 bg-warm-gold/45 border border-warm-gold/60 hover:bg-warm-gold/80'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Open breathing room on left-centre so the craftsmanship video shines */}
        <div className="hidden lg:block lg:col-span-4" />

        {/* Centre-Right: Muted Chapter Captions + Large Dark Glass Panel */}
        <div className="col-span-10 lg:col-span-7 flex flex-col gap-gutter-md">
          {/* Interactive Chapter Captions above the panel */}
          <div className="flex items-center justify-between px-gutter-xs">
            {otherChapters.map((ch) => {
              const targetIdx = CRAFT_CHAPTERS.findIndex((c) => c.id === ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveIndex(targetIdx)}
                  className="font-label text-label-sm text-muted-lavender-grey hover:text-warm-gold tabular-nums transition-colors cursor-pointer"
                >
                  {ch.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Large Dark Glass Panel */}
          <article className="relative bg-midnight-ink/65 backdrop-blur-md border border-warm-gold/45 rounded-sm p-gutter-xl md:p-section flex flex-col gap-gutter-lg transition-all duration-surface-enter">
            <span aria-hidden="true" className="absolute top-4 right-5 w-1 h-1 rounded-full bg-glint-ice" />

            <div className="flex flex-wrap items-baseline gap-gutter-md sm:gap-gutter-lg">
              <span className="font-display text-display-lg md:text-display-xl text-warm-gold tabular-nums leading-none font-normal">
                {activeChapter.number}
              </span>

              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-champagne text-balance font-normal">
                {activeChapter.titlePrefix}
                <em className="italic text-warm-gold font-normal">{activeChapter.titleEmphasis}</em>
              </h2>
            </div>

            <p className="font-body text-body-lg text-muted-lavender-grey max-w-prose text-pretty">
              {activeChapter.description}
            </p>
          </article>
        </div>
      </div>

      {/* Bottom Row: Three Stat Blocks with Thin Gold Dividers */}
      <div className="relative z-20 w-full px-gutter-lg md:px-page-margin pb-gutter-xl pt-gutter-md">
        <div className="w-full bg-velvet-violet/45 backdrop-blur-md border border-warm-gold/30 rounded-sm grid grid-cols-1 md:grid-cols-3">
          <div className="px-gutter-xl py-gutter-lg flex items-baseline justify-center md:justify-start gap-gutter-md border-b md:border-b-0 md:border-r border-warm-gold/30">
            <span className="font-headline text-headline-lg text-champagne tabular-nums font-normal">
              72 hrs
            </span>
            <span className="font-body text-body-sm text-muted-lavender-grey">per piece</span>
          </div>

          <div className="px-gutter-xl py-gutter-lg flex items-baseline justify-center gap-gutter-md border-b md:border-b-0 md:border-r border-warm-gold/30">
            <span className="font-headline text-headline-lg text-champagne tabular-nums font-normal">
              18K
            </span>
            <span className="font-body text-body-sm text-muted-lavender-grey">hallmarked</span>
          </div>

          <div className="px-gutter-xl py-gutter-lg flex items-baseline justify-center md:justify-end gap-gutter-md">
            <span className="font-headline text-headline-lg text-champagne tabular-nums font-normal">
              100%
            </span>
            <span className="font-body text-body-sm text-muted-lavender-grey">hand-set</span>
          </div>
        </div>
      </div>
    </section>
  );
}
