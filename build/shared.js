/* ============================================================
   SHARED UI PIECES (used by mobile + web)
   ============================================================ */
function isFav(type, id){ return (S.favs[type]||[]).includes(id); }
function favBtn(type, id, cls){ const on = isFav(type,id); return `<button class="fav-btn ${on?'on':''} ${cls||''}" data-a="fav" data-t="${type}" data-id="${id}" aria-label="Favourite">${ic('heart',17)}</button>`; }
ACT.fav = (el, e) => { e.stopPropagation(); const t=el.dataset.t, id=el.dataset.id; const arr=S.favs[t]; const i=arr.indexOf(id); if(i>=0){ arr.splice(i,1); toast('Removed from favourites'); } else { arr.push(id); toast('Saved to favourites'); } save(); el.classList.toggle('on', i<0); if(UI.mode==='mobile' && UI.m.route==='favourites') M_render(true); };

function mapSVG(){
  return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><rect width="400" height="200" fill="#ECE5D9"/>
  <g stroke="#FFFDFA" stroke-width="10" fill="none" stroke-linecap="round"><path d="M-10 120 H410"/><path d="M180 -10 V210"/><path d="M-10 40 L410 70"/><path d="M300 -10 L280 210"/></g>
  <g stroke="#FFFDFA" stroke-width="4" fill="none"><path d="M-10 165 H410"/><path d="M90 -10 V210"/><path d="M60 0 L130 200"/><path d="M230 -10 V210"/><path d="M350 -10 V210"/></g>
  <rect x="240" y="130" width="50" height="28" rx="4" fill="#DCE4D2"/><rect x="100" y="60" width="70" height="44" rx="4" fill="#DCE4D2"/><rect x="310" y="78" width="34" height="34" rx="4" fill="#E4DACB"/>
  <text x="196" y="114" font-size="9" fill="#8A7F74" font-family="Jost,sans-serif" letter-spacing="1">W MAIN ST</text><text x="186" y="30" font-size="9" fill="#8A7F74" font-family="Jost,sans-serif" transform="rotate(90 186 30)" letter-spacing="1">N CEDAR DR</text></svg>
  <div class="pinm">${ic('pin',34)}</div>`;
}
function hoursHTML(){ const t=TODAY.getDay(); const order=[1,2,3,4,5,6,0]; return `<div class="hours">${order.map(d=>{ const h=S.settings.hours[d]; return `<span class="${d===t?'today':''}">${DOW_L[d]}</span><span class="${d===t?'today':''}">${h?fmtTime(h[0])+' – '+fmtTime(h[1]):'Closed'}</span>`; }).join('')}</div>`; }
function openNow(){ const h=S.settings.hours[new Date().getDay()]; if(!h) return false; const n=new Date(); const m=n.getHours()*60+n.getMinutes(); return m>=toMin(h[0]) && m<toMin(h[1]); }

/* Calendar for booking (shared) */
function bookCal(d, key, opts){
  opts=opts||{};
  const base = d.calM ? parseISO(d.calM) : new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
  const y=base.getFullYear(), m=base.getMonth(); const first=new Date(y,m,1); const days=new Date(y,m+1,0).getDate();
  const dur = draftTotals(d).dur || 60; const st = d.stylist||'any';
  let cells = DOW.map(x=>`<div class="dw">${x[0]}</div>`).join('');
  for(let i=0;i<first.getDay();i++) cells+='<span></span>';
  const maxDate = iso(addDays(TODAY, 75));
  for(let dd=1; dd<=days; dd++){
    const ds = iso(new Date(y,m,dd)); const past = ds < TODAY_ISO || ds > maxDate; const closed = !salonHours(ds);
    let cls = ''; if(past||closed) cls='off'; else cls = dayHasAvail(st, ds, dur) ? 'av' : 'full';
    if(ds===TODAY_ISO) cls+=' today'; if(d.date===ds) cls+=' on';
    cells += `<button class="${cls}" data-a="bkDate" data-k="${key}" data-v="${ds}">${dd}</button>`;
  }
  const canPrev = new Date(y,m,1) > new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
  return `<div class="cal"><div class="cal-hd"><button class="icbtn ${canPrev?'':'dis'}" style="${canPrev?'':'opacity:.3;pointer-events:none'}" data-a="bkMonth" data-k="${key}" data-v="-1">${ic('chevL',18)}</button><b>${MON_L[m]} ${y}</b><button class="icbtn" data-a="bkMonth" data-k="${key}" data-v="1">${ic('chevR',18)}</button></div><div class="cal-g">${cells}</div><div class="cal-leg"><span><i style="background:var(--ok)"></i>Available</span><span><i style="background:#CFC5B8"></i>Fully booked</span><span><i style="background:var(--red)"></i>Today</span></div></div>`;
}
function slotGroups(d, key){
  if(!d.date) return `<div class="note">${ic('calendar',16)}<span>Choose a date to see available times.</span></div>`;
  const dur = draftTotals(d).dur || 60; const slots = slotsFor(d.stylist||'any', d.date, dur, d.resched);
  if(!slots.length || !slots.some(s=>s.ok)) return `<div class="empty" style="padding:24px"><div class="e-ic">${ic('calendar',26)}</div><h4>Fully booked</h4><p>No openings on this day. Try another date or choose “Any stylist”.</p></div>`;
  const grp = [['Morning',s=>toMin(s.t)<720,'☼'],['Afternoon',s=>toMin(s.t)>=720&&toMin(s.t)<1020],['Evening',s=>toMin(s.t)>=1020]];
  return grp.map(([n,f])=>{ const ss=slots.filter(f); if(!ss.length) return ''; return `<div class="slot-hd">${ic(n==='Morning'?'sparkle':n==='Afternoon'?'clock':'clock',14)} ${n} <span class="muted tiny" style="margin-left:auto">${ss.filter(s=>s.ok).length} open</span></div><div class="slots">${ss.map(s=>`<button class="slot ${s.ok?'':'taken'} ${d.time===s.t?'on':''}" data-a="bkTime" data-k="${key}" data-v="${s.t}">${fmtTime(s.t)}</button>`).join('')}</div>`; }).join('');
}
ACT.bkDate = el => { const d=draft(el.dataset.k); d.date=el.dataset.v; d.time=null; save(); rerender(); };
ACT.bkMonth = el => { const d=draft(el.dataset.k); const b = d.calM ? parseISO(d.calM) : new Date(TODAY.getFullYear(), TODAY.getMonth(),1); b.setMonth(b.getMonth()+Number(el.dataset.v)); d.calM = iso(new Date(b.getFullYear(), b.getMonth(), 1)); save(); rerender(); };
ACT.bkTime = el => { const d=draft(el.dataset.k); d.time=el.dataset.v; save(); rerender(); };
ACT.bkSvc = (el, e) => { const d=draft(el.dataset.k); const id=el.dataset.id; const i=d.services.indexOf(id); if(i>=0) d.services.splice(i,1); else d.services.push(id); if(d.stylist && d.stylist!=='any' && !eligibleStylists(d).some(s=>s.id===d.stylist)) d.stylist=null; d.time=null; save(); rerender(); };
ACT.bkSty = el => { const d=draft(el.dataset.k); d.stylist=el.dataset.id; d.time=null; save(); rerender(); };
INP.bkField = el => { const d=draft(el.dataset.k); d[el.name]=el.value; el.classList.remove('err'); save(); };
ACT.bkPromo = el => { const d=draft(el.dataset.k); const inp = el.parentElement.querySelector('input'); const p = applyPromo(d, inp.value); if(p){ save(); toast(`${p.code} applied — ${p.pct}% off`); rerender(); } else toast('That code isn\u2019t valid right now','err'); };
ACT.bkPromoRm = el => { const d=draft(el.dataset.k); d.promo=''; d.promoPct=0; save(); rerender(); };
function validateDetails(d, root){
  let ok=true; const req = {name:v=>v.trim().length>1, email:v=>/^\S+@\S+\.\S+$/.test(v), phone:v=>v.replace(/\D/g,'').length>=10};
  Object.keys(req).forEach(k=>{ const el=root.querySelector(`[name="${k}"]`); if(el && !req[k](d[k]||'')){ el.classList.add('err'); ok=false; } });
  if(!ok) toast('Please complete the highlighted fields','err'); return ok;
}
function summaryRows(d, key, editable){
  const t = draftTotals(d); const st = d.stylist && d.stylist!=='any' ? styById(d.stylist) : null;
  const ed = (n)=> editable ? `<span class="ed" data-a="${key==='w'?'wbGo':'mbGo'}" data-v="${n}">Edit</span>` : '';
  return `<div class="sum">
    <div class="sum-row"><div class="si">${ic('scissors',17)}</div><div style="flex:1"><small>SERVICES</small>${t.svcs.length?t.svcs.map(s=>`<div class="row" style="justify-content:space-between;gap:8px"><b>${s.name}</b><span class="small">${money(s.price)}</span></div>`).join(''):'<b class="muted">Not selected</b>'}</div>${ed(1)}</div>
    <div class="sum-row"><div class="si">${ic('user',17)}</div><div><small>STYLIST</small><b>${st?st.name:(d.stylist==='any'?'Any available stylist':'<span class="muted">Not selected</span>')}</b></div>${ed(2)}</div>
    <div class="sum-row"><div class="si">${ic('calendar',17)}</div><div><small>DATE & TIME</small><b>${d.date?fmtDate(d.date,true):'<span class="muted">Not selected</span>'}${d.time?' · '+fmtTime(d.time):''}</b>${t.dur?`<div class="tiny muted">Approx. ${fmtDur(t.dur)}</div>`:''}</div>${ed(3)}</div>
    ${d.step>=5||key==='w'&&d.name?`<div class="sum-row"><div class="si">${ic('msg',17)}</div><div><small>CONTACT</small><b>${esc(d.name||'')}</b><div class="tiny muted">${esc(d.email||'')} · ${esc(d.phone||'')}</div>${d.req?`<div class="tiny" style="margin-top:4px">“${esc(d.req)}”</div>`:''}</div>${ed(4)}</div>`:''}
    <div class="totals"><div><span class="muted">Subtotal</span><span>${money(t.sub)}</span></div>${t.disc?`<div style="color:var(--ok)"><span>Promo ${d.promo} (−${d.promoPct}%)</span><span>−${money(t.disc)}</span></div>`:''}<div class="grand"><span>Estimated total</span><span>${money(t.total)}</span></div><div class="tiny muted" style="margin-top:4px">Pay at the salon. Prices are illustrative; final price depends on length & density.</div></div>
  </div>`;
}
function promoBox(d, key){ return d.promo ? `<div class="note" style="background:var(--ok-soft);color:var(--ok);align-items:center">${ic('tag',16)}<span style="flex:1"><b>${d.promo}</b> applied · ${d.promoPct}% off</span><button class="link" data-a="bkPromoRm" data-k="${key}">Remove</button></div>` : `<div class="row" style="gap:8px"><input class="inp sm" placeholder="Promo code (try WINTER15)" style="flex:1;text-transform:uppercase"><button class="btn ghost sm" data-a="bkPromo" data-k="${key}">Apply</button></div>`; }

/* Lightbox (gallery) */
function openLightbox(list, idx, host){
  const g = list[idx]; if(!g) return; const fixed = !host;
  const el = document.createElement('div'); el.className='lightbox'+(fixed?' fixed':''); el.id='lightbox';
  el.innerHTML = `<div class="lb-top"><span class="tiny" style="letter-spacing:.16em;opacity:.7">${idx+1} / ${list.length} · ${esc(g.cat).toUpperCase()}</span><button class="icbtn" style="color:#fff" data-a="lbClose">${ic('x',22)}</button></div>
  <div class="lb-img">${pic(g.img,'')}<button class="lb-nav" style="left:14px" data-a="lbNav" data-v="-1">${ic('chevL',20)}</button><button class="lb-nav" style="right:14px" data-a="lbNav" data-v="1">${ic('chevR',20)}</button></div>
  <div class="lb-bot"><h3>${esc(g.title)}</h3><p>${esc(g.desc||'')} ${g.stylist?'· by '+styById(g.stylist).name:''}</p><div class="row"><button class="btn red" style="flex:1" data-a="similarLook" data-id="${g.id}">${ic('sparkle',16)} Book a similar look</button><button class="icbtn" style="background:rgba(255,255,255,.12);color:${isFav('looks',g.id)?'var(--red)':'#fff'}" data-a="lbFav" data-id="${g.id}">${ic('heart',20)}</button></div></div>`;
  const old=document.getElementById('lightbox'); if(old) old.remove();
  (host||document.body).appendChild(el); window.__lb = {list, idx, host};
}
ACT.lbClose = () => { const l=document.getElementById('lightbox'); if(l) l.remove(); };
ACT.lbNav = el => { const s=window.__lb; const n=(s.idx+Number(el.dataset.v)+s.list.length)%s.list.length; openLightbox(s.list, n, s.host); };
ACT.lbFav = el => { const id=el.dataset.id; const a=S.favs.looks; const i=a.indexOf(id); if(i>=0) a.splice(i,1); else a.push(id); save(); el.style.color = i<0?'var(--red)':'#fff'; toast(i<0?'Look saved':'Look removed'); };
ACT.similarLook = el => { const g=S.gallery.find(x=>x.id===el.dataset.id); ACT.lbClose(); const k = UI.mode==='web'?'w':'m'; S.drafts[k]=newDraft(); const d=S.drafts[k]; if(g.service) d.services=[g.service]; if(g.stylist) d.stylist=g.stylist; d.step = 3; save(); if(UI.mode==='web') W_go('book'); else M_go('book'); toast('Service & stylist pre-selected'); };

/* Before/After slider */
function baSlider(imgKey, h){ return `<div class="ba" style="${h?'height:'+h+'px':''}"><div class="after">${pic(imgKey)}</div><div class="before">${pic(imgKey)}</div><div class="handle">${ic('sliders',16)}</div><span class="lbl" style="left:12px">Before</span><span class="lbl" style="right:12px">After</span><input type="range" min="0" max="100" value="50" data-in="ba" aria-label="Compare before and after"></div>`; }
INP.ba = el => { const v=el.value; const w=el.parentElement; w.querySelector('.before').style.clipPath=`inset(0 ${100-v}% 0 0)`; w.querySelector('.handle').style.left=v+'%'; };

/* Review form (shared) */
function reviewForm(){ return `<div class="field"><label>Your rating</label><div class="row" id="rv-stars" style="gap:4px">${[1,2,3,4,5].map(i=>`<button data-a="rvStar" data-v="${i}" style="color:var(--gold)"><svg width="30" height="30" viewBox="0 0 24 24" class="st ${i<=5?'on':''}">${ICONS.star}</svg></button>`).join('')}</div></div>
  <div class="field"><label>Service</label><select class="inp" id="rv-svc">${S.services.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')}</select></div>
  <div class="field"><label>Stylist</label><select class="inp" id="rv-sty">${S.stylists.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')}</select></div>
  <div class="field"><label>Your review</label><textarea class="inp" id="rv-text" placeholder="Tell us about your visit…"></textarea></div>
  <div class="note">${ic('info',16)}<span>Reviews are moderated by the salon before appearing publicly (demo).</span></div>`; }
window.__rv = 5;
ACT.rvStar = el => { window.__rv=Number(el.dataset.v); document.querySelectorAll('#rv-stars .st').forEach((s,i)=>s.classList.toggle('on', i<window.__rv)); };
ACT.rvSubmit = () => { const t=document.getElementById('rv-text'); if(!t.value.trim()){ t.classList.add('err'); toast('Please write a few words','err'); return; } S.reviews.unshift({id:uid('r'), name:S.user.first+' '+S.user.name.split(' ')[1][0]+'.', rating:window.__rv, text:t.value.trim(), service:document.getElementById('rv-svc').value, stylist:document.getElementById('rv-sty').value, date:TODAY_ISO, status:'pending'}); logActivity(`New ${window.__rv}★ review from ${S.user.first} awaiting moderation`,'star'); S.user.points+=50; save(); closeModal(); toast('Thank you! Review sent for moderation (+50 pts)'); rerender(); };

function avgRating(){ const p=S.reviews.filter(r=>r.status==='published'); return p.length ? (p.reduce((a,r)=>a+r.rating,0)/p.length) : 0; }
function cartCount(){ return S.cart.reduce((a,c)=>a+c.q,0); }
function cartTotal(){ return S.cart.reduce((a,c)=>a+c.q*(prodById(c.id)||{price:0}).price,0); }
ACT.addCart = (el, e) => { if(e) e.stopPropagation(); const id=el.dataset.id; const p=prodById(id); if(!p.stock){ toast('Out of stock — we\u2019ll notify you','err'); return; } const c=S.cart.find(x=>x.id===id); if(c) c.q++; else S.cart.push({id,q:1}); save(); toast(`${p.name} added to bag`); rerender(); };
ACT.cartQty = el => { const c=S.cart.find(x=>x.id===el.dataset.id); c.q+=Number(el.dataset.v); if(c.q<=0) S.cart=S.cart.filter(x=>x!==c); save(); rerender(); };
function placeOrder(){ const tot=cartTotal(); const ref='ORD-'+(5000+Math.floor(Math.random()*4999)); S.cart.forEach(c=>{ const p=prodById(c.id); p.stock=Math.max(0,p.stock-c.q); }); S.orders.unshift({ref, items:[...S.cart], total:tot, date:TODAY_ISO}); S.payments.unshift({id:uid('t'), apptId:null, customer:S.user.name, amount:tot, type:'Retail', method:'Visa •• 4242', status:'Completed', date:TODAY_ISO}); logActivity(`Retail order ${ref} — ${money(tot,1)} (pick up in salon)`,'bag'); pushNotif('booking','Order reserved',`${ref} is ready for pickup at your next visit.`,'products'); S.user.points+=Math.round(tot); S.cart=[]; save(); return ref; }

const REWARDS = [
  {id:'rw1', name:'Complimentary Deep Conditioning', pts:500, icon:'drop'},
  {id:'rw2', name:'$20 off any colour service', pts:800, icon:'tag'},
  {id:'rw3', name:'Free Blowout & Style', pts:1100, icon:'wand'},
  {id:'rw4', name:'Full-size product of your choice', pts:1500, icon:'bag'},
];
function tierOf(p){ return p>=1500?['Gold',3000]:p>=600?['Rosé',1500]:['Ivory',600]; }
