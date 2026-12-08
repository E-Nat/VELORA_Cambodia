/**
 * DEMONSTRATION / SAMPLE DATA ONLY — Multi-category retail placeholders.
 * Replace with verified catalog data from PostgreSQL once populated.
 * Do not treat prices, specifications, or stock as real inventory.
 */

export const SAMPLE_CATEGORIES = [
  {
    id: 'electronics',
    key: 'electronics',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    href: '/shop?category=electronics',
  },
  {
    id: 'fashion',
    key: 'fashion',
    image:
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=80',
    href: '/shop?category=fashion',
  },
  {
    id: 'beauty',
    key: 'beauty',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
    href: '/shop?category=beauty',
  },
  {
    id: 'home',
    key: 'home',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
    href: '/shop?category=home',
  },
  {
    id: 'sports',
    key: 'sports',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
    href: '/shop?category=sports',
  },
];

export const DEMO_DELIVERY_ZONES = [
  {
    id: 'phnom-penh',
    nameEn: 'Phnom Penh (Demo Standard)',
    nameKm: 'ភ្នំពេញ (ដឹកជញ្ជូនគំរូ)',
    etaEn: '1–2 business days (Demo)',
    etaKm: '១–២ ថ្ងៃធ្វើការ (គំរូ)',
    feeUsd: 2.0,
    freeAboveUsd: 50.0,
  },
  {
    id: 'provinces',
    nameEn: 'Cambodia Provinces (Demo Standard)',
    nameKm: 'បណ្តាខេត្តកម្ពុជា (ដឹកជញ្ជូនគំរូ)',
    etaEn: '2–4 business days (Demo)',
    etaKm: '២–៤ ថ្ងៃធ្វើការ (គំរូ)',
    feeUsd: 4.5,
    freeAboveUsd: 80.0,
  },
];

