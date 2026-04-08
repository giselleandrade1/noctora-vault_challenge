import { api } from './api.js';
import { renderCollection } from './render.js';

async function init() {
  document.getElementById('discover-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const movieId = new FormData(event.target).get('movieId');
    if (!movieId) return;
    const data = await api.getRecommendations({ movieId, limit: 16 });
    renderCollection(document.getElementById('discover-grid'), data.items, 'Sem similares encontrados.');
  });
}

init().catch((error) => {
  document.getElementById('discover-grid').innerHTML = `<p class="empty-state">${error.message}</p>`;
});
