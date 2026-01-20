document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const nav = document.querySelector('#cs-navigation');
  const toggle = document.querySelector('#cs-navigation .cs-toggle');
  const csUL = document.querySelector('#cs-expanded');

  if (!nav || !toggle || !csUL) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('cs-active');
    nav.classList.toggle('cs-active');
    body.classList.toggle('cs-open');

    const expanded = csUL.getAttribute('aria-expanded') === 'true';
    csUL.setAttribute('aria-expanded', expanded ? 'false' : 'true');
  });
});