export const SAMPLE_PRODUCTS = [
  {
    id: 'demo-elec-earbuds-01',
    slug: 'demo-wireless-anc-earbuds',
    featured: true,
    isSample: true,
    category: 'electronics',
    demoRating: 4.8,
    specLabel: 'Demo Spec • Bluetooth / USB-C',
    nameEn: 'Demo Wireless ANC Earbuds',
    nameKm: 'កាសឥតខ្សែ ANC (ទិន្នន័យគំរូ)',
    subtitleEn: 'Electronics & Gadgets • Demo Product',
    subtitleKm: 'អេឡិចត្រូនិក និងឧបករណ៍ • ផលិតផលគំរូ',
    descriptionEn:
      'Demonstration product entry for Electronics & Gadgets. Verified hardware specifications, warranty terms, and live inventory will be loaded from the database in Phase 2.2.',
    descriptionKm:
      'ទិន្នន័យផលិតផលគំរូសម្រាប់ប្រភេទអេឡិចត្រូនិក។ ព័ត៌មានលម្អិតផ្លូវការ ការធានា និងស្តុកជាក់ស្តែង នឹងត្រូវទាញពីប្រព័ន្ធទិន្នន័យនៅដំណាក់កាលបន្ទាប់។',
    highlightsEn:
      'Sample placeholder: Suitable for budget-based audio comparisons and AI-assisted gift recommendations.',
    highlightsKm:
      'ព័ត៌មានគំរូ៖ សមស្របសម្រាប់ការប្រៀបធៀបតម្លៃ និងការណែនាំដោយ AI តាមកញ្ចប់ថវិកា។',
    priceUsd: 49.0,
    image:
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    ],
    variants: [
      { id: 'obsidian', labelEn: 'Obsidian Black', labelKm: 'ខ្មៅ', priceUsd: 49.0 },
      { id: 'silver', labelEn: 'Silver Mist', labelKm: 'ប្រាក់', priceUsd: 52.0 },
    ],
    specs: [
      { keyEn: 'Connectivity', keyKm: 'ការតភ្ជាប់', valueEn: 'Wireless (Demo)', valueKm: 'ឥតខ្សែ (គំរូ)' },
      { keyEn: 'Charging', keyKm: 'ការសាកថ្ម', valueEn: 'USB-C Case (Demo)', valueKm: 'រន្ធ USB-C (គំរូ)' },
    ],
  },
  {
    id: 'demo-fashion-tote-01',
    slug: 'demo-linen-everyday-tote',
    featured: true,
    isSample: true,
    category: 'fashion',
    demoRating: 4.7,
    specLabel: 'Demo Spec • Canvas / Standard Fit',
    nameEn: 'Demo Everyday Canvas Tote',
    nameKm: 'កាបូបក្រណាត់ប្រចាំថ្ងៃ (ទិន្នន័យគំរូ)',
    subtitleEn: 'Fashion • Demo Product',
    subtitleKm: 'ម៉ូដសម្លៀកបំពាក់ • ផលិតផលគំរូ',
    descriptionEn:
      'Demonstration product entry for Fashion. Official sizing, material composition, and color variants will be supplied from verified catalog records.',
    descriptionKm:
      'ទិន្នន័យផលិតផលគំរូសម្រាប់ប្រភេទម៉ូដសម្លៀកបំពាក់។ ទំហំ សាច់ក្រណាត់ និងពណ៌ផ្លូវការ នឹងត្រូវធ្វើបច្ចុប្បន្នភាពពីមូលដ្ឋានទិន្នន័យ។',
    highlightsEn:
      'Sample placeholder: Structured for size, color, and price-range filtering.',
    highlightsKm:
      'ព័ត៌មានគំរូ៖ រៀបចំសម្រាប់ការស្វែងរកតាមទំហំ ពណ៌ និងកម្រិតថវិកា។',
    priceUsd: 28.0,
    image:
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=80',
    ],
    variants: [
      { id: 'natural', labelEn: 'Natural Canvas', labelKm: 'ពណ៌ធម្មជាតិ', priceUsd: 28.0 },
      { id: 'charcoal', labelEn: 'Charcoal', labelKm: 'ប្រផេះចាស់', priceUsd: 28.0 },
    ],
    specs: [
      { keyEn: 'Material', keyKm: 'សម្ភារៈ', valueEn: 'Heavyweight Canvas (Demo)', valueKm: 'ក្រណាត់ក្រាស់ (គំរូ)' },
      { keyEn: 'Fit', keyKm: 'ទំហំ', valueEn: 'Everyday Carry (Demo)', valueKm: 'ទំហំប្រចាំថ្ងៃ (គំរូ)' },
    ],
  },
  {
    id: 'demo-beauty-serum-01',
    slug: 'demo-daily-hydrating-serum',
    featured: true,
    isSample: true,
    category: 'beauty',
    demoRating: 4.9,
    specLabel: 'Demo Spec • 30 ml Bottle',
    nameEn: 'Demo Daily Hydrating Serum',
    nameKm: 'សេរ៉ូមផ្តល់សំណើមប្រចាំថ្ងៃ (ទិន្នន័យគំរូ)',
    subtitleEn: 'Beauty & Personal Care • Demo Product',
    subtitleKm: 'សម្រស់ និងថែទាំខ្លួន • ផលិតផលគំរូ',
    descriptionEn:
      'Demonstration product entry for Beauty & Personal Care. Verified ingredients, skin-type suitability, and batch details will be populated from official supplier records.',
    descriptionKm:
      'ទិន្នន័យផលិតផលគំរូសម្រាប់សម្រស់ និងថែទាំខ្លួន។ គ្រឿងផ្សំ និងព័ត៌មានផ្លូវការ នឹងត្រូវបន្ថែមនៅពេលមានទិន្នន័យពិតប្រាកដ។',
    highlightsEn:
      'Sample placeholder: Ready for structured product specification attributes.',
    highlightsKm:
      'ព័ត៌មានគំរូ៖ រួចរាល់សម្រាប់ការបង្ហាញលក្ខណៈសម្បត្តិផលិតផលជាក់លាក់។',
    priceUsd: 22.5,
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
    ],
    variants: [
      { id: '30ml', labelEn: '30 ml', labelKm: '៣០ ម.ល', priceUsd: 22.5 },
      { id: '50ml', labelEn: '50 ml', labelKm: '៥០ ម.ល', priceUsd: 34.0 },
    ],
    specs: [
      { keyEn: 'Format', keyKm: 'ប្រភេទ', valueEn: 'Dropper Bottle (Demo)', valueKm: 'ដបតំណក់ (គំរូ)' },
      { keyEn: 'Routine', keyKm: 'ការប្រើប្រាស់', valueEn: 'Daily Care (Demo)', valueKm: 'ថែទាំប្រចាំថ្ងៃ (គំរូ)' },
    ],
  },
  {
    id: 'demo-home-lamp-01',
    slug: 'demo-warm-desk-lamp',
    featured: true,
    isSample: true,
    category: 'home',
    demoRating: 4.6,
    specLabel: 'Demo Spec • Warm LED / Matte Finish',
    nameEn: 'Demo Minimalist Desk Lamp',
    nameKm: 'អំពូលតុបែបសាមញ្ញ (ទិន្នន័យគំរូ)',
    subtitleEn: 'Home & Living • Demo Product',
    subtitleKm: 'គេហដ្ឋាន និងការរស់នៅ • ផលិតផលគំរូ',
    descriptionEn:
      'Demonstration product entry for Home & Living. Official dimensions, wattage, and warranty specifications will be loaded from the verified product database.',
    descriptionKm:
      'ទិន្នន័យផលិតផលគំរូសម្រាប់គេហដ្ឋាន និងការរស់នៅ។ ទំហំ និងលក្ខណៈបច្ចេកទេសផ្លូវការ នឹងត្រូវធ្វើបច្ចុប្បន្នភាពនៅពេលក្រោយ។',
    highlightsEn:
      'Sample placeholder: Supports side-by-side comparison and budget filtering.',
    highlightsKm:
      'ព័ត៌មានគំរូ៖ គាំទ្រការប្រៀបធៀបផលិតផល និងការស្វែងរកតាមថវិកា។',
    priceUsd: 35.0,
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
    ],
    variants: [
      { id: 'matte-black', labelEn: 'Matte Black', labelKm: 'ខ្មៅ', priceUsd: 35.0 },
      { id: 'brushed-silver', labelEn: 'Brushed Silver', labelKm: 'ប្រាក់', priceUsd: 37.0 },
    ],
    specs: [
      { keyEn: 'Lighting', keyKm: 'ពន្លឺ', valueEn: 'Warm LED (Demo)', valueKm: 'អំពូល LED (គំរូ)' },
      { keyEn: 'Finish', keyKm: 'ផ្ទៃខាងក្រៅ', valueEn: 'Matte Metal (Demo)', valueKm: 'លោហៈម៉ាត់ (គំរូ)' },
    ],
  },
  {
    id: 'demo-sports-flask-01',
    slug: 'demo-insulated-sport-bottle',
    featured: false,
    isSample: true,
    category: 'sports',
    demoRating: 4.8,
    specLabel: 'Demo Spec • 750 ml Insulated',
    nameEn: 'Demo Insulated Sport Bottle',
    nameKm: 'ដបទឹកកីឡារក្សាសីតុណ្ហភាព (ទិន្នន័យគំរូ)',
    subtitleEn: 'Sports & Lifestyle • Demo Product',
    subtitleKm: 'កីឡា និងរបៀបរស់នៅ • ផលិតផលគំរូ',
    descriptionEn:
      'Demonstration product entry for Sports & Lifestyle. Official capacity, material grade, and color options will be updated from verified records.',
    descriptionKm:
      'ទិន្នន័យផលិតផលគំរូសម្រាប់កីឡា និងរបៀបរស់នៅ។ ព័ត៌មានចំណុះ និងសម្ភារៈផ្លូវការ នឹងត្រូវបំពេញនៅពេលមានទិន្នន័យពិត។',
    highlightsEn:
      'Sample placeholder: Designed for active lifestyle and outdoor discovery.',
    highlightsKm:
      'ព័ត៌មានគំរូ៖ សម្រាប់ការស្វែងរកសម្ភារៈកីឡា និងសកម្មភាពប្រចាំថ្ងៃ។',
    priceUsd: 18.0,
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80',
    ],
    variants: [
      { id: '500ml', labelEn: '500 ml', labelKm: '៥០០ ម.ល', priceUsd: 16.0 },
      { id: '750ml', labelEn: '750 ml', labelKm: '៧៥០ ម.ល', priceUsd: 18.0 },
    ],
    specs: [
      { keyEn: 'Capacity', keyKm: 'ចំណុះ', valueEn: '750 ml (Demo)', valueKm: '៧៥០ ម.ល (គំរូ)' },
      { keyEn: 'Insulation', keyKm: 'ការរក្សាកម្តៅ', valueEn: 'Double Wall (Demo)', valueKm: 'ជញ្ជាំងពីរជាន់ (គំរូ)' },
    ],
  },
  {
    id: 'demo-elec-hub-02',
    slug: 'demo-usb-c-travel-hub',
    featured: false,
    isSample: true,
    category: 'electronics',
    demoRating: 4.7,
    specLabel: 'Demo Spec • Multi-Port USB-C',
    nameEn: 'Demo Compact USB-C Hub',
    nameKm: 'ឧបករណ៍បំបែករន្ធ USB-C (ទិន្នន័យគំរូ)',
    subtitleEn: 'Electronics & Gadgets • Demo Product',
    subtitleKm: 'អេឡិចត្រូនិក និងឧបករណ៍ • ផលិតផលគំរូ',
    descriptionEn:
      'Demonstration product entry for Electronics & Gadgets. Port specifications and compatibility notes will be sourced from the database.',
    descriptionKm:
      'ទិន្នន័យផលិតផលគំរូសម្រាប់អេឡិចត្រូនិក។ ព័ត៌មានរន្ធតភ្ជាប់ផ្លូវការ នឹងត្រូវទាញពីមូលដ្ឋានទិន្នន័យ។',
    highlightsEn:
      'Sample placeholder: Ideal for testing under-$30 budget filtering.',
    highlightsKm:
      'ព័ត៌មានគំរូ៖ សមស្របសម្រាប់ការសាកល្បងតម្រងថវិកាក្រោម $30។',
    priceUsd: 24.5,
    image:
      'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=80',
    ],
    specs: [
      { keyEn: 'Interface', keyKm: 'រន្ធតភ្ជាប់', valueEn: 'USB-C (Demo)', valueKm: 'USB-C (គំរូ)' },
      { keyEn: 'Form Factor', keyKm: 'រូបរាង', valueEn: 'Compact Aluminum (Demo)', valueKm: 'អាលុយមីញ៉ូមតូច (គំរូ)' },
    ],
  },
  {
    id: 'demo-fashion-jacket-02',
    slug: 'demo-minimal-overshirt',
    featured: false,
    isSample: true,
    category: 'fashion',
    specLabel: 'Demo Spec • Relaxed Fit / Cotton Blend',
    nameEn: 'Demo Minimalist Overshirt',
    nameKm: 'អាវក្រៅបែបសាមញ្ញ (ទិន្នន័យគំរូ)',
    subtitleEn: 'Fashion • Demo Product',
    subtitleKm: 'ម៉ូដសម្លៀកបំពាក់ • ផលិតផលគំរូ',
    descriptionEn:
      'Demonstration product entry for Fashion. Official sizing charts and fabric details will be loaded from the database.',
    descriptionKm:
      'ទិន្នន័យផលិតផលគំរូសម្រាប់ម៉ូដសម្លៀកបំពាក់។ តារាងទំហំ និងសាច់ក្រណាត់ផ្លូវការ នឹងត្រូវទាញពីមូលដ្ឋានទិន្នន័យ។',
    highlightsEn:
      'Sample placeholder: Suitable for budget and category filtering.',
    highlightsKm:
      'ព័ត៌មានគំរូ៖ សមស្របសម្រាប់ការស្វែងរកតាមប្រភេទ និងថវិកា។',
    priceUsd: 42.0,
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    ],
    variants: [
      { id: 'size-m', labelEn: 'Size M', labelKm: 'ទំហំ M', priceUsd: 42.0 },
      { id: 'size-l', labelEn: 'Size L', labelKm: 'ទំហំ L', priceUsd: 42.0 },
    ],
    specs: [
      { keyEn: 'Fabric', keyKm: 'សាច់ក្រណាត់', valueEn: 'Cotton Blend (Demo)', valueKm: 'កប្បាសលាយ (គំរូ)' },
    ],
  },
  {
    id: 'demo-beauty-cleanser-02',
    slug: 'demo-gentle-gel-cleanser',
    featured: false,
    isSample: true,
    category: 'beauty',
    demoRating: 4.7,
    specLabel: 'Demo Spec • 150 ml Tube',
    nameEn: 'Demo Gentle Gel Cleanser',
    nameKm: 'ជែលលាងមុខទន់ភ្លន់ (ទិន្នន័យគំរូ)',
    subtitleEn: 'Beauty & Personal Care • Demo Product',
    subtitleKm: 'សម្រស់ និងថែទាំខ្លួន • ផលិតផលគំរូ',
    descriptionEn:
      'Demonstration product entry for Beauty & Personal Care. Verified formulation details will be populated from official records.',
    descriptionKm:
      'ទិន្នន័យផលិតផលគំរូសម្រាប់សម្រស់ និងថែទាំខ្លួន។ ព័ត៌មានផ្លូវការ នឹងត្រូវបំពេញពីទិន្នន័យពិត។',
    highlightsEn:
      'Sample placeholder: Budget-friendly daily personal care option.',
    highlightsKm:
      'ព័ត៌មានគំរូ៖ ជម្រើសថែទាំខ្លួនប្រចាំថ្ងៃក្នុងតម្លៃសមរម្យ។',
    priceUsd: 15.0,
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80',
    ],
    specs: [
      { keyEn: 'Volume', keyKm: 'បរិមាណ', valueEn: '150 ml (Demo)', valueKm: '១៥០ ម.ល (គំរូ)' },
    ],
  },
  {
    id: 'demo-home-organizer-02',
    slug: 'demo-desk-tray-organizer',
    featured: false,
    isSample: true,
    category: 'home',
    specLabel: 'Demo Spec • Matte Modular Tray',
    nameEn: 'Demo Modular Desk Organizer',
    nameKm: 'ប្រអប់រៀបចំតុបែបម៉ូឌុល (ទិន្នន័យគំរូ)',
    subtitleEn: 'Home & Living • Demo Product',
    subtitleKm: 'គេហដ្ឋាន និងការរស់នៅ • ផលិតផលគំរូ',
    descriptionEn:
      'Demonstration product entry for Home & Living. Dimensions and material specs will be sourced from PostgreSQL.',
    descriptionKm:
      'ទិន្នន័យផលិតផលគំរូសម្រាប់គេហដ្ឋាន និងការរស់នៅ។ ទំហំ និងសម្ភារៈផ្លូវការ នឹងត្រូវទាញពី PostgreSQL។',
    highlightsEn:
      'Sample placeholder: Clean workspace organization accessory.',
    highlightsKm:
      'ព័ត៌មានគំរូ៖ សម្ភារៈរៀបចំតុធ្វើការឱ្យមានសណ្តាប់ធ្នាប់។',
    priceUsd: 29.0,
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    ],
    specs: [
      { keyEn: 'Design', keyKm: 'ការរចនា', valueEn: 'Modular Tray (Demo)', valueKm: 'ថាសម៉ូឌុល (គំរូ)' },
    ],
  },
  {
    id: 'demo-sports-mat-02',
    slug: 'demo-pro-training-mat',
    featured: false,
    isSample: true,
    category: 'sports',
    demoRating: 4.9,
    specLabel: 'Demo Spec • 6 mm High-Density',
    nameEn: 'Demo Core Training Mat',
    nameKm: 'កម្រាលហាត់ប្រាណ (ទិន្នន័យគំរូ)',
    subtitleEn: 'Sports & Lifestyle • Demo Product',
    subtitleKm: 'កីឡា និងរបៀបរស់នៅ • ផលិតផលគំរូ',
    descriptionEn:
      'Demonstration product entry for Sports & Lifestyle. Official thickness and grip specifications will be updated later.',
    descriptionKm:
      'ទិន្នន័យផលិតផលគំរូសម្រាប់កីឡា និងរបៀបរស់នៅ។ ព័ត៌មានកម្រាស់ និងគុណភាពផ្លូវការ នឹងត្រូវធ្វើបច្ចុប្បន្នភាពនៅពេលក្រោយ។',
    highlightsEn:
      'Sample placeholder: Suitable for home fitness and studio sessions.',
    highlightsKm:
      'ព័ត៌មានគំរូ៖ សមស្របសម្រាប់ការហាត់ប្រាណនៅផ្ទះ ឬក្លឹប។',
    priceUsd: 38.0,
    image:
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=900&q=80',
    ],
    specs: [
      { keyEn: 'Thickness', keyKm: 'កម្រាស់', valueEn: '6 mm (Demo)', valueKm: '៦ ម.ម (គំរូ)' },
    ],
  },
];

