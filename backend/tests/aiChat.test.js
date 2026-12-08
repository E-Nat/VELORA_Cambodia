import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../src/app.js';
import { processAiChat } from '../src/services/aiChatService.js';
import { ApiError } from '../src/utils/ApiError.js';

let server;
let aiChatUrl;

before(async () => {
  const app = createApp();
  server = http.createServer(app);
  await new Promise((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  aiChatUrl = `http://127.0.0.1:${address.port}/api/ai/chat`;
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

describe('POST /api/ai/chat & AI Grounding Service', () => {
  it('rejects empty message with 400 VALIDATION_ERROR', async () => {
    const res = await fetch(aiChatUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: '   ', history: [] }),
    });
    const body = await res.json();

    assert.equal(res.status, 400);
    assert.equal(body.success, false);
    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  it('returns 503 AI_NOT_CONFIGURED safely when GEMINI_API_KEY is not set', async () => {
    const res = await fetch(aiChatUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Recommend electronics under $50', history: [] }),
    });
    const body = await res.json();

    assert.equal(res.status, 503);
    assert.equal(body.success, false);
    assert.equal(body.error.code, 'AI_NOT_CONFIGURED');
    assert.equal(JSON.stringify(body).includes('AIza'), false);
  });

  it('strips invalid or nonexistent product IDs from AI response', async () => {
    const result = await processAiChat(
      { message: 'Recommend electronics under $50', history: [] },
      {
        modelCaller: async () =>
          JSON.stringify({
            reply: 'Here are matching electronics.',
            recommendedProducts: [
              { productId: 'demo-elec-hub-02', reason: 'Compact USB-C hub at $24.50.' },
              { productId: 'hallucinated-fake-id-999', reason: 'Invented product.' },
            ],
          }),
      }
    );

    assert.equal(result.recommendedProducts.length, 1);
    assert.equal(result.recommendedProducts[0].productId, 'demo-elec-hub-02');
  });

  it('filters out products exceeding the requested USD budget', async () => {
    const result = await processAiChat(
      { message: 'I need electronics under $30', history: [] },
      {
        modelCaller: async () =>
          JSON.stringify({
            reply: 'Here are options under $30.',
            recommendedProducts: [
              { productId: 'demo-elec-earbuds-01', reason: 'Wireless earbuds ($49.00).' },
              { productId: 'demo-elec-hub-02', reason: 'USB-C Hub ($24.50).' },
            ],
          }),
      }
    );

    assert.equal(result.recommendedProducts.length, 1);
    assert.equal(result.recommendedProducts[0].productId, 'demo-elec-hub-02');
  });

  it('handles malformed AI JSON safely with 502 AI_INVALID_RESPONSE', async () => {
    await assert.rejects(
      () =>
        processAiChat(
          { message: 'Hello', history: [] },
          { modelCaller: async () => 'not-valid-json' }
        ),
      (err) => err instanceof ApiError && err.statusCode === 502 && err.code === 'AI_INVALID_RESPONSE'
    );
  });
});
