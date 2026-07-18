import { Product, Review } from './types';

export const STORE_INFO = {
  name: 'Little Birdss PK',
  instagram: 'https://instagram.com/little.birdss.pk',
  instagramHandle: '@little.birdss.pk',
  email: 'hello@littlebirdss.pk',
  whatsapp: '+92 348 6516904',
  whatsappLink: 'https://wa.me/923486516904',
  address: 'Gulberg III, Lahore, Pakistan',
  tagline: 'Kids Ethnic Wear & Designer Party Wear',
  storyTitle: 'Crafting Celebratory Magic For Your Little Birds',
  storyText1: 'Founded with a passion for timeless heritage and luxury aesthetics, Little Birdss PK is dedicated to creating exquisite kids ethnic wear and designer party wear. Each piece is designed to tell a story—weaving together soft, premium-grade fabrics like raw silk, velvet, and fine cotton, detailed with stunning hand-crafted embellishments, gota patti, and intricate tilla work done lovingly by local artisans in Pakistan.',
  storyText2: 'Our philosophy revolves around Slow Fashion: making fewer, higher-quality designer wear pieces that can be passed down through generations. From majestic velvet sherwanis and silk kurtas to dreamy organza lehengas and party gowns, we select only the softest fabrics with comfortable, non-itchy linings to protect your little birds as they enjoy the magical moments of their early years.'
};

export const CATEGORIES = [
  { id: 'all', name: 'Shop All' },
  { 
    id: 'casual-wear', 
    name: 'Casual Wear',
    subcategories: [
      { id: 'summer-collection', name: 'Summer Collection' },
      { id: 'winter-collection', name: 'Winter Collection' }
    ]
  },
  { 
    id: 'festive', 
    name: 'Festive',
    subcategories: [
      { id: 'formal', name: 'Formal' },
      { id: 'semi-formal', name: 'Semi Formal' },
      { id: 'partywear', name: 'Partywear' }
    ]
  },
  { 
    id: 'wedding', 
    name: 'Wedding',
    subcategories: [
      { id: 'bridal-groom', name: 'Bridal & Groom' },
      { id: 'royal-heritage', name: 'Royal Heritage' },
      { id: 'shehnai-festive', name: 'Shehnai Festive' }
    ]
  }
];

