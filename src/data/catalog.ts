import {
  CartItem,
  CollectionItem,
  CraftChapter,
  GemstoneOption,
  JournalEssay,
  MetalOption,
  Product,
} from '../types';

export const MEDIA_URLS = {
  videos: {
    hero: 'https://res.cloudinary.com/vp90xv9o/video/upload/v1797754789/Screen_1.mp4',
    collections: 'https://res.cloudinary.com/vp90xv9o/video/upload/v1797754877/Screen_2.mp4',
    product: 'https://res.cloudinary.com/vp90xv9o/video/upload/v1797754892/Screen_3.mp4',
    craft: 'https://res.cloudinary.com/vp90xv9o/video/upload/v1797754904/Screen_4.mp4',
    bespoke: 'https://res.cloudinary.com/vp90xv9o/video/upload/v1797754914/Screen_5.mp4',
    closing: 'https://res.cloudinary.com/vp90xv9o/video/upload/v1797754962/Screen_6.mp4',
  },
  images: {
    necklaces:
      'https://lh3.googleusercontent.com/aida/ALJJyrDRUwmOmec80yH6_-BN42BiwG9mgdBf1glQc102WD1pUoOYeUTlYiQtKkJzb55ElGvu9XJrewAoJeWMs0yynG-N50-m6hRxIz-Ka31b7_N_k3OMnorIJPAoPNNhhB4Q11gJcL8nljr-2e34TtElEXZ_nSMtR0lzyZzPTXcsA9MnjbB8qVp4_yzF3Sa8A1a1LlhGM3tjyDS5EzBcLZUJ1j2sMU32H-vvZoNwhw3bGMLY6VKMAjMWc9Ia5kE9MA8Qug',
    earrings:
      'https://lh3.googleusercontent.com/aida/ALJJyrA8BXlUyPJAls7qlAop7bexs6PGRHxyEsIItPIO8J-pDdo4jnigWQxT2dDk0T204OhaxdCuRPNxULgfgwSX5-TDmPXCHCA48dk4gbpLignvM9Co048BVeP3usZx1Y4tRKfl8le8ULMkTpzeIeZ0SMPTgTSkmqlQHrw-7tz3gguCB0ZfIv6X-GRWaWo-louIFa14J37vldanDu6chb3aKJ99yvJ8yhDym_m_Qqa6qYFvg0yVJKmUOCTkDJG0MjrT',
    rings:
      'https://lh3.googleusercontent.com/aida/ALJJyrAerebXUQMhiKvjy5LPasTpyNjzkVNyeamE8o53CALpOgKGEp253k_9fr09fjBk-KrcyZpyL8aGuqxpfRbgRoDlou_eK99AVR7qccEIyMfyFtg5BDJMldEi61WUy8BU8B88ahtWRjN48vcPchpDA7xaOFYumJfhE5NNzg3ryZfCgPj-SMGuSKQHzo-SHapVmCzOXpL5yRlniT26FOY52ljT408NbDsAILBCGE61ArHSOheoNTHKnepCk6U',
    bracelets:
      'https://lh3.googleusercontent.com/aida/ALJJyrBLdKKExxz3-9-soA1qOhZbv_G91ZRztUdWCNI-a9tQ_pCuMkRziRwhwhOQjuPnF73pxWmtgY_lHnV3g2O8p-va_oZwJUUQEgo_D_xDSNvoiUldFBrZ4TUI8KdwEadkr1NbVjSPCR0dI_sJnn2ezzQPoSJJ_mTIJ0zVhdhfXH5Vh-pljYMAyvmVSx0OjQcXlcFILkd0z-CZvXEliVSK_NcUrH7R8Hi1QBYq8h2PSyYSbVAEgcdQsAHbNvrO7avj',
    pendantFront:
      'https://lh3.googleusercontent.com/aida/ALJJyrBXVNeWBrS-zZ-fIv6E2U-9cAu_H10epkXCq-ht47iq4fto3m0nES5jGyTb7AZo-H-kxMNM9JfYFwwO34zKI_1_myJoOaud_OH4H38H-ZkbZoVHwNSHLz5k_T2fIhJrKREoZpXDkV5hizw-zgzqo_zKfepGE7uuSuNzWQ4LPanK_RByJ4EVbM6m9PZM_UzGn-bcTMKYOIs0u0be9HZnamwGECzeEWREcQTchMSzJfKcd_sJUdXj_FMy9AQ2LayW',
    pendantProfile:
      'https://lh3.googleusercontent.com/aida/ALJJyrCRrQDs-7Lp_RYIht3go_0h7TbMD-f_RjyJPG8V02TZDfOAp8L5ZX5MsjO6MJ9CeG9gfWZ98CBADR13wekjPKx6eT4aEgWEVEQwEDHvujzWMqx4A8c33gsTiHISgS4PSQHFY6fm69tu036vcQC3l09HqF4JVZ5rau6btgY5EdGpeyySkUmNL2bPgVlpqydTq5PX_eSZ0VnKFpcDtZPEV648piuZPPZZIVcXxO4Oe-Pbj5hJSnss-5gsQH-SOaV_6wQ',
    pendantClasp:
      'https://lh3.googleusercontent.com/aida/ALJJyrBiXGcIalvW08qTU70gzZhLfVJBghATX6O2FS6ntq4bq_eduaEx6o83Ebtc32ojfbTEpeDT-l1DEvT6bB4thTMW5bREgJ2AgStFj1Gd3SktGPXQO83SIDzM88L7N8kPxFUOTfECpOdhdbhNdjFzZQ-eUthJloYDalt5Fv2T6toSMfOFz0-N993nD5HGqs4OGxgivor9Y8DeN1FBm-ntP3jfBreE6j0U_Iphq7gBjAgrMIvOkXR7sllrYGDz46BZ',
    pendantBox:
      'https://lh3.googleusercontent.com/aida/ALJJyrBgQa70GrBFNU6Gltjr10999RzPqW35ZoPbuD7aVMGP2SPlcHlcwfhaSUz8xTtmQZ_HEuheW7UF89aL9x6KL5kVmnyvoq65pGRzwKADzsK9qdNWrawiZ-gHTiKif7Udl_kdwdSt9ZW0aZwQsVYpRXpHtTJmfopk6_I-krA_pL_0UItuAhbE6-RFyOFGunwDX_TKfrWjf9NcrkO-oivAE-UsHSqdKugakA5ey3gJSjnTUjebbT9_muHMazwYOw',
    gemRuby:
      'https://lh3.googleusercontent.com/aida/ALJJyrBkr5ITxLlR_yfGjEGnV8So_lhN_i5hqZxL752d8ZQCsW7qgqXY7sl27BOAl0irxCBcfZ0v4X4gBETRmkaPiiDAKhb0-4_0AaYZ8MqxKTJJviwgXclqc8o0LugLNoZtilnWCvg9yE632IoH_RS3k_zvfbTZuHi1ic6YjUoutmzpWv5gebqW7c10EDzG91cuKFTVnY_SdNh6pK5_ZVoNnSCwKuw7m9Uqi4x8y87rAJWr-eph',
    gemSapphire:
      'https://lh3.googleusercontent.com/aida/ALJJyrAA5zjs-ylgE67vaJzgW3qV18ogHjKZ4_Z5RmN_0L4B0j62L2l7KxUGYirqiPDc5Nmse0JEuYVOJyHnHjnKCYY1hqZAbTxkiAd-0kl_2q-TlGsarQI35DNOZ6FRRZvSjfczmR3YZLo9srDbxphIww2GAeSJFk9DxhsAMnFODA3LJIjaHPJlhLmB6wWOJGVw5G17w8Nh-BaVOGbNHdJeE_Bm04Gqar7s4MqHbtSaaBpavz1ufos0',
    gemEmerald:
      'https://lh3.googleusercontent.com/aida/ALJJyrBGRF8MNq8siwhOIxmxWYxUemvwuI4XgYOy1H773b_gPrU8Ilx4xPc3xgmbkZhZjoq7IJX-TRbmmBLeb34hR40qZ00tD9FugU0cWWoJcKPUjTBF1OGBW9tyFTjnwrVpe6VHYrxVVf-BEKVCcKiYQPGLF4jwk8sGxW2sJvoztaFFBwI6WkRGXQfOzheLxryS6EXIH_Fv_xeXehxfNX4YhOB7py1Nu-0HmqzhcUBseQDvB1Hcc7tu',
    gemAmethyst:
      'https://lh3.googleusercontent.com/aida/ALJJyrA_ECdbnv53X6rDfMRrD7wgADUl2Ot8_fAfvZkaZO21xg-pNEy-Q_0i7uJUVvMshuM-IoI5tNhYenIAjTUVZE_VcvHpjMQTrlNurOW681fHvhnNx8K7mPl365b4zNyxbIsYWjKiqBi3KMmgg6HrASpokUCl-Kz35X-kN-wUAJmo_GP19dDtH_mEx9KyyW5qtkL6GNjFYCxzHGr4vWiYZVrZ8RLXrfQUv2nbOVYWqfi9ft10CitQ',
    gemTopaz:
      'https://lh3.googleusercontent.com/aida/ALJJyrAVw0b66SvxaWy_TsdK2uCh16Ka-tFP9h_r1SMM7Qf3eHvGWaICu2YWNRjjjONT4ONirf4BKJcOEydMNjz0Uf5T488ukNbNCTGVM8_8sueZI_FEeQJ1ZaPZMc_jyAV7gX2DJVcI1nPhxAJe1Mq9EpFLdTGhKKCDxjlgEOcneb4tolX1lUlVSJCRO0QXSc5FuyOt1NO_jfpkTD3EQaad39VTAuvS55FrkRy_p-tEpB73trVP',
  },
};

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'necklaces',
    name: 'Necklaces',
    pieceCount: 24,
    image: MEDIA_URLS.images.necklaces,
    alt: '18k gold sculptural necklace with diamond pendant',
    categories: ['diamond', 'gold', 'new'],
    featuredProductId: 'teardrop-pendant',
    description: 'Sculptural pendants and knife-edge chains balanced to hold candlelight.',
  },
  {
    id: 'earrings',
    name: 'Earrings',
    pieceCount: 24,
    image: MEDIA_URLS.images.earrings,
    alt: '18k gold architectural drop earrings with pave diamonds',
    categories: ['diamond', 'gemstone', 'new'],
    featuredProductId: 'prism-drop-earrings',
    description: 'Architectural silhouettes articulated to turn with every movement.',
  },
  {
    id: 'rings',
    name: 'Rings',
    pieceCount: 24,
    image: MEDIA_URLS.images.rings,
    alt: 'Sculptural 18k gold solitaire ring with emerald-cut diamond',
    categories: ['diamond', 'gemstone', 'gold'],
    featuredProductId: 'solitaire-ring',
    description: 'Open-gallery solitaires engineered so light reaches every facet.',
  },
  {
    id: 'bracelets',
    name: 'Bracelets',
    pieceCount: 24,
    image: MEDIA_URLS.images.bracelets,
    alt: '18k gold hinged cuff bracelet with flush-set diamonds',
    categories: ['gold', 'diamond'],
    featuredProductId: 'vesper-cuff',
    description: 'Hinged gold cuffs and tension clasps with flush-set brilliance.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'teardrop-pendant',
    collectionLabel: 'THE AURELLE COLLECTION',
    collectionId: 'necklaces',
    name: 'Teardrop Diamond Pendant',
    titlePrefix: 'Teardrop ',
    titleEmphasis: 'Diamond',
    titleSuffix: ' Pendant',
    price: 185000,
    description: 'A 2.1 ct pear-cut diamond in a hand-finished 18k gold setting.',
    certified: true,
    tags: ['diamond', 'gold', 'new'],
    image: MEDIA_URLS.images.pendantFront,
    video: MEDIA_URLS.videos.product,
    thumbs: [
      {
        id: 'front',
        label: '360° Front View',
        image: MEDIA_URLS.images.pendantFront,
        alt: 'Teardrop Diamond Pendant front view',
        isVideo: true,
      },
      {
        id: 'profile',
        label: 'Profile Setting',
        image: MEDIA_URLS.images.pendantProfile,
        alt: 'Teardrop Diamond Pendant side profile',
      },
      {
        id: 'clasp',
        label: 'Chain and Clasp',
        image: MEDIA_URLS.images.pendantClasp,
        alt: '18k gold chain and artisan clasp',
      },
      {
        id: 'box',
        label: 'Presentation Box',
        image: MEDIA_URLS.images.pendantBox,
        alt: 'Teardrop Diamond Pendant in velvet box',
      },
    ],
    details:
      '2.1 ct GIA-certified pear-cut diamond (D colour, VVS1 clarity) suspended in a low-profile 18k warm gold gallery with an adjustable clasp.',
    craftsmanship:
      'Hand-forged and mirror-burnished over 34 atelier hours so light enters the pavilion from every angle.',
    shippingAndCare:
      'Complimentary insured courier delivery in our signature velvet case, with lifetime ultrasonic cleaning at any Lumen Atelier salon.',
    lengthOptions: ['16"', '18"', '20"'],
    lengthLabel: 'Chain length',
  },
  {
    id: 'prism-drop-earrings',
    collectionLabel: 'THE NOCTURNE COLLECTION',
    collectionId: 'earrings',
    name: 'Prism Drop Earrings',
    titlePrefix: 'Prism ',
    titleEmphasis: 'Drop',
    titleSuffix: ' Earrings',
    price: 162000,
    description: 'Architectural 18k gold drops pavé-set with 1.4 ct brilliant diamonds.',
    certified: true,
    tags: ['diamond', 'new'],
    image: MEDIA_URLS.images.earrings,
    thumbs: [
      {
        id: 'front',
        label: 'Pair View',
        image: MEDIA_URLS.images.earrings,
        alt: 'Prism Drop Earrings pair view',
      },
      {
        id: 'profile',
        label: 'Profile Setting',
        image: MEDIA_URLS.images.pendantProfile,
        alt: 'Side gallery setting detail',
      },
      {
        id: 'clasp',
        label: 'Artisan Clasp',
        image: MEDIA_URLS.images.pendantClasp,
        alt: '18k gold fastening mechanism',
      },
      {
        id: 'box',
        label: 'Presentation Box',
        image: MEDIA_URLS.images.pendantBox,
        alt: 'Earrings velvet presentation box',
      },
    ],
    details:
      'Matched 1.4 ct total weight F-G/VVS2 round brilliants hand-set into balanced micro-pavé knife edges for weightless evening wear.',
    craftsmanship:
      'Each link is individually pierced and hand-hinged over 28 atelier hours so the drops catch ambient light with the slightest turn.',
    shippingAndCare:
      'Delivered in our velvet travel vault with full GIA dossier and complimentary annual tension checks.',
    lengthOptions: ['32 mm', '40 mm', '48 mm'],
    lengthLabel: 'Drop length',
  },
  {
    id: 'solitaire-ring',
    collectionLabel: 'THE SOLSTICE COLLECTION',
    collectionId: 'rings',
    name: 'Solitaire Ring',
    titlePrefix: 'Emerald-Cut ',
    titleEmphasis: 'Solitaire',
    titleSuffix: ' Ring',
    price: 240000,
    description: 'A 1.8 ct emerald-cut diamond held in an open sculptural 18k gold basket.',
    certified: true,
    tags: ['diamond', 'gold'],
    image: MEDIA_URLS.images.rings,
    thumbs: [
      {
        id: 'front',
        label: 'Front View',
        image: MEDIA_URLS.images.rings,
        alt: 'Sculptural 18k gold solitaire ring with emerald-cut diamond',
      },
      {
        id: 'profile',
        label: 'Profile Setting',
        image: MEDIA_URLS.images.pendantProfile,
        alt: 'Open gallery side profile',
      },
      {
        id: 'clasp',
        label: 'Gold Finish',
        image: MEDIA_URLS.images.pendantClasp,
        alt: 'Mirror-burnished 18k gold surface',
      },
      {
        id: 'box',
        label: 'Presentation Box',
        image: MEDIA_URLS.images.pendantBox,
        alt: 'Solitaire ring velvet case',
      },
    ],
    details:
      '1.8 ct GIA-certified emerald-cut diamond (E colour, IF clarity) cradled in four tapered talon prongs forged from recycled 18k gold.',
    craftsmanship:
      'Carved from a single wax study and finished over 46 hours to eliminate internal shadows beneath the hall-of-mirrors step facets.',
    shippingAndCare:
      'Includes complimentary first resizing within 12 months, insured courier dispatch, and lifetime salon polishing.',
    lengthOptions: ['Size 5', 'Size 6', 'Size 7'],
    lengthLabel: 'Ring size',
  },
  {
    id: 'vesper-cuff',
    collectionLabel: 'THE MERIDIAN COLLECTION',
    collectionId: 'bracelets',
    name: 'Vesper Hinged Cuff',
    titlePrefix: 'Vesper ',
    titleEmphasis: 'Hinged',
    titleSuffix: ' Cuff',
    price: 198000,
    description: 'A fluid 18k warm gold hinged cuff inlaid with flush-set star diamonds.',
    certified: true,
    tags: ['gold', 'diamond'],
    image: MEDIA_URLS.images.bracelets,
    thumbs: [
      {
        id: 'front',
        label: 'Front View',
        image: MEDIA_URLS.images.bracelets,
        alt: '18k gold hinged cuff bracelet with flush-set diamonds',
      },
      {
        id: 'profile',
        label: 'Side Profile',
        image: MEDIA_URLS.images.pendantProfile,
        alt: 'Cuff contour detail',
      },
      {
        id: 'clasp',
        label: 'Hidden Hinge',
        image: MEDIA_URLS.images.pendantClasp,
        alt: 'Flush-fit artisan box clasp',
      },
      {
        id: 'box',
        label: 'Presentation Box',
        image: MEDIA_URLS.images.pendantBox,
        alt: 'Velvet cuff presentation vault',
      },
    ],
    details:
      '38 grams of solid hallmarked 18k warm gold accented with 0.65 ct flush-set G/VS1 diamonds along an elliptical wrist-hugging profile.',
    craftsmanship:
      'Planished by hand on a polished steel mandrel and equipped with a nearly invisible spring-loaded box clasp.',
    shippingAndCare:
      'Ships in our signature midnight velvet vault with complimentary engraving on the inner band.',
    lengthOptions: ['Small', 'Medium', 'Large'],
    lengthLabel: 'Wrist fit',
  },
];

