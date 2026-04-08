const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const GENERIC_COPY_RE = /(integra a colecao|faz parte da curadoria premium|dados publicos consolidados|biblioteca pessoal premium|plataforma com dados publicos consolidados)/i;

function read(name) {
  return JSON.parse(fs.readFileSync(path.join(dataDir, `${name}.json`), 'utf-8'));
}

function loadAll() {
  return {
    movies: read('movies'),
    sagas: read('sagas'),
    franchises: read('franchises'),
    categories: read('categories')
  };
}

function normalizePortugueseText(value) {
  return String(value || '')
    .replace(/Criacao/g, 'Criação')
    .replace(/Cronicas/g, 'Crônicas')
    .replace(/Leao/g, 'Leão')
    .replace(/Camara/g, 'Câmara')
    .replace(/Fenix/g, 'Fênix')
    .replace(/Reliquias/g, 'Relíquias')
    .replace(/Calice/g, 'Cálice')
    .replace(/Dimensao/g, 'Dimensão')
    .replace(/Proximo/g, 'Próximo')
    .replace(/Ferias/g, 'Férias')
    .replace(/Atrav(es|és)/g, 'Através')
    .replace(/Invocacao/g, 'Invocação')
    .replace(/Panico/g, 'Pânico')
    .replace(/Dragono/g, 'Dragão')
    .replace(/Dragao/g, 'Dragão')
    .replace(/Protecao/g, 'Proteção')
    .replace(/Cacador/g, 'Caçador')
    .replace(/Cinderela/g, 'Cinderela')
    .replace(/Malefica/g, 'Maléfica')
    .replace(/Malevola/g, 'Malévola')
    .replace(/Narnia/g, 'Nárnia')
    .replace(/Crepusculo/g, 'Crepúsculo')
    .replace(/Transilvania/g, 'Transilvânia')
    .replace(/Portolio/g, 'Portfólio');
}

function displayTitle(movie) {
  return normalizePortugueseText(movie?.title || '');
}

function displayFranchise(franchise) {
  return normalizePortugueseText(franchise);
}

function displayTheme(theme) {
  return normalizePortugueseText(String(theme || '').replace(/-/g, ' '));
}

function joinGenres(movie) {
  return Array.isArray(movie?.genres)
    ? movie.genres.map((genre) => displayTheme(String(genre || '').toLowerCase()) || normalizePortugueseText(genre)).filter(Boolean).join(' e ')
    : '';
}

function polishSynopsis(movie) {
  const synopsis = String(movie?.synopsis || '').trim();
  if (synopsis && !GENERIC_COPY_RE.test(synopsis)) return normalizePortugueseText(synopsis);
  const title = displayTitle(movie);
  const franchise = displayFranchise(movie?.franchise || movie?.saga || '');
  const genres = joinGenres(movie);
  const year = movie?.releaseYear ? `Lançado em ${movie.releaseYear}, ` : '';
  const runtime = movie?.runtime ? `${movie.runtime} min` : 'duração característica da obra';
  const genrePhrase = genres ? `une ${genres}` : 'combina atmosfera e identidade visual';
  return `${year}${title} amplia o universo de ${franchise} com ${genrePhrase}, em uma experiência de ${runtime}.`;
}

function polishDescription(movie) {
  const description = String(movie?.fullDescription || '').trim();
  if (description && !GENERIC_COPY_RE.test(description)) return normalizePortugueseText(description);
  const title = displayTitle(movie);
  const franchise = displayFranchise(movie?.franchise || movie?.saga || '');
  const year = movie?.releaseYear ? `${movie.releaseYear}` : 'o período de lançamento';
  const runtime = movie?.runtime ? `${movie.runtime} minutos` : 'tempo de tela sob medida';
  const genres = joinGenres(movie);
  const genrePhrase = genres ? `Mistura ${genres}` : 'Constrói uma atmosfera própria';
  return `${title} se destaca em ${franchise} com uma leitura mais cinematográfica e refinada. ${genrePhrase}. A produção, lançada em ${year}, entrega ${runtime} com foco em atmosfera, ritmo e identidade visual.`;
}

function polishMovie(movie) {
  if (!movie || typeof movie !== 'object') return movie;
  return {
    ...movie,
    synopsis: polishSynopsis(movie),
    fullDescription: polishDescription(movie)
  };
}

function polishMovieList(items) {
  return Array.isArray(items) ? items.map(polishMovie) : items;
}

function countByFranchise(movies) {
  return movies.reduce((acc, movie) => {
    acc[movie.franchise] = (acc[movie.franchise] || 0) + 1;
    return acc;
  }, {});
}

function paginate(items, page = 1, limit = 24) {
  const p = Math.max(Number(page) || 1, 1);
  const l = Math.min(Math.max(Number(limit) || 24, 1), 100);
  const start = (p - 1) * l;
  return {
    items: items.slice(start, start + l),
    page: p,
    limit: l,
    total: items.length,
    totalPages: Math.max(Math.ceil(items.length / l), 1)
  };
}

