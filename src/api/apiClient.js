export const API_BASE = import.meta.env.VITE_API_BASE;

/**
 * Common request wrapper for API calls
 * @param {string} endpoint 
 * @param {object} options 
 */
export async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const response = await fetch(url, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorText = await response.text();
    let errorData;
    try {
      errorData = JSON.parse(errorText);
    } catch {
      errorData = { message: errorText || response.statusText };
    }

    console.error(`API Error: ${response.status} ${response.statusText}`, errorData);
    throw new Error(errorData.message || `Request failed with status ${response.status}`);
  }

  return response.json();
}
