/* ============================================================
   IMAGE OF ALLEN — CORE: state, data, icons, helpers, booking engine
   ============================================================ */
const IMG = window.__IMG || {};
function img(k){ return IMG[k] || ('img/' + k + (k.startsWith('logo')||k==='mark' ? '.png':'.jpg')); }
const LOGO = { dark: IMG['logo-dark'] || 'assets/logo-dark.png', light: IMG['logo-light'] || 'assets/logo-light.png', mark: IMG['mark'] || 'assets/mark.png' };
function pic(k, cls, alt, extra){ return `<img class="pic ${cls||''}" src="${k && k.startsWith('data:') ? k : img(k)}" alt="${esc(alt||'')}" loading="lazy" onerror="this.classList.add('fail');this.removeAttribute('src')" ${extra||''}>`; }

/* ---------- Icons ---------- */
const ICONS = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
  calendar:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
  heart:'<path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.6 4.5 7.1 4.5c2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.5 0 5.7 3.5 4.4 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.8.8 3 2.6 3.5 5.2"/>',
  bell:'<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  chevR:'<path d="m9 5 7 7-7 7"/>', chevL:'<path d="m15 5-7 7 7 7"/>', chevD:'<path d="m5 9 7 7 7-7"/>', chevU:'<path d="m5 15 7-7 7 7"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>', check:'<path d="m5 12.5 4.5 4.5L19 7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  phone:'<path d="M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 5.6 5.6l1.4-2.3 4.5 1.8V18a2 2 0 0 1-2 2A16 16 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  bag:'<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3.5 8 4.2C6 4.8 7 8 12 8zM12 8s1.5-4.5 4-3.8C18 4.8 17 8 12 8z"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="m3.5 18 5-5 4 4 3-3 5 5"/>',
  sparkle:'<path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"/><path d="M19 15c.3 1.8 1 2.6 2.8 2.8-1.8.3-2.5 1-2.8 2.8-.3-1.8-1-2.5-2.8-2.8 1.8-.2 2.5-1 2.8-2.8z"/>',
  sliders:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  chart:'<path d="M4 20V11M10 20V5M16 20v-6M2 20h20"/>',
  card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.8M6.1 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.7 0 3.2-.5 4.5-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  lock:'<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  arrowR:'<path d="M5 12h14M13 6l6 6-6 6"/>', arrowL:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>', download:'<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
  msg:'<path d="M4 5h16v11H9l-5 4z"/>',
  drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  crown:'<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
  box:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
  dollar:'<path d="M12 3v18M16.5 7.5c0-1.9-2-3-4.5-3s-4.5 1.2-4.5 3.2c0 4.6 9 2.4 9 7 0 2-2 3.3-4.5 3.3s-4.5-1.2-4.5-3"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  grip:'<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>',
  insta:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8"/>',
  refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  shield:'<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/>',
  mobile:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  monitor:'<rect x="2.5" y="4" width="19" height="12.5" rx="2"/><path d="M8.5 20.5h7M12 16.5v4"/>',
  layout:'<rect x="3" y="3.5" width="18" height="17" rx="2.5"/><path d="M9 3.5v17M9 9.5h12"/>',
  share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
  filter:'<path d="M3 5h18l-7 8.5V20l-4-2v-4.5z"/>',
  send:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
  cake:'<path d="M4 21v-8h16v8M4 16c2 1.5 4 1.5 5.3 0 1.4 1.5 4 1.5 5.4 0 1.3 1.5 3.3 1.5 5.3 0M12 13V9M12 6.5c-1 0-1.5-.8-1.5-1.5S12 3 12 3s1.5 1.3 1.5 2-.5 1.5-1.5 1.5z"/>',
  wand:'<path d="m4 20 11-11M14 4v3M19 9h-3M17.5 5.5l-2 2M6 4l.6 1.4L8 6l-1.4.6L6 8l-.6-1.4L4 6l1.4-.6zM19 15l.6 1.4L21 17l-1.4.6L19 19l-.6-1.4L17 17l1.4-.6z"/>',
  ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  dots:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
};
function ic(n, s, cls){ s = s || 20; return `<svg class="ic ${cls||''}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`; }
function stars(r, s){ s=s||13; let h=''; for(let i=1;i<=5;i++) h+=`<svg class="st ${i<=Math.round(r)?'on':''}" width="${s}" height="${s}" viewBox="0 0 24 24">${ICONS.star}</svg>`; return `<span class="stars">${h}</span>`; }

