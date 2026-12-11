const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navegacao');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('.sr').textContent = open ? 'Fechar menu' : 'Abrir menu';
  menu.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
}
menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('arrived');
        observer.unobserve(entry.target);
      }
    }
  }, {threshold: 0.12});
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}
