import { api } from './api.js';
import { isFavorite, toggleFavorite } from './favorites.js';
import { renderCollection } from './render.js';
import { getBackdropUrl, getPosterUrl, setImageFallback } from './assets.js';
import { displayFranchise, displayTitle } from './labels.js';

function getId() {
  return Number(new URLSearchParams(window.location.search).get('id'));
}

function renderMovie(movie) {
  const page = document.getElementById('movie-page');
  const gallery = Array.isArray(movie.gallery) ? movie.gallery : [];
  page.innerHTML = `
    <section class="detail-hero">
      <div class="detail-backdrop" style="background-image:url('${getBackdropUrl(movie.backdrop)}')"></div>
      <div class="detail-overlay"></div>
      <div class="detail-content">
        <img class="detail-poster" src="${getPosterUrl(movie.poster)}" alt="Pôster de ${movie.title}" loading="lazy" decoding="async" />
        <div>
          <p class="eyebrow">${displayFranchise(movie.franchise)}</p>
          <h1>${displayTitle(movie)}</h1>
          <p>${movie.synopsis}</p>
          <div class="hero-meta"><span>${movie.releaseYear}</span><span>${movie.runtime} min</span><span>${movie.ageRating}</span><span>Ordem ${movie.chronologyOrder}</span></div>
          <div class="hero-actions"><a class="btn btn-primary" href="${movie.trailerUrl}" target="_blank">Assistir trailer</a><button class="btn btn-ghost" id="fav-btn">${isFavorite(movie.id) ? 'Remover favorito' : 'Favoritar'}</button></div>
        </div>
      </div>
    </section>
    <section class="detail-layout">
      <article class="info-panel"><h2>Sinopse</h2><p>${movie.fullDescription}</p><div class="spec-grid"><p><strong>Diretor:</strong> ${movie.director}</p><p><strong>Gêneros:</strong> ${movie.genres.join(', ')}</p><p><strong>Subgêneros:</strong> ${movie.subgenres.join(', ')}</p><p><strong>Idioma:</strong> ${movie.language}</p><p><strong>País:</strong> ${movie.country}</p><p><strong>Crítica:</strong> ${movie.ratingCritics}</p></div><h3>Curiosidades</h3><ul>${movie.notableFacts.map((f) => `<li>${f}</li>`).join('')}</ul><h3>Galeria</h3><div class="gallery-grid">${gallery.map((g) => `<img src="${getPosterUrl(g)}" alt="Imagem de ${displayTitle(movie)}" loading="lazy" decoding="async" />`).join('')}</div></article>
      <aside class="info-panel"><h3>Ordem da franquia</h3><ul>${movie.chronology.map((c) => `<li><a href="movie.html?id=${c.id}">${c.chronologyOrder}. ${c.title} (${c.releaseYear})</a></li>`).join('')}</ul><h3 style="margin-top:1rem">Ver também</h3><div class="movie-grid" id="similar-grid"></div></aside>
    </section>
  `;

  setImageFallback(document.querySelector('.detail-poster'));
  document.querySelectorAll('.gallery-grid img').forEach((image) => setImageFallback(image));

  document.getElementById('fav-btn').addEventListener('click', () => {
    const active = toggleFavorite(movie.id);
    document.getElementById('fav-btn').textContent = active ? 'Remover favorito' : 'Favoritar';
  });

  renderCollection(document.getElementById('similar-grid'), movie.similar.slice(0, 6));
}

async function init() {
  const id = getId();
  if (!id) {
    document.getElementById('movie-page').innerHTML = '<p class="container empty-state">Filme inválido.</p>';
    return;
  }
  const movie = await api.getMovieById(id);
  renderMovie(movie);
}

init().catch((error) => {
  document.getElementById('movie-page').innerHTML = `<p class="container empty-state">${error.message}</p>`;
});
