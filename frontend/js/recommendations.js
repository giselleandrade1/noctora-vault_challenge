import { api } from './api.js';
import { renderCollection } from './render.js';

async function load(query = {}) {
  const data = await api.getRecommendations({ ...query, limit: 20 });
  renderCollection(document.getElementById('recommend-grid'), data.items, 'Sem recomendações no momento.');
}

async function init() {
  document.getElementById('recommend-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const q = new FormData(event.target).get('q');
    await load({ q });
  });
  await load();
}

init().catch((error) => {
  document.getElementById('recommend-grid').innerHTML = `<p class="empty-state">${error.message}</p>`;
});