/* ---------- Utils ---------- */
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function uid(p){ return (p||'id') + Math.random().toString(36).slice(2,8); }
function money(n, dec){ return '$' + Number(n||0).toLocaleString('en-US',{minimumFractionDigits:dec?2:0, maximumFractionDigits:dec?2:0}); }
function pad(n){ return String(n).padStart(2,'0'); }
function iso(d){ return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
function parseISO(s){ const [y,m,d]=s.split('-').map(Number); return new Date(y,m-1,d); }
function addDays(d,n){ const x=new Date(d); x.setDate(x.getDate()+n); return x; }
const TODAY = new Date(); TODAY.setHours(0,0,0,0);
const TODAY_ISO = iso(TODAY);
const DOW = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const DOW_L = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MON_L = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function fmtDate(s, long){ const d=parseISO(s); return long ? `${DOW_L[d.getDay()]}, ${MON_L[d.getMonth()]} ${d.getDate()}` : `${DOW[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`; }
function fmtShort(s){ const d=parseISO(s); return `${MON[d.getMonth()]} ${d.getDate()}`; }
function fmtTime(t){ if(!t) return ''; let [h,m]=t.split(':').map(Number); const ap=h>=12?'PM':'AM'; h=h%12||12; return `${h}:${pad(m)} ${ap}`; }
function toMin(t){ const [h,m]=t.split(':').map(Number); return h*60+m; }
function fromMin(n){ return pad(Math.floor(n/60))+':'+pad(n%60); }
function fmtDur(m){ const h=Math.floor(m/60), r=m%60; return h ? (h+'h'+(r?' '+r+'m':'')) : r+'m'; }
function relDay(s){ const diff=Math.round((parseISO(s)-TODAY)/864e5); if(diff===0) return 'Today'; if(diff===1) return 'Tomorrow'; if(diff===-1) return 'Yesterday'; return fmtDate(s); }
function hash(str){ let h=2166136261; for(let i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,16777619);} return (h>>>0); }
function rng(seed){ let s=seed>>>0; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
function initials(n){ return String(n||'?').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase(); }
function timeAgo(ts){ const s=(Date.now()-ts)/1000; if(s<60) return 'Just now'; if(s<3600) return Math.floor(s/60)+'m ago'; if(s<86400) return Math.floor(s/3600)+'h ago'; return Math.floor(s/86400)+'d ago'; }

/* ---------- Seed data ---------- */
const SALON = { name:'Image of Allen Hair Salon', owner:'Melanie Tawater', address:'403 W Main St', city:'Allen, Texas 75013', phone:'(972) 678-2677', email:'imagenationsalons@gmail.com', web:'imageofallen.com', ig1:'@image.of.allen', ig2:'@melanietawater' };
const CATS = [
  {id:'cut', name:'Haircuts', icon:'scissors'}, {id:'color', name:'Hair Colour', icon:'drop'}, {id:'highlights', name:'Highlights', icon:'sparkle'},
  {id:'balayage', name:'Balayage', icon:'wand'}, {id:'correction', name:'Colour Correction', icon:'refresh'}, {id:'extensions', name:'Extensions', icon:'sparkle'},
  {id:'treatment', name:'Treatments', icon:'drop'}, {id:'styling', name:'Styling & Blowouts', icon:'wand'}, {id:'brazilian', name:'Brazilian Blowout', icon:'sparkle'}, {id:'brows', name:'Eyebrows', icon:'eye'}
];
function seedServices(){ return [
  {id:'s1', name:'Precision Haircut & Style', cat:'cut', price:65, dur:60, img:'cut3', featured:true, desc:'A tailored cut shaped to your hair type, finished with a polished blow-dry.', long:'Every cut begins with a consultation about your texture, routine and goals. Whether your hair is fine, coarse, curly or straight, we cut to enhance natural movement — layers for body, length for weight, and a finish that is easy to recreate at home.', stylists:['st1','st2','st3','st4']},
  {id:'s2', name:"Men's Cut", cat:'cut', price:35, dur:30, img:'cut4', desc:'Clean, modern cut with neckline detail and styling advice.', long:'A sharp, considered cut with clipper and scissor work, neckline clean-up and a quick product recommendation to keep it looking fresh between visits.', stylists:['st2','st3']},
  {id:'s3', name:'Single-Process Colour', cat:'color', price:95, dur:90, img:'color4', featured:true, desc:'Rich, even all-over colour or root touch-up with a glossy finish.', long:'Root-to-tip or regrowth colour mixed to your exact tone. Includes a bond-protecting additive and a gloss rinse for lasting shine.', stylists:['st1','st2','st4']},
  {id:'s4', name:'Full Highlights', cat:'highlights', price:160, dur:150, img:'sty3', featured:true, desc:'Foiled brightness placed throughout for multi-dimensional colour.', long:'Fine to bold foils woven through the whole head, toned to your preferred shade of blonde — honey, beige, champagne or icy. Includes toner and blow-dry.', stylists:['st1','st4']},
  {id:'s5', name:'Partial Highlights', cat:'highlights', price:115, dur:105, img:'color1', desc:'Face-framing and crown brightness — perfect for maintenance.', long:'Strategic foils around the face and part line to refresh brightness between full appointments.', stylists:['st1','st2','st4']},
  {id:'s6', name:'Signature Balayage', cat:'balayage', price:195, dur:180, img:'blow4', featured:true, desc:'Hand-painted, sun-kissed dimension with a soft, lived-in grow-out.', long:'Freehand painting creates seamless dimension that grows out beautifully — fewer appointments, more glow. Includes toner, bond treatment and a styled finish. Price varies by length and density.', stylists:['st1','st2']},
  {id:'s7', name:'Colour Correction', cat:'correction', price:250, dur:240, img:'color2', desc:'Expert repair of banding, brassiness or box-dye build-up.', long:'Melanie has spent 30+ years correcting colour. Begins with a complimentary consultation and strand test; pricing is confirmed in person as every correction is unique.', stylists:['st1']},
  {id:'s8', name:'Hair Extensions', cat:'extensions', price:450, dur:180, img:'blonde2', desc:'Seamless length and volume, colour-matched and blended.', long:'Tape-in or hand-tied extensions matched to your shade, cut and blended for an undetectable result. Consultation required; price depends on method and quantity.', stylists:['st1','st3']},
  {id:'s9', name:'Deep Conditioning Ritual', cat:'treatment', price:35, dur:30, img:'blow5', desc:'Intensive moisture and repair mask with a scalp massage.', long:'A restorative mask chosen for your hair concern — hydration, repair or smoothing — processed under heat, with a relaxing scalp massage.', stylists:['st1','st2','st3','st4']},
  {id:'s10', name:'Blowout & Style', cat:'styling', price:45, dur:45, img:'blow2', featured:true, desc:'Smooth, bouncy, glossy — a fresh wash and professional blow-dry.', long:'Wash, conditioning treatment and a round-brush blow-dry — sleek, voluminous or with soft bends. Perfect for events or just because.', stylists:['st2','st3','st4']},
  {id:'s11', name:'Custom Styling & Updo', cat:'styling', price:85, dur:60, img:'blonde3', desc:'Event and bridal styling — waves, curls, chignons and updos.', long:'From soft Hollywood waves to structured updos for weddings and special occasions. Bring your inspiration photos.', stylists:['st1','st3']},
  {id:'s12', name:'Brazilian Blowout', cat:'brazilian', price:275, dur:150, img:'blow2', desc:'Frizz-free, smooth, shiny hair for up to 12 weeks.', long:'The professional smoothing treatment that eliminates frizz and cuts styling time in half, while keeping natural movement. Includes after-care guidance.', stylists:['st1','st2']},
  {id:'s13', name:'Eyebrow Waxing', cat:'brows', price:18, dur:15, img:'blonde5', desc:'Clean, natural brow shaping to frame your face.', long:'Precise brow shaping with gentle wax and a soothing finish.', stylists:['st2','st3','st4']},
].map(s=>Object.assign({published:true, featured:false}, s)); }

function seedStylists(){ return [
  {id:'st1', name:'Melanie Tawater', role:'Owner · Hairdresser & Colourist', img:'sty1', sample:false, owner:true, rating:4.9, reviews:128, years:'30+',
   bio:'Melanie is the owner of Image of Allen Hair Salon in downtown Allen. With over 30 years as a hair stylist and salon owner/operator, she specialises in colour, highlighting, balayage and colour correction for clients from Allen, Plano, McKinney and beyond.',
   specs:['Colour Correction','Balayage','Highlights','Extensions'], commission:0, hours:{2:[11,19],3:[11,19],4:[11,19],5:[11,19],6:[9,17]}, active:true, gallery:['blow4','color1','blonde1','color2','blonde4','sty3']},
  {id:'st2', name:'Brittney Bailey', role:'Hairdresser · Stylist', img:'bal3', sample:false, rating:4.8, reviews:74, years:'',
   bio:'Brittney is a professional hairdresser whose salon suite inside Image of Allen is called Hair by Brittney. (Extended biography to be supplied by Brittney.)',
   specs:['Cuts','Blowouts','Colour','Brazilian Blowout'], commission:40, hours:{1:[11,19],2:[11,19],3:[11,19],4:[11,19],5:[11,19]}, active:true, gallery:['blow2','cut3','blow5','color4']},
  {id:'st3', name:'Ava Reyes', role:'Stylist · Sample profile', img:'bal6', sample:true, rating:4.7, reviews:41,
   bio:'Sample stylist profile for prototype demonstration. Replace with a real team member\u2019s details.',
   specs:['Bridal & Updos','Extensions','Blowouts'], commission:45, hours:{3:[11,19],4:[11,19],5:[11,19],6:[9,17]}, active:true, gallery:['blonde3','blonde5','blow5']},
  {id:'st4', name:'Claire Donovan', role:'Colourist · Sample profile', img:'bal8', sample:true, rating:4.8, reviews:36,
   bio:'Sample colourist profile for prototype demonstration. Replace with a real team member\u2019s details.',
   specs:['Blonding','Highlights','Glossing'], commission:45, hours:{1:[11,19],2:[11,19],4:[11,19],6:[9,17]}, active:true, gallery:['color1','blonde2','color3']},
]; }

function seedProducts(){ return [
  {id:'p1', name:'Bond Repair Shampoo', cat:'Shampoo', price:32, stock:24, img:'prod4', desc:'Sulfate-free cleanse that rebuilds broken bonds in colour-treated hair.'},
  {id:'p2', name:'Silk Hydration Conditioner', cat:'Conditioner', price:34, stock:18, img:'prod2', desc:'Weightless slip and moisture for soft, detangled lengths.'},
  {id:'p3', name:'Blonde Toning Mask', cat:'Treatment', price:38, stock:6, img:'prod1', desc:'Violet-pigmented mask to neutralise brass and boost brightness.'},
  {id:'p4', name:'Thermal Shield Spray', cat:'Styling', price:29, stock:31, img:'prod5', desc:'Heat protection to 450°F with a humidity-resistant finish.'},
  {id:'p5', name:'Gloss Finishing Oil', cat:'Styling', price:42, stock:0, img:'prod6', desc:'Argan & camellia oil for mirror shine without grease.'},
  {id:'p6', name:'Salon Essentials Kit', cat:'Kits', price:89, stock:9, img:'prod3', desc:'Shampoo, conditioner and treatment trio — curated for colour care.'},
].map(p=>Object.assign({published:true}, p)); }

function seedGallery(){ return [
  {id:'g1', title:'Honey Balayage Melt', cat:'Balayage', img:'blow4', ba:true, featured:true, stylist:'st1', service:'s6', desc:'Soft, hand-painted honey ribbons on a rich brunette base.'},
  {id:'g2', title:'Lived-in Blonde', cat:'Highlights', img:'color1', ba:true, featured:true, stylist:'st1', service:'s4', desc:'Dimensional foils with a smudged root for an easy grow-out.'},
  {id:'g3', title:'Golden Waves', cat:'Styling', img:'blonde1', stylist:'st3', service:'s11', desc:'Bouncy, voluminous waves for an evening event.'},
  {id:'g4', title:'Glass Brunette', cat:'Colour', img:'color4', ba:true, stylist:'st2', service:'s3', desc:'Deep, glossy all-over colour with chocolate warmth.'},
  {id:'g5', title:'Champagne Blonde', cat:'Highlights', img:'blonde4', stylist:'st4', service:'s4', desc:'Bright champagne blonde with soft face-framing.'},
  {id:'g6', title:'Sleek Blowout', cat:'Styling', img:'blow2', stylist:'st2', service:'s10', desc:'Smooth, cool-toned brunette blowout with movement.'},
  {id:'g7', title:'Correction to Bronde', cat:'Colour Correction', img:'color2', ba:true, featured:true, stylist:'st1', service:'s7', desc:'Banding removed and blended into a seamless bronde.'},
  {id:'g8', title:'Precision Bob', cat:'Haircuts', img:'bal2', stylist:'st2', service:'s1', desc:'A crisp, glossy bob with a softly bevelled edge.'},
  {id:'g9', title:'Butter Blonde Curls', cat:'Balayage', img:'blonde5', stylist:'st1', service:'s6', desc:'Creamy blonde balayage set in brushed-out curls.'},
  {id:'g10', title:'Long Layers', cat:'Haircuts', img:'blow5', stylist:'st3', service:'s1', desc:'Long, flowing layers with soft curtain bangs.'},
  {id:'g11', title:'Foil Placement', cat:'Highlights', img:'sty3', stylist:'st4', service:'s5', desc:'Behind the chair: precise foil placement.'},
  {id:'g12', title:'Sun-kissed Dimension', cat:'Balayage', img:'blonde2', ba:true, stylist:'st1', service:'s6', desc:'Warm, beachy brightness through the mid-lengths.'},
].map(g=>Object.assign({published:true, featured:false, ba:false}, g)); }

const CUSTOMER_NAMES = ['Jessica Morales','Lauren Whitfield','Ashley Nguyen','Megan Carter','Rachel Kim','Olivia Brooks','Hannah Patel','Emily Sanders','Natalie Price','Brooke Jensen','Kayla Robinson','Amanda Foster','Taylor Reed','Courtney Hayes','Danielle Ortiz','Madison Grant','Stephanie Lowe','Allison Shaw','Kristen Doyle','Samantha Wolfe','Victoria Lane','Caroline Park','Morgan Ellis','Paige Turner'];

function seedAll(){
  const r = rng(20261222);
  const services = seedServices(), stylists = seedStylists();
  const customers = [{id:'me', name:'Sarah Mitchell', email:'sarah.mitchell@email.com', phone:'(469) 555-0142', since:'2023-03-14', notes:[{t:'Prefers cool-toned blonde. Sensitive scalp — use gentle lightener.', by:'Melanie', d:'2025-09-02'}], pref:'st1', favSvc:['s6','s10'], tags:['VIP','Colour client']}];
  CUSTOMER_NAMES.forEach((n,i)=>{ const first=n.split(' ')[0].toLowerCase(), last=n.split(' ')[1].toLowerCase(); customers.push({id:'c'+(i+1), name:n, email:`${first}.${last}@email.com`, phone:`(${['214','469','972'][i%3]}) 555-0${pad(10+i*3)}`, since:`${2019+Math.floor(r()*7)}-${pad(1+Math.floor(r()*12))}-${pad(1+Math.floor(r()*27))}`, notes:[], pref:stylists[Math.floor(r()*4)].id, favSvc:[services[Math.floor(r()*13)].id], tags: i%5===0?['VIP']:[]}); });
  const appts = [];
  const times = ['11:00','11:30','12:00','13:00','13:30','14:00','15:00','15:30','16:00','17:00','09:30','10:00'];
  for(let dd=-120; dd<=21; dd++){
    const d = addDays(TODAY, dd); const dow=d.getDay(); if(dow===0) continue;
    const n = dd<0 ? (r()<0.75?2+Math.floor(r()*3):1) : (dd<=7?2+Math.floor(r()*3):Math.floor(r()*3));
    for(let k=0;k<n;k++){
      const st = stylists[Math.floor(r()*4)]; if(!st.hours[dow]) continue;
      const svcPool = services.filter(s=>s.stylists.includes(st.id)); const sv = svcPool[Math.floor(r()*svcPool.length)];
      let t = times[Math.floor(r()*times.length)]; const [h0,h1]=st.hours[dow]; if(toMin(t)<h0*60) t=fromMin(h0*60); if(toMin(t)+sv.dur>h1*60) continue;
      if(appts.some(a=>a.date===iso(d)&&a.stylist===st.id&&Math.abs(toMin(a.time)-toMin(t))<90)) continue;
      const c = customers[1+Math.floor(r()*(customers.length-1))];
      let status = dd<0 ? (r()<0.08?'cancelled':(r()<0.04?'noshow':'completed')) : (dd===0 ? 'confirmed' : (r()<0.25?'pending':'confirmed'));
      const pay = status==='completed' ? 'paid' : status==='cancelled' ? (r()<0.5?'refunded':'unpaid') : (r()<0.4?'deposit':'unpaid');
      appts.push({id:uid('a'), ref:'IOA-'+(10000+appts.length*7+Math.floor(r()*6)), customerId:c.id, customer:c.name, email:c.email, phone:c.phone, services:[sv.id], stylist:st.id, date:iso(d), time:t, dur:sv.dur, total:sv.price + (r()<0.3?20:0), status, pay, notes:'', source:['app','web','admin','phone'][Math.floor(r()*4)], created: Date.now()-(Math.abs(dd)+3)*864e5});
    }
  }
  // Sarah's own appointments
  const nextSat = (()=>{ let d=addDays(TODAY,3); while(d.getDay()!==6 && d.getDay()!==4) d=addDays(d,1); return d; })();
  const mine = [
    {date:iso(nextSat), time:nextSat.getDay()===6?'10:00':'14:00', services:['s6','s9'], stylist:'st1', status:'confirmed', pay:'deposit', total:230},
    {date:iso(addDays(TODAY,-34)), time:'13:00', services:['s10'], stylist:'st2', status:'completed', pay:'paid', total:45},
    {date:iso(addDays(TODAY,-75)), time:'11:30', services:['s5','s1'], stylist:'st1', status:'completed', pay:'paid', total:180},
    {date:iso(addDays(TODAY,-118)), time:'15:00', services:['s9'], stylist:'st2', status:'cancelled', pay:'refunded', total:35},
  ];
  mine.forEach((m,i)=>appts.push(Object.assign({id:uid('a'), ref:'IOA-'+(20410+i*13), customerId:'me', customer:'Sarah Mitchell', email:'sarah.mitchell@email.com', phone:'(469) 555-0142', dur:m.services.reduce((a,id)=>a+services.find(s=>s.id===id).dur,0), notes:i===0?'Would love a slightly cooler tone this time.':'', source:'app', created:Date.now()-(i+2)*864e5*6}, m)));
  appts.sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
  // aggregate customers
  customers.forEach(c=>{ const mineA = appts.filter(a=>a.customerId===c.id && a.status==='completed'); c.visits = mineA.length + (c.id==='me'?9:Math.floor(r()*8)); c.spent = mineA.reduce((s,a)=>s+a.total,0) + (c.id==='me'?1240:Math.floor(r()*900)); });
  const payments = [];
  appts.forEach(a=>{ if(a.pay==='paid') payments.push({id:uid('t'), apptId:a.id, customer:a.customer, amount:a.total, type:'Payment', method:['Visa •• 4242','Cash','Apple Pay','Mastercard •• 8812'][hash(a.id)%4], status:'Completed', date:a.date});
    else if(a.pay==='deposit') payments.push({id:uid('t'), apptId:a.id, customer:a.customer, amount:Math.round(a.total*0.25), type:'Deposit', method:'Visa •• 4242', status:'Completed', date:iso(new Date(a.created))});
    else if(a.pay==='refunded') payments.push({id:uid('t'), apptId:a.id, customer:a.customer, amount:Math.round(a.total*0.25), type:'Refund', method:'Visa •• 4242', status:'Refunded', date:a.date}); });
  return {
    v:3, services, stylists, customers, appts, payments,
    products: seedProducts(), gallery: seedGallery(),
    galleryCats:['Balayage','Highlights','Colour','Colour Correction','Haircuts','Styling'],
    promos:[
      {id:'pr1', name:'Winter Gloss Edit', code:'WINTER15', pct:15, start:iso(addDays(TODAY,-10)), end:iso(addDays(TODAY,40)), services:['s3','s6','s4'], status:'active', desc:'15% off colour & balayage this season.', img:'blow4'},
      {id:'pr2', name:'First Visit Welcome', code:'HELLO20', pct:20, start:iso(addDays(TODAY,-90)), end:iso(addDays(TODAY,180)), services:[], status:'active', desc:'20% off your first appointment with any stylist.', img:'interior3'},
      {id:'pr3', name:'Blowout Wednesdays', code:'WEDBLOW', pct:10, start:iso(addDays(TODAY,-30)), end:iso(addDays(TODAY,60)), services:['s10'], status:'active', desc:'10% off blowouts every Wednesday.', img:'blow2'},
      {id:'pr4', name:'Holiday Gift Set', code:'GIFT10', pct:10, start:iso(addDays(TODAY,-40)), end:iso(addDays(TODAY,-2)), services:[], status:'expired', desc:'10% off retail gift kits.', img:'prod3'},
    ],
    reviews:[
      {id:'r1', name:'Jessica M.', rating:5, text:'Melanie fixed a colour disaster from another salon and I finally love my hair again. Patient, honest and incredibly skilled.', service:'s7', stylist:'st1', date:iso(addDays(TODAY,-6)), status:'published'},
      {id:'r2', name:'Lauren W.', rating:5, text:'My balayage grew out so beautifully — I went four months between visits and it still looked intentional.', service:'s6', stylist:'st1', date:iso(addDays(TODAY,-14)), status:'published'},
      {id:'r3', name:'Ashley N.', rating:5, text:'Brittney gave me the best blowout I\u2019ve had in years. The salon is calm, friendly and so easy to get to downtown.', service:'s10', stylist:'st2', date:iso(addDays(TODAY,-20)), status:'published'},
      {id:'r4', name:'Megan C.', rating:4, text:'Lovely cut and great conversation. Running ten minutes behind, but worth it.', service:'s1', stylist:'st2', date:iso(addDays(TODAY,-31)), status:'published'},
      {id:'r5', name:'Rachel K.', rating:5, text:'Brazilian Blowout changed my mornings. Zero frizz even in Texas humidity.', service:'s12', stylist:'st1', date:iso(addDays(TODAY,-44)), status:'published'},
      {id:'r6', name:'Hannah P.', rating:3, text:'Colour came out a touch warmer than I hoped — they offered a free toner refresh which was appreciated.', service:'s3', stylist:'st4', date:iso(addDays(TODAY,-2)), status:'pending'},
    ],
    notifs:[
      {id:'n1', type:'reminder', title:'Appointment reminder', body:`Your Signature Balayage with Melanie is ${relDay(iso(nextSat)).toLowerCase()==='tomorrow'?'tomorrow':'on '+fmtDate(iso(nextSat))}.`, ts:Date.now()-36e5*3, read:false, link:'bookings'},
      {id:'n2', type:'offer', title:'Winter Gloss Edit is here', body:'Take 15% off colour and balayage with code WINTER15.', ts:Date.now()-36e5*26, read:false, link:'rewards'},
      {id:'n3', type:'loyalty', title:'You earned 180 points', body:'Thanks for your last visit — you\u2019re 260 points from Gold.', ts:Date.now()-864e5*4, read:true, link:'rewards'},
      {id:'n4', type:'booking', title:'Booking confirmed', body:'Melanie confirmed your appointment. See you soon!', ts:Date.now()-864e5*6, read:true, link:'bookings'},
    ],
    enquiries:[
      {id:'e1', name:'Kendra Hollis', email:'kendra.h@email.com', msg:'Do you offer bridal trials in March? Party of four.', ts:Date.now()-36e5*5, status:'new'},
      {id:'e2', name:'Priya Shah', email:'priya.s@email.com', msg:'Interested in leasing a salon suite — what are move-in specials?', ts:Date.now()-864e5*1.4, status:'new'},
    ],
    activity:[],
    user:{ id:'me', name:'Sarah Mitchell', first:'Sarah', email:'sarah.mitchell@email.com', phone:'(469) 555-0142', points:1240, birthday:'March 14', referral:'SARAH-IOA25', avatar:'bal4', onboarded:false, loggedIn:false, prefs:{reminders:true, offers:true, loyalty:true, email:true, sms:true}, privacy:{marketing:true, photos:false, analytics:true}, redeemed:[] },
    favs:{ services:['s6','s10'], stylists:['st1'], products:['p3'], looks:['g1'] },
    cart:[], orders:[],
    settings:{ hours:{0:null,1:['11:00','19:00'],2:['11:00','19:00'],3:['11:00','19:00'],4:['11:00','19:00'],5:['11:00','19:00'],6:['09:00','17:00']}, cancelPolicy:'Please give at least 24 hours\u2019 notice to cancel or reschedule. Late cancellations may forfeit the deposit.', bookingPolicy:'A 25% deposit may be requested for services over $150. New colour clients may require a patch test 48 hours prior.', slot:30, buffer:15, deposit:25, leadHours:4, notify:{newBooking:true, cancel:true, reminder24:true, reminder2:false, review:true, lowStock:true},
      users:[{name:'Melanie Tawater', email:'imagenationsalons@gmail.com', role:'Owner'},{name:'Brittney Bailey', email:'brittney@hairbybrittney.com', role:'Stylist'},{name:'Front Desk', email:'frontdesk@imageofallen.com', role:'Receptionist'}] },
    drafts:{},
  };
}

/* ---------- Store ---------- */
const STORE_KEY = 'ioa_salon_proto_v3';
let S;
try { S = JSON.parse(localStorage.getItem(STORE_KEY)); } catch(e){ S = null; }
if(!S || S.v!==3) S = seedAll();
function save(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(S)); }catch(e){ console.warn('storage full', e); } }
function resetDemo(){ localStorage.removeItem(STORE_KEY); localStorage.removeItem('ioa_ui'); S = seedAll(); save(); }
save();

