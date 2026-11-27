/* Agency directory - original branch assets and optional admin updates */
(()=>{
const ar=document.documentElement.lang==="ar";
const safe=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const grid=document.getElementById("agencyGrid");if(!grid)return;
const approved=(url,kind)=>{try{let x=new URL(url,location.href);if(x.protocol!=="https:"&&x.origin!==location.origin)return "";if(kind==="photo")return x.origin===location.origin||["res.cloudinary.com","images.unsplash.com","raw.githubusercontent.com"].includes(x.hostname)?x.href:"";if(kind==="map")return ["www.google.com","maps.google.com","google.com","share.google"].includes(x.hostname)?x.href:"";return x.href;}catch{return ""}};
const key=n=>String(n||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
const defaults=[...grid.querySelectorAll(".agency-card")].map(el=>({name:key(el.dataset.agencyCity),html:el.outerHTML}));
function agencyTemplate(o){
const title=safe(o.title),city=safe(o.address||o.title),tel=String(o.phone||"").replace(/[^\d]/g,""),photo=approved(o.image,"photo")||"logo-walid-transparent.png",map=approved(o.map,"map"),card=approved(o.link,"link")||"agences/";
return '<article class="agency-card"><a class="agency-photo" href="'+safe(card)+'" rel="noopener noreferrer"><img loading="lazy" src="'+safe(photo)+'" alt="'+title+'"></a><div class="agency-info"><small class="agency-index">WALID VOYAGES</small><h3>'+title+'</h3><p class="agency-address">⌖ '+city+'</p>'+(tel?'<p class="agency-phone"><a href="tel:+'+tel+'">☎ +'+tel+'</a></p>':'')+'<div class="agency-actions">'+(map?'<a class="agency-map" target="_blank" rel="noopener noreferrer" href="'+safe(map)+'">Google Maps ↗</a>':'')+'<a class="agency-digital" href="'+safe(card)+'">'+(ar?"البطاقة الإلكترونية":"Carte électronique")+' ↗</a></div></div></article>';
}
Promise.all([import("https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js"),import("https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js")]).then(([app,dbapi])=>{
const firebase=app.initializeApp({apiKey:"AIzaSyAdbjK1qmVS7Om1qLXr7NtUDhU0RfScIn4",authDomain:"walidvoyages-13332.firebaseapp.com",databaseURL:"https://walidvoyages-13332-default-rtdb.firebaseio.com",projectId:"walidvoyages-13332",appId:"1:1037120577066:web:3aebac424185905ee7ed53"},"walid-agencies-public");
dbapi.onValue(dbapi.ref(dbapi.getDatabase(firebase),"agencies"),snap=>{
const records=Object.values(snap.val()||{}).filter(o=>o?.published===true&&o.title);if(!records.length)return;
const updated=new Map(defaults.map(x=>[x.name,x.html]));records.forEach(o=>updated.set(key(o.title.replace(/walid voyages/gi,"")),agencyTemplate(o)));
grid.innerHTML=[...updated.values()].join("");
},()=>{});
}).catch(()=>{});

/* WV Signature showroom — progressive enhancement, scoped to agency directory */
const style=document.createElement("style");
style.textContent=`
#agences .wv-showroom{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:24px;padding:24px;border-radius:32px;background:linear-gradient(135deg,#e9f7ff,#fff 55%,#f0f7d9);box-shadow:0 24px 70px #12364b16;overflow:hidden;perspective:1200px}
#agences .wv-stage{position:relative;min-width:0;align-self:stretch;display:flex;flex-direction:column;justify-content:center}
#agences .wv-stage .agency-card{display:block!important;width:100%;min-width:0;border-radius:24px;overflow:hidden;background:white;box-shadow:0 22px 45px #12364b30;transform:rotateY(var(--wv-y,0deg)) rotateX(var(--wv-x,0deg));transition:transform .22s ease,box-shadow .3s;transform-style:preserve-3d}
#agences .wv-stage .agency-photo{display:block;height:clamp(240px,32vw,470px);overflow:hidden}
#agences .wv-stage .agency-photo img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .65s}
#agences .wv-stage .agency-card:hover .agency-photo img{transform:scale(1.035)}
#agences .wv-stage .agency-info{padding:clamp(18px,3vw,32px)}
#agences .wv-stage h3{font-size:clamp(24px,3vw,42px);line-height:1.1;margin:10px 0;color:#12364b}
#agences .wv-stage .agency-actions{display:flex;flex-wrap:wrap;gap:8px}
#agences .wv-rail{min-width:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-content:center}
#agences .wv-pick{position:relative;display:block;min-width:0;min-height:112px;aspect-ratio:1.4;border:2px solid transparent;border-radius:18px;overflow:hidden;padding:0;background:#12364b;color:white;cursor:pointer;text-align:start;box-shadow:0 9px 18px #12364b22;transition:transform .25s,border-color .25s}
#agences .wv-pick img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.85}
#agences .wv-pick:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 15%,#071f32e8)}
#agences .wv-pick span{position:absolute;z-index:1;inset-inline:12px;bottom:12px;font-size:clamp(12px,1.4vw,19px);font-weight:800;line-height:1.15;overflow-wrap:anywhere}
#agences .wv-pick[aria-pressed=true]{border-color:#b5d33f;box-shadow:0 0 0 3px #b5d33f55,0 12px 24px #12364b30}
#agences .wv-pick:hover{transform:translateY(-4px)}
#agences .wv-pick:focus-visible{outline:3px solid #49aae3;outline-offset:3px}
#agences .wv-count{font-size:12px;font-weight:800;letter-spacing:.14em;color:#1679aa;margin:0 0 12px}
#agences #agencyGrid.wv-enhanced{display:none!important}
@media(max-width:760px){#agences .wv-showroom{grid-template-columns:minmax(0,1fr);padding:12px;gap:16px;border-radius:22px}#agences .wv-rail{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#agences .wv-pick{min-height:84px;aspect-ratio:1.8}#agences .wv-stage .agency-photo{height:260px}}
@media(prefers-reduced-motion:reduce){#agences .wv-showroom *{transition:none!important;transform:none!important}}
`;
document.head.append(style);
const showroom=document.createElement("div");showroom.className="wv-showroom";
const stage=document.createElement("div");stage.className="wv-stage";
const rail=document.createElement("div");rail.className="wv-rail";rail.setAttribute("role","group");rail.setAttribute("aria-label",ar?"اختر وكالة":"Choisir une agence");
showroom.append(stage,rail);grid.before(showroom);
let selected=0,selectedName="";
function renderShowroom(){
 const cards=[...grid.querySelectorAll(".agency-card")];if(!cards.length){showroom.hidden=true;grid.classList.remove("wv-enhanced");return;}
 const found=cards.findIndex(c=>c.querySelector("h3")?.textContent===selectedName);selected=found>=0?found:Math.min(selected,cards.length-1);
 rail.replaceChildren();
 function choose(i){selected=i;selectedName=cards[i].querySelector("h3")?.textContent||"";const count=document.createElement("p");count.className="wv-count";count.textContent="WV SIGNATURE  /  "+String(i+1).padStart(2,"0")+" — "+String(cards.length).padStart(2,"0");stage.replaceChildren(count,cards[i].cloneNode(true));[...rail.children].forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));}
 cards.forEach((c,i)=>{const b=document.createElement("button");b.type="button";b.className="wv-pick";const img=c.querySelector("img")?.cloneNode(true);if(img){img.alt="";b.append(img);}const name=document.createElement("span");name.textContent=(c.querySelector("h3")?.textContent||"").replace(/^Walid Voyages\s*/i,"");b.append(name);b.addEventListener("click",()=>choose(i));rail.append(b);});
 choose(selected);showroom.hidden=false;grid.classList.add("wv-enhanced");
}
renderShowroom();new MutationObserver(renderShowroom).observe(grid,{childList:true});
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){stage.addEventListener("pointermove",e=>{const b=stage.getBoundingClientRect();stage.style.setProperty("--wv-y",((e.clientX-b.left)/b.width-.5)*8+"deg");stage.style.setProperty("--wv-x",(-((e.clientY-b.top)/b.height-.5)*6)+"deg");});stage.addEventListener("pointerleave",()=>{stage.style.setProperty("--wv-y","0deg");stage.style.setProperty("--wv-x","0deg");});}

})();