export const CRAFT_CHAPTERS: CraftChapter[] = [
  {
    id: 'molten',
    number: '01',
    shortLabel: '01 Molten',
    titlePrefix: 'Cast in ',
    titleEmphasis: 'fire.',
    description:
      'Ethically refined 18k gold is alloyed in small crucibles to our signature champagne warmth, poured into lost-wax moulds carved by hand.',
  },
  {
    id: 'polished',
    number: '02',
    shortLabel: '02 Polished by hand',
    titlePrefix: 'Polished by ',
    titleEmphasis: 'hand.',
    description:
      'Every surface is brought to a mirror finish on the wheel, then checked under a loupe.',
  },
  {
    id: 'set',
    number: '03',
    shortLabel: '03 Set in light',
    titlePrefix: 'Set in ',
    titleEmphasis: 'light.',
    description:
      'Master setters shape minimal talon prongs under 20× magnification so light enters each pavilion unobstructed from dusk to dawn.',
  },
];

export const GEMSTONES: GemstoneOption[] = [
  {
    key: 'ruby',
    name: 'Ruby',
    month: 'July',
    image: MEDIA_URLS.images.gemRuby,
    alt: 'Ruby gemstone',
    glowColor: 'rgba(214, 72, 96, 0.55)',
    basePrice: 265000,
    description: 'Deep pigeon-blood fire cut for radiant low-light brilliance.',
  },
  {
    key: 'sapphire',
    name: 'Sapphire',
    month: 'September',
    image: MEDIA_URLS.images.gemSapphire,
    alt: 'Sapphire gemstone',
    glowColor: 'rgba(84, 134, 232, 0.55)',
    basePrice: 245000,
    description: 'Velvet midnight blue echoing twilight clarity and depth.',
  },
  {
    key: 'emerald',
    name: 'Emerald',
    month: 'May',
    image: MEDIA_URLS.images.gemEmerald,
    alt: 'Emerald gemstone',
    glowColor: 'rgba(72, 184, 132, 0.52)',
    basePrice: 278000,
    description: 'Luminous botanical green with classic jardin character.',
  },
  {
    key: 'amethyst',
    name: 'Amethyst',
    month: 'February',
    image: MEDIA_URLS.images.gemAmethyst,
    alt: 'Amethyst gemstone',
    glowColor: 'rgba(154, 102, 232, 0.55)',
    basePrice: 195000,
    description: 'Royal violet brilliance that mirrors our Velvet Atelier signature.',
  },
  {
    key: 'topaz',
    name: 'Topaz',
    month: 'November',
    image: MEDIA_URLS.images.gemTopaz,
    alt: 'Topaz gemstone',
    glowColor: 'rgba(217, 178, 111, 0.58)',
    basePrice: 175000,
    description: 'Imperial honey-gold warmth calibrated to mirror champagne light.',
  },
];