export const PRODUCTS: Product[] = [
  // --- CASUAL WEAR: SUMMER COLLECTION ---
  {
    id: 'breeze-cotton-kurta',
    name: 'Soft Breeze Cotton Kurta Set',
    price: 3200,
    originalPrice: 3800,
    category: 'casual-wear',
    subcategory: 'summer-collection',
    description: 'Ultra-soft, breathable hand-loomed lawn cotton kurta set with delicate pastel piping for breezy summer days.',
    longDescription: 'Let your little bird stay cool and happy in our Soft Breeze Cotton Kurta Set. Loomed from 100% organic cotton lawn, this featherlight kurta features clean, smooth seams and soft fabric bindings that protect sensitive newborn skin. Paired with comfortable loose trousers, it is the ultimate casual summer staple.',
    images: [
      '/assets/images/kids_traditional_kurta_1784066681814.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      '100% Certified organic hand-loomed cotton lawn',
      'Extremely lightweight, breathable, and moisture-wicking',
      'Ultra-soft seams to eliminate friction or skin irritation',
      'Includes matching lightweight cotton pajama trousers',
      'Subtle pastel contrast piping for a refined, clean look'
    ],
    sizes: ['0-3M', '3-6M', '6-12M', '12-18M', '18-24M'],
    colors: [
      { name: 'Sage Blossom', hex: '#C2CBB5' },
      { name: 'Warm Oatmeal', hex: '#E5DED4' },
      { name: 'Petal Blush', hex: '#EAD1D3' }
    ],
    rating: 4.8,
    reviewCount: 16,
    inStock: true,
    isNew: true
  },
  {
    id: 'linen-easy-set',
    name: 'Summer Linen Play Set',
    price: 3500,
    category: 'casual-wear',
    subcategory: 'summer-collection',
    description: 'Minimalist two-piece premium organic flax linen shirt and short set with custom coconut shell buttons.',
    longDescription: 'A modern, relaxed look for active little boys and girls. Our Summer Linen Play Set is crafted from imported high-grade organic flax linen that gets softer with every wash. Designed with a loose, drop-shoulder cut and tailored with neat coconut shell buttons, this outfit combines boutique design with daily wear durability.',
    images: [
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg',
      '/assets/images/kids_traditional_kurta_1784066681814.jpg'
    ],
    features: [
      '100% Pure imported organic flax linen fabric',
      'Pre-shrunk and softened for immediate baby comfort',
      'Organic natural coconut shell functional buttons',
      'Relaxed-fit elastic shorts with internal adjustable drawstrings',
      'Double-stitched stress points for endless sandbox adventures'
    ],
    sizes: ['6-12M', '12-18M', '18-24M', '2-3Y', '3-4Y'],
    colors: [
      { name: 'Soft Terracotta', hex: '#C58B70' },
      { name: 'Desert Sand', hex: '#E1A98F' },
      { name: 'Cream Soufflé', hex: '#FDFBF7' }
    ],
    rating: 4.9,
    reviewCount: 22,
    inStock: true
  },

  // --- CASUAL WEAR: WINTER COLLECTION ---
  {
    id: 'cozy-khaddar-suit',
    name: 'Cozy Artisan Khaddar Suit',
    price: 3900,
    originalPrice: 4500,
    category: 'casual-wear',
    subcategory: 'winter-collection',
    description: 'Thick, warm hand-spun winter khaddar suit adorned with traditional wood-carved buttons and elegant threads.',
    longDescription: 'Woven with extra thickness to insulate your child from cold winter breezes, our Cozy Artisan Khaddar Suit is a celebration of local weavers. Made from premium hand-spun cotton khaddar, it features rustic wood-carved chest buttons and is fully lined with soft baby cotton to guarantee absolute warmth and itch-free play.',
    images: [
      '/assets/images/kids_ethnic_portrait_1784066735257.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      'Thick, authentic hand-woven winter cotton khaddar shell',
      'Butter-soft internal cotton lining to protect baby skin',
      'Genuine hand-carved local walnut wood buttons',
      'Rich, warm seasonal organic fabric dyes',
      'Relaxed traditional silhouette for easy layering'
    ],
    sizes: ['6-12M', '12-18M', '18-24M', '2-3Y', '3-4Y'],
    colors: [
      { name: 'Toasted Almond', hex: '#D9C4B1' },
      { name: 'Soft Mocha', hex: '#A78D79' },
      { name: 'Vintage Olive', hex: '#9E9F8E' }
    ],
    rating: 4.7,
    reviewCount: 14,
    inStock: true,
    isNew: true
  },
  {
    id: 'cozy-velveteen-lounge',
    name: 'Cozy Velveteen Lounge Set',
    price: 4200,
    category: 'casual-wear',
    subcategory: 'winter-collection',
    description: 'Plush and stretchy cotton-velveteen pullover and cozy jogger set designed for upscale winter lounging.',
    longDescription: 'Crafted for those chilly boutique days and sophisticated playdates, our Cozy Velveteen Lounge Set offers unrivaled plushness. The cotton-blend velveteen is highly flexible and incredibly soft, paired with double-ribbed cuffs and a relaxed drop-crotch design to ensure maximum comfort during active movement.',
    images: [
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg',
      '/assets/images/kids_ethnic_portrait_1784066735257.jpg'
    ],
    features: [
      'Luxury high-elastic cotton-blend velveteen fabric',
      'Warm fleece backing with smooth, flatlock stitched seams',
      'Cozy ribbed round neck collar and stretchy cuffs',
      'Matching joggers with a comfortable wide-band elastic waist',
      'Rich winter gemstone colorways that retain luster'
    ],
    sizes: ['3-6M', '6-12M', '12-18M', '18-24M', '2-3Y'],
    colors: [
      { name: 'Petal Blush', hex: '#EAD1D3' },
      { name: 'Clay Rose', hex: '#B78474' }
    ],
    rating: 4.8,
    reviewCount: 19,
    inStock: true
  },

  // --- FESTIVE: FORMAL ---
  {
    id: 'heritage-silk-kurta',
    name: 'The Heritage Silk Kurta Set',
    price: 4800,
    originalPrice: 5800,
    category: 'festive',
    subcategory: 'formal',
    description: 'Traditional raw silk kurta set adorned with hand-stitched gota patti and detailed gold tilla work.',
    longDescription: 'Let your child shine in our signature Heritage Silk Kurta Set. Crafted from luxury heavy-ply raw silk with a soft, breathable cotton-silk lining, it features elaborate hand-done tilla and dabka border work along the neckline and cuffs. Complete with matching pajamas, it is the perfect blend of traditional elegance and non-itchy baby-safe comfort.',
    images: [
      '/assets/images/kids_traditional_kurta_1784066681814.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg',
      '/assets/images/kids_traditional_anarkali_1784066698168.jpg'
    ],
    features: [
      'Premium heavy-ply raw silk and cotton-silk blend fabric',
      'Exquisite, handcrafted gold tilla and dabka border work',
      'Extremely soft, hypoallergenic double-lining for comfort',
      'Timeless traditional Pakistani festive cut',
      'Highly durable construction designed as a family heirloom'
    ],
    sizes: ['0-3M', '3-6M', '6-12M', '12-18M', '18-24M'],
    colors: [
      { name: 'Warm Oatmeal', hex: '#E5DED4' },
      { name: 'Sage Blossom', hex: '#C2CBB5' },
      { name: 'Petal Blush', hex: '#EAD1D3' },
      { name: 'Soft Terracotta', hex: '#C58B70' },
      { name: 'Desert Sand', hex: '#E1A98F' }
    ],
    rating: 4.9,
    reviewCount: 38,
    inStock: true,
    isBestSeller: true
  },
  {
    id: 'embroidered-chanderi-suit',
    name: 'Embroidered Chanderi Festive Suit',
    price: 4950,
    category: 'festive',
    subcategory: 'formal',
    description: 'Exquisite hand-embroidered floral Chanderi cotton-silk suit paired with gold tilla details.',
    longDescription: 'Perfect for religious celebrations, family get-togethers, and special formal gatherings. Crafted from premium Chanderi cotton-silk fabric, this luxurious suit features intricate, hand-stitched floral motifs across the chest and elegant gold lace borders, lined with ultra-soft cambric cotton.',
    images: [
      '/assets/images/kids_traditional_anarkali_1784066698168.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      'Woven silk-cotton blend Chanderi fabric with natural sheen',
      'Delicate handcrafted floral and foliage thread-work embroidery',
      'Premium gold tilla piping and tarran trimmings',
      '100% fine cotton cambric lining for all-day comfort',
      'Comes with structured straight trousers with lace inserts'
    ],
    sizes: ['6-12M', '12-18M', '18-24M', '2-3Y', '3-4Y'],
    colors: [
      { name: 'Cream Soufflé', hex: '#FDFBF7' },
      { name: 'Petal Blush', hex: '#EAD1D3' }
    ],
    rating: 5.0,
    reviewCount: 11,
    inStock: true,
    isNew: true
  },

  // --- FESTIVE: SEMI FORMAL ---
  {
    id: 'chanderi-anarkali-suit',
    name: 'Chanderi Anarkali Suit',
    price: 3200,
    category: 'festive',
    subcategory: 'semi-formal',
    description: 'Breathable and whisper-soft woven Chanderi cotton-silk Anarkali suit with delicate gota-patti border trimmings.',
    longDescription: 'Adorned with delicate, handcrafted gota-patti and mirror-work border laces, our Chanderi Anarkali Suit has a timeless flared cut. Lined with hypoallergenic cambric cotton, it offers royal elegance and maximum breathability for long celebratory events without irritating sensitive skin.',
    images: [
      '/assets/images/kids_traditional_anarkali_1784066698168.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      'Authentic featherlight Chanderi silk-cotton weave fabric',
      'Handplaced traditional gota-patti gold lace details',
      'Premium invisible back-zip closure for easy dressing',
      'Fully lined with high-end, hypoallergenic baby cambric',
      'Completely pre-shrunk and colors secured for durability'
    ],
    sizes: ['Newborn', '0-3M', '3-6M', '6-12M', '12-18M'],
    colors: [
      { name: 'Cream Soufflé', hex: '#FDFBF7' },
      { name: 'Petal Blush', hex: '#EAD1D3' },
      { name: 'Soft Mocha', hex: '#A78D79' },
      { name: 'Toasted Almond', hex: '#D9C4B1' }
    ],
    rating: 4.7,
    reviewCount: 19,
    inStock: true
  },
  {
    id: 'block-print-peshwas',
    name: 'Artisanal Block-Print Peshwas Set',
    price: 3800,
    category: 'festive',
    subcategory: 'semi-formal',
    description: 'Splendid flared Peshwas made from premium cotton lawn featuring hand-pressed rosewood block-prints.',
    longDescription: 'Our Artisanal Block-Print Peshwas is a delightful homage to local printmaking. Each individual piece is hand-stamped using traditional rosewood blocks and non-toxic skin-safe dyes. The high flared panels give an elegant twirl effect, while the comfortable cotton material is perfect for summer semi-formal festivities.',
    images: [
      '/assets/images/kids_traditional_anarkali_1784066698168.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      '100% Cotton lawn printed manually with wooden blocks',
      'Highly voluminous flared panel construction for full spin',
      'Extremely soft cotton-blend trouser pants included',
      'Delicate gold sequins along the neckline',
      'Back ties with handmade soft fabric tassels'
    ],
    sizes: ['12-18M', '18-24M', '2-3Y', '3-4Y', '4-5Y'],
    colors: [
      { name: 'Clay Rose', hex: '#B78474' },
      { name: 'Sage Blossom', hex: '#C2CBB5' }
    ],
    rating: 4.8,
    reviewCount: 25,
    inStock: true
  },

  // --- FESTIVE: PARTYWEAR ---
  {
    id: 'organza-lehenga-set',
    name: 'Dreamy Organza Lehenga Set',
    price: 2400,
    category: 'festive',
    subcategory: 'partywear',
    description: 'Ethereal and whimsical hand-woven glass organza lehenga set with a shimmering gold foil print.',
    longDescription: 'Crafted for little princesses, the Dreamy Organza Lehenga Set features a light, airy tiered organza skirt with traditional gold block-printed details, paired with a matching cotton-silk choli and premium organza dupatta. Lined with ultra-soft voile to ensure no itching, this designer outfit is perfect for weddings and Eid dancing.',
    images: [
      '/assets/images/kids_traditional_anarkali_1784066698168.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      'Premium double-sided lightweight glass organza fabric',
      'Elegant hand-painted and gold-blocked floral motifs',
      'Double-lined with baby-soft cotton silk and voiles',
      'Highly flexible waistband with silk drawstrings for comfort',
      'Includes matching choli, tiered lehenga skirt, and dupatta'
    ],
    sizes: ['0-6M', '6-12M', '12-18M', '18-24M'],
    colors: [
      { name: 'Warm Oatmeal', hex: '#E5DED4' },
      { name: 'Petal Blush', hex: '#EAD1D3' },
      { name: 'Vintage Olive', hex: '#9E9F8E' },
      { name: 'Clay Rose', hex: '#B78474' },
      { name: 'Warm Peach', hex: '#F0C9B6' }
    ],
    rating: 4.8,
    reviewCount: 42,
    inStock: true,
    isBestSeller: true
  },
  {
    id: 'princess-organza-gown',
    name: 'Princess Organza Party Gown',
    price: 5200,
    category: 'festive',
    subcategory: 'partywear',
    description: 'Ethereal multi-layered pastel-tinted organza gown with voluminous butterfly-wing flutter sleeves.',
    longDescription: 'This premium party gown is crafted with layers of high-grade glass organza and a satin-blend liner. It features delicate lace motifs along the waistline, beautiful back buttons, and a dramatic statement bow, guaranteeing your child feels like a fairytale princess at birthdays and parties.',
    images: [
      '/assets/images/kids_traditional_anarkali_1784066698168.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      'Multi-tiered voluminous crinkle organza layers',
      'Double-flared butterfly flutter sleeve construction',
      'Signature oversized back satin bow with neat button snap',
      'Completely lined in hypoallergenic, non-scratch cotton silk',
      'Reinforced seams to allow unrestricted movement and play'
    ],
    sizes: ['6-12M', '12-18M', '18-24M', '2-3Y', '3-4Y'],
    colors: [
      { name: 'Sage Blossom', hex: '#C2CBB5' },
      { name: 'Wild Flower Rose', hex: '#E8C5C8' }
    ],
    rating: 4.9,
    reviewCount: 31,
    inStock: true
  },

  // --- WEDDING: BRIDAL & GROOM ---
  {
    id: 'heirloom-groom-sherwani',
    name: 'The Heirloom Miniature Sherwani Set',
    price: 8500,
    originalPrice: 9800,
    category: 'wedding',
    subcategory: 'bridal-groom',
    description: 'A stellar miniature Groom sherwani in majestic ivory jamawar featuring hand-stitched kora dabka and brass buttons.',
    longDescription: 'Designed as the ultimate centerpiece for family weddings, our Heirloom Miniature Sherwani Set is a work of couture. Made of premium-grade, heavily-woven pure gold ivory jamawar silk, it is adorned with dense zardozi and kora dabka hand-craftsmanship along the mandarin collar. Fastened with real brass metallic buttons, it stands as the absolute gold standard for young grooms.',
    images: [
      '/assets/images/kids_ethnic_portrait_1784066735257.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      'Authentic pure-ply gold ivory woven Jamawar silk',
      'Heavy hand-worked kora dabka and zardozi embellishments',
      'Solid antique-polished metallic brass buttons',
      'Fully lined with buttery, GOTS-certified baby cotton',
      'Comes with matching raw silk pajama pants and gold pocket square'
    ],
    sizes: ['6-12M', '12-18M', '18-24M', '2-3Y', '3-4Y'],
    colors: [
      { name: 'Cream Soufflé', hex: '#FDFBF7' },
      { name: 'Golden Honey', hex: '#E2B887' }
    ],
    rating: 5.0,
    reviewCount: 18,
    inStock: true,
    isBestSeller: true
  },
  {
    id: 'couture-lehenga-bridal',
    name: 'Bespoke Wedding Organza Lehenga',
    price: 8900,
    category: 'wedding',
    subcategory: 'bridal-groom',
    description: 'High-end bridal-grade organza lehenga set with majestic silver kora-dabka work and silk choli.',
    longDescription: 'Make her feel like royalty at family weddings with our signature Bespoke Wedding Lehenga. Crafted from rich premium glass organza and fully loaded with dense silver and gold hand-done kora-dabka, sequins, and mirror borders. Complete with a soft raw-silk choli and an exquisitely bordered sheer dupatta.',
    images: [
      '/assets/images/kids_traditional_anarkali_1784066698168.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      'Luxury multi-layered bridal-grade glass organza skirt',
      'Heavy hand-crafted kora dabka, tilla, and sequins embellishments',
      'Raw silk fully lined choli with comfortable padded lining',
      'Sheer organza dupatta with dense hand-stitched border laces',
      'Hypoallergenic baby cotton inner layers for irritation protection'
    ],
    sizes: ['12-18M', '18-24M', '2-3Y', '3-4Y', '4-5Y'],
    colors: [
      { name: 'Petal Blush', hex: '#EAD1D3' },
      { name: 'Cream Soufflé', hex: '#FDFBF7' }
    ],
    rating: 5.0,
    reviewCount: 20,
    inStock: true,
    isNew: true
  },

  // --- WEDDING: ROYAL HERITAGE ---
  {
    id: 'royal-velvet-sherwani',
    name: 'Royal Velvet Sherwani',
    price: 5500,
    category: 'wedding',
    subcategory: 'royal-heritage',
    description: 'Majestic, butter-soft plush velvet sherwani with handcrafted zardozi embroidery and brass buttons.',
    longDescription: 'Handcrafted for your little prince’s most magical celebratory moments, our Royal Velvet Sherwani is a masterpiece. Made of premium-grade, ultra-plush micro-velvet, it features detailed hand-stitched zardozi and kora embroidery along the mandarin collar and chest pocket, paired with bespoke hand-carved metallic brass buttons.',
    images: [
      '/assets/images/kids_ethnic_portrait_1784066735257.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      '100% Premium plush micro-velvet shell fabric',
      'Detailed hand-stitched gold zardozi motifs',
      'Fully lined with butter-soft, breathable baby cotton',
      'Structured padded look with soft, flexible shoulders',
      'Authentic local hand-carved metal brass buttons'
    ],
    sizes: ['3-6M', '6-12M', '12-18M', '18-24M', '2-3Y'],
    colors: [
      { name: 'Cream Soufflé', hex: '#FDFBF7' },
      { name: 'Golden Honey', hex: '#E2B887' }
    ],
    rating: 5.0,
    reviewCount: 24,
    inStock: true,
    isNew: true
  },
  {
    id: 'royal-gift-set',
    name: 'The Royal Festive Gift Set',
    price: 9500,
    category: 'wedding',
    subcategory: 'royal-heritage',
    description: 'Premium hand-engraved wooden box containing our signature Heritage Silk Kurta, Brocade Waistcoat, and Embroidered Khussas.',
    longDescription: 'The ultimate celebratory gift set. Delivered in a beautiful, hand-finished pinewood chest with brass latches, it features our top-tier raw silk kurta, a matching gold-brocade waistcoat with brass buttons, and hand-embroidered leather khussas, plus a handwritten linen calligraphy card.',
    images: [
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg',
      '/assets/images/kids_traditional_kurta_1784066681814.jpg'
    ],
    features: [
      'Curated collection of our finest best-selling ethnic garments',
      'Delivered in a handcrafted solid pinewood keepsakes chest',
      'Includes customized handwritten ivory calligraphy card',
      'Matching silk-brocade waistcoat with tilla piping and buttons',
      'The definitive heirloom-quality luxury gift for babies'
    ],
    sizes: ['0-3M', '3-6M', '6-12M'],
    colors: [
      { name: 'Warm Oatmeal', hex: '#E5DED4' },
      { name: 'Petal Blush', hex: '#EAD1D3' }
    ],
    rating: 5.0,
    reviewCount: 12,
    inStock: true,
    isBestSeller: true
  },

  // --- WEDDING: SHEHNAI FESTIVE ---
  {
    id: 'shehnai-peplum-sharara',
    name: 'Shehnai Peplum Sharara Set',
    price: 6800,
    category: 'wedding',
    subcategory: 'shehnai-festive',
    description: 'Breathtaking hand-embellished short peplum in raw silk paired with layered georgette sharara pants and soft dupatta.',
    longDescription: 'Stitch magic into her wedding memories. Our Shehnai Peplum Sharara features a gorgeous short peplum top of fine raw silk decorated with heavy hand-placed gota trimmings. Paired with wide-flare tiered georgette sharara trousers that provide ease of running and play, and a delicate dupatta.',
    images: [
      '/assets/images/kids_traditional_anarkali_1784066698168.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      'Top shell made of heavy-ply raw silk with cotton double-lining',
      'Extremely wide-flared georgette tiered sharara pants',
      'Intricate traditional hand-done gold gota patti embroidery',
      'Highly flexible baby-soft elasticated waistband',
      'Beautiful handmade tinsel tassels along the side cuts'
    ],
    sizes: ['12-18M', '18-24M', '2-3Y', '3-4Y', '4-5Y'],
    colors: [
      { name: 'Clay Rose', hex: '#B78474' },
      { name: 'Cream Soufflé', hex: '#FDFBF7' }
    ],
    rating: 4.9,
    reviewCount: 15,
    inStock: true
  },
  {
    id: 'heritage-dhoti-kurta',
    name: 'Heritage Dhoti Kurta Set',
    price: 5200,
    category: 'wedding',
    subcategory: 'shehnai-festive',
    description: 'Gold tilla-embroidered raw silk boys kurta paired with a pre-draped organic cotton tulip dhoti pants.',
    longDescription: 'Give him the traditional royal look with unmatched comfort. Crafted from pure raw silk, the Heritage Dhoti Kurta Set features elegant tilla outline stitchings along the borders, styled alongside highly flexible pre-draped cotton tulip dhoti pants, ensuring quick diapers or dressing changes without hassle.',
    images: [
      '/assets/images/kids_traditional_kurta_1784066681814.jpg',
      '/assets/images/kids_flatlay_apparel_1784066714685.jpg'
    ],
    features: [
      'Pure raw silk kurta shell with sweat-wicking lining',
      'Cotton lawn tulip dhoti pants pre-pleated for easy wear',
      'Exquisite neck-line gold tilla and thread craftsmanship',
      'Stretchy, comfortable ankle cuffs and elastic waist',
      'Secure button collar designed with smooth edges'
    ],
    sizes: ['3-6M', '6-12M', '12-18M', '18-24M', '2-3Y'],
    colors: [
      { name: 'Warm Oatmeal', hex: '#E5DED4' },
      { name: 'Desert Sand', hex: '#E1A98F' }
    ],
    rating: 4.8,
    reviewCount: 17,
    inStock: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userName: 'Ayesha M.',
    rating: 5,
    date: 'July 5, 2026',
    comment: 'The quality of the silk and tilla embroidery is absolutely breathtaking! My son wore the Heritage Silk Kurta for his first Eid, and he looked so elegant and stayed extremely comfortable.',
    verified: true
  },
  {
    id: 'rev-2',
    userName: 'Zainab K.',
    rating: 5,
    date: 'June 28, 2026',
    comment: 'An absolute masterpiece of designer party wear. The Dreamy Lehenga Set is incredibly gorgeous, fits perfectly, and has a soft inner lining so there’s absolutely no scratching. Worth every rupee!',
    verified: true
  },
  {
    id: 'rev-3',
    userName: 'Fatima R.',
    rating: 5,
    date: 'June 15, 2026',
    comment: 'Super pleased with the velvet sherwani. Luxurious feel, perfect fitting, and incredibly classy. Their customer service over Instagram is amazing as well!',
    verified: true
  }
];
