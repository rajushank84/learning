/* Read with Nat: shared interactions */
(() => {
  document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });

  function setupModal(id, autoOpen = false) {
    const modal = document.getElementById(id);
    if (!modal) return;
    const video = modal.querySelector('video');
    const close = () => {
      modal.hidden = true;
      document.body.classList.remove('modal-open');
      if (video && !video.paused) video.pause();
    };
    const open = () => {
      modal.hidden = false;
      document.body.classList.add('modal-open');
    };
    modal.querySelectorAll('.modal-close, .modal-continue').forEach(button => button.addEventListener('click', close));
    modal.addEventListener('click', event => { if (event.target === modal) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) close(); });
    if (autoOpen) window.setTimeout(open, 400);
  }

  setupModal('welcome-modal', true);
  setupModal('story-modal', true);
})();
