document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('[data-link]').forEach((link) => {
  const url = (window.PORTFOLIO_LINKS || {})[link.dataset.link];
  if (url && /^https?:\/\//i.test(url)) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.removeAttribute('aria-disabled');
  } else {
    link.href = '#contact';
    link.classList.add('link-pending');
    link.title = 'Project URL will be added';
  }
});
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('nav-open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('nav-open')));
