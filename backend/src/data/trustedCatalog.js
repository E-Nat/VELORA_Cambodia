/**
 * Trusted Backend Catalog Data (Presentation MVP).
 * Structured to mirror the storefront catalog and be replaced by PostgreSQL + Prisma later.
 */

export const TRUSTED_CATEGORIES = [
  { id: 'electronics', nameEn: 'Electronics & Gadgets', nameKm: 'អេឡិចត្រូនិក និងឧបករណ៍' },
  { id: 'fashion', nameEn: 'Fashion', nameKm: 'ម៉ូដសម្លៀកបំពាក់' },
  { id: 'beauty', nameEn: 'Beauty & Personal Care', nameKm: 'សម្រស់ និងថែទាំខ្លួន' },
  { id: 'home', nameEn: 'Home & Living', nameKm: 'គេហដ្ឋាន និងការរស់នៅ' },
  { id: 'sports', nameEn: 'Sports & Lifestyle', nameKm: 'កីឡា និងរបៀបរស់នៅ' },
];

export const TRUSTED_PRODUCTS = [
  {
    id: 'demo-elec-earbuds-01',
    slug: 'demo-wireless-anc-earbuds',
    category: 'electronics',
    nameEn: 'Demo Wireless ANC Earbuds',
    nameKm: 'កាសឥតខ្សែ ANC (ទិន្នន័យគំរូ)',
    priceUsd: 49.0,
    specLabel: 'Demo Spec • Bluetooth / USB-C',
    descriptionEn:
      'Demonstration product entry for Electronics & Gadgets. Verified hardware specifications, warranty terms, and live inventory will be loaded from the database in Phase 2.2.',
    variants: [
      { id: 'obsidian', labelEn: 'Obsidian Black', priceUsd: 49.0 },
      { id: 'silver', labelEn: 'Silver Mist', priceUsd: 52.0 },
    ],
    specs: [
      { key: 'Connectivity', value: 'Wireless (Demo)' },
      { key: 'Charging', value: 'USB-C Case (Demo)' },
    ],
  },
  {
    id: 'demo-fashion-tote-01',
    slug: 'demo-linen-everyday-tote',
    category: 'fashion',
    nameEn: 'Demo Everyday Canvas Tote',
    nameKm: 'កាបូបក្រណាត់ប្រចាំថ្ងៃ (ទិន្នន័យគំរូ)',
    priceUsd: 28.0,
    specLabel: 'Demo Spec • Canvas / Standard Fit',
    descriptionEn:
      'Demonstration product entry for Fashion. Official sizing, material composition, and color variants will be supplied from verified catalog records.',
    variants: [
      { id: 'natural', labelEn: 'Natural Canvas', priceUsd: 28.0 },
      { id: 'charcoal', labelEn: 'Charcoal', priceUsd: 28.0 },
    ],
    specs: [
      { key: 'Material', value: 'Heavyweight Canvas (Demo)' },
      { key: 'Fit', value: 'Everyday Carry (Demo)' },
    ],
  },
  {
    id: 'demo-beauty-serum-01',
    slug: 'demo-daily-hydrating-serum',
    category: 'beauty',
    nameEn: 'Demo Daily Hydrating Serum',
    nameKm: 'សេរ៉ូមផ្តល់សំណើមប្រចាំថ្ងៃ (ទិន្នន័យគំរូ)',
    priceUsd: 22.5,
    specLabel: 'Demo Spec • 30 ml Bottle',
    descriptionEn:
      'Demonstration product entry for Beauty & Personal Care. Verified ingredients, skin-type suitability, and batch details will be populated from official supplier records.',
    variants: [
      { id: '30ml', labelEn: '30 ml', priceUsd: 22.5 },
      { id: '50ml', labelEn: '50 ml', priceUsd: 34.0 },
    ],
    specs: [
      { key: 'Format', value: 'Dropper Bottle (Demo)' },
      { key: 'Routine', value: 'Daily Care (Demo)' },
    ],
  },
  {
    id: 'demo-home-lamp-01',
    slug: 'demo-warm-desk-lamp',
    category: 'home',
    nameEn: 'Demo Minimalist Desk Lamp',
    nameKm: 'អំពូលតុបែបសាមញ្ញ (ទិន្នន័យគំរូ)',
    priceUsd: 35.0,
    specLabel: 'Demo Spec • Warm LED / Matte Finish',
    descriptionEn:
      'Demonstration product entry for Home & Living. Official dimensions, wattage, and warranty specifications will be loaded from the verified product database.',
    variants: [
      { id: 'matte-black', labelEn: 'Matte Black', priceUsd: 35.0 },
      { id: 'brushed-silver', labelEn: 'Brushed Silver', priceUsd: 37.0 },
    ],
    specs: [
      { key: 'Lighting', value: 'Warm LED (Demo)' },
      { key: 'Finish', value: 'Matte Metal (Demo)' },
    ],
  },
  {
    id: 'demo-sports-flask-01',
    slug: 'demo-insulated-sport-bottle',
    category: 'sports',
    nameEn: 'Demo Insulated Sport Bottle',
    nameKm: 'ដបទឹកកីឡារក្សាសីតុណ្ហភាព (ទិន្នន័យគំរូ)',
    priceUsd: 18.0,
    specLabel: 'Demo Spec • 750 ml Insulated',
    descriptionEn:
      'Demonstration product entry for Sports & Lifestyle. Official capacity, material grade, and color options will be updated from verified records.',
    variants: [
      { id: '500ml', labelEn: '500 ml', priceUsd: 16.0 },
      { id: '750ml', labelEn: '750 ml', priceUsd: 18.0 },
    ],
    specs: [
      { key: 'Capacity', value: '750 ml (Demo)' },
      { key: 'Insulation', value: 'Double Wall (Demo)' },
    ],
  },
  {
    id: 'demo-elec-hub-02',
    slug: 'demo-usb-c-travel-hub',
    category: 'electronics',
    nameEn: 'Demo Compact USB-C Hub',
    nameKm: 'ឧបករណ៍បំបែករន្ធ USB-C (ទិន្នន័យគំរូ)',
    priceUsd: 24.5,
    specLabel: 'Demo Spec • Multi-Port USB-C',
    descriptionEn:
      'Demonstration product entry for Electronics & Gadgets. Port specifications and compatibility notes will be sourced from the database.',
    variants: [],
    specs: [
      { key: 'Interface', value: 'USB-C (Demo)' },
      { key: 'Form Factor', value: 'Compact Aluminum (Demo)' },
    ],
  },
  {
    id: 'demo-fashion-jacket-02',
    slug: 'demo-minimal-overshirt',
    category: 'fashion',
    nameEn: 'Demo Minimalist Overshirt',
    nameKm: 'អាវក្រៅបែបសាមញ្ញ (ទិន្នន័យគំរូ)',
    priceUsd: 42.0,
    specLabel: 'Demo Spec • Relaxed Fit / Cotton Blend',
    descriptionEn:
      'Demonstration product entry for Fashion. Official sizing charts and fabric details will be loaded from the database.',
    variants: [
      { id: 'size-m', labelEn: 'Size M', priceUsd: 42.0 },
      { id: 'size-l', labelEn: 'Size L', priceUsd: 42.0 },
    ],
    specs: [{ key: 'Fabric', value: 'Cotton Blend (Demo)' }],
  },
  {
    id: 'demo-beauty-cleanser-02',
    slug: 'demo-gentle-gel-cleanser',
    category: 'beauty',
    nameEn: 'Demo Gentle Gel Cleanser',
    nameKm: 'ជែលលាងមុខទន់ភ្លន់ (ទិន្នន័យគំរូ)',
    priceUsd: 15.0,
    specLabel: 'Demo Spec • 150 ml Tube',
    descriptionEn:
      'Demonstration product entry for Beauty & Personal Care. Verified formulation details will be populated from official records.',
    variants: [],
    specs: [{ key: 'Volume', value: '150 ml (Demo)' }],
  },
  {
    id: 'demo-home-organizer-02',
    slug: 'demo-desk-tray-organizer',
    category: 'home',
    nameEn: 'Demo Modular Desk Organizer',
    nameKm: 'ប្រអប់រៀបចំតុបែបម៉ូឌុល (ទិន្នន័យគំរូ)',
    priceUsd: 29.0,
    specLabel: 'Demo Spec • Matte Modular Tray',
    descriptionEn:
      'Demonstration product entry for Home & Living. Dimensions and material specs will be sourced from PostgreSQL.',
    variants: [],
    specs: [{ key: 'Design', value: 'Modular Tray (Demo)' }],
  },
  {
    id: 'demo-sports-mat-02',
    slug: 'demo-pro-training-mat',
    category: 'sports',
    nameEn: 'Demo Core Training Mat',
    nameKm: 'កម្រាលហាត់ប្រាណ (ទិន្នន័យគំរូ)',
    priceUsd: 38.0,
    specLabel: 'Demo Spec • 6 mm High-Density',
    descriptionEn:
      'Demonstration product entry for Sports & Lifestyle. Official thickness and grip specifications will be updated later.',
    variants: [],
    specs: [{ key: 'Thickness', value: '6 mm (Demo)' }],
  },
];

export function getTrustedCatalogMap() {
  return new Map(TRUSTED_PRODUCTS.map((p) => [p.id, p]));
}