const svcById = id => S.services.find(s=>s.id===id);
const styById = id => S.stylists.find(s=>s.id===id);
const prodById = id => S.products.find(p=>p.id===id);
const custById = id => S.customers.find(c=>c.id===id);
const catName = id => (CATS.find(c=>c.id===id)||{}).name || id;
const svcNames = a => a.services.map(id=>(svcById(id)||{name:'Service'}).name).join(' + ');
const myAppts = () => S.appts.filter(a=>a.customerId==='me');
const isUpcoming = a => (a.date > TODAY_ISO || a.date===TODAY_ISO) && (a.status==='confirmed'||a.status==='pending');
function logActivity(text, icon){ S.activity.unshift({text, icon:icon||'calendar', ts:Date.now()}); S.activity = S.activity.slice(0,30); }
function pushNotif(type, title, body, link){ S.notifs.unshift({id:uid('n'), type, title, body, ts:Date.now(), read:false, link:link||'notifications'}); }
const STATUS_LABEL = {pending:'Awaiting confirmation', confirmed:'Confirmed', completed:'Completed', cancelled:'Cancelled', noshow:'No-show'};
const STATUS_SHORT = {pending:'Pending', confirmed:'Confirmed', completed:'Completed', cancelled:'Cancelled', noshow:'No-show'};
const PAY_LABEL = {paid:'Paid', deposit:'Deposit paid', unpaid:'Unpaid', refunded:'Refunded'};

