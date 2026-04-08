const KEY = 'noctora-favorites';

export function getFavoriteIds() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}

function save(ids) { localStorage.setItem(KEY, JSON.stringify(ids)); }

export function isFavorite(id) { return getFavoriteIds().includes(Number(id)); }

export function toggleFavorite(id) {
  const movieId = Number(id);
  const current = getFavoriteIds();
  const next = current.includes(movieId) ? current.filter((x) => x !== movieId) : [...current, movieId];
  save(next);
  return next.includes(movieId);
}

export function syncFavoriteButtons() {
  const ids = getFavoriteIds();
  document.querySelectorAll('[data-favorite-id]').forEach((btn) => {
    const id = Number(btn.dataset.favoriteId);
    const active = ids.includes(id);
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}
