import { api } from './api.js';
import { getFavoriteIds } from './favorites.js';
import { renderCollection } from './render.js';

async function init() {
  const ids = getFavoriteIds();
  const empty = document.getElementById('favorites-empty');
  if (!ids.length) {
    empty.hidden = false;
    return;
  }

  const movies = await Promise.all(ids.map((id) => api.getMovieById(id).catch(() => null)));
  const valid = movies.filter(Boolean);
  if (!valid.length) {
    empty.hidden = false;
    return;
  }

  renderCollection(document.getElementById('favorites-grid'), valid);
}

init().catch((error) => {
  document.getElementById('favorites-grid').innerHTML = `<p class="empty-state">${error.message}</p>`;
});
