export function renderAlphabetButtons(container, onSelect) {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  container.innerHTML = '';
  letters.forEach((letter, index) => {
    const button = document.createElement('button');
    button.className = `alphabet-btn ${index === 0 ? 'is-active' : ''}`;
    button.textContent = letter;
    button.type = 'button';
    button.addEventListener('click', () => {
      container.querySelectorAll('.alphabet-btn').forEach((b) => b.classList.remove('is-active'));
      button.classList.add('is-active');
      onSelect(letter);
    });
    container.appendChild(button);
  });
}
