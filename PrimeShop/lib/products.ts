
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  brand: string;
  category: string;
  rating: number;
  reviews: number;
  stock: number;
  description: string;
  specifications: Record<string, string>;
  featured: boolean;
  trending: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    price: 1199,
    originalPrice: 1299,
    image: 'https://readdy.ai/api/search-image?query=iPhone%2015%20Pro%20Max%20smartphone%20elegant%20product%20shot%20on%20clean%20white%20background%20premium%20tech%20device&width=400&height=400&seq=iphone15pro&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=iPhone%2015%20Pro%20Max%20smartphone%20elegant%20product%20shot%20on%20clean%20white%20background%20premium%20tech%20device&width=400&height=400&seq=iphone15pro&orientation=squarish',
      'https://readdy.ai/api/search-image?query=iPhone%2015%20Pro%20Max%20back%20view%20camera%20system%20clean%20white%20background%20premium%20smartphone&width=400&height=400&seq=iphone15pro2&orientation=squarish',
      'https://readdy.ai/api/search-image?query=iPhone%2015%20Pro%20Max%20side%20view%20titanium%20frame%20clean%20white%20background%20premium%20smartphone&width=400&height=400&seq=iphone15pro3&orientation=squarish'
    ],
    brand: 'Apple',
    category: 'smartphones',
    rating: 4.8,
    reviews: 2847,
    stock: 25,
    description: 'The most powerful iPhone ever with A17 Pro chip, titanium design, and revolutionary camera system.',
    specifications: {
      'Display': '6.7-inch Super Retina XDR',
      'Chip': 'A17 Pro',
      'Storage': '256GB',
      'Camera': 'Pro camera system with 48MP main',
      'Battery': 'Up to 29 hours video playback',
      'Material': 'Titanium'
    },
    featured: true,
    trending: true
  },
  {
    id: '2',
    name: 'MacBook Pro 14"',
    price: 1999,
    originalPrice: 2199,
    image: 'https://readdy.ai/api/search-image?query=MacBook%20Pro%2014%20inch%20laptop%20silver%20aluminum%20premium%20design%20clean%20white%20background%20professional%20workspace&width=400&height=400&seq=macbookpro14&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=MacBook%20Pro%2014%20inch%20laptop%20silver%20aluminum%20premium%20design%20clean%20white%20background%20professional%20workspace&width=400&height=400&seq=macbookpro14&orientation=squarish',
      'https://readdy.ai/api/search-image?query=MacBook%20Pro%2014%20inch%20side%20view%20ports%20aluminum%20design%20clean%20white%20background%20premium%20laptop&width=400&height=400&seq=macbookpro142&orientation=squarish'
    ],
    brand: 'Apple',
    category: 'laptops',
    rating: 4.9,
    reviews: 1834,
    stock: 12,
    description: 'Supercharged by M3 Pro chip. Built for all types of creatives, including developers, photographers, filmmakers, and more.',
    specifications: {
      'Display': '14.2-inch Liquid Retina XDR',
      'Chip': 'Apple M3 Pro',
      'Memory': '18GB unified memory',
      'Storage': '512GB SSD',
      'Battery': 'Up to 18 hours',
      'Weight': '3.5 pounds'
    },
    featured: true,
    trending: false
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5',
    price: 399,
    originalPrice: 449,
    image: 'https://readdy.ai/api/search-image?query=Sony%20WH-1000XM5%20wireless%20headphones%20premium%20black%20design%20clean%20white%20background%20noise%20cancelling%20audio&width=400&height=400&seq=sonywh1000xm5&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Sony%20WH-1000XM5%20wireless%20headphones%20premium%20black%20design%20clean%20white%20background%20noise%20cancelling%20audio&width=400&height=400&seq=sonywh1000xm5&orientation=squarish',
      'https://readdy.ai/api/search-image?query=Sony%20WH-1000XM5%20headphones%20folded%20view%20premium%20design%20clean%20white%20background%20wireless%20audio&width=400&height=400&seq=sonywh1000xm52&orientation=squarish'
    ],
    brand: 'Sony',
    category: 'headphones',
    rating: 4.7,
    reviews: 3921,
    stock: 45,
    description: 'Industry-leading noise cancellation with premium sound quality and all-day comfort.',
    specifications: {
      'Driver': '30mm dynamic drivers',
      'Noise Cancellation': 'Industry-leading',
      'Battery': '30 hours with ANC',
      'Connectivity': 'Bluetooth 5.2',
      'Weight': '250g',
      'Features': 'Touch controls, voice assistant'
    },
    featured: true,
    trending: true
  },
  {
    id: '4',
    name: 'Samsung Galaxy S24 Ultra',
    price: 1299,
    image: 'https://readdy.ai/api/search-image?query=Samsung%20Galaxy%20S24%20Ultra%20smartphone%20premium%20titanium%20design%20clean%20white%20background%20flagship%20android%20device&width=400&height=400&seq=galaxys24ultra&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Samsung%20Galaxy%20S24%20Ultra%20smartphone%20premium%20titanium%20design%20clean%20white%20background%20flagship%20android%20device&width=400&height=400&seq=galaxys24ultra&orientation=squarish'
    ],
    brand: 'Samsung',
    category: 'smartphones',
    rating: 4.6,
    reviews: 2156,
    stock: 18,
    description: 'The ultimate Android flagship with S Pen, 200MP camera, and AI-powered features.',
    specifications: {
      'Display': '6.8-inch Dynamic AMOLED 2X',
      'Processor': 'Snapdragon 8 Gen 3',
      'Storage': '256GB',
      'Camera': '200MP main camera',
      'Battery': '5000mAh',
      'Special': 'S Pen included'
    },
    featured: false,
    trending: true
  },
  {
    id: '5',
    name: 'Dell XPS 13',
    price: 1099,
    originalPrice: 1299,
    image: 'https://readdy.ai/api/search-image?query=Dell%20XPS%2013%20laptop%20premium%20silver%20design%20clean%20white%20background%20ultrabook%20professional%20computing&width=400&height=400&seq=dellxps13&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Dell%20XPS%2013%20laptop%20premium%20silver%20design%20clean%20white%20background%20ultrabook%20professional%20computing&width=400&height=400&seq=dellxps13&orientation=squarish'
    ],
    brand: 'Dell',
    category: 'laptops',
    rating: 4.5,
    reviews: 1247,
    stock: 8,
    description: 'Premium ultrabook with stunning display and exceptional build quality.',
    specifications: {
      'Display': '13.4-inch FHD+ InfinityEdge',
      'Processor': 'Intel Core i7-1360P',
      'Memory': '16GB LPDDR5',
      'Storage': '512GB PCIe SSD',
      'Graphics': 'Intel Iris Xe',
      'Weight': '2.64 pounds'
    },
    featured: false,
    trending: false
  },
  {
    id: '6',
    name: 'AirPods Pro (2nd Gen)',
    price: 249,
    originalPrice: 279,
    image: 'https://readdy.ai/api/search-image?query=Apple%20AirPods%20Pro%202nd%20generation%20wireless%20earbuds%20white%20premium%20design%20clean%20white%20background%20audio%20device&width=400&height=400&seq=airpodspro2&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Apple%20AirPods%20Pro%202nd%20generation%20wireless%20earbuds%20white%20premium%20design%20clean%20white%20background%20audio%20device&width=400&height=400&seq=airpodspro2&orientation=squarish'
    ],
    brand: 'Apple',
    category: 'headphones',
    rating: 4.8,
    reviews: 5834,
    stock: 67,
    description: 'Next-generation AirPods Pro with up to 2x more Active Noise Cancellation.',
    specifications: {
      'Chip': 'Apple H2',
      'Noise Cancellation': 'Up to 2x more effective',
      'Battery': '6 hours (AirPods), 30 hours (case)',
      'Features': 'Spatial Audio, Transparency mode',
      'Water Resistance': 'IPX4',
      'Controls': 'Touch control'
    },
    featured: true,
    trending: true
  },
  {
    id: '7',
    name: 'iPad Pro 12.9"',
    price: 1099,
    image: 'https://readdy.ai/api/search-image?query=iPad%20Pro%2012.9%20inch%20tablet%20premium%20silver%20design%20clean%20white%20background%20professional%20creative%20device&width=400&height=400&seq=ipadpro129&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=iPad%20Pro%2012.9%20inch%20tablet%20premium%20silver%20design%20clean%20white%20background%20professional%20creative%20device&width=400&height=400&seq=ipadpro129&orientation=squarish'
    ],
    brand: 'Apple',
    category: 'accessories',
    rating: 4.7,
    reviews: 1923,
    stock: 31,
    description: 'The most advanced iPad Pro ever with M2 chip and liquid retina display.',
    specifications: {
      'Display': '12.9-inch Liquid Retina XDR',
      'Chip': 'Apple M2',
      'Storage': '128GB',
      'Camera': '12MP wide, 10MP ultra wide',
      'Battery': 'Up to 10 hours',
      'Compatibility': 'Apple Pencil, Magic Keyboard'
    },
    featured: false,
    trending: false
  },
  {
    id: '8',
    name: 'Gaming Mechanical Keyboard',
    price: 159,
    originalPrice: 199,
    image: 'https://readdy.ai/api/search-image?query=Gaming%20mechanical%20keyboard%20RGB%20backlit%20premium%20black%20design%20clean%20white%20background%20gaming%20accessory&width=400&height=400&seq=gamingkeyboard&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Gaming%20mechanical%20keyboard%20RGB%20backlit%20premium%20black%20design%20clean%20white%20background%20gaming%20accessory&width=400&height=400&seq=gamingkeyboard&orientation=squarish'
    ],
    brand: 'Corsair',
    category: 'accessories',
    rating: 4.6,
    reviews: 2847,
    stock: 42,
    description: 'Premium mechanical gaming keyboard with RGB lighting and tactile switches.',
    specifications: {
      'Switches': 'Cherry MX Red mechanical',
      'Lighting': 'Per-key RGB',
      'Features': 'Programmable keys, media controls',
      'Build': 'Aluminum frame',
      'Connection': 'USB-C braided cable',
      'Layout': 'Full-size with numpad'
    },
    featured: false,
    trending: false
  },
  {
    id: '9',
    name: 'iPhone 14 Pro',
    price: 999,
    originalPrice: 1099,
    image: 'https://readdy.ai/api/search-image?query=iPhone%2014%20Pro%20smartphone%20premium%20design%20clean%20white%20background%20latest%20apple%20device%20professional%20product%20photography&width=400&height=400&seq=iphone14pro&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=iPhone%2014%20Pro%20smartphone%20premium%20design%20clean%20white%20background%20latest%20apple%20device%20professional%20product%20photography&width=400&height=400&seq=iphone14pro&orientation=squarish'
    ],
    brand: 'Apple',
    category: 'smartphones',
    rating: 4.7,
    reviews: 3456,
    stock: 34,
    description: 'Advanced iPhone with A16 Bionic chip, Dynamic Island, and pro camera system.',
    specifications: {
      'Display': '6.1-inch Super Retina XDR',
      'Chip': 'A16 Bionic',
      'Storage': '128GB',
      'Camera': '48MP main camera',
      'Battery': 'Up to 23 hours video',
      'Features': 'Dynamic Island, Always-On display'
    },
    featured: false,
    trending: true
  },
  {
    id: '10',
    name: 'Samsung Galaxy Book3 Pro',
    price: 1399,
    originalPrice: 1599,
    image: 'https://readdy.ai/api/search-image?query=Samsung%20Galaxy%20Book3%20Pro%20laptop%20premium%20silver%20design%20clean%20white%20background%20professional%20ultrabook%20computing%20device&width=400&height=400&seq=galaxybook3pro&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Samsung%20Galaxy%20Book3%20Pro%20laptop%20premium%20silver%20design%20clean%20white%20background%20professional%20ultrabook%20computing%20device&width=400&height=400&seq=galaxybook3pro&orientation=squarish'
    ],
    brand: 'Samsung',
    category: 'laptops',
    rating: 4.4,
    reviews: 892,
    stock: 15,
    description: 'Ultra-portable laptop with stunning AMOLED display and all-day battery life.',
    specifications: {
      'Display': '16-inch Dynamic AMOLED 2X',
      'Processor': 'Intel Core i7-1360P',
      'Memory': '16GB LPDDR5',
      'Storage': '512GB NVMe SSD',
      'Graphics': 'Intel Iris Xe',
      'Weight': '3.4 pounds'
    },
    featured: false,
    trending: false
  },
  {
    id: '11',
    name: 'Bose QuietComfort 45',
    price: 329,
    originalPrice: 379,
    image: 'https://readdy.ai/api/search-image?query=Bose%20QuietComfort%2045%20wireless%20headphones%20premium%20black%20design%20clean%20white%20background%20noise%20cancelling%20premium%20audio&width=400&height=400&seq=boseqc45&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Bose%20QuietComfort%2045%20wireless%20headphones%20premium%20black%20design%20clean%20white%20background%20noise%20cancelling%20premium%20audio&width=400&height=400&seq=boseqc45&orientation=squarish'
    ],
    brand: 'Bose',
    category: 'headphones',
    rating: 4.6,
    reviews: 2734,
    stock: 28,
    description: 'World-class noise cancellation with exceptional comfort for all-day listening.',
    specifications: {
      'Driver': 'TriPort acoustic architecture',
      'Noise Cancellation': 'Adjustable levels',
      'Battery': '24 hours wireless',
      'Connectivity': 'Bluetooth 5.1',
      'Weight': '238g',
      'Features': 'Quick charge, voice assistant'
    },
    featured: false,
    trending: false
  },
  {
    id: '12',
    name: 'Google Pixel 8 Pro',
    price: 999,
    image: 'https://readdy.ai/api/search-image?query=Google%20Pixel%208%20Pro%20smartphone%20premium%20design%20clean%20white%20background%20android%20flagship%20device%20professional%20photography&width=400&height=400&seq=pixel8pro&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Google%20Pixel%208%20Pro%20smartphone%20premium%20design%20clean%20white%20background%20android%20flagship%20device%20professional%20photography&width=400&height=400&seq=pixel8pro&orientation=squarish'
    ],
    brand: 'Google',
    category: 'smartphones',
    rating: 4.5,
    reviews: 1876,
    stock: 22,
    description: 'Google\'s most advanced smartphone with AI-powered photography and pure Android.',
    specifications: {
      'Display': '6.7-inch LTPO OLED',
      'Processor': 'Google Tensor G3',
      'Storage': '128GB',
      'Camera': '50MP main with AI features',
      'Battery': '5050mAh',
      'Features': 'Magic Eraser, Live Translate'
    },
    featured: false,
    trending: true
  },
  {
    id: '13',
    name: 'Apple Magic Mouse',
    price: 79,
    originalPrice: 99,
    image: 'https://readdy.ai/api/search-image?query=Apple%20Magic%20Mouse%20wireless%20white%20premium%20design%20clean%20white%20background%20professional%20computing%20accessory%20minimal&width=400&height=400&seq=magicmouse&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Apple%20Magic%20Mouse%20wireless%20white%20premium%20design%20clean%20white%20background%20professional%20computing%20accessory%20minimal&width=400&height=400&seq=magicmouse&orientation=squarish'
    ],
    brand: 'Apple',
    category: 'accessories',
    rating: 4.3,
    reviews: 3421,
    stock: 89,
    description: 'Multi-touch wireless mouse with sleek design and intuitive gestures.',
    specifications: {
      'Connectivity': 'Bluetooth wireless',
      'Battery': 'Rechargeable lithium-ion',
      'Features': 'Multi-touch surface',
      'Compatibility': 'Mac, iPad',
      'Weight': '99g',
      'Color': 'White'
    },
    featured: false,
    trending: false
  },
  {
    id: '14',
    name: 'Microsoft Surface Pro 9',
    price: 1299,
    originalPrice: 1499,
    image: 'https://readdy.ai/api/search-image?query=Microsoft%20Surface%20Pro%209%20tablet%20laptop%20hybrid%20premium%20silver%20design%20clean%20white%20background%20professional%202-in-1%20device&width=400&height=400&seq=surfacepro9&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Microsoft%20Surface%20Pro%209%20tablet%20laptop%20hybrid%20premium%20silver%20design%20clean%20white%20background%20professional%202-in-1%20device&width=400&height=400&seq=surfacepro9&orientation=squarish'
    ],
    brand: 'Microsoft',
    category: 'laptops',
    rating: 4.4,
    reviews: 1543,
    stock: 19,
    description: '2-in-1 laptop with the versatility of a tablet and the power of a laptop.',
    specifications: {
      'Display': '13-inch PixelSense touchscreen',
      'Processor': 'Intel Core i7-1255U',
      'Memory': '16GB LPDDR5',
      'Storage': '256GB SSD',
      'Graphics': 'Intel Iris Xe',
      'Features': 'Surface Pen compatible'
    },
    featured: false,
    trending: false
  },
  {
    id: '15',
    name: 'JBL Charge 5',
    price: 179,
    originalPrice: 229,
    image: 'https://readdy.ai/api/search-image?query=JBL%20Charge%205%20portable%20bluetooth%20speaker%20premium%20black%20design%20clean%20white%20background%20wireless%20audio%20device%20waterproof&width=400&height=400&seq=jblcharge5&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=JBL%20Charge%205%20portable%20bluetooth%20speaker%20premium%20black%20design%20clean%20white%20background%20wireless%20audio%20device%20waterproof&width=400&height=400&seq=jblcharge5&orientation=squarish'
    ],
    brand: 'JBL',
    category: 'accessories',
    rating: 4.7,
    reviews: 4562,
    stock: 63,
    description: 'Powerful portable speaker with powerbank functionality and waterproof design.',
    specifications: {
      'Output': '40W RMS',
      'Battery': '20 hours playtime',
      'Features': 'IP67 waterproof, powerbank',
      'Connectivity': 'Bluetooth 5.1',
      'Weight': '960g',
      'Dimensions': '220 x 96 x 93mm'
    },
    featured: false,
    trending: true
  },
  {
    id: '16',
    name: 'Apple Watch Series 9',
    price: 399,
    originalPrice: 449,
    image: 'https://readdy.ai/api/search-image?query=Apple%20Watch%20Series%209%20smartwatch%20premium%20silver%20design%20clean%20white%20background%20wearable%20technology%20fitness%20device&width=400&height=400&seq=applewatch9&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Apple%20Watch%20Series%209%20smartwatch%20premium%20silver%20design%20clean%20white%20background%20wearable%20technology%20fitness%20device&width=400&height=400&seq=applewatch9&orientation=squarish'
    ],
    brand: 'Apple',
    category: 'accessories',
    rating: 4.8,
    reviews: 6789,
    stock: 45,
    description: 'Most advanced Apple Watch with new health features and brightest display ever.',
    specifications: {
      'Display': '45mm Always-On Retina',
      'Chip': 'S9 SiP',
      'Health': 'Blood oxygen, ECG, heart rate',
      'Battery': '18 hours all-day',
      'Features': 'Double Tap gesture, Siri',
      'Water Resistance': '50 meters'
    },
    featured: true,
    trending: true
  },
  {
    id: '17',
    name: 'HP Spectre x360',
    price: 1199,
    originalPrice: 1399,
    image: 'https://readdy.ai/api/search-image?query=HP%20Spectre%20x360%20convertible%20laptop%20premium%20gold%20design%20clean%20white%20background%202-in-1%20professional%20computing%20device&width=400&height=400&seq=hpspectrex360&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=HP%20Spectre%20x360%20convertible%20laptop%20premium%20gold%20design%20clean%20white%20background%202-in-1%20professional%20computing%20device&width=400&height=400&seq=hpspectrex360&orientation=squarish'
    ],
    brand: 'HP',
    category: 'laptops',
    rating: 4.3,
    reviews: 987,
    stock: 11,
    description: 'Premium 2-in-1 convertible laptop with stunning design and long battery life.',
    specifications: {
      'Display': '13.5-inch 3K2K touchscreen',
      'Processor': 'Intel Core i7-1355U',
      'Memory': '16GB LPDDR5',
      'Storage': '512GB PCIe SSD',
      'Graphics': 'Intel Iris Xe',
      'Features': '360-degree hinge, pen support'
    },
    featured: false,
    trending: false
  },
  {
    id: '18',
    name: 'Samsung Galaxy Buds2 Pro',
    price: 229,
    originalPrice: 279,
    image: 'https://readdy.ai/api/search-image?query=Samsung%20Galaxy%20Buds2%20Pro%20wireless%20earbuds%20premium%20white%20design%20clean%20white%20background%20noise%20cancelling%20audio%20device&width=400&height=400&seq=galaxybuds2pro&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Samsung%20Galaxy%20Buds2%20Pro%20wireless%20earbuds%20premium%20white%20design%20clean%20white%20background%20noise%20cancelling%20audio%20device&width=400&height=400&seq=galaxybuds2pro&orientation=squarish'
    ],
    brand: 'Samsung',
    category: 'headphones',
    rating: 4.5,
    reviews: 2156,
    stock: 78,
    description: 'Premium wireless earbuds with intelligent ANC and Hi-Fi sound quality.',
    specifications: {
      'Driver': '10mm woofer + 5.3mm tweeter',
      'Noise Cancellation': 'Intelligent ANC',
      'Battery': '8 hours (earbuds), 29 hours (case)',
      'Features': '360 Audio, voice detect',
      'Water Resistance': 'IPX7',
      'Connectivity': 'Bluetooth 5.3'
    },
    featured: false,
    trending: true
  },
  {
    id: '19',
    name: 'ASUS ROG Zephyrus G14',
    price: 1699,
    originalPrice: 1899,
    image: 'https://readdy.ai/api/search-image?query=ASUS%20ROG%20Zephyrus%20G14%20gaming%20laptop%20premium%20black%20design%20clean%20white%20background%20high%20performance%20gaming%20computer&width=400&height=400&seq=rogzephyrusg14&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=ASUS%20ROG%20Zephyrus%20G14%20gaming%20laptop%20premium%20black%20design%20clean%20white%20background%20high%20performance%20gaming%20computer&width=400&height=400&seq=rogzephyrusg14&orientation=squarish'
    ],
    brand: 'ASUS',
    category: 'laptops',
    rating: 4.6,
    reviews: 1234,
    stock: 7,
    description: 'Ultra-portable gaming laptop with powerful performance and stunning display.',
    specifications: {
      'Display': '14-inch QHD 165Hz',
      'Processor': 'AMD Ryzen 9 7940HS',
      'Memory': '32GB DDR5',
      'Storage': '1TB PCIe 4.0 SSD',
      'Graphics': 'NVIDIA RTX 4060',
      'Features': 'AniMe Matrix display'
    },
    featured: false,
    trending: false
  },
  {
    id: '20',
    name: 'Sony PlayStation 5',
    price: 499,
    image: 'https://readdy.ai/api/search-image?query=Sony%20PlayStation%205%20gaming%20console%20premium%20white%20design%20clean%20white%20background%20next%20generation%20gaming%20system&width=400&height=400&seq=playstation5&orientation=squarish',
    images: [
      'https://readdy.ai/api/search-image?query=Sony%20PlayStation%205%20gaming%20console%20premium%20white%20design%20clean%20white%20background%20next%20generation%20gaming%20system&width=400&height=400&seq=playstation5&orientation=squarish'
    ],
    brand: 'Sony',
    category: 'accessories',
    rating: 4.9,
    reviews: 8456,
    stock: 3,
    description: 'Next-generation gaming console with lightning-fast loading and immersive gaming.',
    specifications: {
      'CPU': 'AMD Zen 2, 8-core',
      'GPU': 'AMD RDNA 2',
      'Memory': '16GB GDDR6',
      'Storage': '825GB SSD',
      'Features': '4K gaming, ray tracing',
      'Controller': 'DualSense wireless'
    },
    featured: true,
    trending: true
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured);
};

export const getTrendingProducts = (): Product[] => {
  return products.filter(product => product.trending);
};