export const SAMPLE_FEATURED_PRODUCTS = SAMPLE_PRODUCTS.filter((p) => p.featured);

export const SAMPLE_NEWS = [
  {
    id: 'news-sample-1',
    isSample: true,
    dateEn: 'Demo Update • 2026',
    dateKm: 'ព័ត៌មានគំរូ • ២០២៦',
    titleEn: 'Introducing VELORA AI Smart Shopping Assistant Architecture',
    titleKm: 'ការណែនាំរចនាសម្ព័ន្ធជំនួយការទិញទំនិញឆ្លាតវៃ VELORA AI',
    excerptEn:
      'A preview update explaining how VELORA will match real database products to customer budgets without guesswork.',
    excerptKm:
      'ព័ត៌មានគំរូដែលបង្ហាញពីរបៀបដែល VELORA នឹងផ្គូផ្គងផលិតផលពិតពីមូលដ្ឋានទិន្នន័យទៅនឹងថវិការបស់អតិថិជន។',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'news-sample-2',
    isSample: true,
    dateEn: 'Demo Update • 2026',
    dateKm: 'ព័ត៌មានគំរូ • ២០២៦',
    titleEn: 'Five Curated Retail Categories for Everyday Life in Cambodia',
    titleKm: 'ប្រភេទទំនិញទាំងប្រាំសម្រាប់ជីវិតប្រចាំថ្ងៃនៅកម្ពុជា',
    excerptEn:
      'From Electronics and Fashion to Beauty, Home & Living, and Sports—organized in a bilingual USD storefront.',
    excerptKm:
      'ចាប់ពីអេឡិចត្រូនិក ម៉ូដសម្លៀកបំពាក់ រហូតដល់សម្រស់ គេហដ្ឋាន និងកីឡា ក្នុងហាងអនឡាញជាពីរភាសា។',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'news-sample-3',
    isSample: true,
    dateEn: 'Demo Update • 2026',
    dateKm: 'ព័ត៌មានគំរូ • ២០២៦',
    titleEn: 'Prepared for ABA, ACLEDA & Bakong USD Checkout',
    titleKm: 'ការត្រៀមរួចរាល់សម្រាប់ការទូទាត់ USD តាម ABA, ACLEDA និង Bakong',
    excerptEn:
      'Checkout architecture is structured for Cambodia’s trusted local payment options in USD once merchant integration begins.',
    excerptKm:
      'ប្រព័ន្ធទូទាត់ត្រូវបានរៀបចំឡើងសម្រាប់ធនាគារក្នុងស្រុកជាដុល្លារ នៅពេលការតភ្ជាប់ផ្លូវការចាប់ផ្តើម។',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
  },
];
