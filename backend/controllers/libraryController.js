const service = require('../services/libraryService');

exports.getMovies = (req, res) => res.json(service.getMovies(req.query));
exports.getMovieById = (req, res) => {
  const movie = service.getMovieById(req.params.id);
  if (!movie) return res.status(404).json({ message: 'Filme nao encontrado.' });
  return res.json(movie);
};
exports.getFranchises = (_req, res) => res.json(service.getFranchises());
exports.getSagas = (_req, res) => res.json(service.getSagas());
exports.getStandaloneMovies = (req, res) => res.json(service.getStandaloneMovies(req.query));
exports.getCategories = (_req, res) => res.json(service.getCategories());
exports.getRecommendations = (req, res) => res.json(service.getRecommendations(req.query));
exports.getSearch = (req, res) => res.json(service.search(req.query));
exports.getAlphabetical = (req, res) => res.json(service.getAlphabetical(req.query));
exports.getFeatured = (_req, res) => res.json(service.getFeatured());
exports.getTrending = (_req, res) => res.json(service.getTrending());
