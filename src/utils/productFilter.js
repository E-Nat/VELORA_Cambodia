/**
 * Pure client-side filtering & sorting for the Shop page.
 * All filters combine together (category + search + minPrice + maxPrice + sort).
 */
export function filterAndSortProducts(
  products,
  {
    category = 'all',
    query = '',
    minPrice = '',
    maxPrice = '',
    sort = 'featured',
    isKm = false,
    getCategoryLabel = () => '',
  } = {}
) {
  const normalizedQuery = String(query || '').trim().toLowerCase();
  const minVal = minPrice !== '' && Number.isFinite(Number(minPrice)) ? Number(minPrice) : null;
  const maxVal = maxPrice !== '' && Number.isFinite(Number(maxPrice)) ? Number(maxPrice) : null;

  const filtered = products.filter((product) => {
    if (category && category !== 'all' && product.category !== category) {
      return false;
    }

    if (minVal !== null && product.priceUsd < minVal) {
      return false;
    }

    if (maxVal !== null && product.priceUsd > maxVal) {
      return false;
    }

    if (normalizedQuery) {
      const name = (isKm ? product.nameKm : product.nameEn).toLowerCase();
      const subtitle = (isKm ? product.subtitleKm : product.subtitleEn).toLowerCase();
      const categoryLabel = String(getCategoryLabel(product.category) || '').toLowerCase();
      const matches =
        name.includes(normalizedQuery) ||
        subtitle.includes(normalizedQuery) ||
        categoryLabel.includes(normalizedQuery);
      if (!matches) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  if (sort === 'price-asc') {
    sorted.sort((a, b) => a.priceUsd - b.priceUsd);
  } else if (sort === 'price-desc') {
    sorted.sort((a, b) => b.priceUsd - a.priceUsd);
  } else if (sort === 'alpha') {
    sorted.sort((a, b) => {
      const nameA = isKm ? a.nameKm : a.nameEn;
      const nameB = isKm ? b.nameKm : b.nameEn;
      return nameA.localeCompare(nameB);
    });
  } else {
    sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  return sorted;
}
