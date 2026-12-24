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
  menu.hidden = true;
  rest.forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = t.textContent.trim();
    b.onclick = function () { switchTab(keyOf(t), t); close(); };
    menu.appendChild(b);
  });
  document.body.appendChild(menu);
  function close() { menu.hidden = true; more.setAttribute('aria-expanded', 'false'); }
  more.onclick = function (e) { e.stopPropagation(); menu.hidden = !menu.hidden; more.setAttribute('aria-expanded', String(!menu.hidden)); };
  document.addEventListener('click', close);
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  var original = switchTab;
  switchTab = function (name, btn) {
    original(name, btn);
    more.classList.toggle('on', main.indexOf(name) < 0);
    window.scrollTo(0, 0);
  };
})();
