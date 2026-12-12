const audio = document.querySelector('#stream');
const button = document.querySelector('#play');
const status = document.querySelector('#player-status');
let attempt = 0;

function show(message, active = false, playing = false) {
  status.textContent = message;
  button.toggleAttribute('data-active', active);
  button.toggleAttribute('data-playing', playing);
  button.setAttribute('aria-label', active ? 'Stop live radio' : 'Play live radio');
}

function showError() {
  show('Stream unavailable. Try again or listen on Streema.');
}

button.addEventListener('click', async () => {
  const current = ++attempt;
  if (button.hasAttribute('data-active')) {
    audio.pause();
    audio.load();
    show('Press play to tune in');
    return;
  }
  show('Connecting to the stream…', true);
  try {
    if (audio.error) audio.load();
    await audio.play();
  } catch {
    if (current === attempt) showError();
  }
});

audio.addEventListener('playing', () => show('Playing live', true, true));
audio.addEventListener('waiting', () => {
  if (!audio.paused) show('Buffering…', true);
});
audio.addEventListener('error', showError);
