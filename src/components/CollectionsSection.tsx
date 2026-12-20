import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, MEDIA_URLS } from '../data/catalog';
import { CollectionFilter } from '../types';
import { BackgroundVideo, SafeImage } from './Media';

interface CollectionsSectionProps {
  selectedProductId: string;
  onSelectCollection: (featuredProductId: string) => void;
}

const FILTERS: { id: CollectionFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'gemstone', label: 'Gemstone' },
  { id: 'gold', label: 'Gold' },
  { id: 'new', label: 'New' },
];

export function CollectionsSection({
  selectedProductId,
  onSelectCollection,
}: CollectionsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CollectionFilter>('all');
  const [hoveredCardId, setHoveredCardId] = useState<string>('earrings');

  const visibleCollections =
    activeFilter === 'all'
      ? COLLECTIONS
      : COLLECTIONS.filter((col) => col.categories.includes(activeFilter));

  return (
    <section
      id="collections"
      className="relative w-full min-h-screen bg-midnight-ink flex flex-col border-t border-warm-gold/15 scroll-mt-0"
    >
      {/* Top Video Band (~405px high) */}
      <div className="relative w-full h-[340px] md:h-[405px] overflow-hidden flex flex-col justify-end shrink-0">
        <BackgroundVideo src={MEDIA_URLS.videos.collections} poster={MEDIA_URLS.images.necklaces} />

        {/* Dark gradient at the bottom (and subtle top edge) */}
        <div aria-hidden="true" className="collections-video-scrim absolute inset-0 z-10 pointer-events-none" />

        {/* Video Overlay Heading */}
        <div className="relative z-20 w-full px-gutter-lg md:px-page-margin pb-gutter-xl flex flex-col items-start gap-gutter-sm">
          <span className="font-label text-label-md text-warm-gold uppercase tracking-widest">
            The Collections
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-champagne text-balance font-normal">
            Four ways to <em className="italic text-warm-gold font-normal">catch</em> the light.
          </h2>
        </div>
      </div>

      {/* Lower Section: Filter Controls + Horizontal Scroll Gallery */}
      <div className="relative z-20 flex-1 w-full px-gutter-lg md:px-page-margin pt-gutter-md pb-section flex flex-col justify-between gap-gutter-lg">
        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div role="tablist" aria-label="Filter collections" className="flex flex-wrap items-center gap-gutter-sm">
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex items-center justify-center px-gutter-lg py-gutter-xs rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0 border focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold ${
                    isSelected
                      ? 'bg-warm-gold text-midnight-ink border-warm-gold'
                      : 'bg-velvet-violet/60 backdrop-blur-md text-champagne border-warm-gold/40 hover:border-warm-gold'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <span className="font-body text-body-sm text-muted-lavender-grey tabular-nums">
            {visibleCollections.length}{' '}
            {visibleCollections.length === 1 ? 'collection' : 'collections'}
          </span>
        </div>

        {/* Horizontal Scroll Gallery with Visible Thin Gold Scrollbar */}
        <div className="gold-scrollbar w-full overflow-x-auto pt-gutter-sm pb-gutter-md">
          <div className="flex items-stretch gap-gutter-lg min-w-max lg:min-w-0">
            {visibleCollections.map((col) => {
              const isElevated = hoveredCardId === col.id;
              const isCurrentProduct = selectedProductId === col.featuredProductId;
              return (
                <button
                  key={col.id}
                  type="button"
                  onMouseEnter={() => setHoveredCardId(col.id)}
                  onFocus={() => setHoveredCardId(col.id)}
                  onClick={() => onSelectCollection(col.featuredProductId)}
                  className={`group text-left w-72 sm:w-80 lg:flex-1 lg:min-w-[260px] shrink-0 backdrop-blur-md rounded-sm overflow-hidden flex flex-col transition-all duration-state-change ease-state-change cursor-pointer border focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold ${
                    isElevated
                      ? 'card-hovered bg-aubergine/90 border-warm-gold -translate-y-2'
                      : 'lumen-glow bg-aubergine/80 border-warm-gold/40 hover:border-warm-gold hover:-translate-y-2'
                  }`}
                >
                  <div
                    className={`relative w-full h-64 overflow-hidden bg-midnight-ink border-b ${
                      isElevated ? 'border-warm-gold/50' : 'border-warm-gold/25'
                    }`}
                  >
                    <SafeImage
                      src={col.image}
                      alt={col.alt}
                      fallbackLabel={col.name}
                      className={`w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter ${
                        isElevated ? 'scale-105' : 'group-hover:scale-105'
                      }`}
                    />
                    {isElevated && (
                      <span
                        aria-hidden="true"
                        className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-glint-ice"
                      />
                    )}
                  </div>
                  <div className="p-gutter-lg flex items-end justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-headline-md text-champagne font-normal">
                        {col.name}
                      </h3>
                      <p className="font-body text-body-sm text-muted-lavender-grey tabular-nums">
                        {col.pieceCount} pieces
                        {isCurrentProduct ? ' · Viewing' : ''}
                      </p>
                    </div>
                    <ArrowRight
                      className={`w-[18px] h-[18px] text-warm-gold transition-transform duration-state-change shrink-0 ${
                        isElevated ? 'translate-x-1' : 'group-hover:translate-x-1'
                      }`}
                      strokeWidth={1.4}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
