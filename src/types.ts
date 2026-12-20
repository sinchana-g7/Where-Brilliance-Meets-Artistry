export type SectionId = 'top' | 'collections' | 'product' | 'craft' | 'bespoke' | 'bag';

export type CollectionFilter = 'all' | 'diamond' | 'gemstone' | 'gold' | 'new';

export type MetalOption = 'Yellow Gold' | 'Rose Gold' | 'White Gold';

export type GemstoneKey = 'ruby' | 'sapphire' | 'emerald' | 'amethyst' | 'topaz';

export interface CollectionItem {
  id: string;
  name: string;
  pieceCount: number;
  image: string;
  alt: string;
  categories: Exclude<CollectionFilter, 'all'>[];
  featuredProductId: string;
  description: string;
}

export interface ProductMediaThumb {
  id: string;
  label: string;
  image: string;
  alt: string;
  isVideo?: boolean;
}

export interface Product {
  id: string;
  collectionLabel: string;
  collectionId: string;
  name: string;
  titlePrefix: string;
  titleEmphasis: string;
  titleSuffix?: string;
  price: number;
  description: string;
  certified: boolean;
  tags: Exclude<CollectionFilter, 'all'>[];
  image: string;
  video?: string;
  thumbs: ProductMediaThumb[];
  details: string;
  craftsmanship: string;
  shippingAndCare: string;
  lengthOptions: string[];
  lengthLabel: string;
}

export interface CraftChapter {
  id: string;
  number: string;
  shortLabel: string;
  titlePrefix: string;
  titleEmphasis: string;
  description: string;
  imageNote?: string;
}

export interface GemstoneOption {
  key: GemstoneKey;
  name: string;
  month: string;
  image: string;
  alt: string;
  glowColor: string;
  basePrice: number;
  description: string;
}

export interface CartItem {
  id: string;
  productId?: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  variant?: string;
  isBespoke?: boolean;
  engraving?: string;
}

export interface JournalEssay {
  id: string;
  issue: string;
  title: string;
  subtitle: string;
  readTime: string;
  image: string;
  body: string[];
}
