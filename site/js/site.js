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

// Coaching booking: the choices build one WhatsApp message.
(function () {
  var form = document.getElementById('book-form');
  if (!form) return;
  var days = document.getElementById('book-days');
  var msg = document.getElementById('book-msg');
  var send = document.getElementById('book-send');
  var base = send.getAttribute('href').split('?')[0];

  // Next 14 days, starting tomorrow
  var today = new Date();
  for (var i = 1; i <= 14; i++) {
    var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    var long = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    var label = document.createElement('label');
    label.className = 'day';
    var input = document.createElement('input');
    input.type = 'radio';
    input.name = 'day';
    input.value = long;
    if (i === 1) input.checked = true;
    var span = document.createElement('span');
    span.setAttribute('aria-label', long);
    var wd = document.createElement('span');
    wd.textContent = d.toLocaleDateString('en-GB', { weekday: 'short' });
    var num = document.createElement('b');
    num.textContent = d.getDate();
    span.append(wd, num);
    label.append(input, span);
    days.append(label);
  }
  document.getElementById('book-day-row').hidden = false;

  function update() {
    var f = new FormData(form);
    var text = "Hi PGT, I'd like to book the " + f.get('pack') + '. ' +
      'My level is ' + f.get('level') + '. ' +
      "I'd like my first session on " + f.get('day') + ', ' + f.get('time') + '.';
    if (f.get('kit')) text += ' Please add ' + f.get('kit') + '.';
    var name = (f.get('name') || '').trim();
    if (name) text += ' My name is ' + name + '.';
    msg.textContent = text;
    send.setAttribute('href', base + '?text=' + encodeURIComponent(text));
  }
  form.addEventListener('input', update);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  update();
})();

// The story seal rolls with the scroll.
(function () {
  var seal = document.getElementById('seal');
  if (!seal || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var queued = false;
  function roll() {
    queued = false;
    seal.style.setProperty('--roll', (window.scrollY * 0.14).toFixed(1));
  }
  window.addEventListener('scroll', function () {
    if (!queued) { queued = true; requestAnimationFrame(roll); }
  }, { passive: true });
  roll();
})();
