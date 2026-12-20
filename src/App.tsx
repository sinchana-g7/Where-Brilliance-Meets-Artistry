import { useEffect, useState } from 'react';
import { BespokeSection } from './components/BespokeSection';
import { ClosingBagSection } from './components/ClosingBagSection';
import { CollectionsSection } from './components/CollectionsSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  CheckoutModal,
  JournalModal,
  SearchOverlay,
  WishlistDrawer,
} from './components/Overlays';
import { ProductDetailSection } from './components/ProductDetailSection';
import { INITIAL_CART_ITEMS, PRODUCTS } from './data/catalog';
import { CartItem, GemstoneKey, MetalOption, Product, SectionId } from './types';

const STORAGE_KEYS = {
  cart: 'lumen_atelier_cart_v1',
  wishlist: 'lumen_atelier_wishlist_v1',
  prefs: 'lumen_atelier_prefs_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage(STORAGE_KEYS.cart, INITIAL_CART_ITEMS)
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, [])
  );

  const savedPrefs = readStorage(STORAGE_KEYS.prefs, {
    giftBox: true,
    handwrittenNoteEnabled: false,
    handwrittenNote: '',
  });
  const [giftBox, setGiftBox] = useState<boolean>(savedPrefs.giftBox);
  const [handwrittenNoteEnabled, setHandwrittenNoteEnabled] = useState<boolean>(
    savedPrefs.handwrittenNoteEnabled
  );
  const [handwrittenNote, setHandwrittenNote] = useState<string>(savedPrefs.handwrittenNote);

  // Overlays
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [journalOpen, setJournalOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.prefs,
        JSON.stringify({ giftBox, handwrittenNoteEnabled, handwrittenNote })
      );
    } catch {
      // ignore storage errors
    }
  }, [giftBox, handwrittenNoteEnabled, handwrittenNote]);

  // Track active section while scrolling
  useEffect(() => {
    const sectionIds: SectionId[] = ['top', 'collections', 'product', 'craft', 'bespoke', 'bag'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { threshold: [0.3, 0.55] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.clearTimeout((window as unknown as { __lumenToast?: number }).__lumenToast);
    (window as unknown as { __lumenToast?: number }).__lumenToast = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const scrollToSection = (section: SectionId) => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectProductAndScroll = (productId: string) => {
    setSelectedProductId(productId);
    scrollToSection('product');
  };

  const handleAddToBag = (product: Product, selectedOption: string) => {
    const itemId = `${product.id}-${selectedOption}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing) {
        return prev.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
          variant: selectedOption,
        },
      ];
    });
    showToast(`${product.name} added to your bag`);
  };

  const handleBeginBespoke = (payload: {
    gemstoneName: string;
    gemstoneKey: GemstoneKey;
    gemstoneImage: string;
    metal: MetalOption;
    ringSize: string;
    engraving: string;
    price: number;
  }) => {
    const bespokeId = `bespoke-${payload.gemstoneKey}-${payload.metal}-${payload.ringSize}-${payload.engraving}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === bespokeId);
      if (existing) {
        return prev.map((i) =>
          i.id === bespokeId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: bespokeId,
          name: `Bespoke ${payload.gemstoneName} Ring`,
          price: payload.price,
          quantity: 1,
          image: payload.gemstoneImage,
          variant: `${payload.metal} · Size ${payload.ringSize}`,
          isBespoke: true,
          engraving: payload.engraving,
        },
      ];
    });
    showToast(`Bespoke ${payload.gemstoneName} ring added to your bag`);
    scrollToSection('bag');
  };

  const handleToggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.name} to wishlist`);
      return [...prev, productId];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleOrderConfirmed = () => {
    setCartItems([]);
    setHandwrittenNote('');
  };

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  const bagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen w-full bg-midnight-ink text-champagne font-body">
      <Navbar
        activeSection={activeSection}
        bagCount={bagCount}
        wishlistCount={wishlistIds.length}
        onNavigate={scrollToSection}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenBag={() => scrollToSection('bag')}
        onOpenJournal={() => setJournalOpen(true)}
      />

      <main className="w-full">
        {/* Screen 1: Hero */}
        <HeroSection
          onDiscoverCollections={() => scrollToSection('collections')}
          onWatchCraft={() => scrollToSection('craft')}
          onLookCloser={() => scrollToSection('product')}
        />

        {/* Screen 2: Collections */}
        <CollectionsSection
          selectedProductId={selectedProductId}
          onSelectCollection={handleSelectProductAndScroll}
        />

        {/* Screen 3: Product Detail */}
        <ProductDetailSection
          product={selectedProduct}
          isWishlisted={wishlistIds.includes(selectedProduct.id)}
          onSelectProduct={setSelectedProductId}
          onAddToBag={handleAddToBag}
          onToggleWishlist={handleToggleWishlist}
        />

        {/* Screen 4: Craftsmanship */}
        <CraftsmanshipSection />

        {/* Screen 5: Bespoke */}
        <BespokeSection onBeginBespoke={handleBeginBespoke} />

        {/* Screen 6: Closing & Bag */}
        <ClosingBagSection
          items={cartItems}
          giftBox={giftBox}
          handwrittenNoteEnabled={handwrittenNoteEnabled}
          handwrittenNote={handwrittenNote}
          onToggleGiftBox={() => setGiftBox((prev) => !prev)}
          onToggleHandwrittenNote={() => setHandwrittenNoteEnabled((prev) => !prev)}
          onChangeHandwrittenNote={setHandwrittenNote}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onProceedToCheckout={() => setCheckoutOpen(true)}
          onNavigate={scrollToSection}
          onOpenJournal={() => setJournalOpen(true)}
        />
      </main>

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-velvet-violet/95 backdrop-blur-md border border-warm-gold/70 text-champagne px-gutter-lg py-gutter-sm rounded-sm font-label text-label-sm shadow-xl whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      {/* Overlays */}
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={handleSelectProductAndScroll}
        onOpenJournal={() => setJournalOpen(true)}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToBag={(product) => {
          handleAddToBag(product, product.lengthOptions[1] || product.lengthOptions[0]);
          setWishlistOpen(false);
        }}
        onSelectProduct={handleSelectProductAndScroll}
      />

      <JournalModal open={journalOpen} onClose={() => setJournalOpen(false)} />

      <CheckoutModal
        open={checkoutOpen}
        items={cartItems}
        giftBox={giftBox}
        handwrittenNote={handwrittenNoteEnabled ? handwrittenNote : ''}
        onClose={() => setCheckoutOpen(false)}
        onOrderConfirmed={handleOrderConfirmed}
      />
    </div>
  );
}
