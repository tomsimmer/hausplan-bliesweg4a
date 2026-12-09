/* ZKE-Abfuhrtermine 2027 · Bliesweg 4 A · Stand 09.12.2026 */
(function () {
  'use strict';
  const OFFICIAL_EVENTS = [{"iso":"2027-01-07","type":"Restmüll","holiday":false},{"iso":"2027-01-07","type":"Biomüll","holiday":false},{"iso":"2027-01-13","type":"Gelbe Tonne","holiday":false},{"iso":"2027-01-14","type":"Restmüll","holiday":false},{"iso":"2027-01-18","type":"Papiertonne","holiday":false},{"iso":"2027-01-21","type":"Restmüll","holiday":false},{"iso":"2027-01-21","type":"Biomüll","holiday":false},{"iso":"2027-01-27","type":"Gelbe Tonne","holiday":false},{"iso":"2027-01-28","type":"Restmüll","holiday":false},{"iso":"2027-02-04","type":"Restmüll","holiday":false},{"iso":"2027-02-04","type":"Biomüll","holiday":false},{"iso":"2027-02-10","type":"Gelbe Tonne","holiday":false},{"iso":"2027-02-11","type":"Restmüll","holiday":false},{"iso":"2027-02-15","type":"Papiertonne","holiday":false},{"iso":"2027-02-18","type":"Restmüll","holiday":false},{"iso":"2027-02-18","type":"Biomüll","holiday":false},{"iso":"2027-02-24","type":"Gelbe Tonne","holiday":false},{"iso":"2027-02-25","type":"Restmüll","holiday":false},{"iso":"2027-03-04","type":"Restmüll","holiday":false},{"iso":"2027-03-04","type":"Biomüll","holiday":false},{"iso":"2027-03-10","type":"Gelbe Tonne","holiday":false},{"iso":"2027-03-11","type":"Restmüll","holiday":false},{"iso":"2027-03-15","type":"Papiertonne","holiday":false},{"iso":"2027-03-18","type":"Restmüll","holiday":false},{"iso":"2027-03-18","type":"Biomüll","holiday":false},{"iso":"2027-03-24","type":"Gelbe Tonne","holiday":false},{"iso":"2027-03-25","type":"Restmüll","holiday":false},{"iso":"2027-04-02","type":"Restmüll","holiday":true},{"iso":"2027-04-02","type":"Biomüll","holiday":true},{"iso":"2027-04-07","type":"Gelbe Tonne","holiday":false},{"iso":"2027-04-08","type":"Restmüll","holiday":false},{"iso":"2027-04-12","type":"Papiertonne","holiday":false},{"iso":"2027-04-15","type":"Restmüll","holiday":false},{"iso":"2027-04-15","type":"Biomüll","holiday":false},{"iso":"2027-04-21","type":"Gelbe Tonne","holiday":false},{"iso":"2027-04-22","type":"Restmüll","holiday":false},{"iso":"2027-04-29","type":"Restmüll","holiday":false},{"iso":"2027-04-29","type":"Biomüll","holiday":false},{"iso":"2027-05-05","type":"Gelbe Tonne","holiday":false},{"iso":"2027-05-07","type":"Restmüll","holiday":true},{"iso":"2027-05-10","type":"Papiertonne","holiday":false},{"iso":"2027-05-13","type":"Restmüll","holiday":false},{"iso":"2027-05-13","type":"Biomüll","holiday":false},{"iso":"2027-05-20","type":"Gelbe Tonne","holiday":true},{"iso":"2027-05-21","type":"Restmüll","holiday":true},{"iso":"2027-05-28","type":"Restmüll","holiday":true},{"iso":"2027-05-28","type":"Biomüll","holiday":true},{"iso":"2027-06-02","type":"Gelbe Tonne","holiday":false},{"iso":"2027-06-03","type":"Restmüll","holiday":false},{"iso":"2027-06-07","type":"Papiertonne","holiday":false},{"iso":"2027-06-10","type":"Restmüll","holiday":false},{"iso":"2027-06-10","type":"Biomüll","holiday":false},{"iso":"2027-06-16","type":"Gelbe Tonne","holiday":false},{"iso":"2027-06-17","type":"Restmüll","holiday":false},{"iso":"2027-06-24","type":"Restmüll","holiday":false},{"iso":"2027-06-24","type":"Biomüll","holiday":false},{"iso":"2027-06-30","type":"Gelbe Tonne","holiday":false},{"iso":"2027-07-01","type":"Restmüll","holiday":false},{"iso":"2027-07-05","type":"Papiertonne","holiday":false},{"iso":"2027-07-08","type":"Restmüll","holiday":false},{"iso":"2027-07-08","type":"Biomüll","holiday":false},{"iso":"2027-07-14","type":"Gelbe Tonne","holiday":false},{"iso":"2027-07-15","type":"Restmüll","holiday":false},{"iso":"2027-07-22","type":"Restmüll","holiday":false},{"iso":"2027-07-22","type":"Biomüll","holiday":false},{"iso":"2027-07-28","type":"Gelbe Tonne","holiday":false},{"iso":"2027-07-29","type":"Restmüll","holiday":false},{"iso":"2027-08-02","type":"Papiertonne","holiday":false},{"iso":"2027-08-05","type":"Restmüll","holiday":false},{"iso":"2027-08-05","type":"Biomüll","holiday":false},{"iso":"2027-08-11","type":"Gelbe Tonne","holiday":false},{"iso":"2027-08-12","type":"Restmüll","holiday":false},{"iso":"2027-08-19","type":"Restmüll","holiday":false},{"iso":"2027-08-19","type":"Biomüll","holiday":false},{"iso":"2027-08-25","type":"Gelbe Tonne","holiday":false},{"iso":"2027-08-26","type":"Restmüll","holiday":false},{"iso":"2027-08-30","type":"Papiertonne","holiday":false},{"iso":"2027-09-02","type":"Restmüll","holiday":false},{"iso":"2027-09-02","type":"Biomüll","holiday":false},{"iso":"2027-09-08","type":"Gelbe Tonne","holiday":false},{"iso":"2027-09-09","type":"Restmüll","holiday":false},{"iso":"2027-09-16","type":"Restmüll","holiday":false},{"iso":"2027-09-16","type":"Biomüll","holiday":false},{"iso":"2027-09-22","type":"Gelbe Tonne","holiday":false},{"iso":"2027-09-23","type":"Restmüll","holiday":false},{"iso":"2027-09-27","type":"Papiertonne","holiday":false},{"iso":"2027-09-30","type":"Restmüll","holiday":false},{"iso":"2027-09-30","type":"Biomüll","holiday":false},{"iso":"2027-10-06","type":"Gelbe Tonne","holiday":false},{"iso":"2027-10-07","type":"Restmüll","holiday":false},{"iso":"2027-10-14","type":"Restmüll","holiday":false},{"iso":"2027-10-14","type":"Biomüll","holiday":false},{"iso":"2027-10-20","type":"Gelbe Tonne","holiday":false},{"iso":"2027-10-21","type":"Restmüll","holiday":false},{"iso":"2027-10-25","type":"Papiertonne","holiday":false},{"iso":"2027-10-28","type":"Restmüll","holiday":false},{"iso":"2027-10-28","type":"Biomüll","holiday":false},{"iso":"2027-11-04","type":"Gelbe Tonne","holiday":true},{"iso":"2027-11-05","type":"Restmüll","holiday":true},{"iso":"2027-11-11","type":"Restmüll","holiday":false},{"iso":"2027-11-11","type":"Biomüll","holiday":false},{"iso":"2027-11-17","type":"Gelbe Tonne","holiday":false},{"iso":"2027-11-18","type":"Restmüll","holiday":false},{"iso":"2027-11-22","type":"Papiertonne","holiday":false},{"iso":"2027-11-25","type":"Restmüll","holiday":false},{"iso":"2027-11-25","type":"Biomüll","holiday":false},{"iso":"2027-12-01","type":"Gelbe Tonne","holiday":false},{"iso":"2027-12-02","type":"Restmüll","holiday":false},{"iso":"2027-12-09","type":"Restmüll","holiday":false},{"iso":"2027-12-09","type":"Biomüll","holiday":false},{"iso":"2027-12-15","type":"Gelbe Tonne","holiday":false},{"iso":"2027-12-16","type":"Restmüll","holiday":false},{"iso":"2027-12-20","type":"Papiertonne","holiday":false},{"iso":"2027-12-23","type":"Restmüll","holiday":false},{"iso":"2027-12-23","type":"Biomüll","holiday":false},{"iso":"2027-12-29","type":"Gelbe Tonne","holiday":false},{"iso":"2027-12-30","type":"Restmüll","holiday":false}];
  function isManual(type) { return type === 'Gelbe Tonne' || type === 'Papiertonne'; }
  function resolveEvents(events, priorId, order, activeForDate) {
    let last = priorId;
    return events.map(event => {
      let id = null;
      if (isManual(event.type)) {
        const active = activeForDate(event.iso);
        if (active.length) {
          const i = order.indexOf(last);
          if (i < 0) id = active[0];
          else {
            for (let step=1;step<=order.length;step++) {
              const candidate=order[(i+step)%order.length];
              if(active.includes(candidate)){id=candidate;break;}
            }
            if(!id) id=active[0];
          }
          last=id;
        }
      }
      const entry={m:Number(event.iso.slice(5,7))-1,d:`${event.iso.slice(8,10)}.${event.iso.slice(5,7)}.`,type:event.type,pid:isManual(event.type)?(id || '__manual_unassigned__'):null};
      if(event.holiday) entry.f=true;
      return {entry,assignedId:id,iso:event.iso};
    });
  }
  function yearAt(now) {return Math.max(2026,now.getFullYear());}
  if(typeof document === 'undefined') {
    if(typeof module !== 'undefined') module.exports={OFFICIAL_EVENTS,resolveEvents,yearAt};
    return;
  }
  const PDF='zke-abfuhrtermine-2027.pdf';
  const originalData=getMuellData;
  const originalPlans=getResolvedPlans;
  let cacheKey='',cache=[];
  function hasImported2027(){return Array.isArray(muellDataByYear[2027]) && muellDataByYear[2027].length>0;}
  function resolvedOfficial() {
    const key=JSON.stringify([sortedParties(),muellDataByYear[2026]]);
    if(key===cacheKey) return cache;
    const savedYear=ACTIVE_YEAR;
    let priorId=null;
    try {
      ACTIVE_YEAR=2026;
      const previousData=originalData();
      const previousMap=originalPlans().muellMap;
      const previous=previousData.map((e,i)=>({e,i,iso:muellIso(e)})).filter(x=>x.e.pid).sort((a,b)=>a.iso.localeCompare(b.iso));
      for(let i=previous.length-1;i>=0;i--){const assigned=previousMap.get(`m${previous[i].i}`);if(assigned){priorId=assigned;break;}}
    } finally { ACTIVE_YEAR=savedYear; }
    const order=sortedParties().map(p=>p.id);
    cache=resolveEvents(OFFICIAL_EVENTS,priorId,order,iso=>activeIds(iso));
    cacheKey=key;
    return cache;
  }
  getMuellData=function(){
    if(ACTIVE_YEAR===2027 && !hasImported2027()) return resolvedOfficial().map(x=>({...x.entry}));
    return originalData();
  };
  getResolvedPlans=function(){
    const plans=originalPlans();
    if(ACTIVE_YEAR===2027 && !hasImported2027()) plans.muellMap=new Map(resolvedOfficial().map((x,i)=>[`m${i}`,x.assignedId]));
    return plans;
  };
  const oldAvailable=availableMuellYears;
  availableMuellYears=function(){return [...new Set([...oldAvailable(),2027])].sort((a,b)=>a-b);};
  const oldYearSelect=renderYearSelect;
  renderYearSelect=function(){
    oldYearSelect();
    const select=document.getElementById('yearSelect');if(!select)return;
    const years=new Set([...Array.from(select.options).map(o=>Number(o.value)),yearAt(new Date()),ACTIVE_YEAR,2027]);
    select.innerHTML=[...years].sort((a,b)=>a-b).map(y=>`<option value="${y}"${y===ACTIVE_YEAR?' selected':''}>${y}</option>`).join('');
  };
  function renderOfficialLink(){
    const panel=document.getElementById('panel-muellplan');if(!panel)return;
    let box=document.getElementById('zkeOfficial2027');
    if(!box){box=document.createElement('div');box.id='zkeOfficial2027';box.style.marginBottom='18px';const grid=document.getElementById('monthsGrid');panel.insertBefore(box,grid);}
    box.hidden=ACTIVE_YEAR!==2027;
    box.innerHTML=`<div class="notice notice-blue" style="display:block"><div style="font-weight:600;margin-bottom:8px">ZKE-Abfuhrkalender 2027 · Bliesweg 4 A</div><div style="margin-bottom:12px">Stand: 09.12.2026 · Änderungen durch die ZKE vorbehalten.${hasImported2027()?' Angezeigt wird euer individuell importierter Plan.':' 117 Abfuhrtermine einschließlich Feiertagsverschiebungen.'}</div><a class="btn btn-fill btn-sm" href="${PDF}" target="_blank" rel="noopener" style="text-decoration:none;min-height:44px">Offizielles ZKE-PDF öffnen</a> <a class="btn btn-fill btn-sm" href="${PDF}" download="ZKE-Abfuhrtermine-2027-Bliesweg-4A.pdf" style="text-decoration:none;min-height:44px">PDF herunterladen</a></div>`;
    const title=document.getElementById('planSecTitle');
    if(title){let link=document.getElementById('zkePlanLink');if(!link){link=document.createElement('a');link.id='zkePlanLink';link.className='btn btn-fill btn-sm';link.href=PDF;link.target='_blank';link.rel='noopener';link.textContent='Offizielles ZKE-PDF 2027';link.style.cssText='margin:0 0 16px;text-decoration:none;min-height:44px';title.insertAdjacentElement('afterend',link);}link.hidden=ACTIVE_YEAR!==2027;link.style.display=ACTIVE_YEAR===2027?'inline-flex':'none';}
  }
  const oldRender=renderAll;
  renderAll=function(){oldRender();renderOfficialLink();};
  let observedYear=yearAt(new Date());
  function checkYear(){
    const next=yearAt(new Date());
    if(next===observedYear)return;
    observedYear=next;ACTIVE_YEAR=next;renderAll();
  }
  ACTIVE_YEAR=observedYear;
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkYear();});
  window.addEventListener('pageshow',checkYear);
  window.addEventListener('focus',checkYear);
  setInterval(checkYear,15000);
  renderAll();
})();
