const TOKEN_STORAGE_KEY = 'fisika_cbt_session_token';

export function getStoredToken() {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function setStoredToken(token) {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage restriction errors in private browsing.
  }
}

export async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(path, {
    ...options,
    headers,
    body:
      options.body && typeof options.body !== 'string'
        ? JSON.stringify(options.body)
        : options.body,
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json()
    : null;

  if (!response.ok) {
    const err = new Error(
      payload?.error || `Permintaan gagal dengan kode status ${response.status}.`
    );
    err.status = response.status;
    err.payload = payload;
    throw err;
  }

  return payload;
}

export function getInitials(fullName) {
  const parts = String(fullName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function formatDuration(seconds) {
  const s = Math.max(0, Math.round(Number(seconds || 0)));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  if (mins === 0) return `${rem} dtk`;
  return `${mins} mnt ${rem} dtk`;
}

export function formatDateTime(isoString) {
  if (!isoString) return '-';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export function toneToBadgeClass(tone) {
  if (tone === 'success') return 'badge badge-success';
  if (tone === 'warning') return 'badge badge-warning';
  if (tone === 'danger') return 'badge badge-danger';
  return 'badge badge-info';
}

export function categoryToTone(category) {
  const c = String(category || '').toLowerCase();
  if (c === 'siap' || c === 'mahir' || c === 'tinggi') return 'success';
  if (c === 'sebagian siap' || c === 'cakap' || c === 'layak' || c === 'sedang') {
    return 'warning';
  }
  if (c === 'belum siap' || c === 'belum berkembang' || c === 'rendah') {
    return 'danger';
  }
  return 'info';
}
