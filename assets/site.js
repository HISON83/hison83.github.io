// Phone menu, and the bill book on the home page.
(function () {
  var btn = document.querySelector('.menu-btn'), nav = document.querySelector('.nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });

  var book = document.querySelector('.book');
  if (!book) return;
  var sheets = book.querySelector('.sheets');
  var bills = Array.prototype.slice.call(book.querySelectorAll('.bill'));
  var tabs = Array.prototype.slice.call(book.querySelectorAll('.tabs button'));
  var next = book.querySelector('.next');
  var colours = ['--qt', '--so', '--do', '--iv', '--or'];
  var now = 0;

  function show(i, tear) {
    var old = bills[now];
    if (tear && i !== now) {
      var ghost = old.cloneNode(true);
      ghost.removeAttribute('id');
      ghost.classList.add('tear');
      ghost.setAttribute('aria-hidden', 'true');
      sheets.appendChild(ghost);
      setTimeout(function () { ghost.remove(); }, 520);
    }
    now = i;
    bills.forEach(function (b, k) { b.hidden = k !== i; });
    tabs.forEach(function (t, k) {
      if (k === i) t.setAttribute('aria-current', 'step'); else t.removeAttribute('aria-current');
    });
    // the sheets underneath are the ones still to come
    sheets.style.setProperty('--under1', colours[i + 1] ? 'var(' + colours[i + 1] + ')' : 'transparent');
    sheets.style.setProperty('--under2', colours[i + 2] ? 'var(' + colours[i + 2] + ')' : 'transparent');
    next.textContent = bills[i].getAttribute('data-next');
  }
  next.addEventListener('click', function () { show((now + 1) % bills.length, true); });
  tabs.forEach(function (t, k) { t.addEventListener('click', function () { show(k, k > now); }); });
  show(0, false);
})();
