import { useEffect, useRef, useState } from 'react';
import { Diamond, Heart, Minus, Plus, Rotate3d } from 'lucide-react';
import { formatINR, PRODUCTS } from '../data/catalog';
import { Product } from '../types';
import { SafeImage } from './Media';

interface ProductDetailSectionProps {
  product: Product;
  isWishlisted: boolean;
  onSelectProduct: (productId: string) => void;
  onAddToBag: (product: Product, selectedOption: string) => void;
  onToggleWishlist: (productId: string) => void;
}

type AccordionKey = 'details' | 'craftsmanship' | 'shipping';

export function ProductDetailSection({
  product,
  isWishlisted,
  onSelectProduct,
  onAddToBag,
  onToggleWishlist,
}: ProductDetailSectionProps) {
  const [activeThumbIndex, setActiveThumbIndex] = useState(0);
  const [selectedLength, setSelectedLength] = useState(product.lengthOptions[1] || product.lengthOptions[0]);
  const [openAccordions, setOpenAccordions] = useState<Record<AccordionKey, boolean>>({
    details: true,
    craftsmanship: false,
    shipping: false,
  });

  // Drag-to-rotate state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const dragStartRef = useRef<{ x: number; angle: number; time: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);

  // Interactive loupe lens state
  const [loupePos, setLoupePos] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    setActiveThumbIndex(0);
    setSelectedLength(product.lengthOptions[1] || product.lengthOptions[0]);
    setRotationAngle(0);
  }, [product.id, product.lengthOptions]);

  const activeThumb = product.thumbs[activeThumbIndex] || product.thumbs[0];
  const showingVideo = Boolean(product.video && activeThumb?.isVideo);

  const toggleAccordion = (key: AccordionKey) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      angle: rotationAngle,
      time: videoRef.current?.currentTime || 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setLoupePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });

    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;

    if (showingVideo && videoRef.current && videoRef.current.duration) {
      const dur = videoRef.current.duration;
      const nextTime = (dragStartRef.current.time + (dx / rect.width) * dur) % dur;
      videoRef.current.currentTime = nextTime < 0 ? nextTime + dur : nextTime;
      setRotationAngle(Math.round((nextTime / dur) * 360));
    } else {
      const nextAngle = Math.max(-24, Math.min(24, dragStartRef.current.angle + dx * 0.14));
      setRotationAngle(nextAngle);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handlePointerLeave = () => {
    setIsDragging(false);
    dragStartRef.current = null;
    setLoupePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      id="product"
      className="relative w-full min-h-screen bg-midnight-ink flex flex-col justify-center border-t border-warm-gold/15 py-section scroll-mt-12"
    >
      <div className="w-full px-gutter-lg md:px-page-margin mb-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-sm text-muted-lavender-grey uppercase tracking-widest">
          Featured Study
        </span>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          {PRODUCTS.map((item) => {
            const active = item.id === product.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item.id)}
                className={`font-label text-label-sm px-3 py-1 rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-warm-gold text-warm-gold bg-velvet-violet/60'
                    : 'border-warm-gold/20 text-muted-lavender-grey hover:text-champagne hover:border-warm-gold/50'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content: Left 60% Media / Right 40% Product Panel */}
      <div className="w-full px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left 60% (7 of 12 cols): Media Frame + Thumbnails */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerLeave}
            role="region"
            aria-label={`Interactive product view for ${product.name}. Drag horizontally to rotate.`}
            className={`relative w-full h-[420px] sm:h-[520px] lg:h-[580px] rounded-lg border border-warm-gold/70 overflow-hidden bg-midnight-ink select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {showingVideo && product.video ? (
              <video
                ref={videoRef}
                key={product.video}
                autoPlay={!isDragging}
                muted
                loop
                playsInline
                poster={product.image}
                aria-label={`Rotating ${product.name}`}
                className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
              >
                <source src={product.video} type="video/mp4" />
              </video>
            ) : (
              <div
                style={{
                  transform: `perspective(1000px) rotateY(${rotationAngle}deg) scale(${isDragging ? 1.03 : 1})`,
                }}
                className="w-full h-full transition-transform duration-150 ease-out"
              >
                <SafeImage
                  src={activeThumb?.image || product.image}
                  alt={activeThumb?.alt || product.name}
                  fallbackLabel={product.name}
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
            )}

            {/* Glass Chip: "Drag to rotate" */}
            <div className="absolute top-gutter-lg left-gutter-lg z-20 inline-flex items-center gap-gutter-sm bg-velvet-violet/70 backdrop-blur-md border border-warm-gold/50 rounded-full px-gutter-md py-gutter-xs pointer-events-none">
              <Rotate3d className="w-4 h-4 text-warm-gold" strokeWidth={1.5} />
              <span className="font-label text-label-sm text-champagne">
                {isDragging ? `Rotating ${Math.abs(Math.round(rotationAngle))}°` : 'Drag to rotate'}
              </span>
            </div>

            {/* Signature Element: Interactive Loupe Cursor Ring */}
            <div
              style={
                loupePos.active
                  ? {
                      left: `${loupePos.x}px`,
                      top: `${loupePos.y}px`,
                      right: 'auto',
                      bottom: 'auto',
                      transform: 'translate(-50%, -50%)',
                    }
                  : undefined
              }
              className={`absolute z-20 flex flex-col items-center gap-gutter-xs pointer-events-none transition-[transform,opacity] duration-150 ease-out ${
                loupePos.active ? '' : 'bottom-gutter-xl right-gutter-xl'
              }`}
            >
              <div className="relative w-24 h-24 rounded-full border border-warm-gold/90 bg-velvet-violet/10 backdrop-blur-xs loupe-ring-shadow flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border border-warm-gold/30" />
                <span aria-hidden="true" className="absolute top-3 right-4 w-1 h-1 rounded-full bg-glint-ice" />
                <span aria-hidden="true" className="absolute bottom-3 left-4 w-1 h-1 rounded-full bg-glint-rose" />
              </div>
              <span className="font-label text-label-sm text-champagne uppercase tracking-widest bg-midnight-ink/70 backdrop-blur-sm px-gutter-sm py-gutter-xs rounded-sm border border-warm-gold/30 whitespace-nowrap">
                Look closer
              </span>
            </div>
          </div>

          {/* Row of Four Small Thumbnails */}
          <div className="grid grid-cols-4 gap-gutter-md">
            {product.thumbs.map((thumb, index) => {
              const isSelected = index === activeThumbIndex;
              return (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => {
                    setActiveThumbIndex(index);
                    setRotationAngle(0);
                  }}
                  aria-label={`${thumb.label} thumbnail`}
                  aria-pressed={isSelected}
                  className={`group relative h-20 sm:h-24 rounded-sm overflow-hidden border bg-aubergine/60 transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold ${
                    isSelected ? 'border-warm-gold ring-1 ring-warm-gold/40' : 'border-warm-gold/30 hover:border-warm-gold'
                  }`}
                >
                  <SafeImage
                    src={thumb.image}
                    alt={thumb.alt}
                    fallbackLabel={thumb.label}
                    className={`w-full h-full object-cover transition-transform duration-200 ${
                      isSelected ? 'scale-105' : 'group-hover:scale-105 opacity-80 group-hover:opacity-100'
                    }`}
                  />
                  {thumb.isVideo && product.video && (
                    <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-sm bg-midnight-ink/80 border border-warm-gold/40 font-label text-[10px] text-champagne tracking-wider">
                      360°
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 40% (5 of 12 cols): Product Panel */}
        <aside
          aria-label="Product details and purchase options"
          className="lg:col-span-5 bg-velvet-violet/45 backdrop-blur-md border border-warm-gold/35 rounded-sm p-gutter-xl flex flex-col gap-gutter-md"
        >
          {/* Small Gold Caption + Certified Marker */}
          <div className="flex items-center justify-between gap-gutter-md">
            <span className="font-label text-label-md text-warm-gold uppercase tracking-widest">
              {product.collectionLabel}
            </span>

            {product.certified && (
              <span className="inline-flex items-center gap-gutter-xs text-champagne font-label text-label-sm">
                <Diamond className="w-3.5 h-3.5 text-warm-gold" strokeWidth={1.5} />
                Certified
              </span>
            )}
          </div>

          {/* Title & Price */}
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-champagne text-balance font-normal">
              {product.titlePrefix}
              <em className="italic text-warm-gold font-normal">{product.titleEmphasis}</em>
              {product.titleSuffix || ''}
            </h2>

            <div className="flex items-baseline gap-gutter-md pt-gutter-xs">
              <span className="font-headline text-headline-md text-champagne tabular-nums">
                {formatINR(product.price)}
              </span>
              <span className="font-body text-body-sm text-muted-lavender-grey">
                inclusive of taxes
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="font-body text-body-md text-muted-lavender-grey text-pretty">
            {product.description}
          </p>

          {/* Chain Length / Size Selector */}
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <span className="font-label text-label-sm text-muted-lavender-grey uppercase tracking-widest">
              {product.lengthLabel}
            </span>
            <div role="radiogroup" aria-label={product.lengthLabel} className="grid grid-cols-3 gap-gutter-sm">
              {product.lengthOptions.map((option) => {
                const isSelected = selectedLength === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedLength(option)}
                    className={`py-gutter-sm rounded-sm border font-label text-label-md tabular-nums transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold ${
                      isSelected
                        ? 'border-warm-gold bg-warm-gold text-midnight-ink'
                        : 'border-warm-gold/40 bg-aubergine/60 text-champagne hover:border-warm-gold'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={() => onAddToBag(product, selectedLength)}
              className="lumen-glow w-full inline-flex items-center justify-center bg-warm-gold text-midnight-ink border border-warm-gold rounded-sm px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-champagne transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              Add to Bag
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              className={`lumen-glow w-full inline-flex items-center justify-center gap-2 backdrop-blur-md border rounded-sm px-gutter-xl py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold ${
                isWishlisted
                  ? 'bg-aubergine/90 border-warm-gold text-warm-gold'
                  : 'bg-aubergine/40 border-warm-gold/60 text-champagne hover:border-warm-gold hover:bg-aubergine/70'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-warm-gold' : ''}`} strokeWidth={1.5} />
              {isWishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}
            </button>
          </div>

          {/* Accordions */}
          <div className="flex flex-col border-t border-warm-gold/25 pt-gutter-xs">
            {[
              { key: 'details' as const, label: 'Details', content: product.details },
              { key: 'craftsmanship' as const, label: 'Craftsmanship', content: product.craftsmanship },
              { key: 'shipping' as const, label: 'Shipping and Care', content: product.shippingAndCare },
            ].map((section, idx) => {
              const isExpanded = openAccordions[section.key];
              return (
                <div
                  key={section.key}
                  className={`py-gutter-sm ${idx < 2 ? 'border-b border-warm-gold/25' : ''}`}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleAccordion(section.key)}
                    className="w-full flex items-center justify-between text-left py-gutter-xs cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold rounded-sm"
                  >
                    <span className="font-label text-label-lg text-champagne">{section.label}</span>
                    {isExpanded ? (
                      <Minus className="w-4 h-4 text-warm-gold shrink-0" strokeWidth={1.5} />
                    ) : (
                      <Plus className="w-4 h-4 text-warm-gold shrink-0" strokeWidth={1.5} />
                    )}
                  </button>
                  {isExpanded && (
                    <div className="pt-gutter-xs pb-gutter-xs">
                      <p className="font-body text-body-sm text-muted-lavender-grey text-pretty">
                        {section.content}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}
