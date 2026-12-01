// WhatsApp links: each link carries its own opening message in data-msg.
// The number lives in the href, so the links still work without this script.
document.querySelectorAll('a[data-msg]').forEach(function (a) {
  var base = a.getAttribute('href').split('?')[0];
  a.setAttribute('href', base + '?text=' + encodeURIComponent(a.dataset.msg));
  a.setAttribute('target', '_blank');
  a.setAttribute('rel', 'noopener');
});

// Mobile menu
var toggle = document.querySelector('.bar__toggle');
var nav = document.getElementById('nav');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
  document.body.classList.toggle('menu-open', open);
}
toggle.addEventListener('click', function () {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});
nav.addEventListener('click', function (e) {
  if (e.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') setMenu(false);
});
