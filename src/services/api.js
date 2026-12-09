const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

function buildUrl(path) {
  return API_BASE_URL ? `${API_BASE_URL}${path}` : path;
}

/**
 * Fetches Harini's birthday storybook content from the Express + MongoDB API.
 */
export async function fetchBirthdayContent(signal) {
  const response = await fetch(buildUrl('/api/birthday'), {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`API returned status ${response.status}`);
  }

  const payload = await response.json();
  if (!payload?.success || !payload?.data) {
    throw new Error('Unexpected API response structure');
  }

  return payload.data;
}

/**
 * Logs Harini's candle wish event in MongoDB.
 * Failures are non-blocking so the celebration animation continues uninterrupted.
 */
export async function recordCandleWish(deviceType = 'web') {
  try {
    const response = await fetch(buildUrl('/api/birthday/wish'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deviceType }),
    });

    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
