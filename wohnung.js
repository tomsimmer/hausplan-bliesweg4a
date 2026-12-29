/* "Meine Wohnung" und Kalender-Erinnerung. Beide Einstellungen bleiben nur in diesem Browser. */
(function () {
  'use strict';
  var FLAT = 'hp-my-flat', ALARM = 'hp-alarm';
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function write(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var flat = read(FLAT) || '';
  var alarm = read(ALARM) || 'vorabend';

  function choices() {
    var list = sortedParties().filter(function (p) { return statusOf(p).label !== 'Ausgezogen'; })
      .map(function (p) { return { id: p.id, name: p.name, color: p.color }; });
    list.push({ id: 'winter:gerusa', name: 'Gerusa (nur Winterdienst)', color: '#526174' });
    return list;
  }

  // Dieselbe Berechnung wie beim Kalenderexport, nur für die eigene Wohnung
  function myEvents() {
    var sel = document.getElementById('icsPartySelect');
    var before = sel.value;
    if (!sel.querySelector('option[value="' + CSS.escape(flat) + '"]')) sel.add(new Option(flat, flat));
    sel.value = flat;
    try { return inYear(Math.max(2026, new Date().getFullYear()), function () { return buildIcsEvents('all'); }); }
    finally { sel.value = before; }
  }

  var box = document.createElement('section');
  box.id = 'myFlat';
  box.innerHTML = '<div id="myHero"></div><div id="myTiles"></div><div id="myChips" role="group" aria-label="Meine Wohnung wählen"></div>';
  document.getElementById('dashHero').insertAdjacentElement('afterend', box);
  var hero = box.querySelector('#myHero'), tiles = box.querySelector('#myTiles'), chips = box.querySelector('#myChips');

  function svg(body) { return '<svg viewBox="0 0 64 64" aria-hidden="true">' + body + '</svg>'; }
  function bin(color) {
    return svg('<g class="lid"><rect x="12" y="11" width="40" height="8" rx="4" fill="' + color + '"/><rect x="26" y="6" width="12" height="7" rx="3" fill="' + color + '"/></g>' +
      '<path d="M15 21h34l-4 32a4 4 0 0 1-4 3.5H23a4 4 0 0 1-4-3.5z" fill="' + color + '"/><path d="M25 28l1.5 21M32 28v21M39 28l-1.5 21" stroke="rgba(0,0,0,.22)" stroke-width="3" stroke-linecap="round"/><circle cx="21" cy="56" r="5" fill="#2b2b30"/><circle cx="43" cy="56" r="5" fill="#2b2b30"/>');
  }
  var ART = {
    putz: svg('<path d="M39 6l7 3-10 24-7-3z" fill="#ffd9a0"/><path d="M24 29l19 8-2 6-21-9z" fill="#ff6b5e"/><path d="M19 37l21 9-6 13-4-7-3 6-4-8-4 5-2-9-7 2z" fill="#ffd23f"/>'),
    winter: svg('<g stroke="#fff" stroke-width="4.5" stroke-linecap="round" fill="none"><path d="M32 6v52M9.5 19l45 26M54.5 19l-45 26"/><path d="M25 10l7 6 7-6M25 54l7-6 7 6M9 29l9-3-2-10M55 35l-9 3 2 10M9 35l9 3-2 10M55 29l-9-3 2-10"/></g>')
  };

  function info(ev, key) {
    var type = key === 'muell' && ev ? ev.summary.split(' rausstellen')[0] : '';
    return {
      key: key, ev: ev,
      title: key === 'putz' ? 'Treppenhaus putzen' : key === 'winter' ? 'Winterdienst' : (type || 'Tonne'),
      short: key === 'putz' ? 'Putzen' : key === 'winter' ? 'Winter' : (type ? type.replace(' Tonne', '').replace('tonne', '') : 'Tonne'),
      kind: key !== 'muell' ? key : /Papier/.test(type) ? 'papier' : 'gelb',
      art: key === 'muell' ? bin(/Papier/.test(type) ? '#2f7bff' : '#ffc400') : ART[key],
      days: ev ? Math.max(0, Math.round((parseD(ev.start) - parseD(todayIso())) / 86400000)) : null
    };
  }
  function span(i) { return i.days === null ? 'kein Termin' : i.days === 0 ? (i.key === 'muell' ? 'heute' : 'jetzt') : i.days === 1 ? 'morgen' : 'in ' + i.days + ' Tagen'; }
  function until(i) { return i.key === 'muell' ? 'am ' + fmt(i.ev.start) : i.days === 0 ? 'bis ' + fmt(addDaysIso(i.ev.end, -1)) : 'ab ' + fmt(i.ev.start); }

  function render() {
    var all = choices();
    var mine = all.filter(function (c) { return c.id === flat; })[0];
    chips.innerHTML = '<span>Meine Wohnung</span>' + all.map(function (c) {
      return '<button type="button" data-id="' + esc(c.id) + '" aria-pressed="' + (c.id === flat) + '" style="--c:' + c.color + '">' + esc(c.name.replace(' (nur Winterdienst)', '')) + '</button>';
    }).join('');
    box.classList.toggle('empty', !mine);
    if (!mine) {
      hero.className = 'kind-none';
      hero.innerHTML = '<div class="h-text"><p>Hallo im Bliesweg</p><h2>Wer wohnt hier?</h2><p>Tipp unten auf deine Wohnung.</p></div><div class="h-art">' + bin('#ffc400') + '</div>';
      tiles.innerHTML = '';
      return;
    }
    var events = myEvents();
    var find = function (p) { return events.filter(function (e) { return e.uid.indexOf(p) === 0; })[0]; };
    var items = [info(find('putz-'), 'putz'), info(find('muell-'), 'muell'), info(find('winterdienst-'), 'winter')];
    if (flat === 'winter:gerusa') items = [items[2]];
    var top = items.filter(function (i) { return i.ev; }).sort(function (a, b) { return a.days - b.days; })[0] || items[0];
    hero.className = 'kind-' + top.kind;
    hero.innerHTML = '<div class="h-text"><p>' + esc(mine.name) + (top.days === 0 ? ', du bist dran' : ', als Nächstes') + '</p><h2>' + esc(top.title) + '</h2>' +
      '<strong>' + span(top) + '</strong>' + (top.ev ? '<p>' + until(top) + '</p>' : '') + '</div><div class="h-art">' + top.art + '</div>';
    tiles.innerHTML = items.filter(function (i) { return i !== top; }).map(function (i) {
      return '<div class="tile kind-' + i.kind + '"><div class="t-art">' + i.art + '</div><b>' + esc(i.short) + '</b><span>' + span(i) + '</span>' + (i.ev ? '<small>' + fmt(i.ev.start) + '</small>' : '') + '</div>';
    }).join('');
  }

  chips.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    flat = b.dataset.id; write(FLAT, flat); render();
    box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
  });

  // Termine nach Art einfärben
  function tint() {
    document.querySelectorAll('#dashTimeline .uc, #monthsGrid .ev-row').forEach(function (row) {
      var el = row.querySelector('.uc-type, .ev-type'); if (!el) return;
      var t = el.textContent;
      row.dataset.kind = /Gelbe/.test(t) ? 'gelb' : /Papier/.test(t) ? 'papier' : /Bio/.test(t) ? 'bio' : /Rest/.test(t) ? 'rest' : 'putz';
    });
  }
  ['dashTimeline', 'monthsGrid'].forEach(function (id) { new MutationObserver(tint).observe(document.getElementById(id), { childList: true }); });

  // Erinnerung im Kalenderexport
  var section = document.querySelector('#icsOverlay .f-section');
  section.insertAdjacentHTML('afterend', '<div class="f-section"><div class="f-section-lbl">Erinnerung</div><select class="f-in" id="icsAlarm">' +
    '<option value="vorabend">Am Vorabend um 18 Uhr</option><option value="morgens">Am selben Tag um 7 Uhr</option><option value="keine">Keine Erinnerung</option></select></div>');
  var alarmSelect = document.getElementById('icsAlarm');
  alarmSelect.value = alarm;
  alarmSelect.addEventListener('change', function () { alarm = alarmSelect.value; write(ALARM, alarm); });

  var file = buildIcsFile;
  buildIcsFile = function (kind, range) {
    var text = file(kind, range);
    if (alarm === 'keine') return text;
    var block = ['BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Hausplan Erinnerung',
      'TRIGGER:' + (alarm === 'morgens' ? 'PT7H' : '-PT6H'), 'END:VALARM', 'END:VEVENT'].join('\r\n');
    // Reine Abholtermine (Restmüll, Biomüll) bleiben ohne Erinnerung
    return text.replace(/^BEGIN:VEVENT[\s\S]*?^END:VEVENT/gm, function (ev) {
      return /^UID:abfuhr-/m.test(ev) ? ev : ev.replace(/END:VEVENT$/, function () { return block; });
    });
  };

  var open = openIcsModal;
  openIcsModal = function () {
    open();
    var sel = document.getElementById('icsPartySelect');
    if (flat && sel.querySelector('option[value="' + CSS.escape(flat) + '"]')) sel.value = flat;
  };

  var all = renderAll;
  renderAll = function () { all(); render(); tint(); };
  var winter = document.getElementById('winterOverview');
  if (winter) new MutationObserver(render).observe(winter, { childList: true, subtree: true, characterData: true });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) render(); });
  render();
  tint();
})();