/* ---------- Availability engine ---------- */
function salonHours(dateISO){ const h = S.settings.hours[parseISO(dateISO).getDay()]; return h ? [toMin(h[0]), toMin(h[1])] : null; }
function stylistHours(stId, dateISO){ const sh = salonHours(dateISO); if(!sh) return null; const st = styById(stId); const h = st && st.hours[parseISO(dateISO).getDay()]; if(!h) return null; return [Math.max(sh[0],h[0]*60), Math.min(sh[1],h[1]*60)]; }
function slotsFor(stId, dateISO, dur, ignoreId){
  if(dateISO < TODAY_ISO) return [];
  const ids = stId && stId!=='any' ? [stId] : S.stylists.filter(s=>s.active).map(s=>s.id);
  const out = {};
  ids.forEach(id=>{
    const h = stylistHours(id, dateISO); if(!h) return;
    const busy = S.appts.filter(a=>a.stylist===id && a.date===dateISO && a.status!=='cancelled' && a.id!==ignoreId).map(a=>[toMin(a.time), toMin(a.time)+a.dur+S.settings.buffer]);
    for(let t=h[0]; t+dur<=h[1]; t+=S.settings.slot){
      const tt = fromMin(t);
      if(dateISO===TODAY_ISO){ const now=new Date(); if(t < now.getHours()*60+now.getMinutes()+S.settings.leadHours*60) { out[tt]=out[tt]||false; continue; } }
      const clash = busy.some(([b0,b1])=> t < b1 && t+dur > b0);
      const pseudo = hash(id+dateISO+tt)%6===0; // simulated outside bookings
      const ok = !clash && !pseudo;
      out[tt] = out[tt] || ok;
    }
  });
  return Object.keys(out).sort().map(t=>({t, ok:out[t]}));
}
function dayHasAvail(stId, dateISO, dur){ return slotsFor(stId, dateISO, dur).some(s=>s.ok); }
function pickStylistFor(dateISO, time, dur){ const c = S.stylists.filter(s=>s.active).find(s=> slotsFor(s.id, dateISO, dur).some(x=>x.t===time && x.ok)); return c ? c.id : 'st1'; }

