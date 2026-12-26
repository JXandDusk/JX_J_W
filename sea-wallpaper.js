(() => {
  const video = document.getElementById('sea-wallpaper-video');
  const toggle = document.getElementById('wallpaper-toggle');
  if (!video || !toggle) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches || Boolean(navigator.connection?.saveData);
  function update() {
    toggle.textContent = paused ? 'Play background' : 'Pause background';
    toggle.setAttribute('aria-pressed', String(paused));
    if (paused || document.hidden || reduced.matches) {
      video.pause();
      return;
    }
    if (!video.getAttribute('src')) video.src = 'assets/Sea_of_Light_2K.mp4';
    video.play().catch(() => {
      paused = true;
      toggle.textContent = 'Play background';
      toggle.setAttribute('aria-pressed','true');
    });
  }
  video.muted = true;
  toggle.addEventListener('click', () => { paused = !paused; update(); });
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', e => { paused = e.matches; update(); });
  update();
})();
