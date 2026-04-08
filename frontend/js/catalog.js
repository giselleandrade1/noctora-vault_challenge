import { api } from './api.js';
import { formToQuery } from './filters.js';
import { renderCollection } from './render.js';
import { displayFranchise, displayTheme } from './labels.js';

const state = { page: 1, limit: 20, currentQuery: {} };

function renderPagination(meta) {
  const container = document.getElementById('catalog-pagination');
  container.innerHTML = '';
  for (let p = 1; p <= meta.totalPages; p += 1) {
    const button = document.createElement('button');
    button.className = 'page-btn';
    button.textContent = String(p);
    if (p === meta.page) button.disabled = true;
    button.addEventListener('click', async () => {
      state.page = p;
      await loadMovies();
    });
    container.appendChild(button);
  }
}

async function fillFilterOptions() {
  const [franchises, categories] = await Promise.all([api.getFranchises(), api.getCategories()]);
  const franchiseSelect = document.getElementById('filter-franchise');
  const themeSelect = document.getElementById('filter-theme');

  franchises.forEach((item) => {
    const option = document.createElement('option');
    option.value = item.name;
    option.textContent = displayFranchise(item.name);
    franchiseSelect.appendChild(option);
  });

  categories.forEach((item) => {
    const option = document.createElement('option');
    option.value = item.slug;
    option.textContent = displayTheme(item.slug || item.name);
    themeSelect.appendChild(option);
  });
}

async function loadMovies() {
  const payload = await api.getMovies({ ...state.currentQuery, page: state.page, limit: state.limit });
  renderCollection(document.getElementById('catalog-grid'), payload.items, 'Nenhum filme encontrado.');
  renderPagination(payload);
}

async function initCatalog() {
  await fillFilterOptions();

  const params = new URLSearchParams(window.location.search);
  const franchiseParam = params.get('franchise');
  if (franchiseParam) {
    state.currentQuery.franchise = franchiseParam;
    document.getElementById('filter-franchise').value = franchiseParam;
  }

  document.getElementById('catalog-filters').addEventListener('submit', async (event) => {
    event.preventDefault();
    state.currentQuery = formToQuery(event.target);
    state.page = 1;
    await loadMovies();
  });

  await loadMovies();
}

initCatalog().catch((error) => {
  document.getElementById('catalog-grid').innerHTML = `<p class="empty-state">${error.message}</p>`;
});
