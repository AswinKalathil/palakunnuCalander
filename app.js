const $=id=>document.getElementById(id), cache={};
let years=[],data,m=0,images={};
const names=[...Array(12)].map((_,i)=>new Date(2026,i).toLocaleString('en',{month:'long'}));
const SPECIAL_SECTIONS=[['nearby_temple_special_days','ക്ഷേത്ര പരിസരക്ഷേത്രങ്ങളിലെ വിശേഷദിവസങ്ങൾ'],['special_days','വിശേഷ ദിവസങ്ങൾ']];
async function load(y){if(!cache[y]){const r=await fetch(`data/${y}.json?v=3`);if(!r.ok)throw Error();cache[y]=await r.json()}data=cache[y];$('year').value=y}
const ML=['ജനുവരി','ഫെബ്രുവരി','മാർച്ച്','ഏപ്രിൽ','മെയ്','ജൂൺ','ജൂലായ്','ആഗസ്റ്റ്','സെപ്തംബർ','ഒക്ടോബർ','നവംബർ','ഡിസംബർ'];
const WK=[['ഞായർ','4.30–6 pm','3–4.30 pm'],['തിങ്കൾ','7.30–9 am','1.30–3 pm'],['ചൊവ്വ','3–4.30 pm','12–1.30 pm'],['ബുധൻ','12–1.30 pm','10.30–12 am'],['വ്യാഴം','1.30–3 pm','9–10.30 am'],['വെള്ളി','10.30–12 am','7.30–9 am'],['ശനി','9–10.30 am','6–7.30 am']];
const HD=['1947 പൗഷം - മാഘം|1447 റജബ് - ശഅബാൻ','1947 മാഘം - ഫാൽഗുനം|1447 ശഅബാൻ - റംസാൻ','1947-48 ഫാൽഗുനം - ചൈത്രം|1447 റംസാൻ - ശവ്വാൽ','1948 ചൈത്രം - വൈശാഖം|1447 ശവ്വാൽ - ദുൽഖഅദ്','1948 വൈശാഖം - ജ്യേഷ്ഠം|1447 ദുൽഖഅദ് - ദുൽഹജ്ജ്','1948 ജ്യേഷ്ഠം - ആഷാഢം|1447-48 ദുൽഹജ്ജ് - മുഹറം','1948 ആഷാഢം - ശ്രാവണം|1448 മുഹറം - സഫർ','1948 ശ്രാവണം - ഭാദ്രം|1448 സഫർ - റ.അവ്വൽ','1948 ഭാദ്രം - ആശ്വിനം|1448 റ.അവ്വൽ - റ.ആഖിർ','1948 ആശ്വിനം - കാർത്തികം|1448 റ.ആഖിർ - ജ.അവ്വൽ','1948 കാർത്തികം - ആഗ്രഹായണം|1448 ജ.അവ്വൽ - ജ.ആഖിർ','1948 ആഗ്രഹായണം - പൗഷം|1448 ജ.ആഖിർ - റജബ്'];
function render(){
 const M=data.months[m],D=Object.entries(M.days);$('month').value=m;$('msg').textContent='';
 const mm=[...new Set(D.map(([,d])=>d.malayalamMonth))].map(x=>MN[x]||x).join(' - ');
 const yy=[...new Set(D.map(([,d])=>d.malayalamYear))].join('-');
 $('title').innerHTML=`<span class="ky"><b>${yy}</b><span class="month-name">${mm}</span></span><span class="en">${names[m].toUpperCase()}</span><span class="yr">${data.year}</span><span class="ml">${ML[m]}</span><span class="sk">${(data.headers||HD)[m].replace('|','<br>')}</span>`;
 fitHeaderLabels();
 $('week').innerHTML=WK.map((w,i)=>`<div><b>${w[0]}</b><u>${EN[i]}</u><small>രാ. ${w[1]}<br>ഗു. ${w[2]}</small></div>`).join('');
 const first=new Date(data.year,m,1).getDay(),slots=Math.min(35,Math.ceil((first+D.length)/7)*7);
 const a=Array(slots).fill(null);D.forEach((e,i)=>a[(first+i)%slots]=e);
 const t=new Date().toLocaleDateString('en-CA');
 $('cells').replaceChildren(...a.map(e=>{
  if(!e)return document.createElement('div');
  const [k,d]=e,n=+k.slice(8),dow=new Date(k+'T00:00').getDay(),b=document.createElement('button');
  const sat=dow===6&&n>7&&n<=14?'രണ്ടാം ശനി':dow===6&&n>21&&n<=28?'നാലാം ശനി':'';
  const top=d.yellow||d.festivals.some(f=>f.category!=='Observance'&&f.category!=='Public holiday'&&f.category!=='Other'&&f.category!=='Religious observance'),ev=d.festivals.map(f=>f.short||f.name).join('<br>');
  b.className=[d.festivals.some(f=>f.place)&&'place',d.nakshatra&&(d.nakshatra+', '+d.tithi).split(', ').length>3&&'full',d.red&&'red',d.yellow&&'yellow',top&&ev&&'top',k===t&&'today'].filter(Boolean).join(' ');
  b.innerHTML=`${d.moon?`<span class="moon">${d.moon}</span>`:''}${d.red&&dow?'<span class="bank">ബാങ്ക് അവധി</span>':''}${top?`<span class="ev">${ev}</span>`:''}<strong>${n}</strong><span class="over">${top?sat:ev||sat}</span>${d.malayalamDate===1?`<span class="start">${MN[d.malayalamMonth]||d.malayalamMonth}</span>`:''}<span class="low"><b>${d.malayalamDate}</b><span>${d.nakshatra?d.nakshatra.replace(', ','<br>')+'<br>'+d.tithi.replace(', ','<br>'):''}</span>${d.saka&&!d.nazhika?`<i class="sh">${d.saka}<br><em>${d.hijri??""}</em></i>`:''}${d.nazhika?`<i>${d.nazhika.join(' <br>').replaceAll(' · ',' <br>')}</i><i class="sh">${d.saka}<br><em>${d.hijri??""}</em></i>`:''}</span>`;
  setCellBackground(b,d.bg||images[k]?.bg);
  b.onclick=()=>open(k);return b}));
 $('mev').replaceChildren(...D.filter(([,d])=>d.festivals.length).map(([k,d])=>{const li=document.createElement('li'),b=document.createElement('button');b.textContent=`${+k.slice(8)} · ${d.festivals.map(f=>f.name).join(', ')}`;b.onclick=()=>open(k);li.append(b);return li}));
 renderSpecialDays();
}
function renderSpecialDays(){
 const month=data.months[m];
 $('monthly-special-days').replaceChildren(...SPECIAL_SECTIONS.flatMap(([field,title])=>{
  const entries=Object.entries(month?.[field]||{});if(!entries.length)return [];
  const section=document.createElement('section'),heading=document.createElement('h2'),list=document.createElement('ul');
  section.className='special-section';heading.textContent=title;
  for(const [day,text] of entries){
   const li=document.createElement('li'),button=document.createElement('button');
   const date=`${data.year}-${String(m+1).padStart(2,'0')}-${day.padStart(2,'0')}`;
   button.textContent=`${day} · ${text}`;button.onclick=()=>open(date);li.append(button);list.append(li)
  }
  section.append(heading,list);return [section]
 }))
}
const MN={Dhanu:'ധനു',Makaram:'മകരം',Kumbham:'കുംഭം',Meenam:'മീനം',Medam:'മേടം',Edavam:'ഇടവം',Mithunam:'മിഥുനം',Karkidakam:'കർക്കടകം',Chingam:'ചിങ്ങം',Kanni:'കന്നി',Thulam:'തുലാം',Vrischikam:'വൃശ്ചികം'};
const EN=['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
async function go(y,i){
 if(i<0){y--;i=11}if(i>11){y++;i=0}
 if(!years.includes(y))return $('msg').textContent=`The ${y} calendar is not available yet.`;
 await load(y);m=i;render()
}
function addDateImage(src,k){
 if(!src)return;
 const info=$('info'),image=new Image();
 image.alt=`Image for ${k}`;image.className='date-image';
 image.onload=()=>{if(info.dataset.date===k)info.append(image)};
 image.onerror=()=>console.error(`Failed to load date image: ${src}`);
 image.src=src;
}
function setCellBackground(button,src){
 if(!src)return;
 const image=new Image();
 image.onload=()=>{button.classList.add('pic');button.style.backgroundImage=`linear-gradient(#000b,#0003 40%,#0003 55%,#000d),url("${src}")`};
 image.onerror=()=>console.error(`Failed to load calendar cell background: ${src}`);
 image.src=src;
}
async function open(k){
 await go(+k.slice(0,4),+k.slice(5,7)-1);
 const M=data.months[m],d=M.days[k];if(!d)return;
  $('info').dataset.date=k;$('info').innerHTML=`<h2>${k} (${d.weekday})</h2><p>${d.malayalamMonth} ${d.malayalamDate}, കൊല്ലവർഷം ${d.malayalamYear}</p>
 ${d.festivals.map(f=>`<p><b>${f.name}</b>${f.place?`<br>സ്ഥലം: ${f.place}`:''}</p>`).join('')}
 ${d.nakshatra?`<p>നക്ഷത്രം: ${d.nakshatra} ${d.nazhika?' ('+d.nazhika[0]+')':''}<br>തിഥി: ${d.tithi} ${d.nazhika?' ('+d.nazhika[1]+')':''}<br>ശക തീയതി: ${d.saka}${d.hijri?` · ഹിജ്റ തീയതി: ${d.hijri}`:""}</p>`:''}
 <button id="share">Copy link</button>`;
  for(const [field,title] of SPECIAL_SECTIONS){
   const text=M[field]?.[String(+k.slice(8))];if(!text)continue;
   const section=document.createElement('section'),heading=document.createElement('h3'),description=document.createElement('p');
   heading.textContent=title;description.textContent=text;section.append(heading,description);$('info').insertBefore(section,$('share'))
  }
  addDateImage(d.image||images[k]?.image,k);
 $('share').onclick=e=>navigator.clipboard.writeText(location.href).then(()=>e.target.textContent='Link copied');
 if(d.poster){const p=new Image();p.src=data.posters[d.poster];p.alt='Festival poster';p.style.width='100%';$('info').append(p)}
 history.replaceState(null,'','#date='+k);if(!$('dlg').open)$('dlg').showModal()
}
function search(all){
 const q='',r=$('results');r.hidden=!all;r.innerHTML='';if(r.hidden)return;
 for(const M of data.months)for(const [k,d] of Object.entries(M.days)){
  const date=`${k} ${d.malayalamMonth} ${d.malayalamDate}`;
  const hit=d.festivals.filter(f=>all||`${f.name} ${f.category} ${date}`.toLowerCase().includes(q));
  const list=hit.length?hit:(!all&&date.toLowerCase().includes(q)?[{name:'',category:''}]:[]);
  for(const f of list){const li=document.createElement('li'),b=document.createElement('button');b.textContent=`${date}  ${f.name}  ${f.category}`;b.onclick=()=>open(k);li.append(b);r.append(li)}
 }
 if(!r.children.length)r.textContent='No matches. Try part of a Malayalam name or a date like 2026-03-15.'
}
$('prev').onclick=()=>go(data.year,m-1);$('next').onclick=()=>go(data.year,m+1);
$('month').onchange=e=>go(data.year,+e.target.value);$('year').onchange=e=>go(+e.target.value,m);
$('today').onclick=()=>{const n=new Date();go(n.getFullYear(),n.getMonth())};
$('list').onclick=()=>{search($('results').hidden)};
$('close').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
addEventListener('keydown',e=>{if($('dlg').open||e.target.matches('input,select'))return;if(e.key==='ArrowLeft')$('prev').click();if(e.key==='ArrowRight')$('next').click()});
let swipe;
addEventListener('touchstart',e=>{swipe=e.touches.length===1&&(window.visualViewport?.scale||1)<1.05?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
addEventListener('touchcancel',()=>{swipe=null},{passive:true});
addEventListener('touchend',e=>{if(!swipe||e.touches.length)return;const dx=e.changedTouches[0].clientX-swipe.x,dy=e.changedTouches[0].clientY-swipe.y;swipe=null;if(!$('dlg').open&&(window.visualViewport?.scale||1)<1.05&&Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))$(dx<0?'next':'prev').click()},{passive:true});
(async()=>{try{
 images=await(await fetch('data/images.json?v=2')).json();
 years=await(await fetch('data/years.json')).json();
 $('month').append(...names.map((n,i)=>new Option(n,i)));$('year').append(...years.map(y=>new Option(y,y)));
 await load(years.includes(new Date().getFullYear())?new Date().getFullYear():years.at(-1));const n=new Date();m=n.getFullYear()===data.year?n.getMonth():0;render();
 const h=location.hash.match(/date=(\d{4}-\d\d-\d\d)/);if(h)open(h[1])
}catch{$('msg').textContent='Calendar data did not load. Serve this folder over HTTP and reload.'}})();

function fitHeaderLabels(){
 document.querySelectorAll('#title .month-name,#title .sk').forEach(label=>{
  let size=1.5;label.style.fontSize=`${size}cqw`;
  while(label.scrollWidth>label.clientWidth&&size>.6){size=Math.max(.6,size-.05);label.style.fontSize=`${size}cqw`}
 })
}
function fit(){const s=$('scroll'),M=document.querySelector('main'),w=s.clientWidth,W=Math.max(w,760),k=w/W;M.style.width=W+'px';M.style.transform=`scale(${k})`;s.style.height=M.offsetHeight*k+'px';fitHeaderLabels()}
new ResizeObserver(fit).observe(document.querySelector('main'));addEventListener('resize',fit);
if(document.fonts)document.fonts.ready.then(fitHeaderLabels);
