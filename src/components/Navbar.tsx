import { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { SectionId } from '../types';

interface NavbarProps {
  activeSection: SectionId;
  bagCount: number;
  wishlistCount: number;
  onNavigate: (section: SectionId) => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onOpenJournal: () => void;
}

const NAV_ITEMS: { id: 'collections' | 'craft' | 'bespoke' | 'journal'; label: string }[] = [
  { id: 'collections', label: 'Collections' },
  { id: 'craft', label: 'Craft' },
  { id: 'bespoke', label: 'Bespoke' },
  { id: 'journal', label: 'Journal' },
];

export function Navbar({
  activeSection,
  bagCount,
  wishlistCount,
  onNavigate,
  onOpenSearch,
  onOpenWishlist,
  onOpenBag,
  onOpenJournal,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: 'collections' | 'craft' | 'bespoke' | 'journal') => {
    setMobileMenuOpen(false);
    if (id === 'journal') {
      onOpenJournal();
    } else {
      onNavigate(id);
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-warm-gold/30 bg-midnight-ink/85 backdrop-blur-md'
          : 'border-warm-gold/20 bg-midnight-ink/30 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary"
        className="max-w-full mx-auto px-gutter-lg md:px-page-margin h-20 grid grid-cols-2 md:grid-cols-3 items-center gap-4"
      >
        {/* Left: Wordmark */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('top');
            }}
            className="font-display text-lg md:text-title-lg text-champagne uppercase wordmark-spacing whitespace-nowrap shrink-0 hover:text-warm-gold transition-colors duration-state-change ease-state-change cursor-pointer text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold rounded-sm"
          >
            LUMEN ATELIER
          </button>
        </div>

        {/* Centre: Navigation Links */}
        <ul className="hidden md:flex items-center justify-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.id === 'collections' && (activeSection === 'collections' || activeSection === 'product')) ||
              activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change cursor-pointer py-1 border-b focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold rounded-sm ${
                    isActive
                      ? 'text-warm-gold border-warm-gold/60'
                      : 'text-champagne/90 border-transparent hover:text-warm-gold'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right: Utility Icons */}
        <div className="flex items-center justify-end gap-gutter-xs sm:gap-gutter-sm">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-champagne hover:text-warm-gold hover:bg-velvet-violet/60 transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.4} />
          </button>

          <div className="relative inline-flex items-center justify-center">
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist, ${wishlistCount} saved`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-champagne hover:text-warm-gold hover:bg-velvet-violet/60 transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold"
            >
              <Heart
                className={`w-[18px] h-[18px] ${wishlistCount > 0 ? 'fill-warm-gold text-warm-gold' : ''}`}
                strokeWidth={1.4}
              />
            </button>
            {wishlistCount > 0 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 right-1 inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-aubergine border border-warm-gold/70 text-champagne font-label text-[10px] leading-none tabular-nums"
              >
                {wishlistCount}
              </span>
            )}
          </div>

          <div className="relative inline-flex items-center justify-center">
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Shopping bag, ${bagCount} items`}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-gold ${
                activeSection === 'bag'
                  ? 'text-warm-gold bg-velvet-violet/60'
                  : 'text-champagne hover:text-warm-gold hover:bg-velvet-violet/60'
              }`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.4} />
            </button>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 right-1 inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-warm-gold text-midnight-ink font-label text-[11px] font-semibold leading-none tabular-nums"
            >
              {bagCount}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-champagne hover:text-warm-gold hover:bg-velvet-violet/60 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.4} /> : <Menu className="w-5 h-5" strokeWidth={1.4} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-warm-gold/20 bg-midnight-ink/95 backdrop-blur-md px-gutter-lg py-gutter-md flex flex-col gap-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="w-full text-left py-2.5 font-label text-label-md text-champagne hover:text-warm-gold border-b border-warm-gold/15 last:border-b-0 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