/* ---------- Booking drafts ---------- */
function newDraft(){ return {step:1, services:[], stylist:null, date:null, time:null, name:S.user.name, email:S.user.email, phone:S.user.phone, req:'', notes:'', promo:'', promoPct:0, resched:null}; }
function draft(k){ if(!S.drafts[k]) S.drafts[k] = newDraft(); return S.drafts[k]; }
function draftTotals(d){ const svcs = d.services.map(svcById).filter(Boolean); const sub = svcs.reduce((a,s)=>a+s.price,0); const dur = svcs.reduce((a,s)=>a+s.dur,0); const disc = Math.round(sub*(d.promoPct||0)/100); return {svcs, sub, dur, disc, total: sub-disc}; }
function eligibleStylists(d){ return S.stylists.filter(st=>st.active && d.services.every(id=>(svcById(id)||{stylists:[]}).stylists.includes(st.id))); }
function applyPromo(d, code){ const p = S.promos.find(p=>p.code.toLowerCase()===String(code).trim().toLowerCase() && p.status==='active'); if(!p) return null; d.promo=p.code; d.promoPct=p.pct; return p; }
function commitBooking(d, source){
  const t = draftTotals(d);
  if(d.resched){ const a = S.appts.find(x=>x.id===d.resched); if(a){ a.date=d.date; a.time=d.time; a.status='pending'; logActivity(`${a.customer} rescheduled ${svcNames(a)} to ${fmtShort(a.date)} ${fmtTime(a.time)}`,'refresh'); pushNotif('booking','Reschedule requested',`New time: ${fmtDate(a.date)} at ${fmtTime(a.time)}. We\u2019ll confirm shortly.`,'bookings'); save(); return a; } }
  const stylist = d.stylist==='any' || !d.stylist ? pickStylistFor(d.date, d.time, t.dur) : d.stylist;
  const a = {id:uid('a'), ref:'IOA-'+(30000+Math.floor(Math.random()*69999)), customerId:'me', customer:d.name||S.user.name, email:d.email, phone:d.phone, services:[...d.services], stylist, date:d.date, time:d.time, dur:t.dur, total:t.total, status:'pending', pay:'unpaid', notes:[d.req,d.notes].filter(Boolean).join(' · '), promo:d.promo, source, created:Date.now(), isNew:true};
  S.appts.push(a); S.appts.sort((x,y)=>(x.date+x.time).localeCompare(y.date+y.time));
  logActivity(`New ${source==='app'?'app':'web'} booking: ${a.customer} — ${svcNames(a)} with ${styById(stylist).name.split(' ')[0]}`, 'sparkle');
  pushNotif('booking','Booking request received',`${svcNames(a)} with ${styById(stylist).name} on ${fmtDate(a.date)} at ${fmtTime(a.time)}. Ref ${a.ref}.`,'bookings');
  S.user.points += Math.round(t.total/2);
  save(); return a;
}
function cancelAppt(a, by){ a.status='cancelled'; if(a.pay==='deposit'){ a.pay='refunded'; S.payments.unshift({id:uid('t'), apptId:a.id, customer:a.customer, amount:Math.round(a.total*0.25), type:'Refund', method:'Visa •• 4242', status:'Refunded', date:TODAY_ISO}); }
  logActivity(`${by==='salon'?'Salon cancelled':a.customer+' cancelled'} ${svcNames(a)} on ${fmtShort(a.date)}`,'x');
  if(a.customerId==='me') pushNotif('booking','Appointment cancelled',`${svcNames(a)} on ${fmtDate(a.date)} has been cancelled.`,'bookings'); save(); }