export const METAL_OPTIONS: { label: MetalOption; priceDelta: number }[] = [
  { label: 'Yellow Gold', priceDelta: 0 },
  { label: 'Rose Gold', priceDelta: 6000 },
  { label: 'White Gold', priceDelta: 12000 },
];

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    id: 'teardrop-pendant-18',
    productId: 'teardrop-pendant',
    name: 'Teardrop Diamond Pendant',
    price: 185000,
    quantity: 1,
    image: MEDIA_URLS.images.pendantFront,
    variant: '18" chain',
  },
  {
    id: 'solitaire-ring-6',
    productId: 'solitaire-ring',
    name: 'Solitaire Ring',
    price: 240000,
    quantity: 1,
    image: MEDIA_URLS.images.rings,
    variant: 'Size 6',
  },
];

export const JOURNAL_ESSAYS: JournalEssay[] = [
  {
    id: 'geometry-of-flicker',
    issue: 'Issue 04 · Light Studies',
    title: 'The Geometry of Flicker',
    subtitle: 'Why an open gallery matters more than carat weight alone.',
    readTime: '4 min read',
    image: MEDIA_URLS.images.pendantProfile,
    body: [
      'A diamond does not create light; it orchestrates it. In high-walled traditional settings, nearly a third of the ambient illumination entering from the sides is absorbed by gold before reaching the pavilion.',
      'At Lumen Atelier, every bezel and prong is pared back to its structural minimum. We model each gallery under warm evening candlelight as well as sharp daylight so the stone retains fire after dusk.',
    ],
  },
  {
    id: 'champagne-gold-alloy',
    issue: 'Issue 03 · Metallurgy',
    title: 'A Quieter Gold',
    subtitle: 'Developing our signature 18k alloy between yellow gold and champagne.',
    readTime: '3 min read',
    image: MEDIA_URLS.images.bracelets,
    body: [
      'Conventional 18k yellow gold often shouts under harsh studio bulbs. By subtly adjusting silver and copper ratios in small crucible batches, our goldsmiths arrived at a softer champagne undertone.',
      'Mirror-burnished on raw silk wheels, this alloy reflects skin tones with warmth rather than glare, pairing seamlessly with icy white diamonds and deep royal amethyst alike.',
    ],
  },
  {
    id: 'provenance-notes',
    issue: 'Issue 02 · Provenance',
    title: 'From Rough Crystal to Heirloom',
    subtitle: 'Direct partnerships, ethical sourcing, and laser-inscribed transparency.',
    readTime: '5 min read',
    image: MEDIA_URLS.images.gemAmethyst,
    body: [
      'Every solitaire stone above 0.50 ct arrives with an independent GIA dossier and direct mine-to-bench lineage notes documented in your velvet vault.',
      'Before a stone leaves our bench, its proportions are logged against the hand-engraved maker mark inside the gallery — linking the finished piece permanently to the artisan who set it.',
    ],
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