function applyFilters(list, query) {
  const q = String(query.q || query.query || '').toLowerCase().trim();
  let result = [...list];

  if (q) {
    result = result.filter((m) =>
      m.title.toLowerCase().includes(q) ||
      m.originalTitle.toLowerCase().includes(q) ||
      m.franchise.toLowerCase().includes(q) ||
      m.saga.toLowerCase().includes(q) ||
      m.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  const eq = (field, value) => !value || String(field).toLowerCase() === String(value).toLowerCase();

  result = result.filter((m) =>
    eq(m.franchise, query.franchise) &&
    eq(m.saga, query.saga) &&
    eq(m.categoryTheme, query.theme) &&
    eq(m.ageRating, query.ageRating) &&
    (!query.year || String(m.releaseYear) === String(query.year)) &&
    (!query.letter || m.alphabeticalGroup === String(query.letter).toUpperCase()) &&
    (!query.genre || m.genres.some((g) => g.toLowerCase().includes(String(query.genre).toLowerCase())))
  );

  return result.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
}

function similarityScore(base, other) {
  let score = 0;
  if (base.franchise === other.franchise) score += 42;
  if (base.saga === other.saga) score += 26;
  score += other.genres.filter((g) => base.genres.includes(g)).length * 11;
  score += other.subgenres.filter((s) => base.subgenres.includes(s)).length * 9;
  score += other.tags.filter((t) => base.tags.includes(t)).length * 3;
  return score + Math.round(other.recommendationScore / 10);
}

exports.getMovies = (query = {}) => {
  const { movies } = loadAll();
  const result = paginate(applyFilters(movies, query), query.page, query.limit);
  result.items = polishMovieList(result.items);
  return result;
};

exports.getMovieById = (id) => {
  const { movies } = loadAll();
  const movie = movies.find((m) => m.id === Number(id));
  if (!movie) return null;

  const chronology = movies
    .filter((m) => m.franchise === movie.franchise)
    .sort((a, b) => a.chronologyOrder - b.chronologyOrder)
    .map((m) => ({ id: m.id, title: m.title, chronologyOrder: m.chronologyOrder, releaseYear: m.releaseYear }));

  const similar = movies
    .filter((m) => m.id !== movie.id)
    .map((m) => ({ ...m, _score: similarityScore(movie, m) }))
    .sort((a, b) => b._score - a._score)
    .slice(0, 14);

  return { ...polishMovie(movie), chronology, similar: polishMovieList(similar) };
};

exports.getFranchises = () => {
  const { franchises } = loadAll();
  return franchises.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
};

exports.getSagas = () => {
  const { sagas } = loadAll();
  return sagas
    .filter((saga) => Number(saga.totalMovies) > 1)
    .sort((a, b) => b.totalMovies - a.totalMovies || a.name.localeCompare(b.name, 'pt-BR'));
};

exports.getStandaloneMovies = (query = {}) => {
  const { movies } = loadAll();
  const franchiseCounts = countByFranchise(movies);
  const standalone = movies
    .filter((movie) => franchiseCounts[movie.franchise] === 1)
    .sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));

  const result = paginate(applyFilters(standalone, query), query.page, query.limit);
  result.items = polishMovieList(result.items);
  return result;
};

exports.getCategories = () => {
  const { categories } = loadAll();
  return categories;
};

exports.getRecommendations = (query = {}) => {
  const { movies } = loadAll();
  let base = null;
  if (query.movieId) base = movies.find((m) => m.id === Number(query.movieId));
  if (!base && query.q) base = movies.find((m) => m.title.toLowerCase().includes(String(query.q).toLowerCase()));

  const ranked = movies
    .filter((m) => !base || m.id !== base.id)
    .map((m) => ({ ...m, recommendationScore: base ? similarityScore(base, m) : m.recommendationScore }))
    .sort((a, b) => b.recommendationScore - a.recommendationScore);

  const result = paginate(ranked, query.page, query.limit);
  result.items = polishMovieList(result.items);
  return result;
};

exports.search = (query = {}) => {
  const { movies } = loadAll();
  const result = paginate(applyFilters(movies, query), query.page, query.limit);
  result.items = polishMovieList(result.items);
  return result;
};

exports.getAlphabetical = (query = {}) => {
  const { movies } = loadAll();
  const filtered = applyFilters(movies, query);
  return filtered.reduce((acc, m) => {
    if (!acc[m.alphabeticalGroup]) acc[m.alphabeticalGroup] = [];
    acc[m.alphabeticalGroup].push(polishMovie(m));
    return acc;
  }, {});
};

exports.getFeatured = () => {
  const { movies } = loadAll();
  return polishMovieList(movies.filter((m) => m.featured).slice(0, 12));
};

exports.getTrending = () => {
  const { movies } = loadAll();
  return polishMovieList(movies.filter((m) => m.trending).sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 18));
};
