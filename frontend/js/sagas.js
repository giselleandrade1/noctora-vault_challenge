import { api } from './api.js';
import { renderSagaCards } from './render.js';
import { displayFranchise } from './labels.js';

async function init() {
  const sagas = await api.getSagas();
  const container = document.getElementById('sagas-list');
  container.innerHTML = '';
  const heading = document.createElement('p');
  heading.className = 'empty-state';
  heading.textContent = 'Apenas coleções com múltiplos filmes aparecem nesta seção.';
  container.appendChild(heading);
  const panel = document.createElement('div');
  panel.className = 'saga-grid';
  container.appendChild(panel);
  renderSagaCards(panel, sagas.map((saga) => ({ ...saga, displayName: displayFranchise(saga.name) })));
}

init().catch((error) => {
  document.getElementById('sagas-list').innerHTML = `<p class="empty-state">${error.message}</p>`;
});
