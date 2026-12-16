const overlay = document.getElementById('instructionsOverlay');
const continueButton = document.getElementById('continueButton');
const closeButton = document.getElementById('instructionsClose');
// const showInstructions = document.getElementById('showInstructions');
// const menuToggle = document.getElementById('menuToggle');
// const navLinks = document.getElementById('navLinks');
let previousFocus = null;

function openInstructions() {
  previousFocus = document.activeElement;
  overlay.classList.add('is-open');
  document.body.classList.add('modal-open');
  continueButton.focus();
}
function closeInstructions() {
  overlay.classList.remove('is-open');
  document.body.classList.remove('modal-open');
  if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
  window.scrollTo({
    top: 0,
    left: 0
  });

}
document.getElementById('year').textContent = new Date().getFullYear();
// Put keyboard focus inside the dialog when the page opens.
window.addEventListener('load', () => continueButton.focus(), { once: true });
continueButton.addEventListener('click', closeInstructions);
// showInstructions.addEventListener('click', openInstructions);
closeButton.addEventListener('click', closeInstructions);

  // Escape closes the lightbox; clicking the dark backdrop does too.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay.classList.contains('is-open')) closeIntro();
  });
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeInstructions();
  });

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && overlay.classList.contains('is-open')) closeInstructions();
});
// menuToggle.addEventListener('click', () => {
//   const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
//   menuToggle.setAttribute('aria-expanded', String(!expanded));
//   menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
//   navLinks.classList.toggle('open', !expanded);
// });
// navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
//   navLinks.classList.remove('open');
//   menuToggle.setAttribute('aria-expanded', 'false');
//   menuToggle.setAttribute('aria-label', 'Open navigation');
// }));