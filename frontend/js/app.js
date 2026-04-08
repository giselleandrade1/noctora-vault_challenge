import { api } from './api.js';
import { initMenuToggle } from './carousel.js';
import { bindSearch } from './search.js';
import { renderCollection, renderSagaCards } from './render.js';
import { renderAlphabetButtons } from './alphabetical.js';
import { getBackdropUrl } from './assets.js';
import { displayTitle } from './labels.js';

function hideLoading() {
  const loading = document.getElementById('loading-screen');
  if (loading) setTimeout(() => loading.classList.add('hidden'), 500);
}

function setHero(movie) {
  document.getElementById('hero-backdrop').style.backgroundImage = `url('${getBackdropUrl(movie.backdrop)}')`;
  document.getElementById('hero-title').textContent = displayTitle(movie);
  document.getElementById('hero-synopsis').textContent = movie.synopsis;
  document.getElementById('hero-meta').innerHTML = `<span>${movie.releaseYear}</span><span>${movie.runtime} min</span><span>${movie.genres.join(' • ')}</span><span>Classificação ${movie.ageRating}</span>`;
  document.getElementById('hero-details').href = `movie.html?id=${movie.id}`;
  document.getElementById('hero-trailer').href = movie.trailerUrl;
}

async function initHome() {
  initMenuToggle();

  const [featured, trending, recs, sagas] = await Promise.all([
    api.getFeatured(),
    api.getTrending(),
    api.getRecommendations({ limit: 8 }),
    api.getSagas()
  ]);

  const standalones = await api.getStandaloneMovies({ limit: 12 });

  const heroMovie = featured[0] || trending[0] || recs.items?.[0];
  if (heroMovie) setHero(heroMovie);
  renderCollection(document.getElementById('featured-carousel'), featured);
  renderCollection(document.getElementById('franchise-carousel'), trending.filter((m) => ['Harry Potter', 'A Saga Crepusculo', 'Homem-Aranha'].includes(m.franchise)).slice(0, 12));
  renderCollection(document.getElementById('supernatural-carousel'), trending.filter((m) => m.categoryTheme === 'terror-sobrenatural').slice(0, 12));
  renderCollection(document.getElementById('magic-carousel'), trending.filter((m) => ['fantasia', 'aventura'].includes(m.categoryTheme)).slice(0, 12));
  renderCollection(document.getElementById('animation-carousel'), trending.filter((m) => ['animacao', 'familia'].includes(m.categoryTheme)).slice(0, 12));
  renderCollection(document.getElementById('classics-carousel'), trending.filter((m) => m.releaseYear <= 2010).slice(0, 12));
  renderCollection(document.getElementById('standalone-carousel'), standalones.items || standalones, 'Sem filmes avulsos no momento.');
  renderCollection(document.getElementById('recommended-grid'), recs.items);
  renderSagaCards(document.getElementById('saga-grid'), sagas.slice(0, 9));

  const alphabetGrid = document.getElementById('alphabet-grid');
  renderAlphabetButtons(document.getElementById('alphabet-nav'), async (letter) => {
    const grouped = await api.getAlphabetical({ letter });
    renderCollection(alphabetGrid, grouped[letter] || [], 'Nenhum filme nesta letra.');
  });
  const firstLetter = 'A';
  const grouped = await api.getAlphabetical({ letter: firstLetter });
  renderCollection(alphabetGrid, grouped[firstLetter] || []);

  const searchInput = document.getElementById('home-search');
  const searchSection = document.getElementById('search-results-section');
  const caption = document.getElementById('search-caption');
  bindSearch(searchInput, async (term) => {
    if (!term) {
      searchSection.hidden = true;
      document.getElementById('search-results').innerHTML = '';
      return;
    }
    searchSection.hidden = false;
    caption.textContent = `Resultados para "${term}"`;
    const data = await api.search({ q: term, limit: 12 });
    renderCollection(document.getElementById('search-results'), data.items);
  });

  document.getElementById('newsletter-form').addEventListener('submit', (event) => {
    event.preventDefault();
    event.target.reset();
    alert('Inscrição realizada no Boletim Noctora.');
  });

  hideLoading();
}

initHome().catch((error) => {
  const title = document.getElementById('hero-title');
  if (title) title.textContent = 'Erro ao carregar a home';
  const synopsis = document.getElementById('hero-synopsis');
  if (synopsis) synopsis.textContent = error.message;
  hideLoading();
});