function icsFor(a){
  const st = styById(a.stylist); const d=a.date.replace(/-/g,''); const s=a.time.replace(':','')+'00'; const e=fromMin(toMin(a.time)+a.dur).replace(':','')+'00';
  const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Image of Allen//Prototype//EN','BEGIN:VEVENT',`UID:${a.ref}@imageofallen`,`DTSTART:${d}T${s}`,`DTEND:${d}T${e}`,`SUMMARY:${svcNames(a)} — Image of Allen`,`DESCRIPTION:With ${st.name}. Ref ${a.ref}`,`LOCATION:403 W Main St, Allen, TX 75013`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const blob = new Blob([ics],{type:'text/calendar'}); const url=URL.createObjectURL(blob); const l=document.createElement('a'); l.href=url; l.download=`ImageOfAllen-${a.ref}.ics`; document.body.appendChild(l); l.click(); l.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}

/* ---------- Toast / Modal ---------- */
function toast(msg, kind){ const host = document.getElementById('toasts'); const t = document.createElement('div'); t.className='toast '+(kind||''); t.innerHTML = `<span class="toast-ic">${ic(kind==='err'?'info':'check',16)}</span><span>${msg}</span>`; host.appendChild(t); requestAnimationFrame(()=>t.classList.add('in')); setTimeout(()=>{ t.classList.remove('in'); setTimeout(()=>t.remove(),400); }, 2600); }
function modal(html, opts){
  opts = opts||{}; closeModal();
  const host = opts.host || document.body; const m = document.createElement('div'); m.className = 'modal-wrap ' + (opts.cls||'') + (opts.host?' in-host':'');
  m.innerHTML = `<div class="modal-scrim" data-a="closeModal"></div><div class="modal ${opts.size||''}" role="dialog">${html}</div>`;
  host.appendChild(m); requestAnimationFrame(()=>m.classList.add('open')); window.__modal = m; return m;
}
function closeModal(){ const m = window.__modal; if(m){ m.classList.remove('open'); setTimeout(()=>m.remove(), 260); window.__modal=null; } }
function confirmDlg(title, text, okLabel, onOk, opts){
  opts=opts||{};
  modal(`<div class="dlg"><div class="dlg-ic ${opts.danger===false?'':'danger'}">${ic(opts.icon||'info',22)}</div><h3>${title}</h3><p>${text}</p><div class="dlg-btns"><button class="btn ghost" data-a="closeModal">Keep it</button><button class="btn ${opts.danger===false?'dark':'danger'}" data-a="dlgOk">${okLabel}</button></div></div>`, {host:opts.host, cls:'dlg-wrap'});
  window.__dlgOk = onOk;
}

/* ---------- Charts (SVG) ---------- */
function chartArea(vals, labels, opts){
  opts=opts||{}; const W=opts.w||640, H=opts.h||220, P={l:44,r:12,t:14,b:28}; const max=Math.max(...vals)*1.15||1; const n=vals.length;
  const x=i=>P.l+(W-P.l-P.r)*(n===1?0.5:i/(n-1)), y=v=>P.t+(H-P.t-P.b)*(1-v/max);
  let line='', area=''; vals.forEach((v,i)=>{ const px=x(i), py=y(v); if(i===0){ line=`M${px},${py}`; } else { const cx=(x(i-1)+px)/2; line+=` C${cx},${y(vals[i-1])} ${cx},${py} ${px},${py}`; } });
  area = line + ` L${x(n-1)},${H-P.b} L${x(0)},${H-P.b} Z`;
  let grid=''; for(let g=0;g<=4;g++){ const gy=P.t+(H-P.t-P.b)*g/4; const gv=max*(1-g/4); grid+=`<line x1="${P.l}" x2="${W-P.r}" y1="${gy}" y2="${gy}" class="cg"/><text x="${P.l-8}" y="${gy+4}" class="cl" text-anchor="end">${opts.money?'$'+(gv>=1000?(gv/1000).toFixed(gv>=10000?0:1)+'k':Math.round(gv)):Math.round(gv)}</text>`; }
  const step = Math.ceil(n/12); let lab=''; labels.forEach((l,i)=>{ if(i%step===0||i===n-1) lab+=`<text x="${x(i)}" y="${H-8}" class="cl" text-anchor="middle">${l}</text>`; });
  let dots=''; vals.forEach((v,i)=>{ dots+=`<g class="cdot"><circle cx="${x(i)}" cy="${y(v)}" r="10" fill="transparent"/><circle cx="${x(i)}" cy="${y(v)}" r="3.5" class="cd"/><title>${labels[i]}: ${opts.money?money(v):v}</title></g>`; });
  const gid='g'+Math.random().toString(36).slice(2,7);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${opts.color||'#E2343A'}" stop-opacity=".22"/><stop offset="1" stop-color="${opts.color||'#E2343A'}" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${area}" fill="url(#${gid})"/><path d="${line}" fill="none" stroke="${opts.color||'#E2343A'}" stroke-width="2.2"/>${opts.compare?compareLine(opts.compare,x,y):''}${dots}${lab}</svg>`;
}
function compareLine(vals,x,y){ let d=''; vals.forEach((v,i)=>{ d+=(i?' L':'M')+x(i)+','+y(v); }); return `<path d="${d}" fill="none" stroke="#B8A58C" stroke-width="1.5" stroke-dasharray="4 4"/>`; }
function chartBars(vals, labels, opts){
  opts=opts||{}; const W=opts.w||640,H=opts.h||220,P={l:36,r:8,t:14,b:28}; const max=Math.max(...vals)*1.15||1; const n=vals.length; const bw=(W-P.l-P.r)/n;
  let g=''; for(let k=0;k<=3;k++){ const gy=P.t+(H-P.t-P.b)*k/3; g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${gy}" y2="${gy}" class="cg"/><text x="${P.l-6}" y="${gy+4}" class="cl" text-anchor="end">${Math.round(max*(1-k/3))}</text>`; }
  let b=''; vals.forEach((v,i)=>{ const h=(H-P.t-P.b)*v/max; const x=P.l+i*bw+bw*0.2; b+=`<rect x="${x}" y="${H-P.b-h}" width="${bw*0.6}" height="${h}" rx="3" class="cb ${opts.hl===i?'hl':''}"><title>${labels[i]}: ${v}</title></rect>`; if(n<=16 || i%2===0) b+=`<text x="${x+bw*0.3}" y="${H-8}" class="cl" text-anchor="middle">${labels[i]}</text>`; });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${g}${b}</svg>`;
}
function chartDonut(parts, opts){
  opts=opts||{}; const R=60, r=40, C=2*Math.PI*((R+r)/2); const tot=parts.reduce((a,p)=>a+p.v,0)||1; let off=0; let segs='';
  const cols=['#E2343A','#1B1714','#C9A97A','#8A7F74','#E6D5BC','#5E4B3C'];
  parts.forEach((p,i)=>{ const len=C*p.v/tot; segs+=`<circle cx="70" cy="70" r="${(R+r)/2}" fill="none" stroke="${cols[i%cols.length]}" stroke-width="${R-r}" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)"><title>${p.l}: ${p.v}</title></circle>`; off+=len; });
  const leg = parts.map((p,i)=>`<li><i style="background:${cols[i%cols.length]}"></i><span>${p.l}</span><b>${Math.round(p.v/tot*100)}%</b></li>`).join('');
  return `<div class="donut"><svg viewBox="0 0 140 140" width="140" height="140">${segs}<text x="70" y="66" text-anchor="middle" class="dn-big">${opts.center||tot}</text><text x="70" y="84" text-anchor="middle" class="dn-sm">${opts.sub||'total'}</text></svg><ul class="legend">${leg}</ul></div>`;
}

