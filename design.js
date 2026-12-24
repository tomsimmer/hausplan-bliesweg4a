/* Tab-Leiste am Handy: vier Reiter direkt, der Rest unter "Mehr" (ändert keine App-Logik) */
(function () {
  'use strict';
  var tabs = document.querySelector('.tabs');
  var all = Array.prototype.slice.call(tabs.querySelectorAll('.tab'));
  var icon = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var keyOf = function (t) { return (t.getAttribute('onclick') || '').split("'")[1]; };
  var main = ['overview', 'putzplan', 'muellplan', 'winterdienst'];
  var winter = all.filter(function (t) { return keyOf(t) === 'winterdienst'; })[0];
  if (winter) winter.innerHTML = icon('<path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17"/>') + 'Winterdienst';
  var rest = all.filter(function (t) { return main.indexOf(keyOf(t)) < 0; });
  rest.forEach(function (t) { t.classList.add('in-more'); });

  var more = document.createElement('button');
  more.type = 'button';
  more.className = 'tab bar-more';
  more.setAttribute('aria-expanded', 'false');
  more.innerHTML = icon('<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>') + 'Mehr';
  tabs.appendChild(more);

  var menu = document.createElement('div');
  menu.className = 'more-menu';
  rest.forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = t.textContent.trim();
    b.onclick = function () { switchTab(keyOf(t), t); close(); };
    menu.appendChild(b);
  });
  document.body.appendChild(menu);
  function close() { menu.classList.remove('open'); more.setAttribute('aria-expanded', 'false'); }
  more.onclick = function (e) { e.stopPropagation(); var open = menu.classList.toggle('open'); more.setAttribute('aria-expanded', String(open)); };
  document.addEventListener('click', close);
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  var original = switchTab;
  switchTab = function (name, btn) {
    original(name, btn);
    more.classList.toggle('on', main.indexOf(name) < 0);
    window.scrollTo(0, 0);
  };
})();

/* Dialoge am Griff nach unten wegziehen: folgt dem Finger, federt mit dessen Tempo weiter */
(function () {
  'use strict';
  document.addEventListener('touchstart', function () {}, { passive: true }); // :active auf iOS
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('.overlay').forEach(function (overlay) {
    var sheet = overlay.querySelector('.sheet');
    var y = 0, frame = 0, drag = null;
    function set(v) { y = v; sheet.style.transform = 'translateY(' + v + 'px)'; }
    function reset() { cancelAnimationFrame(frame); y = 0; sheet.style.transform = ''; sheet.style.transition = ''; }

    function spring(target, velocity, done) {
      var k = Math.pow(2 * Math.PI / 0.3, 2), c = 4 * Math.PI / 0.3, x = y, v = velocity, last = performance.now();
      (function step(now) {
        var dt = Math.min(0.032, Math.max(0, (now - last) / 1000)); last = now;
        v += (-k * (x - target) - c * v) * dt; x += v * dt;
        if (Math.abs(x - target) < 1 && Math.abs(v) < 20) { done(); return; }
        set(x); frame = requestAnimationFrame(step);
      })(last);
    }

    sheet.querySelectorAll('.sheet-handle,.sheet-title').forEach(function (grip) {
      grip.addEventListener('pointerdown', function (e) {
        if (still.matches || !e.isPrimary || window.innerWidth >= 700) return;
        var now = new DOMMatrix(getComputedStyle(sheet).transform).m42; // auch mitten in der Bewegung greifbar
        cancelAnimationFrame(frame);
        sheet.style.transition = 'none'; set(now);
        grip.setPointerCapture(e.pointerId);
        drag = { from: e.clientY - now, history: [[e.timeStamp, e.clientY]] };
      });
      grip.addEventListener('pointermove', function (e) {
        if (!drag) return;
        var d = e.clientY - drag.from, h = sheet.offsetHeight;
        set(d < 0 ? (d * h * 0.55) / (h + 0.55 * -d) : d);
        drag.history.push([e.timeStamp, e.clientY]);
        if (drag.history.length > 5) drag.history.shift();
      });
      function end(e) {
        if (!drag) return;
        var a = drag.history[0], dt = (e.timeStamp - a[0]) / 1000;
        var velocity = dt > 0 ? (e.clientY - a[1]) / dt : 0;
        drag = null;
        var h = sheet.offsetHeight;
        if (e.type === 'pointerup' && y + velocity * 0.2 > h / 2) spring(h, velocity, function () { overlay.click(); reset(); });
        else spring(0, velocity, reset);
      }
      grip.addEventListener('pointerup', end);
      grip.addEventListener('pointercancel', end);
    });
    // Schließt der Dialog auf anderem Weg oder öffnet neu, alte Zugwerte verwerfen
    new MutationObserver(function () { if (!drag) reset(); }).observe(overlay, { attributes: true, attributeFilter: ['class'] });
  });
})();
