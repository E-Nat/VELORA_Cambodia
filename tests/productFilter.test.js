import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE_PRODUCTS } from '../src/data/sampleData.js';
import { filterAndSortProducts } from '../src/utils/productFilter.js';

describe('ShopPage filterAndSortProducts', () => {
  it('returns all 10 demonstration products when no filters are active', () => {
    const result = filterAndSortProducts(SAMPLE_PRODUCTS);
    assert.equal(result.length, 10);
  });

  it('filters by category accurately across all 5 categories', () => {
    for (const category of ['electronics', 'fashion', 'beauty', 'home', 'sports']) {
      const result = filterAndSortProducts(SAMPLE_PRODUCTS, { category });
      assert.equal(result.length, 2);
      assert.ok(result.every((p) => p.category === category));
    }
  });

  it('combines category, minPrice, maxPrice, and search query together', () => {
    const result = filterAndSortProducts(SAMPLE_PRODUCTS, {
      category: 'electronics',
      minPrice: '20',
      maxPrice: '30',
      query: 'usb-c',
    });
    assert.equal(result.length, 1);
    assert.equal(result[0].slug, 'demo-usb-c-travel-hub');
  });

  it('supports Khmer search queries', () => {
    const result = filterAndSortProducts(SAMPLE_PRODUCTS, {
      query: 'កាស',
      isKm: true,
    });
    assert.equal(result.length, 1);
    assert.equal(result[0].slug, 'demo-wireless-anc-earbuds');
  });

  it('sorts by price-asc, price-desc, and alphabetical', () => {
    const asc = filterAndSortProducts(SAMPLE_PRODUCTS, { sort: 'price-asc' });
    assert.ok(asc[0].priceUsd <= asc[asc.length - 1].priceUsd);
    assert.equal(asc[0].priceUsd, 15);

    const desc = filterAndSortProducts(SAMPLE_PRODUCTS, { sort: 'price-desc' });
    assert.ok(desc[0].priceUsd >= desc[desc.length - 1].priceUsd);
    assert.equal(desc[0].priceUsd, 49);

    const alpha = filterAndSortProducts(SAMPLE_PRODUCTS, { sort: 'alpha' });
    assert.ok(alpha[0].nameEn.localeCompare(alpha[1].nameEn) <= 0);
  });
});
