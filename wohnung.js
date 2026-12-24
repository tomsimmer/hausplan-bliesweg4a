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
  box.innerHTML = '<div class="my-head"><h2>Meine Wohnung</h2><select id="myFlatSelect" aria-label="Meine Wohnung wählen"></select></div><div id="myFlatList"></div>';
  document.getElementById('dashHero').insertAdjacentElement('afterend', box);
  var select = box.querySelector('select'), list = box.querySelector('#myFlatList');

  function when(ev) {
    var today = todayIso();
    if (ev.start <= today) return 'Jetzt, bis ' + fmt(addDaysIso(ev.end, -1));
    var days = Math.round((parseD(ev.start) - parseD(today)) / 86400000);
    return (days === 1 ? 'Morgen' : 'In ' + days + ' Tagen') + ', ' + fmt(ev.start);
  }

  function render() {
    var all = choices();
    var mine = all.filter(function (c) { return c.id === flat; })[0];
    select.innerHTML = '<option value="">Bitte wählen</option>' + all.map(function (c) {
      return '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>';
    }).join('');
    select.value = mine ? flat : '';
    box.style.setProperty('--mine', mine ? mine.color : 'transparent');
    if (!mine) { list.innerHTML = '<p>Wähle deine Wohnung, dann siehst du hier, wann du dran bist.</p>'; return; }

    var events = myEvents();
    var next = function (prefix) { return events.filter(function (e) { return e.uid.indexOf(prefix) === 0; })[0]; };
    list.innerHTML = [['putz-', 'Treppenhaus putzen'], ['muell-', 'Tonne rausstellen'], ['winterdienst-', 'Winterdienst']].map(function (row) {
      var ev = next(row[0]);
      if (flat === 'winter:gerusa' && row[0] !== 'winterdienst-') return '';
      var title = row[0] === 'muell-' && ev ? ev.summary.split(' – ')[0] : row[1];
      var now = ev && ev.start <= todayIso();
      return '<div class="my-row' + (now ? ' now' : '') + '"><b>' + esc(title) + (now ? '<span>Du bist dran</span>' : '') + '</b><small>' + (ev ? when(ev) : 'Kein Termin geplant') + '</small></div>';
    }).join('');
  }

  select.addEventListener('change', function () { flat = select.value; write(FLAT, flat); render(); });

  // Erinnerung im Kalenderexport
  var section = document.querySelector('#icsOverlay .f-section');
  section.insertAdjacentHTML('afterend', '<div class="f-section"><div class="f-section-lbl">Erinnerung</div><select class="f-in" id="icsAlarm">' +
    '<option value="vorabend">Am Vorabend um 18 Uhr</option><option value="morgens">Am selben Tag um 7 Uhr</option><option value="keine">Keine Erinnerung</option></select></div>');
  var alarmSelect = document.getElementById('icsAlarm');
  alarmSelect.value = alarm;
  alarmSelect.addEventListener('change', function () { alarm = alarmSelect.value; write(ALARM, alarm); });

  var file = buildIcsFile;
  buildIcsFile = function (kind) {
    var text = file(kind);
    if (alarm === 'keine') return text;
    var block = ['BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Hausplan Erinnerung',
      'TRIGGER:' + (alarm === 'morgens' ? 'PT7H' : '-PT6H'), 'END:VALARM', 'END:VEVENT'].join('\r\n');
    return text.replace(/^END:VEVENT/gm, block);
  };

  var open = openIcsModal;
  openIcsModal = function () {
    open();
    var sel = document.getElementById('icsPartySelect');
    if (flat && sel.querySelector('option[value="' + CSS.escape(flat) + '"]')) sel.value = flat;
  };

  var all = renderAll;
  renderAll = function () { all(); render(); };
  var winter = document.getElementById('winterOverview');
  if (winter) new MutationObserver(render).observe(winter, { childList: true, subtree: true, characterData: true });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) render(); });
  render();
})();
