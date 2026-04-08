const BASE_URL = '/api';

async function request(path) {
  const response = await fetch(`${BASE_URL}${path}`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Erro ao carregar dados.');
  return data;
}

export const api = {
  getMovies: (params = {}) => {
    const search = new URLSearchParams(params);
    const query = search.toString();
    return request(`/movies${query ? `?${query}` : ''}`);
  },
  getMovieById: (id) => request(`/movies/${id}`),
  getFranchises: () => request('/franchises'),
  getSagas: () => request('/sagas'),
  getStandaloneMovies: (params = {}) => {
    const search = new URLSearchParams(params);
    const query = search.toString();
    return request(`/standalone${query ? `?${query}` : ''}`);
  },
  getCategories: () => request('/categories'),
  getRecommendations: (params = {}) => {
    const search = new URLSearchParams(params);
    const query = search.toString();
    return request(`/recommendations${query ? `?${query}` : ''}`);
  },
  search: (params = {}) => {
    const search = new URLSearchParams(params);
    const query = search.toString();
    return request(`/search${query ? `?${query}` : ''}`);
  },
  getAlphabetical: (params = {}) => {
    const search = new URLSearchParams(params);
    const query = search.toString();
    return request(`/alphabetical${query ? `?${query}` : ''}`);
  },
  getFeatured: () => request('/featured'),
  getTrending: () => request('/trending')
};
