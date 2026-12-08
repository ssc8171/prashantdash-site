(function () {
  var views = Array.prototype.slice.call(document.querySelectorAll('[data-view]'));
  var names = views.map(function (v) { return v.getAttribute('data-view'); });
  var tabs = document.querySelectorAll('.tab');
  var main = document.getElementById('main');
  var titles = { home: 'Home', work: 'Work', ai: 'AI in post-sales', career: 'Career', writing: 'Writing', contact: 'Contact' };

  function show(name, focus) {
    if (names.indexOf(name) === -1) name = 'home';
    views.forEach(function (v) { v.hidden = v.getAttribute('data-view') !== name; });
    Array.prototype.forEach.call(tabs, function (t) {
      if (t.getAttribute('data-view-link') === name) t.setAttribute('aria-current', 'page');
      else t.removeAttribute('aria-current');
    });
    document.title = (name === 'home' ? '' : titles[name] + ' | ') + 'Prashant Dash | Customer Success & Post-Sales Leader';
    if (focus) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }

  function fromHash() { return (location.hash || '#home').slice(1); }
  window.addEventListener('hashchange', function () { var h = fromHash(); if (names.indexOf(h) !== -1) show(h, true); });
  show(fromHash(), false);

  // Case study tabs
  var caseTabs = Array.prototype.slice.call(document.querySelectorAll('.case-btn'));
  function pickCase(i, focus) {
    caseTabs.forEach(function (b, j) {
      var on = i === j;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) caseTabs[i].focus();
  }
  caseTabs.forEach(function (b, i) {
    b.addEventListener('click', function () { pickCase(i, false); });
    b.addEventListener('keydown', function (e) {
      var k = e.key, n = caseTabs.length;
      if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); pickCase((i + 1) % n, true); }
      if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); pickCase((i - 1 + n) % n, true); }
    });
  });

  // Copy email
  var btn = document.getElementById('copy-email');
  var input = document.getElementById('pd-email');
  var status = document.getElementById('copy-status');
  var timer;
  function done(msg) {
    btn.textContent = msg === 'ok' ? 'Copied' : 'Copy email';
    status.textContent = msg === 'ok' ? 'Email address copied.' : 'Press Ctrl+C (or Cmd+C) to copy.';
    clearTimeout(timer);
    timer = setTimeout(function () { btn.textContent = 'Copy email'; status.textContent = ''; }, 3000);
  }
  function fallback() {
    input.focus(); input.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    done(ok ? 'ok' : 'manual');
  }
  btn.addEventListener('click', function () {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(input.value).then(function () { done('ok'); }, fallback);
    } else { fallback(); }
  });

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
