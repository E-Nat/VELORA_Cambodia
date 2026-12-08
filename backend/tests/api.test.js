import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../src/app.js';

let server;
let baseUrl;

before(async () => {
  const app = createApp();
  server = http.createServer(app);
  await new Promise((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}/api/v1`;
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

describe('JOMNEY Backend API Foundation', () => {
  it('GET /api/v1/health returns 200 and security headers', async () => {
    const res = await fetch(`${baseUrl}/health`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(body.success, true);
    assert.equal(body.data.service, 'jomney-backend');
    assert.equal(body.data.status, 'ok');
    assert.equal(typeof body.data.database.configured, 'boolean');
  });

  it('GET /api/v1/products validates query params with Zod (limit > 50)', async () => {
    const res = await fetch(`${baseUrl}/products?limit=999`);
    const body = await res.json();

    assert.equal(res.status, 400);
    assert.equal(body.success, false);
    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  it('GET /api/v1/products/:slug validates slug format with Zod', async () => {
    const res = await fetch(`${baseUrl}/products/invalid@slug!`);
    const body = await res.json();

    assert.equal(res.status, 400);
    assert.equal(body.success, false);
    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  it('Catalog & delivery-zones endpoints return 503 when DATABASE_URL is unconfigured', async () => {
    const endpoints = ['/products', '/products/demo-wireless-anc-earbuds', '/categories', '/delivery-zones'];

    for (const path of endpoints) {
      const res = await fetch(`${baseUrl}${path}`);
      const body = await res.json();

      assert.equal(res.status, 503);
      assert.equal(body.success, false);
      assert.equal(body.error.code, 'DATABASE_NOT_CONFIGURED');
    }
  });

  it('Unknown routes return 404 ROUTE_NOT_FOUND', async () => {
    const res = await fetch(`${baseUrl}/does-not-exist`);
    const body = await res.json();

    assert.equal(res.status, 404);
    assert.equal(body.success, false);
    assert.equal(body.error.code, 'ROUTE_NOT_FOUND');
  });
});
