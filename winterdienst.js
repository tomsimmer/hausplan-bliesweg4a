/* Winterdienst Bliesweg 4a · Saison 2026/2027 · Plan von Herrn Braun */
(function () {
  'use strict';
  const SEASON = '2026-2027';
  const PEOPLE = [
    {key:'rotheneder',name:'Rotheneder',color:'#008f88'},
    {key:'meiser',name:'Meiser',color:'#9841c4'},
    {key:'simmer',name:'Simmer',color:'#b86700'},
    {key:'gerusa',name:'Gerusa',color:'#526174',winterOnly:true},
    {key:'ilgen',name:'Ilgen',color:'#0068cf'},
    {key:'dunar',name:'Dunár',color:'#d32c24'}
  ];
  const DEFAULT_PERIODS = [
    {id:'w01',person:'rotheneder',start:'2026-12-09',end:'2026-12-20'},
    {id:'w02',person:'meiser',start:'2026-12-21',end:'2027-01-03'},
    {id:'w03',person:'simmer',start:'2027-01-04',end:'2027-01-17'},
    {id:'w04',person:'gerusa',start:'2027-01-18',end:'2027-01-31'},
    {id:'w05',person:'ilgen',start:'2027-02-01',end:'2027-02-14'},
    {id:'w06',person:'dunar',start:'2027-02-15',end:'2027-02-28'},
    {id:'w07',person:'rotheneder',start:'2027-03-01',end:'2027-03-14'},
    {id:'w08',person:'meiser',start:'2027-03-15',end:'2027-03-28'},
    {id:'w09',person:'simmer',start:'2027-03-29',end:'2027-04-11'},
    {id:'w10',person:'gerusa',start:'2027-04-12',end:'2027-04-25'}
  ];
  function norm(value) { return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,''); }
  function validIso(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
    const d = new Date(iso+'T00:00:00Z');
    return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10) === iso;
  }
  function dayAfter(iso) {
    if (!validIso(iso)) throw new Error('Ungültiges Datum');
    const d = new Date(iso+'T00:00:00Z'); d.setUTCDate(d.getUTCDate()+1);return d.toISOString().slice(0,10);
  }
  function validatePeriods(list) {
    if (!Array.isArray(list) || list.length !== 10) throw new Error('Der Saisonplan muss genau zehn Zeiträume enthalten.');
    const ids = new Set();
    list.forEach((p,i) => {
      const original = DEFAULT_PERIODS[i];
      if (!p || p.id !== original.id || ids.has(p.id)) throw new Error('Ungültige Turnus-Reihenfolge.');
      ids.add(p.id);
      if (!validIso(p.start) || !validIso(p.end) || p.start !== original.start || p.end !== original.end) throw new Error('Die Zeiträume müssen dem Plan von Herrn Braun entsprechen.');
      if (!PEOPLE.some(w => w.key === p.person)) throw new Error('Unbekannte Winterdienstpartei.');
      if (i && dayAfter(list[i-1].end) !== p.start) throw new Error('Lücke oder Überschneidung im Plan.');
    });
    return list.map(p => ({id:p.id,person:p.person,start:p.start,end:p.end}));
  }
  function personKey(party) {
    if (!party) return '';
    const names = [norm(party.id),norm(party.name)];
    return PEOPLE.find(p => names.includes(p.key))?.key || '';
  }
  function calendarEvents(list,today,filterKey) {
    validatePeriods(list);
    return list.filter(p => p.end >= today && (!filterKey || p.person === filterKey)).map(p => {
      const person = PEOPLE.find(w => w.key === p.person);
      return {uid:`winterdienst-${SEASON}-${p.id}@hausplan-bliesweg4a`,start:p.start,end:dayAfter(p.end),
        summary:`Winterdienst – ${person.name}`,
        desc:`Zuständig vom ${displayDate(p.start)} bis einschließlich ${displayDate(p.end)}. Schnee räumen und bei Glätte streuen: Weg zur Haustür einschließlich Stufen, Weg zum Geschäft und Gehweg entlang der Hausfront. Räumzeug und Streumaterial: Treppenabsatz zum Keller. Bei Materialmangel Bertil Braun informieren. Bei Verhinderung selbst Vertretung organisieren. Weitere Hinweise im Winterdienstplan.`};
    });
  }
  function displayDate(iso) { const [y,m,d]=iso.split('-');return `${d}.${m}.${y}`; }
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports={PEOPLE,DEFAULT_PERIODS,validatePeriods,calendarEvents,personKey,validIso,dayAfter,norm};
    return;
  }
  let periods=validatePeriods(DEFAULT_PERIODS), ready=false, busy=false, syncError='';
  const CACHE_KEY='hausplan_winterdienst_2026_2027_v1';
  try { const saved=localStorage.getItem(CACHE_KEY);if(saved)periods=validatePeriods(JSON.parse(saved)); } catch (_) {}
  let ref=null, exportBusy=false;
  const escapeHtml = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const today = () => { const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  function personInfo(key) {
    const fixed=PEOPLE.find(p=>p.key===key);
    const live=key==='gerusa'?null:sortedParties().find(p=>personKey(p)===key);
    return {...fixed,name:live?.name || fixed.name,color:live?.color || fixed.color};
  }
  const tab=document.createElement('button');tab.type='button';tab.className='tab';tab.textContent='Winterdienst';
  tab.setAttribute('onclick',"switchTab('winterdienst',this)");
  document.querySelector('.tabs').insertBefore(tab,document.querySelector('.tabs .tab:last-child'));
  const panel=document.createElement('section');panel.className='panel';panel.id='panel-winterdienst';
  panel.innerHTML=`<h1 class="sec-title">Winterdienst 2026/2027</h1><p class="sec-sub">09.12.2026 bis 25.04.2027 · Einteilung nach dem Plan von Herrn Braun</p>
    <div id="winterStatus" role="status"></div><div id="winterCurrent"></div>
    <div class="dash-quicklinks"><button type="button" class="btn btn-fill" id="winterCalendar">In Kalender übernehmen</button><button type="button" class="btn btn-fill" id="winterPrint">Plan drucken / als PDF sichern</button></div>
    <div id="winterList"></div>
    <details class="card" style="padding:18px;margin-top:20px"><summary style="cursor:pointer;font-weight:600;min-height:44px">Aufgaben und Hinweise aus dem Winterdienstplan</summary>
      <div style="padding-top:12px;line-height:1.7"><p>Bei Schnee und Glätte räumen und streuen:</p><ul style="padding-left:22px;margin:10px 0"><li>Weg vom Gehweg zur Haustür auf ganzer Breite, einschließlich der Stufen.</li><li>Weg zum Geschäft.</li><li>Gehweg entlang der gesamten Hausfront, so breit, dass zwei Fußgänger aneinander vorbeigehen können.</li></ul>
      <p>Räumzeug und Streumaterial stehen auf dem Treppenabsatz zum Keller. Bei fehlendem oder knappem Material Bertil Braun informieren.</p><p style="margin-top:10px">Laut Plan morgens vor dem Berufsverkehr und bei weiterem Schneefall oder Glätte erneut tätig werden. Konkrete Zeiten und die zulässigen Streumittel richten sich nach den örtlichen Vorgaben; die App legt keine zusätzlichen Zeiten fest.</p><p style="margin-top:10px">Schnee nicht vor Eingängen, auf Durchgängen oder über Gullys ablegen. Bei Urlaub oder Krankheit selbst eine Vertretung organisieren oder mit Nachbarn tauschen.</p></div></details>
    <p class="f-hint" style="margin-top:16px">Der erste Turnus dauert zwölf Tage. Danach gilt ein 14-Tage-Turnus mit Wechsel montags. Gerusa ist ausschließlich am Winterdienst beteiligt. Die gesamte Saison bleibt unabhängig von der Jahresauswahl sichtbar.</p>
    <div id="winterAdmin" class="card" style="padding:18px;margin-top:20px" hidden><h2 style="font-size:20px">Zuständigkeit bearbeiten</h2><p class="f-hint" style="margin:8px 0 16px">Die Zeiträume bleiben gemäß Herrn Brauns Plan fest. Änderungen hier betreffen ausschließlich den Winterdienst.</p>
    <form id="winterForm"><label class="f-lbl" for="winterPeriod">Turnus</label><select class="f-in" id="winterPeriod"></select><label class="f-lbl" for="winterPerson" style="margin-top:14px">Zuständig</label><select class="f-in" id="winterPerson"></select><p id="winterEditError" role="alert" style="color:var(--red);margin:12px 0"></p><button id="winterSave" class="btn btn-blue" type="submit">Winterdienst-Zuordnung speichern</button></form></div>`;
  document.querySelector('main.page').appendChild(panel);
  const style=document.createElement('style');style.textContent=`#panel-winterdienst .winter-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:16px 18px;border-bottom:1px solid var(--sep)}#panel-winterdienst .winter-row:last-child{border-bottom:0}#panel-winterdienst .winter-now{background:var(--blue-bg);box-shadow:inset 4px 0 var(--blue)}#panel-winterdienst .winter-name{border-radius:999px;padding:5px 12px;color:#fff;font-weight:600;font-size:14px}#panel-winterdienst button,#panel-winterdienst select{min-height:44px}#panel-winterdienst button:focus-visible,#panel-winterdienst select:focus-visible{outline:3px solid var(--blue);outline-offset:3px}#winterAdmin[hidden]{display:none!important}@media(max-width:600px){#panel-winterdienst .winter-date{font-size:14px}}`;document.head.appendChild(style);
  const periodSelect=document.getElementById('winterPeriod'),personSelect=document.getElementById('winterPerson');
  periodSelect.innerHTML=DEFAULT_PERIODS.map((p,i)=>`<option value="${p.id}">Turnus ${i+1}: ${displayDate(p.start)}–${displayDate(p.end)}</option>`).join('');
  personSelect.innerHTML=PEOPLE.map(p=>`<option value="${p.key}">${p.name}${p.winterOnly?' – Geschäft im EG (nur Winterdienst)':''}</option>`).join('');
  function updateEditor(){personSelect.value=periods.find(p=>p.id===periodSelect.value)?.person || '';}
  periodSelect.addEventListener('change',updateEditor);
  function renderWinter() {
    const current=periods.find(p=>p.start<=today() && p.end>=today());
    const next=current || periods.find(p=>p.start>today());
    document.getElementById('winterStatus').innerHTML=syncError?`<div class="notice notice-orange">${escapeHtml(syncError)} Angezeigt wird der zuletzt geladene Plan; Änderungen sind gesperrt.</div>`:!ready?'<p class="f-hint" style="margin-bottom:12px">Plan von Herrn Braun geladen · Cloud-Abgleich läuft …</p>':'';
    document.getElementById('winterCurrent').innerHTML=next?`<div class="notice notice-blue"><div>${current?'Aktuell zuständig':'Nächster Winterdienst'}: <strong>${escapeHtml(personInfo(next.person).name)}</strong><br>${displayDate(next.start)} bis einschließlich ${displayDate(next.end)}</div></div>`:'<div class="notice notice-blue">Die Winterdienstsaison 2026/2027 ist abgeschlossen. Ein neuer Saisonplan liegt noch nicht vor.</div>';
    document.getElementById('winterList').innerHTML=`<div class="card">${periods.map((p,i)=>{const person=personInfo(p.person);return `<div class="winter-row${current?.id===p.id?' winter-now':''}"><div style="flex:1;min-width:210px"><div class="winter-date">${displayDate(p.start)}–${displayDate(p.end)}</div><div class="pdetail">Turnus ${i+1}${i===0?' · verkürzter erster Zeitraum':''}${current?.id===p.id?' · aktuell':''}${p.person==='gerusa'?' · Geschäft im Erdgeschoss':''}</div></div><span class="winter-name" style="background:${escapeHtml(person.color)}">${escapeHtml(person.name)}</span></div>`;}).join('')}</div>`;
    document.getElementById('winterAdmin').hidden=!isAdmin;
    document.getElementById('winterSave').disabled=!isAdmin || !ready || !!syncError || busy;
    document.getElementById('winterCalendar').disabled=!calendarEvents(periods,today(),'').length;
    let overview=document.getElementById('winterOverview');
    if(!overview){overview=document.createElement('div');overview.id='winterOverview';const host=document.getElementById('panel-overview');host.insertBefore(overview,document.getElementById('dashStatsGrid'));}
    overview.innerHTML=next?`<div class="notice notice-blue" style="justify-content:space-between;align-items:center;flex-wrap:wrap"><div>Winterdienst · ${current?'aktuell':'als Nächstes'}: <strong>${escapeHtml(personInfo(next.person).name)}</strong><br>${displayDate(next.start)}–${displayDate(next.end)}</div><button type="button" class="btn btn-fill btn-sm" onclick="switchTabByName('winterdienst')">Zum Winterdienst</button></div>`:'';
  }
  function selectedFilter() {
    const value=document.getElementById('icsPartySelect')?.value || '';
    if(!value) return '';
    if(value==='winter:gerusa') return 'gerusa';
    return personKey(P(value)) || '__not_in_winter__';
  }
  const oldEvents=buildIcsEvents;
  buildIcsEvents=function(kind,range){
    const existing=oldEvents(kind,range);
    if(kind!=='winter' && kind!=='all') return existing;
    return [...existing,...calendarEvents(periods,today(),selectedFilter()).filter(ev=>inIcsRange(ev,range)).map(ev=>{
      const period=periods.find(p=>ev.uid.includes('-'+p.id+'@'));
      return {...ev,summary:`Winterdienst – ${personInfo(period.person).name}`};
    })].sort((a,b)=>a.start.localeCompare(b.start));
  };
  const oldIcsFile=buildIcsFile;
  buildIcsFile=function(kind,range){
    const encoder=new TextEncoder();
    return oldIcsFile(kind,range).split('\r\n').map(line=>{
      const lines=[];let current='',bytes=0;
      for(const char of line){
        const size=encoder.encode(char).length;
        if(bytes+size>75){lines.push(current);current=' ';bytes=1;}
        current+=char;bytes+=size;
      }
      lines.push(current);return lines.join('\r\n');
    }).join('\r\n')+'\r\n';
  };
  const oldSelect=renderIcsPartySelect;
  renderIcsPartySelect=function(){
    const selected=document.getElementById('icsPartySelect')?.value;
    oldSelect();
    const select=document.getElementById('icsPartySelect');
    if(select && !select.querySelector('option[value="winter:gerusa"]')){const option=document.createElement('option');option.value='winter:gerusa';option.textContent='Gerusa – nur Winterdienst';select.appendChild(option);}
    if(selected==='winter:gerusa') select.value=selected;
  };
  const modalList=document.querySelector('#icsOverlay .parties-list');
  if(modalList){const button=document.createElement('button');button.type='button';button.className='btn btn-fill';button.style.cssText='width:100%;margin-bottom:12px;min-height:48px';button.textContent='Nur Winterdienst';button.onclick=()=>downloadWinter();modalList.appendChild(button);}
  const allTitle=document.querySelector('#icsOverlay [onclick="downloadIcs(\'all\')"] .pname');
  if(allTitle) allTitle.textContent='Alle Dienste';
  const allDetail=document.querySelector('#icsOverlay [onclick="downloadIcs(\'all\')"] .pdetail');
  if(allDetail) allDetail.textContent='Putzplan, Mülltonnen und Winterdienst in einer Datei.';
  const filterLabel=document.querySelector('#icsOverlay .f-section-lbl');if(filterLabel)filterLabel.textContent='Für welche Mietpartei?';
  const filterHint=document.querySelector('#icsOverlay .f-section .f-hint');if(filterHint)filterHint.textContent='Auswahl gilt für Putzplan, Mülltonnen und Winterdienst. Gerusa ist ausschließlich am Winterdienst beteiligt.';
  async function downloadWinter(){
    if(exportBusy)return;exportBusy=true;
    try{
      const range=getIcsRange();
      if(!range){showToast('Bitte einen gültigen Zeitraum wählen');return;}
      if(!buildIcsEvents('winter',range).length){showToast('Keine Winterdiensttermine für diese Auswahl');return;}
      const blob=new Blob([buildIcsFile('winter',range)],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob);
      const a=document.createElement('a');a.href=url;a.download='winterdienst-2026-2027.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);closeIcsModal();
      showToast('Winterdienst-Kalender exportiert');
    }finally{exportBusy=false;}
  }
  document.getElementById('winterCalendar').onclick=()=>openIcsModal();
  function printWinter(){
    const win=window.open('','_blank');if(!win){showToast('Bitte Pop-ups zum Drucken erlauben');return;}
    const html=`<!doctype html><html lang="de"><meta charset="utf-8"><title>Winterdienstplan 2026/2027</title><style>body{font:15px/1.5 system-ui,sans-serif;margin:30px;color:#14213d}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:9px;border-bottom:1px solid #ccc}h1{font-size:24px}@media print{button{display:none}}</style><h1>Winterdienstplan 2026/2027</h1><p>Bliesweg 4a · Einteilung gemäß Plan von Herrn Braun</p><table><thead><tr><th>Turnus</th><th>Zeitraum einschließlich</th><th>Zuständig</th></tr></thead><tbody>${periods.map((p,i)=>`<tr><td>${i+1}</td><td>${displayDate(p.start)}–${displayDate(p.end)}</td><td>${escapeHtml(personInfo(p.person).name)}</td></tr>`).join('')}</tbody></table><h2>Aufgaben und Hinweise</h2>${panel.querySelector('details > div').innerHTML}<p>Erster Turnus verkürzt; anschließend Wechsel alle 14 Tage montags. Gerusa: Geschäft im EG, nur Winterdienst.</p><button onclick="window.print()">Drucken / als PDF sichern</button></html>`;
    win.document.open();win.document.write(html);win.document.close();win.focus();
  }
  document.getElementById('winterPrint').onclick=printWinter;
  const oldRender=renderAll;renderAll=function(){oldRender();renderWinter();};
  const oldAuth=updateAuthUI;updateAuthUI=function(){oldAuth();renderWinter();};
  document.getElementById('winterForm').addEventListener('submit',async e=>{
    e.preventDefault();if(!isAdmin || !ready || !ref || syncError || busy)return;
    const id=periodSelect.value,person=personSelect.value;
    busy=true;document.getElementById('winterEditError').textContent='';renderWinter();
    try {
      await db.runTransaction(async tx=>{
        const snap=await tx.get(ref);
        const current=snap.exists?validatePeriods(snap.data().periods):validatePeriods(DEFAULT_PERIODS);
        const changed=validatePeriods(current.map(p=>p.id===id?{...p,person}:p));
        tx.set(ref,{season:SEASON,periods:changed,updatedAt:new Date().toISOString()});
      });
      showToast('Winterdienst-Zuordnung gespeichert');
    }catch(err){document.getElementById('winterEditError').textContent='Nicht gespeichert: '+(err.message || 'Bitte erneut versuchen.');}
    finally{busy=false;renderWinter();}
  });
  if(fbReady && db){
    ref=db.collection(DOC_PATH.col).doc(DOC_PATH.doc+'-winterdienst-'+SEASON);
    ref.onSnapshot(snap=>{
      try{periods=snap.exists?validatePeriods(snap.data().periods):validatePeriods(DEFAULT_PERIODS);ready=true;syncError='';try{localStorage.setItem(CACHE_KEY,JSON.stringify(periods));}catch(_){}updateEditor();renderWinter();}
      catch(err){ready=false;syncError='Gespeicherte Winterdienstdaten konnten nicht geprüft werden.';renderWinter();}
    },()=>{ready=false;syncError='Cloud-Abgleich nicht möglich.';renderWinter();});
  }else{syncError='Firebase ist nicht verfügbar.';}
  renderIcsPartySelect();updateEditor();renderWinter();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderWinter();});
  setInterval(renderWinter,60000);
})();
