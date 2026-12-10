(() => {
  const overlay = document.getElementById('introOverlay');
  const continueButton = document.getElementById('continueButton');
  const closeButton = document.getElementById('introClose');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const introVideo = document.getElementById('introVideo');
  const play = document.getElementById('play');
  let previousFocus = null;

  function openIntro() {
    previousFocus = document.activeElement;
    overlay.classList.add('is-open');
    document.body.classList.add('modal-open');
    window.setTimeout(() => continueButton.focus(), 80);
  }

  function closeIntro() {
    introVideo.pause();
    overlay.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
    window.scrollTo({
      top: 0,
      left: 0
    });
  }

  play.addEventListener('click', (event) => {
    introVideo.play();
    play.classList.add('hidden');
    // pause.classList.remove('hidden');
    // replay.classList.add('hidden');
  });

  introVideo.addEventListener('click', (event) => {
    const isPlaying = Boolean(
      introVideo.currentTime > 0 &&
      !introVideo.paused &&
      !introVideo.ended &&
      introVideo.readyState > 2
    );
    if (isPlaying) {
      introVideo.pause();
      play.classList.remove('hidden');
    } else {
      introVideo.play();
      play.classList.add('hidden');
    }
    // pause.classList.remove('hidden');
    // replay.classList.add('hidden');
  });

  // pause.addEventListener('click', (event) => {
  //   introVideo.pause();
  //   pause.classList.add('hidden');
  //   play.classList.remove('hidden');
  //   replay.classList.add('hidden');
  // });

  // introVideo.addEventListener('ended', () => {
  //   pause.classList.add('hidden');
  //   play.classList.add('hidden');
  //   replay.classList.remove('hidden');
  //   introVideo.play();
  // });

  // Show the welcome lightbox on every page load.
  window.addEventListener('load', openIntro);
  continueButton.addEventListener('click', closeIntro);
  closeButton.addEventListener('click', closeIntro);

  // Escape closes the lightbox; clicking the dark backdrop does too.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay.classList.contains('is-open')) closeIntro();
  });
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeIntro();
  });

  // Mobile navigation.
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    menuToggle.textContent = isOpen ? '×' : '☰';
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      menuToggle.textContent = '☰';
    });
  });

  // Gentle reveal as sections enter the viewport.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();