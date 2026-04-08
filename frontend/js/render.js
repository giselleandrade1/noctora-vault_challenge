import { isFavorite, toggleFavorite, syncFavoriteButtons } from './favorites.js';
import { getPosterUrl, setImageFallback } from './assets.js';
import { displayFranchise, displayTheme, displayTitle } from './labels.js';

function rating(movie) { return Number(movie.ratingAudience || movie.ratingCritics || 0).toFixed(1); }

export function createMovieCard(movie) {
  const article = document.createElement('article');
  article.className = 'card';
  article.innerHTML = `
    <a class="card-link" href="movie.html?id=${movie.id}">
      <button class="favorite-btn ${isFavorite(movie.id) ? 'is-active' : ''}" data-favorite-id="${movie.id}" aria-label="Favoritar">❤</button>
      <img class="card-poster" src="${getPosterUrl(movie.poster)}" alt="Pôster de ${displayTitle(movie)}" loading="lazy" decoding="async" />
    </a>
    <div class="card-body">
      <h3 class="card-title">${displayTitle(movie)}</h3>
      <span class="badge theme-${movie.categoryTheme}">${displayTheme(movie.categoryTheme)}</span>
      <div class="meta-line"><span>★ ${rating(movie)}</span><span>${movie.releaseYear}</span></div>
      <div class="meta-line"><span>${displayFranchise(movie.franchise)}</span></div>
    </div>
  `;

  article.querySelector('[data-favorite-id]').addEventListener('click', (event) => {
    event.preventDefault();
    toggleFavorite(movie.id);
    syncFavoriteButtons();
  });

  setImageFallback(article.querySelector('.card-poster'));

  return article;
}

export function renderCollection(container, movies, emptyText = 'Sem resultados.') {
  if (!container) return;
  container.innerHTML = '';
  if (!movies?.length) {
    container.innerHTML = `<p class="empty-state">${emptyText}</p>`;
    return;
  }
  const fragment = document.createDocumentFragment();
  movies.forEach((movie) => fragment.appendChild(createMovieCard(movie)));
  container.appendChild(fragment);
  syncFavoriteButtons();
}

export function renderSagaCards(container, sagas) {
  container.innerHTML = '';
  const fragment = document.createDocumentFragment();
  sagas.forEach((saga) => {
    const card = document.createElement('article');
    card.className = 'info-panel';
    const franchise = saga.franchise || saga.name;
    const title = saga.displayName || saga.name;
    card.innerHTML = `<h3>${title}</h3><p>${saga.totalMovies} filmes • ${saga.firstReleaseYear} - ${saga.lastReleaseYear}</p><a class="btn btn-ghost" href="catalog.html?franchise=${encodeURIComponent(franchise)}">Abrir franquia</a>`;
    fragment.appendChild(card);
  });
  container.appendChild(fragment);
}
