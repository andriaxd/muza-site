{
const $=s=>document.querySelector(s), L='https://muza.ge/';
const pic=(k,alt='')=>`<img src="img/${k}.jpg" alt="${alt}" loading="lazy" onerror="this.remove()">`;
const list=a=>`<ul class="dots">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const head=(t,to)=>`<div class="head"><h2>${t}</h2>${to?`<a href="#${to}">View more</a>`:''}</div>`;
const top_=(t,p='',x='')=>`<section class="wrap top"><h1>${t}</h1>${p?`<div class="body"><p>${p}</p></div>`:''}${x}</section>`;
const strip=(a,alt)=>`<div class="strip" tabindex="0" role="group" aria-label="${alt}, photos">${a.map(k=>pic(k,alt)).join('')}</div>`;
const acts=`<p class="acts"><a class="btn" href="#request">Submit Request</a><a class="more" href="#contact">Email Us</a></p>`;
const quote=([q,n])=>`<blockquote>“${q}”<footer>${n}</footer></blockquote>`;
const eventTile=([t,d,p,k,u])=>`<a class="tile" href="${L}${u}/"><figure>${pic(k,t)}</figure><h3>${t}</h3><p class="soft">${d}</p></a>`;
const packs=a=>`<section class="wrap">${a.map(([t,p,d,inc,im])=>`<article class="item"><div class="t"><h2>${t}</h2><p class="p">${p}</p><p>${d}</p>${list(inc)}</div>${strip(im,t)}</article>`).join('')}${acts}</section>`;
const tabs=(o,cur)=>`<div class="tabs">${Object.entries(o).map(([k,[t]])=>`<a href="#${k}"${k===cur?' aria-current="page"':''}>${t}</a>`).join('')}</div>`;

const V={
home:()=>`<section class="hero"><figure>${pic('hero','Couple married by MUZA in Georgia').replace('loading="lazy"','')}</figure>
<div class="wrap"><h1>Weddings and events in Georgia</h1><div class="r"><p>MUZA is Sophie's event and travel company in Tbilisi. She plans the day, books the place and sorts the papers.</p><p class="acts"><a class="btn" href="#request">Make Reservation</a><a class="more" href="#our-story">Get to know us</a></p></div></div></section>
<section class="wrap">${head('Packages')}<ul class="rows">${PRICES.map(([t,d,p,u])=>`<li><a href="#${u}"><h3>${t}</h3><span class="d soft">${d}</span><span class="p">${p}</span><u>Details</u></a></li>`).join('')}</ul></section>
<section class="wrap split"><figure class="portrait">${pic('sophie','Sophie, founder of MUZA')}</figure><div class="body"><h2>Our story</h2><p>MUZA is a small full-service company led by Sophie Amiranashvili. She plans weddings, conferences, team buildings and incentive tours across Georgia, and looks after every detail herself.</p><p><a class="more" href="#our-story">Get to know us</a></p></div></section>
<section class="wrap">${head('Stories we have created','events')}<div class="grid">${EVENTS.slice(0,4).map(eventTile).join('')}</div></section>
<section class="wrap">${head('Destinations and venues')}<div class="grid tall">${Object.entries(VENUES).map(([k,[t]])=>`<a class="tile" href="#${k}"><figure>${pic({mountains:'g240',waterfronts:'w4',vineyards:'v7',cities:'g196'}[k],t)}</figure><h3>${t}</h3></a>`).join('')}</div></section>
<section class="wrap">${head('Event planning services')}<div class="grid svc">${SERVICES.map(([t,u,a])=>`<div><h3><a href="#${u}">${t}</a></h3><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></section>
<section class="wrap">${quote(QUOTES[3])}<p><a class="more" href="#testimonials">View more</a></p></section>`,
'our-story':()=>`<section class="wrap split"><div class="body"><h1>Our story</h1><p>MUZA is named after the Muse of Greek myth. It started with TMG, the Telecom Meeting in Georgia, a 2010 networking event in Tbilisi and Kakheti.</p><p>Sophie Amiranashvili, the founder, was born in Tbilisi and calls herself a perfectionist. She plans weddings, conferences, team buildings, corporate events and incentive tours all over the country.</p><p>The first consultation is free, live or online.</p><p class="acts"><a class="btn" href="https://wa.me/995599221540">Friendly chat</a><a class="more" href="#request">Submit Request</a></p></div><figure class="portrait">${pic('sophie','Sophie, founder of MUZA')}</figure></section>`,
'why-georgia':()=>top_('Why Georgia')+`<section class="wrap"><div class="grid three">${[["Because it's cool",'Tbilisi gets called the new Berlin. Outside it there are mountains, vineyards and the sea, with food, wine and nightlife along the way.'],["Because it's safe",'Crime is low, the police are always around, and churches of many faiths stand side by side.'],['Because it is affordable','Many things cost about half what they do elsewhere in Europe, from hostels and private cottages to resorts.']].map(([t,p])=>`<div class="body"><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></section><section class="wrap">${acts}</section>`,
testimonials:()=>top_('Testimonials')+`<section class="wrap quotes">${QUOTES.map(quote).join('')}</section>`,
'wedding-packages':()=>top_('Wedding Packages','Fixed prices for getting legally married in Georgia. Need something different? Send a request and we will put it together.')+packs(PACKS),
photography:()=>top_('Photography Packages')+packs(PHOTO),
new:()=>top_('NEW!')+packs(FRESH),
events:()=>top_('Events')+`<section class="wrap"><div class="grid three">${EVENTS.map(e=>eventTile(e).replace('</a>',e[2]?`<p>${e[2]}</p></a>`:'</a>')).join('')}</div></section><section class="wrap">${head('Earlier')}<ul class="ledger">${PAST.map(([a,b,c])=>`<li><span>${a}</span><span class="soft">${b}</span><span>${c}</span></li>`).join('')}</ul></section>`,
blog:()=>top_('Blog')+`<section class="wrap"><div class="grid three">${POSTS.map(([t,d,k,u])=>`<a class="tile" href="${L}${u}/"><figure>${pic(k)}</figure><h3>${t}</h3><p class="soft">${d}</p></a>`).join('')}</div></section>`,
contact:()=>`<section class="wrap split"><div class="body"><h1>Contact</h1><p>44 Al. Kazbegi Avenue, Tbilisi</p><p class="acts"><a class="btn" href="mailto:events@muza.ge">Email Us</a><a class="more" href="#request">Submit Request</a></p></div><div class="body"><h2><a href="mailto:events@muza.ge">events@muza.ge</a></h2><h2><a href="https://wa.me/995599221540">+995 599 22 15 40</a></h2><p class="soft">Phone and WhatsApp</p></div></section>`,
};
for(const k in VENUES)V[k]=()=>top_('Venues','',tabs(VENUES,k))+`<section class="wrap">${VENUES[k][1].map(([t,w,g,p,s,b,im])=>`<article class="item"><div class="t"><h2>${t}</h2><p>${w}</p><dl><dt>Guests</dt><dd>up to ${g}</dd><dt>Price</dt><dd>${p}</dd><dt>Season</dt><dd>${s}</dd><dt>Good for</dt><dd>${b}</dd></dl></div>${strip(im,t)}</article>`).join('')}${acts}</section>`;
const gtabs=c=>`<div class="tabs"><a href="#gallery"${c?'':' aria-current="page"'}>Weddings</a><a href="#styling"${c?' aria-current="page"':''}>Styling & Design</a><a href="#events">Events</a></div>`;
const zoom=(k,alt,i)=>`<button class="z" aria-label="${alt}, open photo ${i+1}">${pic(k,alt)}</button>`;
V.gallery=()=>top_('Gallery','',gtabs(0))+`<section class="wrap">${GALLERY.map(([t,a])=>`<article class="album"><h2>${t}</h2><div class="strip" role="group" aria-label="${t}">${a.map((n,i)=>zoom('g'+n,t,i)).join('')}</div></article>`).join('')}</section>`;
V.styling=()=>top_('Gallery','',gtabs(1))+`<section class="wrap wall">${STYLING.map((k,i)=>zoom(k,'Styling and design',i)).join('')}</section>`;
for(const k in TEXT){const [t,im,p,a]=TEXT[k];V[k]=()=>top_(t,p)+`<section class="wrap ${im?'split':''}"><div class="body">${/weddings|conf/.test(k)?'<h2>How it works</h2>':''}${list(a)}${acts}</div>${im?`<figure class="portrait">${pic(im,t)}</figure>`:''}</section>`}

const nav=$('#nav'),menu=$('#menu');
nav.innerHTML=NAV.map(([t,s])=>typeof s==='string'?`<a href="#${s}">${t}</a>`:`<div class="g"><button aria-expanded="false">${t}</button><ul>${s.map(([a,b])=>`<li><a href="#${b}">${a}</a></li>`).join('')}</ul></div>`).join('')+'<a class="cta" href="#request">Submit Request</a>';
const shut=x=>nav.querySelectorAll('.g').forEach(g=>{if(g!==x){g.classList.remove('on');g.firstChild.ariaExpanded='false'}});
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b){const g=b.parentNode;shut(g);b.ariaExpanded=String(g.classList.toggle('on'))}});
document.addEventListener('click',e=>{if(!nav.contains(e.target))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
const setMenu=o=>{nav.classList.toggle('on',o);menu.ariaExpanded=String(o);menu.textContent=o?'Close':'Menu'};
menu.onclick=()=>setMenu(!nav.classList.contains('on'));

const show=first=>{
  const h=location.hash.slice(1);if(h==='main')return;
  const req=h==='request',k=V[h]?h:'home';
  $('#request-view').hidden=!req;$('#view').innerHTML=req?'':V[k]();
  shut();setMenu(false);
  if(first!==true){scrollTo(0,0);$('#main').focus({preventScroll:true})}
};
addEventListener('hashchange',show);show(true);

const box=document.createElement('dialog');box.innerHTML='<img alt=""><p><button data-d="-1">Previous</button><button data-d="1">Next</button><button data-d="0">Close</button></p>';document.body.append(box);
let at=0,set=[];const step=d=>{at=(at+d+set.length)%set.length;box.firstChild.src=set[at]};
$('#view').addEventListener('click',e=>{const b=e.target.closest('.z');if(!b)return;const all=[...b.parentNode.querySelectorAll('.z')];set=all.map(x=>x.firstChild.src);at=all.indexOf(b);step(0);box.showModal()});
box.addEventListener('click',e=>{const d=e.target.dataset.d;if(d==='0'||e.target===box)box.close();else if(d)step(+d)});
box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});

const f=$('#brief'),msg=()=>{
  const m=['Hi Sophie,'];
  f.querySelectorAll('[data-l]').forEach(e=>{const v=e.matches('fieldset')?[...e.querySelectorAll(':checked')].map(c=>c.value).join(', '):e.value.trim();if(v)m.push(e.dataset.l+': '+v)});
  const t=encodeURIComponent(m.join('\n'));
  $('#send-wa').href='https://wa.me/995599221540?text='+t;
  $('#send-mail').href='mailto:events@muza.ge?subject='+encodeURIComponent('Request: '+$('#f-kind').value)+'&body='+t;
};
f.addEventListener('input',msg);f.addEventListener('submit',e=>e.preventDefault());msg();
}
