import { displayFranchise, displayTitle } from './labels.js';
import { getPosterUrl } from './assets.js';

const posterData = [];

const STATUS_META = {
    remote: { label: 'Remoto', className: 'status-remote' },
    'planned-local': { label: 'Local planejado', className: 'status-planned' },
    fallback: { label: 'Fallback', className: 'status-fallback' }
};

function byId(id) {
    return document.getElementById(id);
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function classifyStatus(movie) {
    if (movie.status === 'planned-local') return 'planned-local';
    if (String(movie.posterPath || '').includes('/assets/posters/fallback-')) return 'fallback';
    if (/^https?:\/\//i.test(String(movie.posterPath || ''))) return 'remote';
    return 'planned-local';
}

function normalizedText(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function sortEntries(items) {
    return [...items].sort((a, b) => {
        const franchiseDiff = a.franchise.localeCompare(b.franchise, 'pt-BR');
        if (franchiseDiff !== 0) return franchiseDiff;
        return a.title.localeCompare(b.title, 'pt-BR');
    });
}

function applyFilters() {
    const searchInput = byId('poster-search');
    const statusSelect = byId('poster-status');
    if (!searchInput || !statusSelect) return;

    const query = normalizedText(searchInput.value.trim());
    const status = statusSelect.value;
    const filtered = posterData.filter((item) => {
        const haystack = [item.title, item.franchise, item.posterPath, item.sourceUrl].map(normalizedText).join(' ');
        const matchesQuery = !query || haystack.includes(query);
        const matchesStatus = !status || item.status === status;
        return matchesQuery && matchesStatus;
    });
    const ordered = sortEntries(filtered);
    renderGrid(ordered);
    updateResultsCaption(ordered.length, posterData.length);
}

function updateResultsCaption(filteredCount, totalCount) {
    const caption = byId('poster-results-caption');
    if (!caption) return;
    caption.textContent = `${filteredCount} de ${totalCount} pôsteres exibidos.`;
}

async function loadCatalog() {
    const response = await fetch('/assets/posters/posters-index.json');
    if (!response.ok) throw new Error('Não foi possível carregar o catálogo de pôsters.');
    const movies = await response.json();
    return movies.map((movie) => {
        const status = classifyStatus(movie);
        return {
            id: movie.id,
            title: displayTitle(movie.titlePt),
            franchise: displayFranchise(movie.franchisePt),
            posterPath: movie.posterPath,
            sourceUrl: movie.sourceUrl,
            language: movie.language,
            status,
            fallback: status === 'remote' ? movie.posterPath : getPosterUrl(movie.sourceUrl)
        };
    });
}

function renderSummary(items) {
    const total = byId('poster-total');
    const remote = byId('poster-remoto');
    const local = byId('poster-local');
    if (!total || !remote || !local) return;
    total.textContent = String(items.length);
    remote.textContent = String(items.filter((item) => item.status === 'remote').length);
    local.textContent = String(items.filter((item) => item.status !== 'remote').length);
}

function renderGrid(items) {
    const container = byId('poster-bank-grid');
    if (!container) return;
    container.innerHTML = '';
    if (!items.length) {
        container.innerHTML = '<p class="empty-state">Nenhum pôster encontrado.</p>';
        return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((item) => {
        const statusMeta = STATUS_META[item.status] || STATUS_META['planned-local'];
        const card = document.createElement('article');
        card.className = 'poster-bank-card info-panel';
        const safeTitle = escapeHtml(item.title);
        const safeFranchise = escapeHtml(item.franchise);
        const safePath = escapeHtml(item.posterPath);
        const safeLanguage = escapeHtml(item.language);
        const safeImage = escapeHtml(item.fallback);
        card.innerHTML = `
            <img src="${safeImage}" alt="Pôster de ${safeTitle}" loading="lazy" decoding="async" />
            <h3>${safeTitle}</h3>
            <p>${safeFranchise}</p>
      <dl>
        <dt>ID</dt><dd>${item.id}</dd>
                <dt>Caminho</dt><dd><code>${safePath}</code></dd>
                <dt>Idioma</dt><dd>${safeLanguage}</dd>
                <dt>Status</dt><dd><span class="poster-status ${statusMeta.className}">${statusMeta.label}</span></dd>
      </dl>
    `;
        const image = card.querySelector('img');
        if (image) {
            image.addEventListener('error', () => {
                image.src = getPosterUrl('/assets/posters/fallback-poster.svg');
            }, { once: true });
        }
        fragment.appendChild(card);
    });
    container.appendChild(fragment);
}

async function init() {
    const movies = sortEntries(await loadCatalog());
    posterData.splice(0, posterData.length, ...movies);
    renderSummary(posterData);
    renderGrid(posterData);
    updateResultsCaption(posterData.length, posterData.length);

    const searchForm = byId('poster-search-form');
    const searchInput = byId('poster-search');
    const statusSelect = byId('poster-status');
    const clearButton = byId('poster-clear');
    if (!searchForm || !searchInput || !statusSelect || !clearButton) return;

    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        applyFilters();
    });
    searchInput.addEventListener('input', applyFilters);
    statusSelect.addEventListener('change', applyFilters);
    clearButton.addEventListener('click', () => {
        searchInput.value = '';
        statusSelect.value = '';
        renderGrid(posterData);
        updateResultsCaption(posterData.length, posterData.length);
    });
}

init().catch((error) => {
    const grid = byId('poster-bank-grid');
    if (grid) grid.innerHTML = `<p class="empty-state">${escapeHtml(error.message)}</p>`;
});