/* ---------- Shell / mode switching ---------- */
const UI = Object.assign({mode:'mobile', m:{route:'splash', params:{}, stack:[]}, w:{route:'home', params:{}}, a:{route:'overview', role:'owner', apptView:'list', params:{}}}, (()=>{ try{ return JSON.parse(localStorage.getItem('ioa_ui'))||{}; }catch(e){ return {}; } })());
function saveUI(){ try{ localStorage.setItem('ioa_ui', JSON.stringify(UI)); }catch(e){} }
const ACT = {}; // action registry
const INP = {}; // input registry
function setMode(mode){ UI.mode = mode; saveUI(); renderShell(); }
function renderShell(){
  document.querySelectorAll('[data-mode-btn]').forEach(b=>b.classList.toggle('on', b.dataset.modeBtn===UI.mode));
  document.querySelectorAll('.surface').forEach(s=>s.classList.toggle('on', s.id==='surf-'+UI.mode));
  document.body.dataset.mode = UI.mode;
  if(UI.mode==='mobile') M_render(); else if(UI.mode==='web') W_render(); else AD_render();
}
function rerender(){ if(UI.mode==='mobile') M_render(true); else if(UI.mode==='web') W_render(true); else AD_render(true); }

ACT.mode = el => setMode(el.dataset.v);
ACT.closeModal = () => closeModal();
ACT.dlgOk = () => { const f = window.__dlgOk; closeModal(); if(f) setTimeout(f, 50); };
ACT.reset = () => confirmDlg('Reset demo data?', 'All bookings, edits and settings made during this demo will be restored to the original sample data.', 'Reset', ()=>{ resetDemo(); Object.assign(UI,{m:{route:'splash',params:{},stack:[]}, w:{route:'home',params:{}}, a:{route:'overview',role:'owner',apptView:'list',params:{}}}); saveUI(); renderShell(); toast('Demo data reset'); });
ACT.stop = () => {};

document.addEventListener('click', e=>{
  const el = e.target.closest('[data-a]'); if(!el) return;
  const fn = ACT[el.dataset.a]; if(fn){ if(el.tagName==='A') e.preventDefault(); fn(el, e); }
});
document.addEventListener('input', e=>{ const el=e.target.closest('[data-in]'); if(el && INP[el.dataset.in]) INP[el.dataset.in](el, e); });
document.addEventListener('change', e=>{ const el=e.target.closest('[data-ch]'); if(el && INP[el.dataset.ch]) INP[el.dataset.ch](el, e); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });
window.addEventListener('storage', e=>{ if(e.key===STORE_KEY && e.newValue){ try{ S=JSON.parse(e.newValue); rerender(); }catch(_){} } });
