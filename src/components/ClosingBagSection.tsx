import { useState } from 'react';
import { ArrowRight, Check, Instagram, PlaySquare, Trash2, X } from 'lucide-react';
import { formatINR, MEDIA_URLS } from '../data/catalog';
import { CartItem, SectionId } from '../types';
import { BackgroundVideo, SafeImage } from './Media';

interface ClosingBagSectionProps {
  items: CartItem[];
  giftBox: boolean;
  handwrittenNoteEnabled: boolean;
  handwrittenNote: string;
  onToggleGiftBox: () => void;
  onToggleHandwrittenNote: () => void;
  onChangeHandwrittenNote: (note: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
  onNavigate: (section: SectionId) => void;
  onOpenJournal: () => void;
}

export function ClosingBagSection({
  items,
  giftBox,
  handwrittenNoteEnabled,
  handwrittenNote,
  onToggleGiftBox,
  onToggleHandwrittenNote,
  onChangeHandwrittenNote,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
  onNavigate,
  onOpenJournal,
}: ClosingBagSectionProps) {
  const [email, setEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setNewsletterSubscribed(true);
    setEmail('');
  };

  return (
    <section
      id="bag"
      className="relative w-full min-h-screen bg-midnight-ink overflow-hidden flex flex-col justify-between border-t border-warm-gold/15 pt-24 scroll-mt-0"
    >
      <BackgroundVideo src={MEDIA_URLS.videos.closing} poster={MEDIA_URLS.images.pendantBox} />

      {/* Subtle dark overlay */}
      <div aria-hidden="true" className="closing-scrim absolute inset-0 z-10 pointer-events-none" />

      {/* Main 2-Column Closing Area: Left Editorial + Footer / Right Open Glass Cart Drawer */}
      <div className="relative z-20 flex-1 w-full px-gutter-lg md:px-page-margin py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        {/* Left Side (7 cols): Headline, Newsletter, Footer Strip */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-xl pr-0 lg:pr-gutter-xl">
          {/* Top-Left Closing Headline + Newsletter */}
          <div className="flex flex-col items-start gap-gutter-lg pt-gutter-md lg:pt-gutter-xl">
            <h2 className="font-display text-display-xl-mobile md:text-display-xl text-champagne text-balance font-normal">
              Wear the <em className="italic text-warm-gold font-normal">light.</em>
            </h2>

            {/* Newsletter Field */}
            <form onSubmit={handleNewsletterSubmit} className="w-full max-w-md flex flex-col gap-gutter-xs">
              <label
                htmlFor="newsletter-email"
                className="font-label text-label-sm text-warm-gold uppercase tracking-widest"
              >
                Receive the light
              </label>
              <div className="flex items-center bg-velvet-violet/55 backdrop-blur-md border border-warm-gold/45 focus-within:border-warm-gold rounded-sm overflow-hidden">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (newsletterSubscribed) setNewsletterSubscribed(false);
                  }}
                  placeholder="Receive the light — your email"
                  aria-label="Email address for Lumen Atelier dispatches"
                  className="flex-1 bg-transparent border-0 text-champagne placeholder:text-muted-lavender-grey/70 px-gutter-md py-gutter-md font-body text-body-md focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="inline-flex items-center justify-center px-gutter-lg py-gutter-md bg-warm-gold text-midnight-ink hover:bg-champagne transition-colors duration-state-change cursor-pointer focus-visible:outline-none"
                >
                  {newsletterSubscribed ? (
                    <Check className="w-[18px] h-[18px]" strokeWidth={1.8} />
                  ) : (
                    <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.6} />
                  )}
                </button>
              </div>
              {newsletterSubscribed && (
                <p className="font-body text-body-sm text-warm-gold pt-1">
                  Thank you — private salon dispatches will arrive shortly.
                </p>
              )}
            </form>
          </div>

          {/* Footer Strip: 4 Link Columns + Social Icons + Copyright */}
          <footer className="w-full border-t border-warm-gold/25 pt-gutter-lg flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs items-start">
                <span className="font-label text-label-sm text-warm-gold uppercase tracking-widest">
                  Shop
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('collections')}
                  className="font-body text-body-sm text-muted-lavender-grey hover:text-champagne transition-colors cursor-pointer"
                >
                  Collections
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('bespoke')}
                  className="font-body text-body-sm text-muted-lavender-grey hover:text-champagne transition-colors cursor-pointer"
                >
                  Bespoke
                </button>
              </div>

              <div className="flex flex-col gap-gutter-xs items-start">
                <span className="font-label text-label-sm text-warm-gold uppercase tracking-widest">
                  Craft
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('craft')}
                  className="font-body text-body-sm text-muted-lavender-grey hover:text-champagne transition-colors cursor-pointer"
                >
                  The Atelier
                </button>
                <button
                  type="button"
                  onClick={onOpenJournal}
                  className="font-body text-body-sm text-muted-lavender-grey hover:text-champagne transition-colors cursor-pointer"
                >
                  Provenance
                </button>
              </div>

              <div className="flex flex-col gap-gutter-xs items-start">
                <span className="font-label text-label-sm text-warm-gold uppercase tracking-widest">
                  Care
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('product')}
                  className="font-body text-body-sm text-muted-lavender-grey hover:text-champagne transition-colors cursor-pointer"
                >
                  Ultrasonic Care
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('product')}
                  className="font-body text-body-sm text-muted-lavender-grey hover:text-champagne transition-colors cursor-pointer"
                >
                  Certification
                </button>
              </div>

              <div className="flex flex-col gap-gutter-xs items-start">
                <span className="font-label text-label-sm text-warm-gold uppercase tracking-widest">
                  Contact
                </span>
                <button
                  type="button"
                  onClick={onOpenJournal}
                  className="font-body text-body-sm text-muted-lavender-grey hover:text-champagne transition-colors cursor-pointer"
                >
                  Private Salons
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('bespoke')}
                  className="font-body text-body-sm text-muted-lavender-grey hover:text-champagne transition-colors cursor-pointer"
                >
                  Concierge
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-gutter-sm border-t border-warm-gold/15">
              <span className="font-body text-body-sm text-muted-lavender-grey">
                © 2027 Lumen Atelier
              </span>
              <div className="flex items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={onOpenJournal}
                  aria-label="Instagram Journal"
                  className="text-champagne/80 hover:text-warm-gold transition-colors cursor-pointer"
                >
                  <Instagram className="w-4 h-4" strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('craft')}
                  aria-label="Atelier Film"
                  className="text-champagne/80 hover:text-warm-gold transition-colors cursor-pointer"
                >
                  <PlaySquare className="w-4 h-4" strokeWidth={1.4} />
                </button>
              </div>
            </div>
          </footer>
        </div>

        {/* Right Side (5 cols): Open Glass Cart Panel */}
        <aside
          aria-label="Your Bag"
          className="lg:col-span-5 bg-velvet-violet/75 backdrop-blur-md border border-warm-gold/45 rounded-sm p-gutter-xl flex flex-col justify-between gap-gutter-md"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-warm-gold/25 pb-gutter-md">
            <h3 className="font-headline text-headline-md text-champagne tabular-nums font-normal">
              Your Bag ({totalCount})
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('collections')}
              aria-label="Continue browsing collections"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-muted-lavender-grey hover:text-warm-gold transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex flex-col gap-gutter-md max-h-[320px] overflow-y-auto pr-1 gold-scrollbar">
            {items.length === 0 ? (
              <div className="py-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
                <p className="font-body text-body-md text-muted-lavender-grey">
                  Your bag is currently empty.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('collections')}
                  className="font-label text-label-sm text-warm-gold underline underline-offset-4 cursor-pointer"
                >
                  Explore Collections
                </button>
              </div>
            ) : (
              items.map((item) => (
                <article
                  key={item.id}
                  className="flex items-center gap-gutter-md bg-aubergine/65 border border-warm-gold/25 rounded-sm p-gutter-md"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.name}
                    className="w-20 h-20 rounded-sm object-cover border border-warm-gold/35 shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-title text-title-md text-champagne truncate font-normal">
                        {item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-muted-lavender-grey hover:text-warm-gold transition-colors cursor-pointer shrink-0 p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                      </button>
                    </div>
                    {(item.variant || item.engraving) && (
                      <p className="font-body text-body-sm text-muted-lavender-grey truncate">
                        {item.variant}
                        {item.variant && item.engraving ? ' · ' : ''}
                        {item.engraving ? `“${item.engraving}”` : ''}
                      </p>
                    )}
                    <div className="flex items-center justify-between gap-2 pt-gutter-xs">
                      <span className="font-body text-body-md text-warm-gold tabular-nums">
                        {formatINR(item.price)}
                      </span>
                      <div className="inline-flex items-center border border-warm-gold/40 rounded-sm bg-midnight-ink/60">
                        <button
                          type="button"
                          aria-label={`Decrease quantity for ${item.name}`}
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="px-gutter-sm py-gutter-xs text-muted-lavender-grey hover:text-warm-gold font-label text-label-sm cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-gutter-sm font-label text-label-sm text-champagne tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity for ${item.name}`}
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="px-gutter-sm py-gutter-xs text-muted-lavender-grey hover:text-warm-gold font-label text-label-sm cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>

          {/* Toggles */}
          <div className="flex flex-col gap-gutter-sm border-t border-b border-warm-gold/25 py-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="font-body text-body-md text-champagne">
                Complimentary gift box
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={giftBox}
                aria-label="Complimentary gift box"
                onClick={onToggleGiftBox}
                className={`relative inline-flex items-center w-11 h-6 rounded-full border transition-colors duration-state-change cursor-pointer shrink-0 ${
                  giftBox
                    ? 'bg-warm-gold border-warm-gold'
                    : 'bg-aubergine border-warm-gold/45'
                }`}
              >
                <span
                  className={`inline-block w-4 h-4 rounded-full transition-transform duration-state-change ${
                    giftBox
                      ? 'bg-midnight-ink translate-x-6'
                      : 'bg-muted-lavender-grey translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between gap-gutter-md">
              <span
                className={`font-body text-body-md transition-colors ${
                  handwrittenNoteEnabled ? 'text-champagne' : 'text-muted-lavender-grey'
                }`}
              >
                Add a handwritten note
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={handwrittenNoteEnabled}
                aria-label="Add a handwritten note"
                onClick={onToggleHandwrittenNote}
                className={`relative inline-flex items-center w-11 h-6 rounded-full border transition-colors duration-state-change cursor-pointer shrink-0 ${
                  handwrittenNoteEnabled
                    ? 'bg-warm-gold border-warm-gold'
                    : 'bg-aubergine border-warm-gold/45'
                }`}
              >
                <span
                  className={`inline-block w-4 h-4 rounded-full transition-transform duration-state-change ${
                    handwrittenNoteEnabled
                      ? 'bg-midnight-ink translate-x-6'
                      : 'bg-muted-lavender-grey translate-x-1'
                  }`}
                />
              </button>
            </div>

            {handwrittenNoteEnabled && (
              <textarea
                rows={2}
                maxLength={140}
                value={handwrittenNote}
                onChange={(e) => onChangeHandwrittenNote(e.target.value)}
                placeholder="Write your calligraphy message..."
                aria-label="Handwritten note message"
                className="w-full mt-1 bg-midnight-ink/60 text-champagne placeholder:text-muted-lavender-grey/60 border border-warm-gold/40 focus:border-warm-gold focus:outline-none rounded-sm p-gutter-sm font-display italic text-base resize-none"
              />
            )}
          </div>

          {/* Subtotal + Checkout CTA */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-baseline justify-between">
              <span className="font-body text-body-md text-muted-lavender-grey">Subtotal</span>
              <span className="font-headline text-headline-md text-champagne tabular-nums font-normal">
                {formatINR(subtotal)}
              </span>
            </div>

            <button
              type="button"
              disabled={items.length === 0}
              onClick={onProceedToCheckout}
              className="lumen-glow w-full inline-flex items-center justify-center bg-warm-gold text-midnight-ink border border-warm-gold rounded-sm px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-champagne transition-colors duration-state-change ease-state-change cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              Proceed to Checkout
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
