import { useState } from 'react';
import { ArrowRight, CheckCircle2, Heart, Search, ShoppingBag, X } from 'lucide-react';
import { formatINR, JOURNAL_ESSAYS, PRODUCTS } from '../data/catalog';
import { CartItem, Product } from '../types';
import { SafeImage } from './Media';

/* ---------------- Search Overlay ---------------- */
interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (productId: string) => void;
  onOpenJournal: () => void;
}

export function SearchOverlay({
  open,
  onClose,
  onSelectProduct,
  onOpenJournal,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedProducts = PRODUCTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.collectionLabel.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
  );
  const matchedEssays = JOURNAL_ESSAYS.filter(
    (e) =>
      q &&
      (e.title.toLowerCase().includes(q) ||
        e.subtitle.toLowerCase().includes(q) ||
        e.issue.toLowerCase().includes(q))
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Lumen Atelier"
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-midnight-ink/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-velvet-violet border border-warm-gold/45 rounded-sm p-gutter-xl flex flex-col gap-gutter-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-warm-gold/35 pb-gutter-sm">
          <Search className="w-5 h-5 text-warm-gold shrink-0" strokeWidth={1.4} />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pendants, solitaire rings, gold cuffs..."
            aria-label="Search pieces"
            className="flex-1 bg-transparent border-0 text-champagne placeholder:text-muted-lavender-grey/70 font-body text-body-lg focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="text-muted-lavender-grey hover:text-warm-gold p-1 cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>

        <div className="flex flex-col gap-gutter-md max-h-[60vh] overflow-y-auto gold-scrollbar pr-1">
          <span className="font-label text-label-sm text-warm-gold uppercase tracking-widest">
            {q ? 'Matching Pieces' : 'Signature Pieces'}
          </span>

          {matchedProducts.length === 0 ? (
            <p className="font-body text-body-md text-muted-lavender-grey py-4">
              No pieces matched “{query}”. Try searching for diamond, solitaire, or gold.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {matchedProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(product.id);
                    onClose();
                  }}
                  className="group flex items-center gap-gutter-md text-left bg-aubergine/65 hover:bg-aubergine border border-warm-gold/25 hover:border-warm-gold rounded-sm p-gutter-sm transition-colors cursor-pointer"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    fallbackLabel={product.name}
                    className="w-16 h-16 rounded-sm object-cover shrink-0 border border-warm-gold/25"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-title text-title-md text-champagne group-hover:text-warm-gold truncate">
                      {product.name}
                    </p>
                    <p className="font-body text-body-sm text-muted-lavender-grey tabular-nums">
                      {formatINR(product.price)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {matchedEssays.length > 0 && (
            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-warm-gold/20">
              <span className="font-label text-label-sm text-warm-gold uppercase tracking-widest">
                Journal
              </span>
              {matchedEssays.map((essay) => (
                <button
                  key={essay.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenJournal();
                  }}
                  className="flex items-center justify-between text-left py-2 border-b border-warm-gold/15 hover:text-warm-gold transition-colors cursor-pointer"
                >
                  <div>
                    <p className="font-title text-title-md text-champagne">{essay.title}</p>
                    <p className="font-body text-body-sm text-muted-lavender-grey">{essay.issue}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-warm-gold" strokeWidth={1.4} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Wishlist Drawer ---------------- */
interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: Product) => void;
  onSelectProduct: (productId: string) => void;
}

export function WishlistDrawer({
  open,
  wishlistIds,
  onClose,
  onRemove,
  onMoveToBag,
  onSelectProduct,
}: WishlistDrawerProps) {
  if (!open) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
      className="fixed inset-0 z-50 flex justify-end bg-midnight-ink/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-velvet-violet border-l border-warm-gold/40 p-gutter-xl flex flex-col justify-between gap-gutter-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-warm-gold/25 pb-gutter-md">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-warm-gold fill-warm-gold" strokeWidth={1.4} />
            <h3 className="font-headline text-headline-md text-champagne tabular-nums font-normal">
              Wishlist ({savedProducts.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="text-muted-lavender-grey hover:text-warm-gold p-1 cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col gap-gutter-md gold-scrollbar pr-1">
          {savedProducts.length === 0 ? (
            <div className="py-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <p className="font-body text-body-md text-muted-lavender-grey">
                No pieces saved yet. Tap “Save to Wishlist” on any piece to keep it here.
              </p>
            </div>
          ) : (
            savedProducts.map((product) => (
              <article
                key={product.id}
                className="flex gap-gutter-md bg-aubergine/65 border border-warm-gold/25 rounded-sm p-gutter-md"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectProduct(product.id);
                    onClose();
                  }}
                  className="shrink-0 cursor-pointer"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    fallbackLabel={product.name}
                    className="w-20 h-20 rounded-sm object-cover border border-warm-gold/30"
                  />
                </button>
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                  <div>
                    <h4 className="font-title text-title-md text-champagne truncate font-normal">
                      {product.name}
                    </h4>
                    <p className="font-body text-body-sm text-warm-gold tabular-nums">
                      {formatINR(product.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-gutter-md">
                    <button
                      type="button"
                      onClick={() => onMoveToBag(product)}
                      className="inline-flex items-center gap-1.5 font-label text-label-sm text-midnight-ink bg-warm-gold hover:bg-champagne px-3 py-1 rounded-sm transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.5} />
                      Add to Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      className="font-body text-body-sm text-muted-lavender-grey hover:text-champagne cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

/* ---------------- Journal Modal ---------------- */
interface JournalModalProps {
  open: boolean;
  onClose: () => void;
}

export function JournalModal({ open, onClose }: JournalModalProps) {
  const [activeEssayId, setActiveEssayId] = useState(JOURNAL_ESSAYS[0].id);

  if (!open) return null;

  const activeEssay =
    JOURNAL_ESSAYS.find((e) => e.id === activeEssayId) || JOURNAL_ESSAYS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Lumen Atelier Journal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-gutter-xl bg-midnight-ink/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] bg-velvet-violet border border-warm-gold/45 rounded-sm overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-gutter-xl py-gutter-md border-b border-warm-gold/25">
          <div className="flex items-baseline gap-gutter-md">
            <h3 className="font-display text-headline-md text-champagne font-normal">
              The Journal
            </h3>
            <span className="font-body text-body-sm text-muted-lavender-grey">
              Notes on light, gold, and provenance
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close journal"
            className="text-muted-lavender-grey hover:text-warm-gold p-1 cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gold-scrollbar">
          {/* Essay List */}
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-warm-gold/20 p-gutter-md flex flex-col gap-2">
            {JOURNAL_ESSAYS.map((essay) => {
              const isSelected = essay.id === activeEssay.id;
              return (
                <button
                  key={essay.id}
                  type="button"
                  onClick={() => setActiveEssayId(essay.id)}
                  className={`text-left p-gutter-md rounded-sm border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-aubergine border-warm-gold/70 text-champagne'
                      : 'border-transparent hover:bg-aubergine/40 text-muted-lavender-grey hover:text-champagne'
                  }`}
                >
                  <span className="font-body text-body-sm text-warm-gold block">
                    {essay.issue}
                  </span>
                  <span className="font-headline text-title-lg block mt-1">
                    {essay.title}
                  </span>
                  <span className="font-body text-body-sm text-muted-lavender-grey block mt-1">
                    {essay.readTime}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Essay */}
          <article className="md:col-span-8 p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="w-full h-52 sm:h-64 rounded-sm overflow-hidden border border-warm-gold/30">
              <SafeImage
                src={activeEssay.image}
                alt={activeEssay.title}
                fallbackLabel={activeEssay.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-warm-gold uppercase tracking-widest">
                {activeEssay.issue} · {activeEssay.readTime}
              </span>
              <h4 className="font-display text-headline-lg text-champagne font-normal">
                {activeEssay.title}
              </h4>
              <p className="font-body text-body-lg text-champagne/90 italic">
                {activeEssay.subtitle}
              </p>
            </div>
            <div className="flex flex-col gap-gutter-md">
              {activeEssay.body.map((para, idx) => (
                <p key={idx} className="font-body text-body-md text-muted-lavender-grey leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Checkout Modal ---------------- */
interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  giftBox: boolean;
  handwrittenNote: string;
  onClose: () => void;
  onOrderConfirmed: () => void;
}

export function CheckoutModal({
  open,
  items,
  giftBox,
  handwrittenNote,
  onClose,
  onOrderConfirmed,
}: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [orderRef, setOrderRef] = useState<string | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) return;
    const generated = `LA-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(generated);
    onOrderConfirmed();
  };

  const handleClose = () => {
    setOrderRef(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Private Checkout"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight-ink/85 backdrop-blur-md"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl bg-velvet-violet border border-warm-gold/45 rounded-sm p-gutter-xl flex flex-col gap-gutter-lg max-h-[90vh] overflow-y-auto gold-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-warm-gold/25 pb-gutter-md">
          <h3 className="font-headline text-headline-md text-champagne font-normal">
            {orderRef ? 'Order Confirmed' : 'Private Dispatch'}
          </h3>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close checkout"
            className="text-muted-lavender-grey hover:text-warm-gold p-1 cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>

        {orderRef ? (
          <div className="flex flex-col items-center text-center gap-gutter-md py-gutter-md">
            <CheckCircle2 className="w-12 h-12 text-warm-gold" strokeWidth={1.25} />
            <h4 className="font-display text-headline-lg text-champagne font-normal">
              Thank you, {name || 'valued guest'}.
            </h4>
            <p className="font-body text-body-md text-muted-lavender-grey max-w-md">
              Order <span className="text-warm-gold tabular-nums">#{orderRef}</span> is confirmed and preparing for complimentary insured courier dispatch.
            </p>
            <div className="w-full bg-aubergine/65 border border-warm-gold/25 rounded-sm p-gutter-md text-left flex flex-col gap-2">
              <div className="flex justify-between font-body text-body-sm">
                <span className="text-muted-lavender-grey">Insured Total</span>
                <span className="text-champagne tabular-nums">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between font-body text-body-sm">
                <span className="text-muted-lavender-grey">Presentation</span>
                <span className="text-champagne">
                  {giftBox ? 'Signature Velvet Vault' : 'Standard Atelier Box'}
                </span>
              </div>
              {handwrittenNote && (
                <div className="pt-2 border-t border-warm-gold/20">
                  <span className="font-body text-body-sm text-muted-lavender-grey block">
                    Calligraphy note:
                  </span>
                  <span className="font-display italic text-title-md text-warm-gold">
                    “{handwrittenNote}”
                  </span>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 bg-warm-gold text-midnight-ink font-label text-label-lg px-gutter-xl py-gutter-md rounded-sm hover:bg-champagne transition-colors cursor-pointer"
            >
              Return to Atelier
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirmOrder} className="flex flex-col gap-gutter-md">
            <div className="bg-aubergine/60 border border-warm-gold/25 rounded-sm p-gutter-md flex flex-col gap-2">
              {items.map((item) => (
                <div key={item.id} className="flex items-baseline justify-between gap-2 font-body text-body-sm">
                  <span className="text-champagne truncate">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="text-warm-gold tabular-nums shrink-0">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="border-t border-warm-gold/20 pt-2 mt-1 flex justify-between font-body text-body-md">
                <span className="text-muted-lavender-grey">Total (incl. insured delivery)</span>
                <span className="font-headline text-title-lg text-champagne tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-muted-lavender-grey uppercase tracking-widest">
                  Full Name
                </span>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ananya Rao"
                  className="bg-midnight-ink/60 text-champagne border border-warm-gold/40 focus:border-warm-gold focus:outline-none rounded-sm px-3 py-2 font-body text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-muted-lavender-grey uppercase tracking-widest">
                  Phone
                </span>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="bg-midnight-ink/60 text-champagne border border-warm-gold/40 focus:border-warm-gold focus:outline-none rounded-sm px-3 py-2 font-body text-body-md"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-muted-lavender-grey uppercase tracking-widest">
                Delivery Address
              </span>
              <input
                required
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street, apartment, city"
                className="bg-midnight-ink/60 text-champagne border border-warm-gold/40 focus:border-warm-gold focus:outline-none rounded-sm px-3 py-2 font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1 max-w-[200px]">
              <span className="font-label text-label-sm text-muted-lavender-grey uppercase tracking-widest">
                Postal Code
              </span>
              <input
                required
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="400001"
                className="bg-midnight-ink/60 text-champagne border border-warm-gold/40 focus:border-warm-gold focus:outline-none rounded-sm px-3 py-2 font-body text-body-md tabular-nums"
              />
            </label>

            <button
              type="submit"
              className="lumen-glow mt-2 w-full bg-warm-gold text-midnight-ink border border-warm-gold rounded-sm px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-champagne transition-colors cursor-pointer"
            >
              Confirm Order · {formatINR(subtotal)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
