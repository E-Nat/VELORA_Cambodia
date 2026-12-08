/**
 * Backend API Integration Layer.
 * Uses relative /api paths (proxied by Vite dev/preview to http://localhost:4000)
 * unless VITE_API_BASE_URL is explicitly provided.
 */

const EXPLICIT_BASE = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, '') || '';
const API_V1_BASE = EXPLICIT_BASE || '/api/v1';
const API_ORIGIN = EXPLICIT_BASE ? EXPLICIT_BASE.replace(/\/api\/v1$/, '') : '';

async function requestUrl(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    const error = new Error(
      'Unable to reach the VELORA backend server (port 4000). Please start the backend with: cd backend && npm run dev'
    );
    error.status = 0;
    error.code = 'NETWORK_UNREACHABLE';
    throw error;
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      payload?.error?.message ||
      (response.status === 502 || response.status === 504
        ? 'Backend server on port 4000 is not responding. Ensure cd backend && npm run dev is running.'
        : `Request failed with status ${response.status}`);
    const error = new Error(message);
    error.status = response.status;
    error.code = payload?.error?.code || 'API_ERROR';
    throw error;
  }

  return payload;
}

function request(path, options = {}) {
  return requestUrl(`${API_V1_BASE}${path}`, options);
}

export function fetchHealth() {
  return request('/health');
}

export function fetchProducts(params = {}) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value));
    }
  });
  const queryString = searchParams.toString();
  return request(`/products${queryString ? `?${queryString}` : ''}`);
}

export function fetchProductBySlug(slug) {
  return request(`/products/${encodeURIComponent(slug)}`);
}

export function fetchCategories() {
  return request('/categories');
}

export function fetchDeliveryZones() {
  return request('/delivery-zones');
}

export function sendAiChatMessage({ message, history = [] }) {
  return requestUrl(`${API_ORIGIN}/api/ai/chat`, {
    method: 'POST',
    body: JSON.stringify({ message, history }),
  });
}
