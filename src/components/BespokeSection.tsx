import { useState } from 'react';
import { formatINR, GEMSTONES, MEDIA_URLS, METAL_OPTIONS } from '../data/catalog';
import { GemstoneKey, MetalOption } from '../types';
import { BackgroundVideo, SafeImage } from './Media';

interface BespokeCommissionPayload {
  gemstoneName: string;
  gemstoneKey: GemstoneKey;
  gemstoneImage: string;
  metal: MetalOption;
  ringSize: string;
  engraving: string;
  price: number;
}

interface BespokeSectionProps {
  onBeginBespoke: (payload: BespokeCommissionPayload) => void;
}

const RING_SIZES = ['5', '6', '7', '8', '9'];

export function BespokeSection({ onBeginBespoke }: BespokeSectionProps) {
  const [selectedGemKey, setSelectedGemKey] = useState<GemstoneKey>('amethyst');
  const [selectedMetal, setSelectedMetal] = useState<MetalOption>('Yellow Gold');
  const [ringSize, setRingSize] = useState('6');
  const [engraving, setEngraving] = useState('For Ananya, always');

  const selectedGem = GEMSTONES.find((g) => g.key === selectedGemKey) || GEMSTONES[3];
  const metalDelta = METAL_OPTIONS.find((m) => m.label === selectedMetal)?.priceDelta || 0;
  const estimatedPrice = selectedGem.basePrice + metalDelta;

  const handleBirthMonthChange = (value: string) => {
    if (GEMSTONES.some((g) => g.key === value)) {
      setSelectedGemKey(value as GemstoneKey);
    }
  };

  const handleSubmit = () => {
    onBeginBespoke({
      gemstoneName: selectedGem.name,
      gemstoneKey: selectedGem.key,
      gemstoneImage: selectedGem.image,
      metal: selectedMetal,
      ringSize,
      engraving: engraving.trim() || 'For Ananya, always',
      price: estimatedPrice,
    });
  };

  return (
    <section
      id="bespoke"
      className="relative w-full min-h-screen bg-midnight-ink overflow-hidden flex flex-col justify-center border-t border-warm-gold/15 pt-24 pb-section scroll-mt-0"
    >
      <BackgroundVideo src={MEDIA_URLS.videos.bespoke} poster={MEDIA_URLS.images.gemAmethyst} />

      {/* Subtle dark dimming gradient */}
      <div aria-hidden="true" className="bespoke-scrim absolute inset-0 z-10 pointer-events-none" />

      {/* Main Bespoke Configurator Flow */}
      <div className="relative z-20 flex-1 w-full max-w-5xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-col items-center justify-center gap-gutter-lg">
        {/* Centre Heading + Birth Month Dropdown */}
        <div className="flex flex-col items-center text-center gap-gutter-md">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-champagne text-balance font-normal">
            Choose <em className="italic text-warm-gold font-normal">your</em> light.
          </h2>

          <div className="relative inline-flex items-center">
            <label htmlFor="birth-month-select" className="sr-only">
              Find by birth month
            </label>
            <select
              id="birth-month-select"
              value={selectedGemKey}
              onChange={(e) => handleBirthMonthChange(e.target.value)}
              className="bg-velvet-violet/70 backdrop-blur-md text-champagne border border-warm-gold/50 hover:border-warm-gold focus:border-warm-gold focus:outline-none rounded-full pl-gutter-lg pr-gutter-xl py-gutter-xs font-label text-label-md cursor-pointer"
            >
              <option value="" disabled>
                Find by birth month
              </option>
              <option value="amethyst">February — Amethyst</option>
              <option value="emerald">May — Emerald</option>
              <option value="ruby">July — Ruby</option>
              <option value="sapphire">September — Sapphire</option>
              <option value="topaz">November — Topaz</option>
            </select>
          </div>
        </div>

        {/* Row of Five Circular Gemstone Selectors with Gold Rings */}
        <div
          role="radiogroup"
          aria-label="Select gemstone"
          className="flex flex-wrap items-start justify-center gap-gutter-lg sm:gap-gutter-xl"
        >
          {GEMSTONES.map((gem) => {
            const isSelected = gem.key === selectedGemKey;
            return (
              <button
                key={gem.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedGemKey(gem.key)}
                className="group flex flex-col items-center gap-gutter-sm cursor-pointer focus-visible:outline-none"
              >
                <span
                  style={
                    isSelected
                      ? { boxShadow: `0 0 30px ${gem.glowColor}, 0 0 12px rgba(217, 178, 111, 0.45)` }
                      : undefined
                  }
                  className={`w-20 h-20 rounded-full p-1 transition-all duration-state-change ${
                    isSelected
                      ? 'border-2 border-warm-gold bg-velvet-violet/80 scale-105'
                      : 'border border-warm-gold/55 group-hover:border-warm-gold bg-midnight-ink/70'
                  }`}
                >
                  <SafeImage
                    src={gem.image}
                    alt={gem.alt}
                    fallbackLabel={gem.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </span>
                <span className="flex flex-col items-center">
                  <span
                    className={`font-label text-label-md transition-colors ${
                      isSelected ? 'text-warm-gold' : 'text-champagne group-hover:text-warm-gold'
                    }`}
                  >
                    {gem.name}
                  </span>
                  <span
                    className={`font-body text-body-sm ${
                      isSelected ? 'text-champagne' : 'text-muted-lavender-grey'
                    }`}
                  >
                    {gem.month}
                    {isSelected ? ' · Selected' : ''}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Glass Configurator Panel */}
        <div
          aria-label="Bespoke piece configurator"
          className="w-full bg-velvet-violet/60 backdrop-blur-md border border-warm-gold/40 rounded-sm p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end"
        >
          {/* Metal Toggle (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-muted-lavender-grey uppercase tracking-widest">
              Metal
            </span>
            <div
              role="radiogroup"
              aria-label="Select metal"
              className="grid grid-cols-3 gap-gutter-xs bg-midnight-ink/50 p-gutter-xs rounded-sm border border-warm-gold/25"
            >
              {METAL_OPTIONS.map((metal) => {
                const isActive = selectedMetal === metal.label;
                return (
                  <button
                    key={metal.label}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => setSelectedMetal(metal.label)}
                    className={`py-gutter-sm px-gutter-xs rounded-sm font-label text-label-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold ${
                      isActive
                        ? 'bg-warm-gold text-midnight-ink'
                        : 'text-champagne hover:text-warm-gold'
                    }`}
                  >
                    {metal.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ring Size Selector (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <label
              htmlFor="ring-size-select"
              className="font-label text-label-sm text-muted-lavender-grey uppercase tracking-widest"
            >
              Ring size
            </label>
            <select
              id="ring-size-select"
              value={ringSize}
              onChange={(e) => setRingSize(e.target.value)}
              className="w-full bg-aubergine/80 text-champagne border border-warm-gold/45 hover:border-warm-gold focus:border-warm-gold focus:outline-none rounded-sm py-gutter-sm px-gutter-md font-label text-label-md tabular-nums cursor-pointer"
            >
              {RING_SIZES.map((sz) => (
                <option key={sz} value={sz}>
                  Size {sz}
                </option>
              ))}
            </select>
          </div>

          {/* Engraving Field with Live Script Preview (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <label
                htmlFor="engraving-input"
                className="font-label text-label-sm text-muted-lavender-grey uppercase tracking-widest"
              >
                Engraving
              </label>
              <span className="font-body text-body-sm text-warm-gold">Live preview</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm items-center">
              <input
                id="engraving-input"
                type="text"
                maxLength={28}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="For Ananya, always"
                aria-label="Custom engraving text"
                className="w-full bg-midnight-ink/60 text-champagne placeholder:text-muted-lavender-grey/60 border border-warm-gold/45 focus:border-warm-gold focus:outline-none rounded-sm py-gutter-sm px-gutter-md font-body text-body-md"
              />
              <div className="w-full bg-aubergine/70 border border-warm-gold/35 rounded-sm py-gutter-xs px-gutter-md flex items-center justify-center min-h-10 overflow-hidden">
                <span className="font-display italic text-title-lg text-warm-gold whitespace-nowrap truncate">
                  {engraving || 'For Ananya, always'}
                </span>
              </div>
            </div>
          </div>

          {/* Full-row Summary & CTA */}
          <div className="lg:col-span-12 flex flex-col sm:flex-row items-center justify-between gap-gutter-md pt-gutter-md border-t border-warm-gold/25">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-gutter-md text-center sm:text-left">
              <span className="font-body text-body-sm text-muted-lavender-grey">
                Bespoke {selectedGem.name} · {selectedMetal} · Size {ringSize}
              </span>
              <span className="font-headline text-title-lg text-champagne tabular-nums">
                {formatINR(estimatedPrice)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="lumen-glow inline-flex items-center justify-center bg-warm-gold text-midnight-ink border border-warm-gold rounded-sm px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-champagne transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              Begin your bespoke piece
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
