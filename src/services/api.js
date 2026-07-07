const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

// OAuth must hit the backend directly (not the Vite proxy) so the session cookie
// is set on the same origin as the Meta callback at localhost:8080.
const BACKEND_BASE = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const error = await response.json();
      message = error.message || message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const api = {
  getAuthStatus: () => request('/api/auth/me'),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  fetchMetrics: (instagramUrl) =>
    request('/api/instagram/metrics', {
      method: 'POST',
      body: JSON.stringify({ instagramUrl }),
    }),
  loginUrl: () => `${BACKEND_BASE}/api/auth/login`,
};
