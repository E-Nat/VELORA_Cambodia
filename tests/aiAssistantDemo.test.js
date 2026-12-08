import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE_PRODUCTS } from '../src/data/sampleData.js';
import {
  detectCategoryFromPrompt,
  extractBudgetFromPrompt,
  runCatalogAssistant,
} from '../src/utils/aiAssistantDemo.js';

describe('Catalog-Based AI Demo Assistant', () => {
  it('extracts USD budget from natural-language prompts', () => {
    assert.equal(extractBudgetFromPrompt('Electronics under $50'), 50);
    assert.equal(extractBudgetFromPrompt('gifts below $25.50'), 25.5);
    assert.equal(extractBudgetFromPrompt('no budget mentioned'), null);
  });

  it('detects retail categories from English and Khmer prompts', () => {
    assert.equal(detectCategoryFromPrompt('wireless earbuds'), 'electronics');
    assert.equal(detectCategoryFromPrompt('អំពូលតុ'), 'home');
    assert.equal(detectCategoryFromPrompt('hydrating serum'), 'beauty');
  });

  it('recommends only real catalog items respecting budget and category', () => {
    const res = runCatalogAssistant(SAMPLE_PRODUCTS, {
      prompt: 'Electronics under $30',
    });
    assert.equal(res.effectiveBudget, 30);
    assert.equal(res.detectedCategory, 'electronics');
    assert.equal(res.recommendations.length, 1);
    assert.equal(res.recommendations[0].slug, 'demo-usb-c-travel-hub');
    assert.ok(res.recommendations.every((p) => p.priceUsd <= 30));
  });
});
