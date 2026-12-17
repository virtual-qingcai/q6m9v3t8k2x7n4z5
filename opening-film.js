/* The entry film also runs from a copied file:// delivery without a server. */
(function () {
  if (window.LONGMEN_MEDIA?.opening === false) return;
  const source = new URL('./media/opening-film.mp4', document.currentScript.src).href;

  function showOpeningFilm() {
    const app = document.getElementById('app');
    if (!app) return;
    let previousFocus;
    let previousHidden;
    let previousInert;
    const events = new AbortController();
    let finished = false;
    let loadTimer;

    const film = document.createElement('section');
    film.className = 'opening-film';
    film.setAttribute('role', 'dialog');
    film.setAttribute('aria-modal', 'true');
    film.setAttribute('aria-label', '龙门石窟宣传片');
    film.tabIndex = -1;
    film.innerHTML = `
      <video class="opening-film__video" playsinline preload="auto" aria-label="龙门石窟宣传片视频"></video>
      <div class="opening-film__start" hidden><button type="button">播放宣传片</button></div>
      <button class="opening-film__skip" type="button">跳过宣传片</button>`;
    const video = film.querySelector('video');
    const start = film.querySelector('.opening-film__start');
    const startButton = start.querySelector('button');
    const skipButton = film.querySelector('.opening-film__skip');
    const listen = (el, event, handler, options) => el.addEventListener(event, handler, { ...options, signal: events.signal });

    function finish() {
      if (finished) return;
      finished = true;
      clearTimeout(loadTimer);
      events.abort();
      video.pause();
      if (!film.isConnected) {
        video.removeAttribute('src');
        video.load();
        return;
      }
      film.classList.add('is-leaving');
      const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320;
      setTimeout(() => {
        film.remove();
        video.removeAttribute('src');
        video.load();
        app.inert = previousInert;
        if (previousHidden === null) app.removeAttribute('aria-hidden');
        else app.setAttribute('aria-hidden', previousHidden);
        if (previousFocus?.isConnected && previousFocus !== document.body) {
          previousFocus.focus({ preventScroll: true });
        }
      }, delay);
    }

    async function play() {
      if (finished) return;
      start.hidden = true;
      try {
        video.muted = false;
        video.volume = 1;
        await video.play();
      } catch {
        if (finished) return;
        // Keep audio enabled while waiting for the browser's required gesture.
        start.hidden = false;
        skipButton.hidden = false;
        startButton.focus({ preventScroll: true });
      }
    }

    listen(video, 'ended', finish);
    listen(video, 'error', finish);
    listen(video, 'playing', () => { clearTimeout(loadTimer); start.hidden = true; });
    listen(video, 'loadeddata', () => {
      clearTimeout(loadTimer);
      previousFocus = document.activeElement;
      previousHidden = app.getAttribute('aria-hidden');
      previousInert = app.inert;
      app.inert = true;
      app.setAttribute('aria-hidden', 'true');
      document.body.append(film);
      film.focus({ preventScroll: true });
      play();
    }, { once: true });
    listen(skipButton, 'click', finish);
    listen(startButton, 'click', () => {
      skipButton.hidden = true;
      film.focus({ preventScroll: true });
      play();
    });
    listen(film, 'keydown', (event) => {
      if (event.key === 'Escape') { event.preventDefault(); finish(); }
      if (event.key !== 'Tab') return;
      const buttons = Array.from(film.querySelectorAll('button')).filter(button => button.getClientRects().length);
      const index = buttons.indexOf(document.activeElement);
      event.preventDefault();
      if (!buttons.length) {
        film.focus({ preventScroll: true });
        return;
      }
      const next = index < 0 ? (event.shiftKey ? buttons.length - 1 : 0) : index + (event.shiftKey ? -1 : 1);
      buttons[(next + buttons.length) % buttons.length].focus();
    });

    // A missing delivery file or a permanently unavailable first frame must not
    // leave the entire screen inaccessible.
    loadTimer = setTimeout(finish, 30000);
    video.src = source;
    video.load();
  }

  document.addEventListener('DOMContentLoaded', showOpeningFilm, { once: true });
})();
