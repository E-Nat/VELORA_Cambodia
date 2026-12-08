/**
 * Catalog-Based Demo Shopping Assistant (No External AI API).
 * Uses only real entries from SAMPLE_PRODUCTS — never invents prices or specifications.
 */

const CATEGORY_KEYWORDS = {
  electronics: ['electronic', 'electronics', 'gadget', 'earbud', 'earbuds', 'audio', 'usb', 'hub', 'tech', 'កាស', 'អេឡិចត្រូនិក'],
  fashion: ['fashion', 'bag', 'tote', 'shirt', 'overshirt', 'jacket', 'clothes', 'កាបូប', 'អាវ', 'ម៉ូដ'],
  beauty: ['beauty', 'serum', 'skin', 'skincare', 'cleanser', 'face', 'care', 'សេរ៉ូម', 'ស្បែក', 'សម្រស់'],
  home: ['home', 'living', 'lamp', 'desk', 'organizer', 'tray', 'room', 'អំពូល', 'តុ', 'គេហដ្ឋាន'],
  sports: ['sport', 'sports', 'bottle', 'flask', 'mat', 'fitness', 'workout', 'gym', 'ដបទឹក', 'ហាត់ប្រាណ', 'កីឡា'],
};

export function extractBudgetFromPrompt(promptText) {
  const text = String(promptText || '').toLowerCase();
  const match =
    text.match(/(?:under|below|max|budget|less than|<=?)\s*\$?\s*(\d+(?:\.\d+)?)/i) ||
    text.match(/\$\s*(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const parsed = Number(match[1]);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export function detectCategoryFromPrompt(promptText) {
  const text = String(promptText || '').toLowerCase();
  for (const [categoryId, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((kw) => text.includes(kw))) {
      return categoryId;
    }
  }
  return 'all';
}

export function runCatalogAssistant(products, { prompt = '', maxBudget = '', category = 'all' } = {}) {
  const detectedBudget = extractBudgetFromPrompt(prompt);
  const explicitBudget =
    maxBudget !== '' && Number.isFinite(Number(maxBudget)) && Number(maxBudget) > 0
      ? Number(maxBudget)
      : null;
  const effectiveBudget = explicitBudget ?? detectedBudget;

  const detectedCategory = category !== 'all' ? category : detectCategoryFromPrompt(prompt);

  const tokens = String(prompt || '')
    .toLowerCase()
    .replace(/\$?\d+(?:\.\d+)?/g, '')
    .split(/\s+/)
    .filter(
      (word) =>
        word.length > 2 &&
        !['under', 'below', 'for', 'with', 'best', 'find', 'show', 'want', 'need', 'budget', 'compare', 'products', 'items'].includes(word)
    );

  let results = products.filter((product) => {
    if (effectiveBudget !== null && product.priceUsd > effectiveBudget) {
      return false;
    }
    if (detectedCategory !== 'all' && product.category !== detectedCategory) {
      return false;
    }
    return true;
  });

  // If natural-language tokens match specific product titles/descriptions, prioritize those
  if (tokens.length > 0 && detectedCategory === 'all') {
    const tokenMatches = results.filter((p) => {
      const haystack = `${p.nameEn} ${p.nameKm} ${p.subtitleEn} ${p.specLabel}`.toLowerCase();
      return tokens.some((tk) => haystack.includes(tk));
    });
    if (tokenMatches.length > 0) {
      results = tokenMatches;
    }
  }

  results = [...results].sort((a, b) => a.priceUsd - b.priceUsd);

  return {
    effectiveBudget,
    detectedCategory,
    recommendations: results,
  };
}
