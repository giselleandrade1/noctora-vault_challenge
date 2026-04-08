const express = require('express');
const controller = require('../controllers/libraryController');

const router = express.Router();

router.get('/movies', controller.getMovies);
router.get('/movies/:id', controller.getMovieById);
router.get('/franchises', controller.getFranchises);
router.get('/sagas', controller.getSagas);
router.get('/standalone', controller.getStandaloneMovies);
router.get('/categories', controller.getCategories);
router.get('/recommendations', controller.getRecommendations);
router.get('/search', controller.getSearch);
router.get('/alphabetical', controller.getAlphabetical);
router.get('/featured', controller.getFeatured);
router.get('/trending', controller.getTrending);

module.exports = router;
