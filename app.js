/* Mobile kiosk. Data files are made by build.py; this file only draws them.
   Addresses: #cornell-men (school), #s-m-4-2022 (season), #p-m-4-2204 (player), #final-m-2023, #h2h-m-4-6 and so on. */
{
const OUT=!/claude/.test(location.hostname);   // on its own public address, not inside claude.ai
const LINK=OUT?location.origin+location.pathname:'https://claude.ai/artifact/RA8ahuJoaVaM1Ac3pMJzZY';   // address of this page, used for sharing
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const IC={home:'<path d="M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10"/>',school:'<path d="M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6z"/>',player:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.500 3.500-7 8-7s7.400 2.500 8 7"/>',quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.300 9.300a2.800 2.800 0 1 1 4 2.700c-1 .5-1.300 1-1.300 2M12 17.200v.1"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',back:'<path d="m15 5-7 7 7 7"/>',fwd:'<path d="m9 5 7 7-7 7"/>',share:'<path d="M12 15V3M7.500 7 12 3l4.500 4M5 12v8h14v-8"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',ok:'<path d="m5 13 5 5 9-11"/>',find:'<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',star:'<path d="m12 3 2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>',cup:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 21h8M9 18h6"/>',flag:'<path d="M3 3h18M6 3v15l3-2.500 3 2.500V3M14 3v11l2-1.700 2 1.700V3"/>',bars:'<path d="M5 21v-8M12 21V4M19 21V9"/>',vs:'<path d="M4 4l16 16M20 4 4 20"/>',medal:'<path d="m8 3 4 7 4-7"/><circle cx="12" cy="15.500" r="5.500"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1"/>'};
Object.assign(IC,{play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',yt:'<rect x="2.500" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',ig:'<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.1"/>',tw:'<path d="M4 4l16 16M20 4l-7 7.500M4 20l7-7.500"/>',fb:'<path d="M17 3h-2.500A3.500 3.500 0 0 0 11 6.500V21M7.500 12H16"/>'});
  const ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const PN={M:'Men’s',W:'Women’s'},WD={M:'men',W:'women'},end=s=>+String(s).slice(0,4)+1;
const se=y=>`${y}-${String(y+1).slice(2)}`,rec=(w,l,t)=>`${w}-${l}-${t||0}`,pct=v=>v>=1?'1.000':v.toFixed(3).replace(/^0/,'');
const grec=(w,l,t)=>w==null?'–':l==null?`${w} wins`:rec(w,l,t);   // some old goalie lines list wins only
const yrs=a=>a.map((y,i)=>i?`’${String(y).slice(2)}`:y).join(', '),span=(a,b)=>`${a}–${String(b).slice(2)}`;
const pl=(n,w)=>`${n.toLocaleString('en-US')} ${w}${n===1?'':'s'}`,ord=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
const norm=s=>(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,'');
const shuf=(a,r=Math.random)=>{a=[...a];for(let i=a.length;i>1;){const j=r()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const seeded=n=>()=>{n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const two=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${two(d.getMonth()+1)}-${two(d.getDate())}`,dnum=d=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const fd=(s,o={month:'short',day:'numeric'})=>s?new Date(s+'T12:00').toLocaleDateString('en-US',o):'';
const LD={month:'long',day:'numeric'},FY={month:'short',day:'numeric',year:'numeric'};

/* what this phone remembers: your school, recent players, the daily streak */
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('ecac-'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('ecac-'+k,JSON.stringify(v))}catch(e){}}};

/* data */
const cache={};
const need=f=>cache[f]??=fetch(`data/${f}.json`).then(r=>{if(!r.ok)throw Error(f);return r.json()}).catch(e=>{delete cache[f];throw e});
let S,UP=[],H,L,P=mem.get('p','M'),shareAs,drawn=0;
const B={},BS={};   // schools by id and by address name
const league=async()=>L??=await need('league');
const nm=x=>typeof x==='number'?B[x]?.n||L?.names[x]||'':x||'';
const img=x=>`img/${B[x].s}.webp`;
const badge=(x,c='')=>B[x]?`<img class="badge ${c}" src="${img(x)}" alt="" loading="lazy">`:`<span class="mono badge ${c}">${esc(nm(x).replace(/[^A-Za-z ]/g,'').split(/\s+/).map(w=>w[0]).join('').slice(0,2))}</span>`;
const sch=(id,p=P)=>`${B[id].s}-${WD[p]}`,has=(id,p)=>B[id]&&B[id][p];
const plr=(id,s,p)=>id?`p-${p.toLowerCase()}-${s}-${id}`:'';
const at=h=>h?`data-go="${h}"`:'disabled';

/* this season: scores, schedule, standings, leaders and videos come from data/live.json, made by live.py */
const NOLIVE={at:'',games:{M:[],W:[]},stand:{M:[],W:[]},lead:{},vid:[]};let got=0;
async function season0(){try{const r=await fetch('data/live.json',{cache:'no-cache'});if(!r.ok)throw 0;S=await r.json()}catch(e){S??=NOLIVE}got=Date.now();
  const x=new Map(H.next.map(g=>[[g[0],g[1],g[5],g[6]].join('|'),g])),v=new Map(S.vid.filter(z=>z.g).map(z=>[[z.p,...z.g].join('|'),z]));
  UP=S.at?['M','W'].flatMap(p=>S.games[p].filter(g=>g[11]==null).map(g=>{const o=x.get([p,g[0],g[4],g[5]].join('|'));return[p,g[0],g[1],g[2],g[3],g[4],g[5],g[6],g[7]==='c'?'c':g[7]==='ex'?'x':g[7]==='p'?'p':'',o?.[9]||'',o?.[10]||0]})).sort((a,b)=>a[1]<b[1]?-1:a[1]>b[1]?1:0):H.next;
  S.done=['M','W'].flatMap(p=>S.games[p].filter(g=>g[11]!=null&&g[7]!=='ex').map(g=>({p,d:g[0],h:g[2]||g[4],a:g[3]||g[5],neu:g[6],k:g[7],hs:g[8],as:g[9],ot:g[10],w:g[11],v:v.get([p,g[0],g[4],g[5]].join('|'))}))).sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:0)}
const has2=(g,i)=>g.h===i||g.a===i;

/* page parts */
const view=$('#view');
const toast=m=>{const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2600)};
const bar=(t='',x='')=>`<div class="bar top"><button class="round" data-back aria-label="Back">${ic('back')}</button><b>${t}</b><span class="acts">${x}<button class="round" data-share aria-label="Share">${ic('share')}</button></span></div>`;
const brand=()=>`<div class="bar"><img src="img/mark.png" alt="ECAC Hockey"><button class="round" data-go="players" aria-label="Find a player">${ic('find')}</button></div>`;
const head=(h,t='')=>`<div class="sech"><h2>${h}</h2><span>${t}</span></div>`;
const link=(h,t)=>`<button class="lnk" data-go="${h}">${t}</button>`;
const st=(v,l)=>`<div class="st"><div class="num">${v}</div><p>${l}</p></div>`;
const seg=(f,o=['M','W'])=>`<div class="seg">${o.map(k=>`<button data-go="${f(k)}" data-p="${k}" data-flat aria-pressed="${k===P}">${PN[k]}</button>`).join('')}</div>`;
const chips=(o,on,f)=>`<div class="chips">${o.map(([k,l])=>`<button class="chip" data-go="${f(k)}" data-flat aria-pressed="${k===on}">${l}</button>`).join('')}</div>`;
const none=t=>`<div class="list"><p class="none">${t}</p></div>`;
/* long lists: show a few, then a button for the rest */
const fold=(rows,n,word)=>`<div class="list">${rows.slice(0,n).join('')}${rows.length>n?`<template>${rows.slice(n).join('')}</template><button class="more" data-more>Show all ${rows.length} ${word}</button>`:''}</div>`;
const page=(c,h,sh)=>{view.innerHTML=`<div class="page ${c}" tabindex="-1">${h}</div>`;shareAs=sh;return $('.page',view)};
const rankRow=(i,name,id,sub,val,go,x='')=>`<button class="row r4" ${at(go)}><i>${i}</i>${badge(id)}<span><b>${esc(name)}${x}</b><small>${sub}</small></span><span class="num">${val}</span></button>`;
const places=a=>a.map(v=>1+a.filter(x=>x>v).length);   // equal totals share a place
const gline=(a,x,b,y,ot)=>`${esc(nm(a))} ${x}, ${esc(nm(b))} ${y}${ot?` (${esc(ot)})`:''}`;
const nb=t=>`<span class="nb">${t}</span>`;
const GT={n:'NCAA tournament',p:'ECAC playoffs',c:'ECAC game',x:'Exhibition'};
const dayRow=g=>{const go=B[g[2]]&&B[g[4]]?`h2h-${g[1].toLowerCase()}-${g[2]}-${g[4]}`:'';return `<button class="row" ${at(go)}><span class="num">${g[0]}</span>${badge(g[2])}<span><b>${gline(g[2],g[3],g[4],g[5],g[6])}</b><small>${PN[g[1]]}${GT[g[7]]?', '+GT[g[7]]:''}</small></span></button>`};
const nextRow=(g,me,day)=>{const [p,d,t,h,a,hn,an,neu,typ,tv,s]=g,A=B[a]?.n||an,Hn=B[h]?.n||hn;let n=typ==='c'?'ECAC game':typ==='x'?'Exhibition':typ==='p'?'ECAC playoffs':'Non-conference';
  const go=h&&a?`h2h-${p.toLowerCase()}-${a===me?a:h}-${a===me?h:a}`:has(h||a,p)?sch(h||a,p):'';
  const ser=s?(s[0]===s[1]?`Series tied ${nb(rec(...s))}`:s[0]>s[1]?`${esc(Hn)} leads ${nb(rec(...s))}`:`${esc(A)} leads ${nb(rec(s[1],s[0],s[2]))}`):n;
  return `<button class="row next" ${at(go)}><span><span class="tm">${badge(a||an)}${esc(A)} <i>${neu?'vs':'at'}</i> ${badge(h||hn)}${esc(Hn)}</span><small>${day?'':fd(d,{weekday:'short',month:'short',day:'numeric'})+', '}${esc(t||'Time to be set')}${tv?', '+esc(tv):''}. ${me||day?'':PN[p]+'. '}${ser}</small></span></button>`};

/* ================= home */
const pick=(a,salt=0)=>a[(dnum(new Date())+salt)%a.length];
function dayOf(d,dir=1){for(let i=0;i<366;i++){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i*dir),g=H.days[`${two(x.getMonth()+1)}-${two(x.getDate())}`];if(g)return{i,d:x,g}}}
const coming=f=>{const t=iso(new Date());return UP.filter(g=>g[1]>=t&&(!f||f(g)))};
function myTile(){const f=BS[mem.get('fav','')];
  if(!f)return `<button class="tile wide" data-fav><span class="mono" style="width:54px;height:54px;border-radius:13px;color:var(--gold)">${ic('star')}</span><span><b style="font:400 20px/1.1 var(--slab)">Pick your school</b><small>See their next game here</small></span>${ic('fwd')}</button>`;
  const r=['M','W'].map(p=>[p,H.cur[p][f.id]]).filter(x=>x[1]).map(([p,x])=>{const q=S.stand[p].find(z=>z[0]===f.id);return[p,q?[0,0,0,0,q[6],q[7],q[8]]:x]}),g=coming(g=>g[3]===f.id||g[4]===f.id)[0];
  return `<section class="list"><button class="row r3" data-go="${sch(f.id)}">${badge(f.id)}<span><b style="font:400 20px/1.15 var(--slab)">${esc(f.n)}</b><small>${r.map(([p,x])=>`${rec(x[4],x[5],x[6])} ${PN[p].toLowerCase()}`).join(', ')}</small></span>${ic('fwd')}</button>${g?nextRow(g,f.id).replace('<small>',`<small>${PN[g[0]]}. `):''}</section>`}
/* home: the season first, then the Hall of Fame and the way into the archive */
function home(){
  const me=BS[mem.get('fav','')]?.id,sc=[...S.done].slice(0,10).sort((a,b)=>me?has2(b,me)-has2(a,me):0),t=iso(new Date()),nx=coming(g=>g[5]!=='TBD'&&g[6]!=='TBD').slice(0,3),today=nx[0]?.[1]===t;
  const top=p=>{const R=S.stand[p];return R.length?`<button class="tile mst" data-go="table" data-p="${p}"><span class="lab">${PN[p]}</span>${R.slice(0,4).map(r=>`<span>${badge(r[0])}<b>${esc(nm(r[0]))}</b><span class="num">${ptsF(r[2])}</span></span>`).join('')}</button>`:''};
  const ld=p=>{const r=S.lead[p]?.pts?.[0];return r?`<button class="row r3" data-go="leaders-pts" data-p="${p}">${badge(r[2])}<span><b>${esc(r[1])}</b><small>${PN[p]} scoring leader. ${pl(r[4],'goal')}, ${pl(r[5],'assist')}</small></span><span class="num">${r[6]}</span></button>`:''},lds=ld('M')+ld('W'),stn=top('M')+top('W');
  page('',brand()+`<div class="home">
  <button class="tile gold hof" data-go="hof"><img src="img/hof.webp" alt="ECAC Hockey Hall of Fame, Lake Placid, NY"><h2>The Inaugural Class</h2><small>${H.hof.length} legends of ECAC Hockey</small></button>
  ${myTile()}
  ${sc.length?`<div class="sech"><h2>Latest scores</h2>${link('scores','All scores')}</div><div class="rail" tabindex="0" aria-label="Latest scores">${sc.map(scCard).join('')}</div>`:''}
  ${nx.length?`<div class="sech"><h2>${today?'Today':'Next games'}</h2>${link('games','Full schedule')}</div><div class="list">${nx.map(g=>nextRow(g)).join('')}</div>`:''}
  <button class="tile gold hr" data-go="archive"><span class="fl">${H.cur12.map(s=>`<img src="${img(s.id)}" alt="">`).join('')}</span><span><h2>History & Records</h2><small>Champions, records and ${H.players.toLocaleString('en-US')} players</small></span>${ic('fwd')}</button>
  ${stn?`<div class="sech"><h2>Standings</h2>${link('table','Full standings')}</div>${stn}`:''}
  ${lds?`<div class="sech"><h2>Stat leaders</h2>${link('leaders','All leaders')}</div><div class="list">${lds}</div>`:''}
  ${S.vid.length?`<div class="sech"><h2>Watch</h2>${link('videos','All videos')}</div>${vRail(S.vid.slice(0,8))}`:''}
  <button class="tile wide" data-go="daily"><span class="mono" style="width:54px;height:54px;border-radius:13px;color:var(--gold)">${ic('quiz')}</span><span><span class="lab">Today’s five</span><h2>Daily trivia</h2><small>Five questions, new every day</small></span>${ic('fwd')}</button>
  <div class="sech"><h2>Follow the league</h2></div>${social()}
  ${asOf()}
  </div>`,{t:'ECAC Hockey',s:'Scores, standings and history',hof:1});
}

async function archive(){
  const [m,w]=H.champs,r=H.record,N=H.nat,T=dayOf(new Date()),s=pick(H.stars),me=BS[mem.get('fav','')]?.id;
  const t=(art,h,s,go)=>`<button class="tile h" data-go="${go}">${art}<h2>${h}</h2><small>${s}</small></button>`;
  const ch=H.chase.filter(c=>me&&c[3]===me).concat(H.chase.filter(c=>c[3]!==me&&/^\d+ from|No\. [1-5] /.test(c[4]))).slice(0,3);
  const el=page('',brand()+`<h1 class="ttl">History & Records</h1><p class="sub">Every season since 1961-62.</p><div class="home">
  ${t(`<div class="art duo"><span><img src="${img(m[2])}" alt="">Men’s</span><span><img src="${img(w[2])}" alt="">Women’s</span></div>`,'Champions',`${esc(nm(m[2]))} and ${esc(nm(w[2]))} reign`,'champions-men')}
  ${t(`<div class="art g12">${H.cur12.map(s=>`<img src="${img(s.id)}" alt="">`).join('')}</div>`,'Schools','The 12 members','schools')}
  ${t(`<div class="art rh"><span class="lab">Men’s career points</span><div class="num">${r[3]}</div><div><img src="${img(r[2])}" alt="">${esc(r[1])}</div></div>`,'Records','Career and season leaders','records-m-pts')}
  ${t(`<div class="art vs"><img src="img/dartmouth.webp" alt=""><i>VS</i><img src="img/harvard.webp" alt=""></div>`,'Head-to-head','Pick any two teams','h2h')}
  <section class="tile tq"><div class="quiz" style="min-height:330px"></div></section>
  ${t(`<div class="art mini">${N.last.slice(0,2).map(x=>`<div>${PN[x[0]]}<b>${x[1]}</b></div>`).join('')}</div>`,'Rafters','Every title banner','rafters-men')}
  ${t(`<div class="art natl"><div class="num">${N.last[0][1]}</div><span>${N.run.map(esc).join('<br>')}</span></div>`,'NCAA titles',`${esc(nm(N.last[0][2]))}, ${PN[N.last[0][0]].toLowerCase()}`,'ncaa')}
  ${t(`<div class="art find"><i>Lance Nethery</i><span>${ic('find')}Ken Dryden</span><i>Katie King</i></div>`,'Find a player',`Search ${H.players.toLocaleString('en-US')} players`,'players')}
  ${t(`<div class="art rh"><span class="lab">Reached the NHL</span><div class="num">${H.pros.NHL}</div><div>${H.pros.PWHL} in the PWHL</div></div>`,'Pros','NHL, PWHL and Olympians','nhl')}
  <button class="tile wide" data-go="${plr(s[0],s[2],s[1])}">${s[5]?`<img class="face1" src="img/${s[5]}.jpg" alt="">`:badge(s[2])}<span><span class="lab">Player of the day</span><h2>${esc(s[3])}</h2><small>${esc(nm(s[2]))}. ${esc(s[4])}</small></span>${ic('fwd')}</button>
  <div class="sech"><h2>${T.i?'Coming up':'On this day'}</h2>${link('day',T.d.toLocaleDateString('en-US',LD))}</div>
  <div class="list day">${T.g.slice(0,3).map(dayRow).join('')}</div>
  ${ch.length?`<div class="sech"><h2>Chasing history</h2>${link('chase','See all')}</div><div class="list">${ch.map(chaseRow).join('')}</div>`:''}
  <div class="sech"><h2>More</h2></div><div class="list">${[['hof','star','Hall of Fame'],['history','list','Timeline'],[`standings-${P.toLowerCase()}-${end(H.now)-1}`,'bars','Standings, every season'],['olympics','medal','Olympics and Worlds'],['trivia','quiz','Trivia, round of 10']].map(m=>`<button class="row r3" data-go="${m[0]}" style="grid-template-columns:24px 1fr auto"><span class="on2">${ic(m[1])}</span><b>${m[2]}</b>${ic('fwd')}</button>`).join('')}</div>
  </div>`,{t:'History & Records',s:'Every champion, every school, every player',hof:1});
  const n=drawn;need('trivia').then(Q=>{if(n!==drawn)return;const d=daily(Q),box=$('.tq',el);if(!box)return;
    if(d.log.length)box.innerHTML=`<span class="lab">Today’s five</span><h2>${d.log.length<5?`${5-d.log.length} questions to go`:`You got ${d.log.filter(Boolean).length} of 5`}</h2><small>${d.log.length<5?'Finish today’s round to keep your streak.':`${d.streak>1?d.streak+' days in a row':'Day one of your streak'}. New questions tomorrow.`}</small><button class="go" data-go="${d.log.length<5?'daily':'trivia'}">${d.log.length<5?'Keep going':'Play a round of 10'}</button>`;
    else ask(box,d.q[0],ok=>{saveDaily(d,ok)},'<span class="lab" style="margin-bottom:8px">Today’s five, question 1</span>','<button class="go" data-go="daily">Next</button>')}).catch(()=>$('.tq',el)?.remove());
}
const chaseRow=c=>`<button class="row r3" data-go="${plr(c[1],c[3],c[0])}">${badge(c[3])}<span><b>${esc(c[2])}</b><small>${esc(c[4])}</small></span>${ic('fwd')}</button>`;
function chase(){page('',bar()+`<h1 class="ttl">Chasing history</h1><p class="sub">Milestones within reach, through ${fd(H.built,LD)}.</p>${seg(k=>'chase')}${H.chase.some(c=>c[0]===P)?`<div class="list">${H.chase.filter(c=>c[0]===P).map(chaseRow).join('')}</div>`:none('No milestones are close right now.')}`,{t:'Chasing history',s:'ECAC Hockey milestones within reach'})}

/* ================= this season */
const SN=[['scores','Scores'],['games','Schedule'],['table','Standings'],['leaders','Leaders'],['videos','Videos']];
const top5=(k,t)=>bar()+`<h1 class="ttl">${t}</h1>${chips(SN,k,x=>x)}`;
const asOf=()=>S.at?`<p class="foot">Updated ${new Date(S.at).toLocaleString('en-US',{month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})} ET. Scores and stats from College Hockey, Inc.</p>`:'';
const wait0='This season’s numbers didn’t load. Check your connection and try again.';
const endOf=g=>g.ot==='SO'?'Final, shootout':g.ot?'Final, overtime':'Final';
const side=(g,k)=>{const t=g[k],w=k==='h'?g.w>0:g.w<0;return `<span class="sd ${w?'w':''}">${badge(t)}<b>${esc(nm(t))}</b><span class="num">${k==='h'?g.hs:g.as}</span></span>`};
const h2=g=>B[g.h]&&B[g.a]?`h2h-${g.p.toLowerCase()}-${g.a}-${g.h}`:'';
const yt=v=>`href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener" data-yt="${esc(v.id)}" data-t="${esc(v.t)}"`;
const gameTo=g=>h2(g)||(B[g.h]||B[g.a]?`s-${g.p.toLowerCase()}-${B[g.h]?.st==='current'?g.h:g.a}-${end(H.now)-1}`:'');
const scCard=g=>`<button class="scc" ${at(gameTo(g))}><small>${PN[g.p]}, ${fd(g.d)}</small>${side(g,'a')}${side(g,'h')}<small>${endOf(g)}</small></button>`;
const scRow=(g,date)=>`<div class="scr"><button ${at(gameTo(g))}>${side(g,'a')}${side(g,'h')}</button><div class="ft"><small>${date?fd(g.d)+'. ':''}${endOf(g)}${g.k==='c'?'. ECAC game':g.k==='p'?'. ECAC playoffs':''}${g.neu?'. Neutral ice':''}</small>${g.v?`<a ${yt(g.v)} aria-label="Highlights, ${esc(nm(g.a))} and ${esc(nm(g.h))}, on YouTube">${ic('play')}Highlights</a>`:''}</div></div>`;
let sf=0;
const sfSel=()=>`<div class="sel"><select id="sf" aria-label="School"><option value="0">Every school</option>${H.cur12.map(s=>`<option value="${s.id}" ${s.id===sf?'selected':''}>${esc(s.n)}</option>`).join('')}</select></div>`;
const sfOn=el=>{$('#sf',el).onchange=e=>{sf=+e.target.value;render(1)}};
/* days of games: the first few open, a button for the rest */
const days=(G,d,row,n)=>{const D=[];G.forEach(g=>{if(D.at(-1)?.[0]!==d(g))D.push([d(g),[]]);D.at(-1)[1].push(g)});const h=D.map(([x,a])=>head(fd(x,{weekday:'long',month:'long',day:'numeric'}))+`<div class="list">${a.map(g=>row(g)).join('')}</div>`);return h.slice(0,n).join('')+(h.length>n?`<template>${h.slice(n).join('')}</template><button class="go line all" data-more>Show ${h.length-n} more ${h.length-n===1?'day':'days'}</button>`:'')};
function scores(){const G=S.done.filter(g=>g.p===P&&(!sf||has2(g,sf))),t=iso(new Date()),T=coming(g=>g[0]===P&&g[1]===t&&(!sf||g[3]===sf||g[4]===sf));
  sfOn(page('',top5('scores','Scores')+seg(()=>'scores')+sfSel()+(T.length?head('Today')+`<div class="list">${T.map(g=>nextRow(g,0,1)).join('')}</div>`:'')+(G.length?days(G,g=>g.d,scRow,sf?12:5):none(S.at?'No results yet this season.':wait0))+asOf(),{t:'ECAC Hockey scores',s:`${PN[P]} ${H.now}`,hof:1}))}
function games(){const G=coming(g=>g[0]===P&&(!sf||g[3]===sf||g[4]===sf));
  sfOn(page('',top5('games','Schedule')+seg(()=>'games')+sfSel()+(G.length?days(G,g=>g[1],g=>nextRow(g,0,1),sf?20:6):none('No more games on the schedule.'))+asOf(),{t:'Next games',s:'ECAC Hockey schedule',hof:1}))}
const ptsF=v=>v%1?v.toFixed(1):v;
function table(){const R=S.stand[P],k=places(R.map(r=>r[2])),p=P.toLowerCase(),me=BS[mem.get('fav','')]?.id;
  page('',top5('table','Standings')+seg(()=>'table')+(R.length?`<div class="list"><table class="tb stand now"><thead><tr><th>School</th><th>GP</th><th>League</th><th>Pts</th></tr></thead><tbody>${R.map((r,i)=>`<tr ${r[0]===me?'class="me"':''}><td><div><i>${k[i]}</i>${badge(r[0])}<span><button data-go="s-${p}-${r[0]}-${end(H.now)-1}">${esc(nm(r[0]))}</button><small>${rec(r[6],r[7],r[8])} overall</small></span></div></td><td>${r[1]}</td><td>${rec(r[3],r[4],r[5])}</td><td class="num">${ptsF(r[2])}</td></tr>`).join('')}</tbody></table></div><p class="foot">${P==='M'?'Three points for a win in regulation, two for an overtime or shootout win and one for an overtime or shootout loss. A shootout counts as a tie in the record.':'Three points for a win in regulation, two for an overtime win, one for an overtime loss and one and a half for a tie.'} Schools level on points share a place.</p>`:none(wait0))+asOf()+`<div class="btns"><button class="go line" data-go="standings-${p}-${end(H.now)-1}">Standings, every season</button></div>`,{t:`${H.now} standings`,s:R.length?`${nm(R[0][0])} leads the ${PN[P].toLowerCase()} league`:'',img:R.length&&img(R[0][0])})}
const LC=[['pts','Points',6],['g','Goals',4],['a','Assists',5],['w','Wins',4],['gaa','Goals-against',7],['sv','Save percentage',8]];
let lk0='pts';
function leaders(k){if(k)lk0=k;const c=LC.find(x=>x[0]===lk0)||LC[0],A=S.lead[P]?.[c[0]]||[],go=c[2]>5&&c[0]!=='pts',n=places(A.map(r=>c[0]==='gaa'?-r[c[2]]:r[c[2]])),sk=['pts','g','a'].includes(c[0]);
  const sub=r=>sk?(c[0]==='pts'?`${pl(r[4],'goal')}, ${pl(r[5],'assist')}`:pl(r[3],'game')):c[0]==='w'?rec(r[4],r[5],r[6]):rec(r[4],r[5],r[6]),val=r=>c[0]==='gaa'?r[7].toFixed(2):c[0]==='sv'?pct(r[8]):r[c[2]];
  page('',top5('leaders','Leaders')+seg(()=>'leaders-'+c[0])+`<div class="chips">${LC.map(r=>`<button class="chip" data-flat data-go="leaders-${r[0]}" aria-pressed="${r===c}">${r[1]}</button>`).join('')}</div>`+(A.length?fold(A.map((r,i)=>rankRow(n[i],r[1],r[2],`${esc(nm(r[2]))}. ${sub(r)}`,val(r),plr(r[0],r[2],P))),10,'').replace(/Show all (\d+) /,'Show the top $1'):none(wait0))+`<p class="foot">All games, ${H.now}.${go&&!sk?' Goaltenders who have played at least a third of their team’s minutes.':''}</p>`+asOf(),{t:`${PN[P]} ${c[1].toLowerCase()} leaders`,s:A[0]?`${A[0][1]}, ${val(A[0])}`:'',img:A[0]&&img(A[0][2])})}
const vCard=v=>`<a class="vid" ${yt(v)}><span class="th"><img src="img/v/${esc(v.id)}.jpg" alt="" loading="lazy"><i>${ic('play')}</i></span><b>${esc(v.t)}</b><small>${[v.k==='g'?PN[v.p]+' highlights':v.k==='h'?'Hall of Fame':'',(v.d||v.pub)?fd(v.d||v.pub):''].filter(Boolean).join(', ')}</small></a>`;
const vRail=a=>`<div class="rail vr" tabindex="0" aria-label="Videos">${a.map(vCard).join('')}</div>`;
const SOC=[['yt','YouTube','https://www.youtube.com/@ecachockeyleague'],['ig','Instagram','https://www.instagram.com/ecachockey/'],['tw','X','https://x.com/ecachockey'],['fb','Facebook','https://www.facebook.com/ECACHockey']];
const social=()=>`<div class="soc">${SOC.map(x=>`<a href="${x[2]}" target="_blank" rel="noopener">${ic(x[0])}${x[1]}</a>`).join('')}</div>`;
let vk='all';
function videos(){const K=[['all','All'],['g','Game highlights'],['h','Hall of Fame'],['w','Players of the week']],A=S.vid.filter(v=>vk==='all'||v.k===vk),n=12;
  const el=page('',top5('videos','Videos')+`<div class="chips">${K.map(([k,l])=>`<button class="chip" data-vk="${k}" aria-pressed="${k===vk}">${l}</button>`).join('')}</div>${A.length?`<div class="vg">${A.slice(0,n).map(vCard).join('')}${A.length>n?`<template>${A.slice(n).map(vCard).join('')}</template><button class="go line all" data-more>Show ${A.length-n} more</button>`:''}</div>`:none('No videos here yet.')}${OUT?'':'<p class="foot">Videos open in YouTube.</p>'}${head('Follow the league')}${social()}`,{t:'ECAC Hockey videos',s:'Highlights and Hall Calls',hof:1});
  $$('[data-vk]',el).forEach(b=>b.onclick=()=>{vk=b.dataset.vk;render(1)})}
function favSheet(){sheet('Your school',`<p class="sub">Their next game and records go on your home screen.</p><div class="grid">${H.cur12.map(s=>`<button data-setfav="${s.s}"><img src="${img(s.id)}" alt="">${esc(s.n)}</button>`).join('')}</div>${mem.get('fav','')?'<button class="go line" data-setfav="">Clear my school</button>':''}`)}

/* ================= schools */
function schools(){const f=Object.values(B).filter(s=>s.st==='former'&&(s.M||s.W)).sort((a,b)=>a.n.localeCompare(b.n)),b=s=>`<button data-go="${sch(s.id,has(s.id,P)?P:s.M?'M':'W')}"><img src="${img(s.id)}" alt="">${esc(s.n)}</button>`;
  page('',brand()+`<h1 class="ttl">The 12 schools</h1><div class="grid" style="margin-top:16px">${H.cur12.map(b).join('')}</div>${head('Former members')}<div class="grid">${f.map(b).join('')}</div>`,{t:'The 12 schools',s:'ECAC Hockey',hof:1})}
const ban=(t,h,ys,c='',s='')=>ys.length?`<div class="ban ${c}" ${s}><p>${t}</p><h3>${h}</h3><div class="num">${ys.length}</div><div class="ys">${yrs(ys)}</div></div>`:'';
const CATS=[['pts','Points'],['g','Goals'],['a','Assists'],['w','Goalie wins'],['so','Shutouts']];
let topBy='pts';
const topList=(x,p,id)=>{const a=x.top[topBy]||[],k=places(a.map(r=>r[3]));return `<div class="chips" style="margin-bottom:12px">${CATS.filter(c=>x.top[c[0]]).map(c=>`<button class="chip" data-top="${c[0]}" aria-pressed="${c[0]===topBy}">${c[1]}</button>`).join('')}</div>${fold(a.map((r,i)=>`<button class="row" data-go="${plr(r[0],id,p)}"><i>${k[i]}</i><b>${esc(r[1])}</b><span class="num">${r[3]}</span></button>`),5,'leaders').replace('"list"','"list lead"')}`};
async function school(slug,p){
  await league();const s=BS[slug],x=L.school[p][s.id];if(!x)return page('',bar()+`<h1 class="ttl">${esc(s.n)}</h1>${none(`No ${PN[p].toLowerCase()} seasons in the league standings.`)}`);
  P=p;const R=x.rows,y0=R[0][0],y1=R.at(-1)[0],by=new Map(R.map(r=>[r[0],r])),W=r=>r[5]!=null?r.slice(5):r.slice(2,5),V=r=>{const [w,l,t]=W(r);return w+l+t?(w+(t||0)/2)/(w+l+(t||0)):0};
  const ys=Array.from({length:y1-y0+1},(_,i)=>y0+i),q=`-${p.toLowerCase()}-${s.id}`,hof=L.hof.filter(h=>h.program===p&&(h.sids||[]).includes(s.id)),fav=mem.get('fav','')===slug,cur=s.st==='current';
  if(!x.top[topBy])topBy='pts';
  const m=x.mem.replace(/–present$/,''),since=x.mem==='pre-1993 era'?'ECAC member before 1993':m!==x.mem?`ECAC member since ${m.slice(0,4)}`:`ECAC member ${x.mem}`;
  const nx=coming(g=>g[0]===p&&(g[3]===s.id||g[4]===s.id)).slice(0,2),q0=S.stand[p].find(z=>z[0]===s.id),last=S.done.filter(g=>g.p===p&&has2(g,s.id)).slice(0,3),vs=S.vid.filter(v=>v.g&&v.p===p&&v.g.includes(s.n)).slice(0,6),lg=p==='M'?'nhl':'pwhl';
  const tiles=[st(x.tour.length,'ECAC titles'),x.pro?st(x.pro,(p==='M'?'NHL':'PWHL')+' players'):st(x.reg.length,'Season titles'),x.oly?st(x.oly,'Olympians'):st(x.rows.length,'Seasons')];
  const el=page('',bar('',cur?`<button class="round ${fav?'on':''}" data-setfav="${fav?'':slug}" aria-label="${fav?'Remove as your school':'Make this your school'}" aria-pressed="${fav}">${ic('star')}</button>`:'')+`<div class="idt"><img src="${img(s.id)}" alt=""><div><h1 ${s.n.length>8?'class="long"':''}>${esc(s.n)}</h1><small>${esc(since)}</small></div></div>
  ${s.M&&s.W?seg(k=>sch(s.id,k)):''}<div class="three">${tiles.join('')}</div>
  ${x.nat.length+x.tour.length+x.reg.length+x.ff.length?head('Rafters',x.tour.length+x.nat.length?'Tap a banner':'')+`<div class="rail rafters" tabindex="0" aria-label="Championship banners">${[ban('NCAA Division I','National champions',x.nat,'au').replace('<div',`<button data-years="nat${q}"`).replace(/div>$/,'button>'),ban('ECAC Hockey','Tournament champions',x.tour,'au').replace('<div',`<button data-years="tour${q}"`).replace(/div>$/,'button>'),ban('ECAC Hockey','Regular-season champions',x.reg,'',`style="--c:${s.c||'#1f3a6b'}"`),ban('NCAA Division I','Frozen Four',x.ff,'',`style="--c:${s.c||'#1f3a6b'}"`)].join('')}</div>`:''}
  ${q0?head('This season',link(`s${q}-${end(H.now)-1}`,'Full season'))+`<div class="three">${st(`<span>${rec(q0[6],q0[7],q0[8])}</span>`,'Overall')}${st(`<span>${rec(q0[3],q0[4],q0[5])}</span>`,'League')}${st(ord(places(S.stand[p].map(z=>z[2]))[S.stand[p].indexOf(q0)]),pl(q0[2],'point'))}</div><div class="list" style="margin-top:12px">${last.map(g=>scRow(g,1)).join('')}${nx.map(g=>nextRow(g,s.id)).join('')}</div>${vs.length?`<div style="height:12px"></div>${vRail(vs)}`:''}`:''}
  ${head('Every season','Slide across the bars')}<div class="tile"><div class="read"><div><h3></h3><p></p></div><div class="num"></div></div>
   <div class="bars" role="slider" tabindex="0" aria-label="Season" aria-valuemin="0" aria-valuemax="${ys.length-1}">${ys.map(y=>{const r=by.get(y);return r?`<i class="${x.nat.includes(y+1)?'n':x.tour.includes(y+1)?'t':''}" style="height:${V(r)*100}%"></i>`:'<i style="height:0;min-height:0"></i>'}).join('')}</div>
   <div class="axis"><span>${y0}</span><span>${y1+1}</span></div><div class="key">${x.nat.length?'<span style="--k:#fff">National champions</span>':''}${x.tour.length?'<span style="--k:#d4af37">ECAC champions</span>':''}</div><button class="go line" style="margin-top:16px" data-open></button></div>
  ${x.top.pts||x.top.w?head('Career leaders')+`<div id="tops">${topList(x,p,s.id)}</div>`:''}
  ${hof.length?head('In the Hall of Fame')+`<div class="rail">${hof.map(face).join('')}</div>`:''}
  ${x.co.length?head('Head coaches')+fold(x.co.map(c=>`<div class="row r2"><span><b>${esc(c[0])}</b><small>${c[3]===1?se(c[1]):`${c[1]}–${c[2]}, ${pl(c[3],'season')}`}</small></span><span>${c[7]<c[3]?`<span class="num">${rec(c[4],c[5],c[6])}</span>${c[7]?`<small>${c[3]-c[7]} of ${c[3]} seasons on file</small>`:''}`:''}</span></div>`),4,'coaches'):''}
  <div class="btns"><button class="go" data-go="opp${q}">Record against every opponent</button>${x.pro?`<button class="go line" data-lgs="${lg}" data-id="${s.id}">${esc(s.n)} in the ${p==='M'?'NHL':'PWHL'}</button>`:''}</div>`,{t:s.n,s:`${pl(x.tour.length,PN[p].toLowerCase()+' ECAC championship')}`,img:img(s.id)});
  const bx=$('.bars',el),I=$$('i',bx);let on=-1;
  const show=i=>{i=Math.max(0,Math.min(ys.length-1,i));if(i===on)return;I[on]?.classList.remove('on');on=i;I[i].classList.add('on');const y=ys[i],r=by.get(y),n=[];
    if(x.nat.includes(y+1))n.push('National champions');if(x.tour.includes(y+1))n.push('ECAC champions');else if(x.reg.includes(y+1))n.push('Regular-season champions');if(x.ff.includes(y+1)&&!x.nat.includes(y+1))n.push('Frozen Four');
    if(r&&r[5]==null)n.unshift('League games only');if(y===end(H.now)-1)n.unshift('Season in progress');const v=r?rec(...W(r)):'—';
    $('.read h3',el).textContent=se(y);$('.read .num',el).textContent=v;$('.read p',el).textContent=r?n.join(', '):'Not in the league standings';const o=$('[data-open]',el);o.textContent=`Open ${se(y)}`;o.disabled=!r;o.onclick=()=>go(`s${q}-${y}`);bx.setAttribute('aria-valuenow',i);bx.setAttribute('aria-valuetext',`${se(y)}: ${v}`)};
  const px=e=>{const b=bx.getBoundingClientRect();show(Math.floor((e.clientX-b.left)/b.width*ys.length))};
  bx.addEventListener('pointerdown',e=>{bx.setPointerCapture(e.pointerId);px(e)});bx.addEventListener('pointermove',e=>{if(e.pressure||e.pointerType==='mouse')px(e)});
  bx.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();show(on+d)}});
  const best=R.filter(r=>r[5]!=null&&r[5]+r[6]>9).sort((a,b)=>V(b)-V(a))[0]||R.at(-1);show(best[0]-y0);
  el.addEventListener('click',e=>{const b=e.target.closest('[data-top]');if(b){topBy=b.dataset.top;$('#tops',el).innerHTML=topList(x,p,s.id)}});
}
const face=h=>`<button class="face" data-go="hof-${h.id}"><img src="img/${h.id}.jpg" alt="" loading="lazy"><span>${esc(h.name)}</span></button>`;
function yearsSheet(k){const [w,p,id]=k.split('-'),U=p.toUpperCase(),x=L.school[U][id];sheet(w==='nat'?'National titles':'ECAC titles',`<p class="sub">Tap a year for the title run.</p><div class="chips wrap">${[...x[w]].reverse().map(y=>`<button class="chip" data-go="${w==='nat'?'title':'final'}-${p}-${y}">${y}</button>`).join('')}</div>`)}
const gameRow=(g,p,id,go=1)=>{const [,d,site,o,f,a,r,ot,t]=g,n=nm(o);return `<button class="row game" ${at(go&&typeof o==='number'&&t!=='x'?`h2h-${p}-${id}-${o}`:'')}><small>${d?fd(d):''}</small>${badge(o)}<span><b>${site==='A'?'at ':site==='N'?'vs. ':''}${esc(n)}</b>${GT[t]?`<small>${GT[t]}</small>`:''}</span><span class="num"><span class="wl ${r}">${r}</span>${f==null||a==null?'':f+'-'+a}${ot?`<small>${esc(ot)}</small>`:''}</span></button>`};
async function season(p,id,y){
  P=p.toUpperCase();const [,G,F]=await Promise.all([league(),need(`g/${p}-${id}`),need(`pl/${p}-${id}`)]);id=+id;y=+y;
  const x=L.school[P][id],i=x.rows.findIndex(r=>r[0]===y),r=x.rows[i];if(!r)return school(B[id].s,P);
  const n=[];if(x.nat.includes(y+1))n.push(['National champions',`title-${p}-${y+1}`]);if(x.tour.includes(y+1))n.push(['ECAC champions',`final-${p}-${y+1}`]);if(x.reg.includes(y+1))n.push(['Regular-season champions']);if(x.ff.includes(y+1)&&!x.nat.includes(y+1))n.push(['Frozen Four']);
  const sk=[],gk=[];for(const [k,v] of Object.entries(F)){const a=v.sk?.find(z=>+z[0].slice(0,4)===y),b=v.gk?.find(z=>+z[0].slice(0,4)===y);if(a&&a[5]!=null)sk.push([k,v.n,a]);if(b&&b[2])gk.push([k,v.n,b])}
  sk.sort((a,b)=>b[2][5]-a[2][5]||(b[2][3]||0)-(a[2][3]||0));gk.sort((a,b)=>b[2][2]-a[2][2]);
  const g=G.filter(z=>z[0]===y),q=k=>`s-${p}-${id}-${x.rows[k][0]}`,co=x.co.filter(c=>c[1]<=y&&c[2]>y).map(c=>c[0]);
  page('',bar()+`<div class="pick"><button class="round" ${i?at(q(i-1)):'disabled'} data-flat aria-label="Season before">${ic('back')}</button><b>${se(y)}</b><button class="round" ${i<x.rows.length-1?at(q(i+1)):'disabled'} data-flat aria-label="Season after">${ic('fwd')}</button></div>
  <div class="tile hero"><img src="${img(id)}" alt=""><h1>${esc(B[id].n)}</h1><p>${PN[P]} hockey${co.length===1?`, coached by ${esc(co[0])}`:''}</p>${n.length?`<div class="pills" style="justify-content:center">${n.map(z=>z[1]?`<button class="pill" data-go="${z[1]}">${z[0]} ›</button>`:`<span class="pill">${z[0]}</span>`).join('')}</div>`:''}</div>
  <div class="three" style="margin-top:12px">${r[5]!=null?st(`<span style="font-size:.8em">${rec(r[5],r[6],r[7])}</span>`,'Overall'):''}${r[2]!=null?st(`<span style="font-size:.8em">${rec(r[2],r[3],r[4])}</span>`,'League'):''}${r[1]?st(ord(r[1]),'In the ECAC'):''}</div>
  ${sk.length?head('Leading scorers')+fold(sk.map(([k,nme,a])=>`<button class="row r2" data-go="p-${p}-${id}-${k}"><span><b>${esc(nme)}</b><small>${[a[3]!=null&&a[4]!=null?`${pl(a[3],'goal')}, ${pl(a[4],'assist')}`:'',a[2]!=null?pl(a[2],'game'):''].filter(Boolean).join(' in ')}</small></span><span class="num">${a[5]}</span></button>`),5,'scorers'):''}
  ${gk.length?head('Goaltenders')+`<div class="list">${gk.map(([k,nme,a])=>`<button class="row r2" data-go="p-${p}-${id}-${k}"><span><b>${esc(nme)}</b><small>${[a[6]!=null?a[6].toFixed(2)+' GAA':'',a[7]!=null?pct(a[7])+' save percentage':''].filter(Boolean).join(', ')||pl(a[2],'game')}</small></span><span class="num">${a[3]!=null?grec(a[3],a[4],a[5]):''}</span></button>`).join('')}</div>`:''}
  ${head('Every game',g.length?pl(g.length,'game'):'')}${g.length?`<div class="list">${g.map(z=>gameRow(z,p,id)).join('')}</div>`:none('No game results on file for this season.')}
  <div class="btns"><button class="go" data-go="standings-${p}-${y}">${se(y)} league standings</button><button class="go line" data-go="${sch(id,P)}">More from ${esc(B[id].n)}</button></div>`,{t:`${B[id].n} ${se(y)}`,s:r[5]!=null?`${rec(r[5],r[6],r[7])}${n[0]?', '+n[0][0]:''}`:'ECAC Hockey',img:img(id)});
}
async function standings(p,y){
  await league();P=p.toUpperCase();y=+y;const S=L.school[P],R=[];for(const id in S){const r=S[id].rows.find(r=>r[0]===y);if(r)R.push([+id,r])}
  R.sort((a,b)=>(a[1][1]||99)-(b[1][1]||99)||(b[1][2]*2+b[1][4])-(a[1][2]*2+a[1][4]));
  const Y=[...new Set(Object.values(S).flatMap(s=>s.rows.map(r=>r[0])))].sort((a,b)=>a-b),i=Y.indexOf(y),aw=L.awards[`${p}-${y}`]||[],ld=L.lead[`${p}-${y}`]||[],f=L.finals[P].find(f=>f.y===y+1&&f.c);
  if(!R.length)return standings(p,Y.at(-1));
  const b=(k,l,c)=>`<button class="round" ${k==null?'disabled':at(`standings-${p}-${k}`)} data-flat aria-label="${l}">${ic(c)}</button>`;
  page('',bar()+`<h1 class="ttl">Standings</h1><div class="seg" style="margin-top:14px">${['M','W'].map(k=>`<button data-flat data-go="standings-${k.toLowerCase()}-${y}" aria-pressed="${k===P}">${PN[k]}</button>`).join('')}</div>
  <div class="pick">${b(Y[i-1],'Season before','back')}<select data-sel="standings-${p}-" aria-label="Season">${[...Y].reverse().map(k=>`<option value="${k}" ${k===y?'selected':''}>${se(k)}</option>`).join('')}</select>${b(Y[i+1],'Season after','fwd')}</div>
  <div class="list"><table class="tb stand"><thead><tr><th>School</th><th>League</th><th>Overall</th></tr></thead><tbody>${R.map(([id,r])=>`<tr><td>${badge(id)}<button data-go="s-${p}-${id}-${y}">${esc(nm(id))}</button></td><td>${r[2]!=null?rec(r[2],r[3],r[4]):''}</td><td>${r[5]!=null?rec(r[5],r[6],r[7]):''}</td></tr>`).join('')}</tbody></table></div>
  ${f?head('Playoff champion')+`<div class="list">${finalRow(f,p)}</div>`:''}
  ${ld.length||aw.length?head('Season honors')+`<div class="list">${ld.map(l=>`<button class="row r3" ${at(plr(l[1],l[2],P))}>${badge(l[2])}<span><b>${esc(l[0])}</b><small>Scoring champion, ${esc(l[3])} points</small></span></button>`).join('')}${aw.map(a=>`<button class="row r3" ${at(plr(a[2],a[3],P))}>${badge(a[3])}<span><b>${esc(a[1])}</b><small>${esc(a[0])}</small></span></button>`).join('')}</div>`:''}`,{t:`${se(y)} standings`,s:`${PN[P]} ECAC Hockey`});
}
async function opponents(p,id){
  P=p.toUpperCase();const [,G]=await Promise.all([league(),need(`g/${p}-${id}`)]),O=new Map();
  for(const g of G){if(g[8]==='x')continue;const o=O.get(g[3])||[g[3],0,0,0];o['WLT'.indexOf(g[6])+1]++;O.set(g[3],o)}
  const A=[...O.values()],n=o=>o[1]+o[2]+o[3];A.sort((a,b)=>n(b)-n(a)||nm(a[0]).localeCompare(nm(b[0])));
  const el=page('',bar()+`<div class="idt"><img src="${img(id)}" alt=""><div><h1 style="font-size:28px">Every opponent</h1><small>${esc(B[id].n)}, ${PN[P].toLowerCase()}</small></div></div><label class="srch">${ic('find')}<input type="search" placeholder="Find an opponent" aria-label="Find an opponent"></label><div class="list" id="ol"></div><p class="foot">From the results on file. Exhibitions are not counted.</p>`,{t:`${B[id].n} opponents`,s:`${A.length} opponents on record`,img:img(id)});
  const d=q=>{const r=A.filter(o=>norm(nm(o[0])).includes(norm(q)));$('#ol',el).innerHTML=r.map(o=>`<button class="row r3" ${at(typeof o[0]==='number'?`h2h-${p}-${id}-${o[0]}`:'')}>${badge(o[0])}<span><b>${esc(nm(o[0]))}</b><small>${pl(n(o),'game')}</small></span><span class="num" style="font-size:19px">${rec(o[1],o[2],o[3])}</span></button>`).join('')||'<p class="none">No opponent by that name.</p>'};
  $('input',el).oninput=e=>d(e.target.value);d('');
}

/* ================= players */
let fq='',fp='all';
async function players(){
  const s=pick(H.stars),rc=mem.get('recent',[]).filter(r=>B[r[2]]);
  const el=page('',brand()+`<h1 class="ttl">Find a player</h1><label class="srch">${ic('find')}<input type="search" id="fq" value="${esc(fq)}" placeholder="First or last name" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Player name"><button data-clear aria-label="Clear" ${fq?'':'hidden'}>${ic('x')}</button></label><div class="chips">${[['all','All'],['M','Men’s'],['W','Women’s']].map(([k,l])=>`<button class="chip" data-fp="${k}" aria-pressed="${k===fp}">${l}</button>`).join('')}<button class="chip" data-lucky>Surprise me</button></div><div id="res"></div>`,{t:'Find a player',s:`${H.players.toLocaleString('en-US')} players`,hof:1});
  const row=(id,p,sid,n,sub)=>`<button class="row r3" data-go="${plr(id,sid,p)}">${badge(sid)}<span><b>${esc(n)}</b><small>${sub}</small></span>${ic('fwd')}</button>`;
  const start=()=>`${rc.length?head('Recent','<button class="lnk" data-forget>Clear</button>')+`<div class="list">${rc.map(r=>row(r[0],r[1],r[2],r[3],esc(r[4]))).join('')}</div>`:''}${head('Player of the day')}<div class="list">${row(s[0],s[1],s[2],s[3],`${esc(nm(s[2]))}. ${esc(s[4])}`)}</div>${head('Hall of Famers')}<div class="rail">${H.hof.map(h=>face({id:h[0],name:h[1]})).join('')}</div>${head('Browse')}<div class="list">${[['records-m-pts','bars','Record holders'],['nhl','medal','NHL, PWHL and Olympians'],['chase','star','Chasing history']].map(m=>`<button class="row r3" data-go="${m[0]}" style="grid-template-columns:24px 1fr auto"><span class="on2">${ic(m[1])}</span><b>${m[2]}</b>${ic('fwd')}</button>`).join('')}</div>`;
  let D;const draw=async()=>{const q=norm(fq).trim(),R=$('#res',el);$('[data-clear]',el).hidden=!fq;$$('[data-fp]',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.fp===fp));if(q.length<2){R.innerHTML=start();return}
    if(!D){R.innerHTML='<p class="none">Searching…</p>';try{D=(await need('find')).map(r=>[r,norm(r[3])])}catch(e){R.innerHTML=none('The player list didn’t load. Check your connection and try again.');return}if(norm(fq).trim()!==q)return}
    const w=q.split(/\s+/),r=D.filter(([x,k])=>(fp==='all'||x[1]===fp)&&w.every(t=>k.includes(t))).map(([x,k])=>[x,w.every(t=>(' '+k).includes(' '+t))?1:0]).sort((a,b)=>b[1]-a[1]||b[0][6]-a[0][6]);
    R.innerHTML=r.length?`<div class="list">${r.slice(0,40).map(([x])=>row(x[0],x[1],x[2],x[3],`${esc(nm(x[2]))}, ${x[5]-x[4]===1?se(x[4]):span(x[4],x[5])}${fp==='all'?', '+PN[x[1]].toLowerCase():''}`)).join('')}</div>${r.length>40?`<p class="foot">Showing 40 of ${r.length}. Keep typing to narrow it down.</p>`:''}`:none('No players by that name. Try fewer letters.')};
  $('#fq',el).oninput=e=>{fq=e.target.value;draw()};$('[data-clear]',el).onclick=e=>{e.preventDefault();fq='';$('#fq',el).value='';$('#fq',el).focus();draw()};
  el.addEventListener('click',async e=>{const b=e.target.closest('[data-fp],[data-lucky],[data-forget]');if(!b)return;if('fp' in b.dataset){fp=b.dataset.fp;draw()}else if('forget' in b.dataset){rc.length=0;mem.set('recent',[]);draw()}
    else{const a=(await need('find')).filter(x=>x[6]>=60&&(fp==='all'||x[1]===fp)),x=a[Math.random()*a.length|0];go(plr(x[0],x[2],x[1]))}});
  await draw();
}
const POS={F:'Forward',D:'Defense',G:'Goaltender'};
const CUP='<svg viewBox="0 0 40 52" fill="#d4af37" aria-hidden="true"><path d="M8 2h24c0 9-4 13-9 14v5h4v6h3v7h3v14H7V34h3v-7h3v-6h4v-5C12 15 8 11 8 2z"/><path d="M7 38h26v2H7zM10 30h20v1.500H10z" fill="#1b2c4a"/></svg>';
const v0=v=>v??'–',d2=v=>v==null?'–':v.toFixed(2);
function proTile(x,lg){const g=x.w!=null&&x.pts==null||x.goalie,a=[];
  if(x.gp)a.push(g?`${pl(x.gp,'game')}, ${x.w!=null?grec(x.w,x.l,x.t??x.ol):''}${x.so!=null?`, ${pl(x.so,'shutout')}`:''}${x.gaa!=null?`, ${x.gaa.toFixed(2)} GAA`:''}`:`${pl(x.gp,'game')}, ${pl(x.g||0,'goal')}, ${pl(x.a||0,'assist')}, ${pl(x.pts||0,'point')}`);else a.push(`No regular-season ${lg} games yet`);
  if(x.po_gp)a.push(`${pl(x.po_gp,'playoff game')}${g?x.po_w!=null?`, ${pl(x.po_w,'win')}`:'':x.po_pts!=null?`, ${pl(x.po_pts,'point')}`:''}`);
  if(x.now)a.push(`${H.now}: ${x.now}`);(x.awards||'').split('; ').filter(Boolean).forEach(z=>a.push(z));if(x.hhof)a.push('Hockey Hall of Fame');const c=(x.cups||'').split(', ').filter(Boolean);
  return `<div class="tile ${c.length||x.hhof?'gold':''} nhl"><span class="lab">${lg}${x.first?`, ${x.first===x.last?x.first:`${x.first.slice(0,4)}–${end(x.last)}`}`:''}</span><h3 style="margin-bottom:12px">${esc(x.teams||x.now||'')}</h3>${c.length?`<div class="cups" style="margin-top:0">${c.map(y=>`<div>${CUP}${esc(y)}</div>`).join('')}</div>`:''}<ul>${a.map(z=>`<li>${esc(z)}</li>`).join('')}</ul></div>`}
const EV={O:'Olympics',W:'World Championship',J:'World Juniors'},MED=['','Gold','Silver','Bronze'];
const fin=a=>{const f=String(a[3]||'');if(!f)return '';if(a[4])return MED[a[4]];if(f==='DQ')return 'Disqualified';if(f==='B')return 'Pool B';if(/^\d+B$/.test(f))return ord(+f.slice(0,-1))+', Pool B';if(/^T\d+$/.test(f))return 'Tied for '+ord(+f.slice(1));return /^\d+$/.test(f)?ord(+f):f};
const dot=(m,n)=>`<span class="md m${m}" title="${MED[m]}">${n>1?n:''}</span>`;
const intlList=a=>`<div class="list">${a.map(z=>`<div class="row r2"><span><b>${z[1]} ${EV[z[0]]}</b><small>${esc(z[2])}${z[5]!=null?`, ${pl(z[5],'game')}${z[6]!=null?`, ${pl(z[6]+(z[7]||0),'point')}`:''}`:''}</small></span><span><b>${fin(z)}${z[4]?' '+dot(z[4],1):''}</b></span></div>`).join('')}</div>`;
function statTables(x,p,sid){let h='',star=0;const yr=(r)=>{if(!r[1])star=1;const y=+r[0].slice(0,4);return r[1]&&L.school[p][sid]?.rows.some(z=>z[0]===y)?`<button data-go="s-${p.toLowerCase()}-${sid}-${y}">${esc(r[0])}</button>`:esc(r[0])+(r[1]?'':'*')};
  if(x.gk)h+=`<div class="list"><table class="tb"><thead><tr><th>Season</th><th>GP</th><th>Record</th><th>GAA</th><th>SO</th></tr></thead><tbody>${x.gk.map(r=>`<tr><td>${yr(r)}</td><td>${v0(r[2])}</td><td>${grec(r[3],r[4],r[5])}</td><td>${d2(r[6])}</td><td>${v0(r[8])}</td></tr>`).join('')}</tbody>${x.gc&&x.gk.length>1?`<tfoot><tr><td>Career</td><td>${v0(x.gc[0])}</td><td>${grec(x.gc[1],x.gc[2],x.gc[3])}</td><td>${d2(x.gc[4])}</td><td>${v0(x.gc[6])}</td></tr></tfoot>`:''}</table></div>`;
  if(x.sk)h+=`<div class="list" ${h?'style="margin-top:12px"':''}><table class="tb"><thead><tr><th>Season</th><th>GP</th><th>G</th><th>A</th><th>Pts</th></tr></thead><tbody>${x.sk.map(r=>`<tr><td>${yr(r)}</td>${[2,3,4,5].map(i=>`<td>${v0(r[i])}</td>`).join('')}</tr>`).join('')}</tbody>${x.c&&x.sk.length>1?`<tfoot><tr><td>Career</td>${x.c.map(v=>`<td>${v0(v)}</td>`).join('')}</tr></tfoot>`:''}</table></div>`;
  return h?head('Season by season')+h+(star?'<p class="foot">* Before the school joined ECAC Hockey. Not in the career line.</p>':''):''}
async function player(p,sid,id,hid){
  const U=p?.toUpperCase();const [,F]=await Promise.all([league(),id?need(`pl/${p}-${sid}`):0]),x=F?F[id]:null;
  if(id&&!x)return players();if(U)P=U;const m=L.hof.find(h=>h.id===(hid||x?.hof)),n=m?m.name:x.n,s=B[sid];
  if(x){const r=mem.get('recent',[]).filter(z=>z[0]!==+id);r.unshift([+id,U,+sid,n,`${nm(+sid)}, ${span(x.f.slice(0,4),end(x.l))}`]);mem.set('recent',r.slice(0,5))}
  const g=x?.gk&&x.pos!=='F'&&x.pos!=='D'||x?.bk&&x.gc&&!x.c,when=x?(x.f===x.l?x.f:`${x.f.slice(0,4)}–${String(end(x.l)).slice(2)}`):'';
  const s0=m&&(x?.gk||x?.sk)?.[0][0],when2=s0?`${s0.slice(0,4)}–${String(end(x.l)).slice(2)}`:when;
  const now=x&&x.l===H.now;let big='';
  if(m)big=`<div class="tile big" style="flex-direction:row"><div class="num">${esc(m.stats[0][0])}</div><p>${esc(m.stats[0][1])}</p></div><div class="three">${m.stats.slice(1,4).map(z=>st(`<span style="font-size:${z[0].length>7?'.6em':z[0].length>5?'.8em':'1em'}">${esc(z[0])}</span>`,esc(({GAA:'Goals-against','SV%':'Save percentage'})[z[1]]||z[1]))).join('')}</div>`;
  else if(g&&x.gc)big=`<div class="fourth">${st(v0(x.gc[0]),'Games')}${st(v0(x.gc[1]),'Wins')}${st(d2(x.gc[4]),'GAA')}${st(x.gc[5]!=null?pct(x.gc[5]):'–','Save pct')}</div>`;
  else if(x.c)big=`<div class="fourth">${['Games','Goals','Assists','Points'].map((l,i)=>st(v0(x.c[i]),l)).join('')}</div>`;
  const sub=m?`${m.program&&x?`${esc(nm(+sid))} ${g?'goaltender':(POS[x.pos]||'player').toLowerCase()}, ${when2}`:esc(m.school)}`:`${esc(nm(+sid))}, ${when}`;
  const pills=[m?`<button class="pill" data-go="hof">ECAC Hockey Hall of Fame</button>`:'',!m&&POS[x.pos]?`<span class="pill">${POS[x.pos]}</span>`:'',x?.num?`<span class="pill">No. ${esc(x.num)}</span>`:'',now?'<span class="pill">Playing this season</span>':''].filter(Boolean);
  const facts=x?[['Hometown',x.home],['Height',x.ht],['Previous team',x.prev]].filter(f=>f[1]):[];
  const bul=(h,a)=>a?.length?head(h)+`<div class="list"><ul class="bul">${a.map(z=>`<li>${esc(z)}</li>`).join('')}</ul></div>`:'';
  page('pl',bar()+(m?`<div class="ph"><img src="img/${m.id}.jpg" alt="${esc(n)}"></div>`:`<div class="ph lg0" style="--c:${s?.c||'#2a4a7c'}">${s?`<img src="${img(sid)}" alt="">`:''}</div>`)+`<div class="who"><h1>${esc(n)}</h1><p>${m&&x&&s?`<img src="${img(sid)}" alt="">`:''}${sub}</p><div class="pills">${pills.join('')}</div></div>
  ${m?`<p class="lead2">${esc(m.headline||m.tag)}</p>`:''}${big}
  ${x?.rk?head(`On ${esc(nm(+sid))}’s career lists`)+`<div class="chips wrap" style="margin-bottom:0">${x.rk.map(r=>`<button class="chip" ${at(s?sch(sid,U):'')}><span class="num" style="color:var(--gold2);font-size:17px">${ord(r[0])}</span>${r[1]}</button>`).join('')}</div>`:''}
  ${x?statTables(x,U,sid):''}${x?.ro?head('On the roster')+`<div class="list">${x.ro.map(r=>`<div class="row r2"><b>${esc(r[0])}</b><small>${esc({Fr:'Freshman',So:'Sophomore',Jr:'Junior',Sr:'Senior',Gr:'Graduate'}[r[1]]||r[1])}</small></div>`).join('')}</div><p class="foot">No scoring statistics on file.</p>`:''}
  ${(m?.ten||[]).map(t=>t[1].length?head(`Coaching ${esc(t[0])}`)+`<div class="list"><table class="tb"><thead><tr><th>Season</th><th>League</th><th>Overall</th></tr></thead><tbody>${t[1].map(r=>`<tr><td>${esc(r[0])}</td><td>${rec(r[2],r[3],r[4])}</td><td>${r[5]!=null?rec(r[5],r[6],r[7]):'–'}</td></tr>`).join('')}</tbody></table></div>`:'').join('')}
  ${x?.hon?head('Honors')+fold(x.hon.map(h=>`<div class="row r2" style="grid-template-columns:40px 1fr"><span class="num on2">${h[1].length}x</span><span style="text-align:start"><b>${esc(h[0])}</b><small>${h[1].join(', ')}</small></span></div>`),6,'honors').replace('"list"','"list hon"'):''}
  ${m&&S.vid.some(v=>v.h===m.id)?head('Watch')+vRail(S.vid.filter(v=>v.h===m.id)):''}
  ${bul(m?.stats&&!x?'Career highlights':'The ECAC story',m?.ecac)}${m?.era?`<p class="foot">${esc(m.era)}</p>`:''}
  ${x?.pro?head(`${x.pro.lg} career`)+proTile(x.pro,x.pro.lg):''}${x?.int?head('International')+intlList(x.int):''}${bul('Beyond the ECAC',m?.beyond)}
  ${facts.length?head('Details')+`<div class="list det">${facts.map(f=>`<div class="row r2"><small>${f[0]}</small><b>${esc(f[1])}</b></div>`).join('')}</div>`:''}
  <div class="btns">${m?nextHof(m):''}${(s?[+sid]:m?.sids||[]).map(i=>`<button class="go line" data-go="${sch(i,U||m.program)}">More from ${esc(nm(i))}</button>`).join('')}</div>`,{t:n,s:m?`${m.stats[0][0]}, ${m.stats[0][1].toLowerCase()}`:g&&x.gc?.[1]!=null?`${pl(x.gc[1],'win')} at ${nm(+sid)}`:x.c?.[3]!=null?`${pl(x.c[3],'point')} at ${nm(+sid)}`:`${nm(+sid)}, ${when}`,...(m?{pic:`img/${m.id}.jpg`}:{img:s&&img(sid)})});
}
const nextHof=m=>{const i=L.hof.indexOf(m),n=L.hof[(i+1)%L.hof.length];return `<button class="go" data-go="hof-${n.id}">Next inductee: ${esc(n.name)}</button>`};
async function hof(id){await league();const m=L.hof.find(h=>h.id===id);if(m)return player(m.pid?m.program.toLowerCase():null,m.pid?m.sids[0]:null,m.pid,m.id);
  page('',bar()+`<div class="hof tile gold"><img src="img/hof.webp" alt="ECAC Hockey Hall of Fame"><h1 style="font-size:clamp(24px,7.5cqw,34px)">The Inaugural Class</h1><small>Eight careers. One conference.</small></div><div class="hm" style="margin-top:12px">${L.hof.map(h=>`<button class="face" data-go="hof-${h.id}"><img src="img/${h.id}.jpg" alt=""><span>${esc(h.name)}<small>${esc(h.school.replace(/ · /g,', '))}</small></span></button>`).join('')}</div>${S.vid.some(v=>v.k==='h')?head('Watch')+vRail(S.vid.filter(v=>v.k==='h')):''}`,{t:'The Inaugural Class',s:'ECAC Hockey Hall of Fame',hof:1})}

/* ================= champions, finals, banners, national titles */
const finalRow=(f,p)=>f.c?`<button class="row day3" style="grid-template-columns:56px 38px 1fr" data-go="final-${p}-${f.y}"><span class="num" style="font-size:19px;color:var(--gold2)">${f.y}</span>${badge(f.c)}<span style="text-align:start"><b>${esc(nm(f.c))}</b><small>${f.r||f.rn?`Beat ${esc(nm(f.r)||f.rn)}${f.s?' '+esc(f.s):''}`:f.s||''}</small></span></button>`:`<div class="row" style="grid-template-columns:56px 1fr"><span class="num" style="font-size:19px;color:var(--soft)">${f.y}</span><span style="text-align:start"><b>Not held</b><small>${esc(f.note||'')}</small></span></div>`;
async function champions(p){P=p;await league();const F=L.finals[p],q=p.toLowerCase(),f=F[0],D=[...new Set(F.map(x=>Math.floor(x.y/10)*10))];
  const el=page('',bar()+`<h1 class="ttl">Champions</h1>${seg(k=>`champions-${WD[k]}`)}<button class="tile gold hero" style="width:100%" data-go="final-${q}-${f.y}"><img src="${img(f.c)}" alt=""><span class="lab">${f.y} ECAC champion</span><h2>${esc(nm(f.c))}</h2><p>Beat ${esc(nm(f.r))} ${esc(f.s)}</p></button>
  <div class="chips" style="margin-top:16px">${D.map(d=>`<button class="chip" data-jump="d${d}">${d}s</button>`).join('')}</div>${D.map(d=>`<section id="d${d}">${head(`${d}s`)}<div class="list">${F.filter(x=>Math.floor(x.y/10)*10===d).map(x=>finalRow(x,q)).join('')}</div></section>`).join('')}<div class="btns"><button class="go line" data-go="rafters-${WD[p]}">See titles by school</button><button class="go line" data-go="ncaa">National titles</button></div>`,{t:`${nm(f.c)}, ${f.y} champions`,s:`${PN[p]} ECAC Hockey`,img:img(f.c)});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-jump]');if(b)$('#'+b.dataset.jump,el).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})}
const runList=(r,me)=>`<div class="list">${r.map(g=>`<button class="row game" ${at(typeof g[3]==='number'?`h2h-${P.toLowerCase()}-${me}-${g[3]}`:'')}><small>${g[0]?fd(g[0]):''}</small>${badge(g[3])}<span><b>${esc(nm(g[3]))}</b>${g[1]?`<small>${esc(g[1])}</small>`:''}</span><span class="num"><span class="wl ${g[2]}">${g[2]}</span>${g[4]}-${g[5]}${g[6]?`<small>${esc(g[6])}</small>`:''}</span></button>`).join('')}</div>`;
async function final(p,y){await league();P=p.toUpperCase();y=+y;const f=L.finals[P].find(x=>x.y===y);if(!f?.c)return champions(P);
  const s=L.school[P][f.c],r=L.runs[`e-${p}-${y}`],n=L.runs[`n-${p}-${y}`],no=s.tour.filter(z=>z<=y).length,who=(a,sub)=>`<button class="row r3" ${at(B[a[2]]?plr(a[1],a[2],P):'')}>${badge(a[2])}<span><b>${esc(a[0])}</b><small>${sub}</small></span></button>`;
  page('',bar()+`<div class="tile gold hero"><img src="${img(f.c)}" alt=""><span class="lab">${y} ${PN[P].toLowerCase()} ECAC champion</span><h1>${esc(nm(f.c))}</h1><p>${f.r||f.rn?`Beat ${esc(nm(f.r)||f.rn)}${f.s?' '+esc(f.s):''}`:esc(f.s)}${f.v?`<br><small>${esc(f.v)}</small>`:''}</p><div class="pills" style="justify-content:center"><span class="pill">${no===1?'Their first title':`Title No. ${no}`}</span>${s.nat.includes(y)?`<button class="pill" data-go="title-${p}-${y}">National champions ›</button>`:''}</div></div>
  ${r?head('The title run')+runList(r[1],r[0]):''}
  ${f.mop.length?head('Most Outstanding Player')+`<div class="list">${f.mop.map(m=>who(m,esc(nm(m[2])))).join('')}</div>`:''}
  ${f.reg.length?head('Regular-season champion')+`<div class="list">${f.reg.map(i=>`<button class="row r3" ${at(L.school[P][i]?`s-${p}-${i}-${y-1}`:'')}>${badge(i)}<b>${esc(nm(i))}</b></button>`).join('')}</div>`:''}
  ${f.team.length?head('All-tournament team')+fold(f.team.map(t=>who(t,esc([nm(t[2]),t[3]&&t[3]+' team'].filter(Boolean).join(', ')))),6,'players'):''}
  <div class="btns"><button class="go" data-go="s-${p}-${f.c}-${y-1}">${esc(nm(f.c))}, ${se(y-1)}</button><button class="go line" data-go="standings-${p}-${y-1}">${se(y-1)} standings</button></div>`,{t:`${nm(f.c)}, ${y} champions`,s:`${PN[P]} ECAC Hockey`,img:img(f.c)})}
async function ncaa(){await league();page('',bar()+`<h1 class="ttl">National titles</h1><p class="sub">Won by schools while they were ECAC members.</p><div class="list">${L.nat.map(n=>`<button class="row" style="grid-template-columns:56px 38px 1fr" data-go="title-${n[0].toLowerCase()}-${n[1]}"><span class="num" style="font-size:19px;color:var(--gold2)">${n[1]}</span>${badge(n[2])}<span style="text-align:start"><b>${esc(nm(n[2]))}</b><small>${PN[n[0]]}, beat ${esc(n[3])} ${n[4]}-${n[5]}${n[6]?` (${esc(String(n[6]).toUpperCase())})`:''}</small></span></button>`).join('')}</div>`,{t:'National titles',s:`${L.nat.length} won by ECAC Hockey teams`})}
async function title(p,y){await league();P=p.toUpperCase();const n=L.nat.find(x=>x[0]===P&&x[1]===+y);if(!n)return ncaa();const r=L.runs[`n-${p}-${y}`];
  page('',bar()+`<div class="tile gold hero"><img src="${img(n[2])}" alt=""><span class="lab">${y} ${PN[P].toLowerCase()} national champion</span><h1>${esc(nm(n[2]))}</h1><p>Beat ${esc(n[3])} ${n[4]}-${n[5]}${n[6]?` (${esc(String(n[6]).toUpperCase())})`:''}</p></div>${r?head('The title run')+runList(r[1],r[0]):''}<div class="btns"><button class="go" data-go="s-${p}-${n[2]}-${y-1}">${esc(nm(n[2]))}, ${se(y-1)}</button><button class="go line" data-go="ncaa">Every national title</button></div>`,{t:`${nm(n[2])}, ${y} national champions`,s:`${PN[P]} hockey`,img:img(n[2])})}
async function rafters(p){P=p;await league();const S=L.school[p],nat=Object.keys(S).filter(i=>S[i].nat.length).sort((a,b)=>S[b].nat.length-S[a].nat.length),mem=H.cur12.filter(s=>S[s.id]).sort((a,b)=>S[b.id].tour.length-S[a.id].tour.length||a.n.localeCompare(b.n)),old=Object.keys(S).filter(i=>B[i].st==='former'&&S[i].tour.length);
  const b=(id,ys,c,l)=>`<button class="ban ${c}" data-go="${sch(id,p)}" style="--c:${B[id].c||'#1f3a6b'}"><img src="${img(id)}" alt=""><h3>${esc(nm(+id))}</h3>${ys.length?`<div class="num">${ys.length}</div><div class="ys">${ys.length>9?`${ys[0]} to ${ys.at(-1)}`:yrs(ys)}</div>`:'<div class="ys">Still chasing the first</div>'}</button>`;
  page('',bar()+`<h1 class="ttl">Rafters</h1>${seg(k=>`rafters-${WD[k]}`)}${nat.length?head('National champions')+`<div class="raft">${nat.map(i=>b(i,S[i].nat,'au')).join('')}</div>`:''}${head('ECAC champions')}<div class="raft">${mem.map(s=>b(s.id,S[s.id].tour,'')).join('')}</div>${old.length?head('Former members')+`<div class="raft">${old.map(i=>b(i,S[i].tour,'')).join('')}</div>`:''}`,{t:'The rafters',s:`${PN[p]} championship banners`})}

/* ================= records */
const RC=[['pts','Career points'],['g','Career goals'],['a','Career assists'],['w','Career wins'],['so','Career shutouts'],['spts','Season points'],['sg','Season goals'],['sa','Season assists'],['sw','Season wins']];
let rs='current';
async function records(p,k){await league();P=p.toUpperCase();const c=RC.find(r=>r[0]===k)||RC[0];k=c[0];const a=L.recs[P][rs][k]||[],n=places(a.map(r=>r[3]));
  const row=(r,i)=>rankRow(n[i],r[1],r[2],`${esc(nm(r[2]))}${r[4]?', '+esc(r[4]):''}`,r[3],plr(r[0],r[2],P));
  const el=page('',bar()+`<h1 class="ttl">Records</h1><div class="seg" style="margin-top:14px">${['M','W'].map(q=>`<button data-flat data-go="records-${q.toLowerCase()}-${k}" aria-pressed="${q===P}">${PN[q]}</button>`).join('')}</div><div class="chips">${RC.map(r=>`<button class="chip" data-flat data-go="records-${p}-${r[0]}" aria-pressed="${r===c}">${r[1]}</button>`).join('')}</div>
  <div class="sel"><select id="rs" aria-label="Which schools"><option value="current">Current members</option><option value="former" ${rs==='former'?'selected':''}>Former members</option></select></div>${a.length?fold(a.map(row),10,'').replace(/Show all (\d+) /,'Show the top $1'):none('No records on file for this list.')}<p class="foot">${/^s(pts|g|a|w)$/.test(k)?'Seasons played while the school was an ECAC Hockey member.':'Counts every ECAC Hockey season, all games. A player is listed only when every one of those seasons has the stat.'}</p>`,{t:`${PN[P]} ${c[1].toLowerCase()}`,s:a[0]?`${a[0][1]}, ${a[0][3]}`:'',img:a[0]&&img(a[0][2])});
  $('#rs',el).onchange=e=>{rs=e.target.value;render(1)}}

/* ================= head-to-head */
let duo=[];
const RIV={M:[[4,6],[2,10],[9,11],[6,12],[7,12],[3,4],[5,6],[8,12]],W:[[4,6],[2,10],[2,3],[3,4],[6,12],[7,12],[5,6],[8,12]]};
function h2hPick(){duo=duo.filter(i=>has(i,P));const slot=i=>duo[i]?`<button class="slot on" data-drop="${i}"><img src="${img(duo[i])}" alt=""><b>${esc(nm(duo[i]))}</b><small>Tap to change</small></button>`:`<div class="slot"><span class="q">?</span><b>${i?'Second':'First'} team</b><small>Pick below</small></div>`;
  const b=s=>`<button data-duo="${s.id}" aria-pressed="${duo.includes(s.id)}" ${duo.includes(s.id)?'style="opacity:.35"':''}><img src="${img(s.id)}" alt="">${esc(s.n)}</button>`,f=Object.values(B).filter(s=>s.st==='former'&&s[P]).sort((a,b)=>a.n.localeCompare(b.n));
  page('',bar()+`<h1 class="ttl">Head-to-head</h1>${seg(()=>'h2h')}<div class="pair">${slot(0)}<i>VS</i>${slot(1)}</div><div class="chips">${RIV[P].map(([x,y])=>`<button class="chip" data-go="h2h-${P.toLowerCase()}-${x}-${y}">${esc(nm(x))} and ${esc(nm(y))}</button>`).join('')}</div><div class="grid">${H.cur12.filter(s=>s[P]).map(b).join('')}</div>${head('Former members')}<div class="grid">${f.map(b).join('')}</div>`,{t:'Head-to-head',s:'Any two teams'})}
async function h2h(p,a,b){a=+a;b=+b;P=p.toUpperCase();if(!B[a]&&B[b])[a,b]=[b,a];const [,G]=await Promise.all([league(),need(`g/${p}-${a}`)]);const A=G.filter(g=>g[3]===b&&g[8]!=='x').sort((x,y)=>x[0]-y[0]||(x[1]||'z').localeCompare(y[1]||'z'));duo=[a,b];
  const R=f=>{const x=A.filter(f);return['W','L','T'].map(r=>x.filter(g=>g[6]===r).length)},all=R(()=>1),an=esc(nm(a)),bn=esc(nm(b)),bd=(i)=>B[i]?`<button ${at(has(i,P)?sch(i,P):'')}><img src="${img(i)}" alt=""><b>${esc(nm(i))}</b></button>`:`<div>${badge(i)}<b>${esc(nm(i))}</b></div>`;
  const top=`<div class="pair">${bd(a)}<i>VS</i>${bd(b)}</div>`,tail=`<div class="btns"><button class="go line" data-go="h2h">Pick two other teams</button></div>`;
  if(!A.length)return page('',bar()+top+none(`No ${PN[P].toLowerCase()} games between these two are on file.`)+tail,{t:`${nm(a)} and ${nm(b)}`,s:'No games on file'});
  const ten=[['At '+an,g=>g[2]==='H'],['At '+bn,g=>g[2]==='A'],['Neutral ice',g=>g[2]==='N'],['Postseason',g=>g[8]==='p'||g[8]==='n']].map(([l,f])=>[l,R(f)]).filter(x=>x[1].some(Boolean));
  let k=A.length-1,n=0;const s=A[k][6];while(k>=0&&A[k][6]===s){n++;k--}
  const big=(w,d)=>A.filter(g=>g[6]===w&&g[4]!=null&&g[5]!=null).sort((x,y)=>(y[4]-y[5])*d-(x[4]-x[5])*d)[0],bw=[[a,big('W',1)],[b,big('L',-1)]].filter(z=>z[1]);
  const when=g=>g[1]?fd(g[1],FY):se(g[0]),row=g=>`<div class="row" style="grid-template-columns:38px 1fr auto">${badge(g[6]==='W'?a:g[6]==='L'?b:a)}<span><b>${g[6]==='T'?'Tied':`${g[6]==='W'?an:bn} won`}</b><small>${when(g)}${g[2]==='H'?`, at ${an}`:g[2]==='A'?`, at ${bn}`:g[2]==='N'?', neutral ice':''}${g[8]==='p'||g[8]==='n'?`. ${GT[g[8]]}`:''}</small></span><span class="num">${g[4]==null||g[5]==null?'':Math.max(g[4],g[5])+'-'+Math.min(g[4],g[5])}${g[7]?`<small>${esc(g[7])}</small>`:''}</span></div>`;
  page('',bar()+`${has(b,'M')&&has(b,'W')&&has(a,'M')&&has(a,'W')?`<div class="seg">${['M','W'].map(q=>`<button data-flat data-go="h2h-${q.toLowerCase()}-${a}-${b}" aria-pressed="${q===P}">${PN[q]}</button>`).join('')}</div>`:''}${top}
  <div class="tile"><div class="sum"><div><div class="num">${all[0]}</div><p>${an} wins</p></div><div><div class="num" style="color:var(--ink)">${all[2]}</div><p>Ties</p></div><div><div class="num">${all[1]}</div><p>${bn} wins</p></div></div><div class="split">${[all[0],all[1],all[2]].map((v,i)=>`<i style="flex:${v};order:${[0,2,1][i]};${v?'':'display:none;'}background:${['var(--gold)','#5d79a8','#e8ecf4'][i]}"></i>`).join('')}</div><small>${pl(A.length,'game')}${A[0][0]?` since ${A[0][0]}`:''}. ${s==='T'?`The last ${n>1?n+' games were ties':'game was a tie'}.`:`${s==='W'?an:bn} won the last ${n>1?n+' in a row':'one'}.`}</small></div>
  ${ten.length?head('Where they play',`${an} record`)+`<div class="list">${ten.map(t=>`<div class="row r2"><b>${t[0]}</b><span class="num">${rec(...t[1])}</span></div>`).join('')}</div>`:''}
  ${bw.length?head('Biggest wins')+`<div class="list">${bw.map(z=>row(z[1])).join('')}</div>`:''}
  ${head('Every game')}${fold([...A].reverse().map(row),5,'games')}<p class="foot">From the results on file. Exhibitions are not counted.</p>${tail}`,{t:`${nm(a)} and ${nm(b)}`,s:`${nm(a)} is ${rec(...all)} all time`,img:img(a)})}

/* ================= pros and internationals */
const PT=[['nhl','NHL'],['pwhl','PWHL'],['olympics','Olympics'],['worlds','Worlds'],['juniors','World Juniors']];
let pv='pts',ps=0,iv='year',iy=0;
const pidOf=x=>[...x.sch].reverse().find(s=>s[2]),schOf=x=>[...new Set(x.sch.map(s=>nm(s[0])))].join(' and '),lk=x=>norm(x.name.replace(/^\S+ /,'')+' '+x.name);
let cards=[];
const pRow=(x,p,sub,val,i)=>{const h=pidOf(x),s=x.sch.at(-1)[0];const a=h?`data-go="${plr(h[2],h[0],p)}"`:`data-card="${cards.push(x)-1}"`;return `<button class="row ${i?'r4':'r3'}" ${a}>${i?`<i>${i}</i>`:''}${badge(s)}<span><b>${esc(x.name)}</b><small>${sub}</small></span><span class="num">${val??''}</span></button>`};
const schSel=(A)=>{const c={};A.forEach(x=>new Set(x.sch.map(s=>s[0])).forEach(i=>c[i]=(c[i]||0)+1));return `<select id="ps" aria-label="School"><option value="0">Every school</option>${Object.keys(c).sort((a,b)=>nm(+a).localeCompare(nm(+b))).map(i=>`<option value="${i}" ${+i===ps?'selected':''}>${esc(nm(+i))} (${c[i]})</option>`).join('')}</select>`};
async function pros(lg){const [,D]=await Promise.all([league(),need('pros')]);cards=[];const nhl=lg==='nhl',p=nhl?'M':'W',A=D[nhl?'NHL':'PWHL'];
  const V=[['pts','Points'],['g','Goals'],['gp','Games'],['w','Goalie wins'],...(nhl?[['cups','Stanley Cups']]:[]),['now','Playing now'],['all','A to Z']];if(!V.some(v=>v[0]===pv))pv='pts';if(ps&&!A.some(x=>x.sch.some(s=>s[0]===ps)))ps=0;
  const a=A.filter(x=>!ps||x.sch.some(s=>s[0]===ps)),cn=x=>x.cups?x.cups.split(',').length:0,by=(x,y)=>lk(x).localeCompare(lk(y));let r,rows,num=0;
  const when=x=>x.first?(x.first===x.last?x.first:x.now?`since ${x.first.slice(0,4)}`:`${x.first.slice(0,4)}–${end(x.last)}`):x.now||'';
  if(['pts','g','gp','w'].includes(pv)){num=1;r=a.filter(x=>x[pv]>0&&(pv==='w'?x.goalie||x.pos==='G':pv==='gp'||x.pos!=='G')).sort((x,y)=>y[pv]-x[pv]||by(x,y))}else if(pv==='cups')r=a.filter(cn).sort((x,y)=>cn(y)-cn(x)||by(x,y));else r=a.filter(x=>pv==='all'||x.now).sort(by);
  const k=num?places(r.map(x=>x[pv])):0;rows=r.map((x,i)=>pRow(x,p,esc([schOf(x),pv==='cups'?x.cups:pv==='now'?x.now:when(x)].filter(Boolean).join(', ')),num?x[pv].toLocaleString('en-US'):pv==='cups'?cn(x)+'x':'',num?k[i]:0));
  const el=page('',bar()+`<h1 class="ttl">${nhl?`${A.length} in the NHL`:`${A.length} in the PWHL`}</h1><p class="sub">Players from ECAC Hockey schools.</p>${chips(PT,lg,k=>k)}<div class="sel"><select id="pv" aria-label="Show">${V.map(v=>`<option value="${v[0]}" ${v[0]===pv?'selected':''}>${v[1]}</option>`).join('')}</select>${schSel(A)}</div>${rows.length?fold(rows,num?15:25,'players'):none('No players on this list.')}<p class="foot">Regular-season totals through ${fd(D.set[(nhl?'NHL':'PWHL')+' totals through'],FY)}.</p>`,{t:`ECAC Hockey in the ${nhl?'NHL':'PWHL'}`,s:pl(A.length,'player')});
  $('#pv',el).onchange=e=>{pv=e.target.value;render(1)};$('#ps',el).onchange=e=>{ps=+e.target.value;render(1)}}
async function intl(ev,name){const [,D]=await Promise.all([league(),need('pros')]);cards=[];if(ev==='J')P='M';const ya=x=>x.a.filter(a=>a[0]===ev),pre=iv==='pre'&&P==='M',A0=(pre?D.P:D[P]).filter(x=>ya(x).length);if(ps&&!A0.some(x=>x.sch.some(s=>s[0]===ps)))ps=0;const A=A0.filter(x=>!ps||x.sch.some(s=>s[0]===ps));
  const Y=[...new Set(A.flatMap(x=>ya(x).map(a=>a[1])))].sort((a,b)=>b-a),v=iv==='pre'&&!pre?'year':iv;if(!Y.includes(iy))iy=Y[0];const md=x=>[1,2,3].map(m=>ya(x).filter(a=>a[4]===m).length),mt=x=>{const c=md(x);return(c[0]+c[1]+c[2])*1e4+c[0]*100+c[1]},dots=x=>md(x).map((n,i)=>n?dot(i+1,n):'').join(''),ts=x=>[...new Set(ya(x).map(a=>a[2]))].join(', '),by=(x,y)=>lk(x).localeCompare(lk(y));let rows;
  if(v==='year')rows=A.map(x=>[x,ya(x).find(a=>a[1]===iy)]).filter(z=>z[1]).sort((x,y)=>(x[1][4]||9)-(y[1][4]||9)||x[1][2].localeCompare(y[1][2])||by(x[0],y[0])).map(([x,a])=>pRow(x,P,esc([schOf(x),a[2],fin(a)].filter(Boolean).join(', ')),a[4]?dot(a[4],1):''));
  else if(v==='medals')rows=A.filter(mt).sort((x,y)=>mt(y)-mt(x)||by(x,y)).map(x=>pRow(x,P,esc(`${schOf(x)}, ${ts(x)}`),dots(x)));
  else rows=A.sort(by).map(x=>pRow(x,P,esc(`${schOf(x)}, ${ya(x).map(a=>a[1]).slice(0,3).join(', ')}${ya(x).length>3?' and more':''}`),dots(x)));
  const i=Y.indexOf(iy),T={O:'Olympians',W:'at the Worlds',J:'at World Juniors'}[ev],V=[['year','By year'],['medals','Medal winners'],['all','Everyone A to Z'],...(P==='M'&&ev!=='J'?[['pre','Before 1961-62']]:[])];
  const el=page('',bar()+`<h1 class="ttl">${A0.length} ${T}</h1><p class="sub">${pre?'They left school before the league’s first season.':'Players from ECAC Hockey schools.'}</p>${chips(PT,name,k=>k)}${ev==='J'?'':seg(()=>name)}<div class="sel"><select id="iv" aria-label="Show">${V.map(z=>`<option value="${z[0]}" ${z[0]===v?'selected':''}>${z[1]}</option>`).join('')}</select>${schSel(A0)}</div>
  ${v==='year'&&Y.length?`<div class="pick"><button class="round" data-iy="${Y[i+1]||''}" ${Y[i+1]?'':'disabled'} aria-label="Earlier">${ic('back')}</button><select id="iy" aria-label="Year">${Y.map(y=>`<option ${y===iy?'selected':''}>${y}</option>`).join('')}</select><button class="round" data-iy="${Y[i-1]||''}" ${Y[i-1]?'':'disabled'} aria-label="Later">${ic('fwd')}</button></div>`:''}${rows.length?fold(rows,25,'players'):none('No players on this list.')}<p class="foot">${dot(1,1)} Gold ${dot(2,1)} Silver ${dot(3,1)} Bronze${ev==='O'?'':`. Rosters are complete for the United States${ev==='J'?' and Canada':''}. Other countries are partial.`}</p>`,{t:`ECAC Hockey at the ${ev==='O'?'Olympics':ev==='W'?'Worlds':'World Juniors'}`,s:`${pl(A0.length,PN[P].toLowerCase()+' player')}`});
  $('#iv',el).onchange=e=>{iv=e.target.value;render(1)};$('#ps',el).onchange=e=>{ps=+e.target.value;render(1)};const z=$('#iy',el);if(z)z.onchange=e=>{iy=+e.target.value;render(1)};$$('[data-iy]',el).forEach(b=>b.onclick=()=>{iy=+b.dataset.iy;render(1)})}
const card=x=>sheet(esc(x.name),`<p class="sub">${esc(schOf(x))}</p>${x.a?intlList(x.a):proTile(x,x.first?'NHL':'PWHL')}`);

/* ================= history */
const HT=[['history','Timeline'],['day','On this day']];
async function history_(){await league();const T=L.time.filter(e=>e.program===P||e.program==='B');page('',bar()+`<h1 class="ttl">The story of ECAC Hockey</h1>${chips(HT,'history',k=>k)}${seg(()=>'history')}<div class="tl" style="margin-top:18px">${T.map(e=>`<div class="tile"><span class="num">${esc(e.label)}</span><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p>${e.schools.length?`<div class="lg">${e.schools.map(n=>Object.values(B).find(s=>s.n===n)).filter(Boolean).slice(0,6).map(s=>`<img src="${img(s.id)}" alt="${esc(s.n)}">`).join('')}</div>`:''}</div>`).join('')}</div>`,{t:'The story of ECAC Hockey',s:'A timeline',hof:1})}
let dy;
async function day(){await league();const n=new Date();dy??=dayOf(n).d;const T=H.days[`${two(dy.getMonth()+1)}-${two(dy.getDate())}`]||[],o=T.filter(g=>g[1]===P),l=dy.toLocaleDateString('en-US',LD),mv=k=>dayOf(new Date(dy.getFullYear(),dy.getMonth(),dy.getDate()+k),k).d;
  const el=page('',bar()+`<h1 class="ttl">On this day</h1>${chips(HT,'day',k=>k)}<div class="pick"><button class="round" data-dy="-1" aria-label="Day before">${ic('back')}</button><b>${l}</b><button class="round" data-dy="1" aria-label="Day after">${ic('fwd')}</button></div><div class="list day">${T.map(dayRow).join('')}</div><p class="foot">Up to six games from each date. Try your birthday.</p>`,{t:`On this day, ${l}`,s:T[0]?gline(T[0][2],T[0][3],T[0][4],T[0][5]).replace(/&#(\d+);/g,(_,c)=>String.fromCharCode(c))+`, ${T[0][0]}`:''});
  $$('[data-dy]',el).forEach(b=>b.onclick=()=>{dy=mv(+b.dataset.dy);render(1)})}

/* ================= trivia */
let quiz=null,qp='all';
function ask(box,q,done,top,foot){
  box.innerHTML=`<div class="quiz">${top}<div class="${q.img?'ph2':''}">${q.img?`<img class="pic" src="img/${q.img}.jpg" alt="Photo of a Hall of Famer">`:''}<h2>${esc(q.q)}</h2></div><div class="ans">${q.o.map((o,i)=>`<button data-a="${i}"><i>${'ABCD'[i]}</i>${esc(o)}</button>`).join('')}</div><div class="fb" role="status"></div></div>`;
  $$('[data-a]',box).forEach(b=>b.onclick=()=>{const i=+b.dataset.a;$$('[data-a]',box).forEach((z,k)=>{z.disabled=true;if(k===q.a){z.className='ok';z.insertAdjacentHTML('beforeend',ic('ok'))}else if(k===i){z.className='no';z.insertAdjacentHTML('beforeend',ic('x'))}else z.className='off'});
    done?.(i===q.a);$('.fb',box).innerHTML=`<span><b>${i===q.a?'Correct.':'Not quite.'}</b> ${esc(q.w)}</span>${foot}`});
}
/* a round never has more than two questions of one kind */
const deal=(Q,n,r,skip=[])=>{const c={},o=[];for(const q of shuf(Q,r)){if((c[q.k]||0)>=(n>5?2:1)||skip.includes(q.k))continue;c[q.k]=(c[q.k]||0)+1;o.push(q);if(o.length===n)break}return o};
const progress=(q,log,i)=>`<div class="prog">${q.map((_,k)=>`<i class="${k<i?(log[k]?'ok':'no'):k===i?'cur':''}"></i>`).join('')}</div>`;
function daily(Q){const n=dnum(new Date()),s=mem.get('daily',{}),q=deal(Q,5,seeded(n*7919),['face']);return{n,q,log:s.n===n?s.log:[],streak:s.n===n?s.streak:s.done===n-1?s.streak:0}}
function saveDaily(d,ok){d.log.push(ok);const s=mem.get('daily',{});if(d.log.length===5)d.streak=(s.done===d.n-1?s.streak||0:0)+1;mem.set('daily',{n:d.n,log:d.log,streak:d.streak,done:d.log.length===5?d.n:s.done})}
async function dailyPage(){const Q=await need('trivia'),d=daily(Q),n=d.log.length,ok=d.log.filter(Boolean).length;
  const el=page('q',brand()+'<div></div>',{t:n===5?`${ok} of 5 today`:'Today’s five',s:'Can you beat my ECAC Hockey trivia score?',hof:1}).lastChild;
  if(n===5){el.innerHTML=`<div class="quiz score"><span class="lab" style="font-size:16px">Today’s five</span><div class="num">${ok}/5</div><div class="strk">${d.log.map(z=>`<i class="${z?'ok':''}">${ic(z?'ok':'x')}</i>`).join('')}</div><p>${d.streak>1?`<b>${d.streak} days</b> in a row.`:'Day one of your streak.'} New questions tomorrow.</p><button class="go" data-go="trivia">Play a round of 10</button><button class="go line" data-share>${ic('share')}Share my score</button></div>`;return}
  ask(el,d.q[n],r=>{saveDaily(d,r);$$('.prog i',el)[n].className=r?'ok':'no'},`<div class="meta"><span class="on2">Today’s five</span><span>${n+1} of 5</span></div>${progress(d.q,d.log,n)}`,`<button class="go" data-go="daily">${n<4?'Next':'Score'}</button>`)}
async function trivia(){const Q=await need('trivia');
  if(!quiz){const A=Q.filter(q=>qp==='all'||q.p===qp);quiz={q:shuf([...shuf(A.filter(q=>q.img)).slice(0,1),...deal(A,9,Math.random,['face'])]),i:0,log:[]}}
  const Z=quiz,n=Z.log.filter(Boolean).length,el=page('q',brand()+'<div></div>',{t:`${n} of 10`,s:'Can you beat my ECAC Hockey trivia score?',hof:1}).lastChild,T=Z.q.length;
  if(Z.i>=T){el.innerHTML=`<div class="quiz score"><span class="lab" style="font-size:16px">Your score</span><div class="num">${n}/${T}</div><p>${n>=9?'Hall of Fame material.':n>=6?'You know your ECAC Hockey.':'Plenty of history left to explore.'}</p><button class="go" data-again>Play again</button>${daily(Q).log.length<5?'<button class="go line" data-go="daily">Play today’s five</button>':''}<button class="go line" data-share>${ic('share')}Share my score</button></div>`;return}
  ask(el,Z.q[Z.i],ok=>{Z.log[Z.i]=ok;$$('.prog i',el)[Z.i].className=ok?'ok':'no'},
   `<div class="meta"><span>${Z.i+1} of ${T}</span><div class="pickp">${[['all','All'],['M','Men’s'],['W','Women’s']].map(([k,l])=>`<button data-qp="${k}" aria-pressed="${k===qp}">${l}</button>`).join('')}</div></div>${progress(Z.q,Z.log,Z.i)}`,`<button class="go" data-next>${Z.i<T-1?'Next':'Score'}</button>`)}

/* ================= sheets */
let from;
const sheet=(t,h)=>{from=document.activeElement;$('#sheet').innerHTML=`<div class="sh" role="dialog" aria-label="${t}"><header><h2>${t}</h2><button class="round" data-x aria-label="Close">${ic('x')}</button></header>${h}</div>`;$('#sheet').hidden=false;$('#sheet .round').focus({preventScroll:true})};
const hide=()=>{const s=$('#sheet');if(!s.hidden&&$('iframe',s))s.innerHTML='';s.hidden=true};   // closing also stops a video
const play=(id,t)=>sheet('Watch',`<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${esc(id)}?autoplay=1&playsinline=1&rel=0" title="${esc(t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="vt">${esc(t)}</p><a class="go line" href="https://www.youtube.com/watch?v=${esc(id)}" target="_blank" rel="noopener">Open in YouTube</a>`);
const shut=()=>{hide();from?.focus?.({preventScroll:true})};
const menu=()=>{const w=WD[P],y=end(H.now)-1,l=a=>`<div class="list">${a.map(m=>`<button class="row" data-go="${m[0]}">${ic(m[2])}${m[1]}</button>`).join('')}</div>`;
  sheet('Explore',`<div class="menu"><span class="lab" style="margin-top:0">This season</span>${l([['scores','Scores','cal'],['games','Schedule','cal'],['table','Standings','bars'],['leaders','Stat leaders','star'],['videos','Videos','yt']])}<span class="lab">All time</span>${l([['archive','History & Records','list'],['hof','Hall of Fame','star'],[`champions-${w}`,'Champions','cup'],[`rafters-${w}`,'Rafters','flag'],['ncaa','National titles','cup'],[`records-${P.toLowerCase()}-pts`,'Records','bars'],['h2h','Head-to-head','vs']])}<span class="lab">People</span>${l([['players','Find a player','find'],['nhl','NHL and PWHL','medal'],['olympics','Olympics and Worlds','medal'],['chase','Chasing history','star']])}<span class="lab">History</span>${l([['history','Timeline','list'],['day','On this day','cal'],[`standings-${P.toLowerCase()}-${y}`,'Standings, every season','bars'],['daily','Today’s five','quiz'],['trivia','Trivia, round of 10','quiz']])}<span class="lab">Follow the league</span>${social()}</div>`)};
async function share(){const c=shareAs||{t:'ECAC Hockey history',s:'',hof:1};
  if(OUT&&navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:c.t,text:[c.t,c.s].filter(Boolean).join('. '),url:LINK+location.hash});return}catch(e){if(e.name==='AbortError')return}}
  sheet('Share',`<div class="sc">${c.pic?`<img class="bgi" src="${c.pic}" alt="">`:`<img class="lg" src="${c.img||'img/hof.webp'}" alt="">`}${c.pic||c.img?'<img class="hl" src="img/hof.webp" alt="">':''}<h3 style="font-size:${c.t.length>18?9:12}cqw">${esc(c.t)}</h3><p>${esc(c.s)}</p></div><button class="go" data-copy>Copy link</button><p class="note">Paste the link into a text, an email or a post.</p>`)}
async function copy(){const u=LINK+location.hash;try{await navigator.clipboard.writeText(u);toast('Link copied.')}catch(e){toast(u)}}

/* ================= routing */
const sc={};let trail=[],here='',tab=0,fail=0;
const go=h=>{hide();if((location.hash.slice(1)||'home')===h)render();else location.hash=h};
const ROUTES=[[/^home$/,home,0],[/^archive$/,archive,3],[/^schools$/,schools,2],[/^players$/,players,3],[/^trivia$/,trivia,3],[/^daily$/,dailyPage,3],[/^hof$/,()=>hof(),3],[/^hof-([a-z-]+)$/,hof,3],[/^ken-dryden$/,()=>hof('ken-dryden'),3],
 [/^s-([mw])-(\d+)-(\d{4})$/,season,2],[/^opp-([mw])-(\d+)$/,opponents,2],[/^standings-([mw])-(\d{4})$/,standings,3],[/^p-([mw])-(\d+)-(\d+)$/,player,3],[/^champions-(men|women)$/,w=>champions(w==='men'?'M':'W'),3],[/^final-([mw])-(\d{4})$/,final,3],[/^title-([mw])-(\d{4})$/,title,3],[/^ncaa$/,ncaa,3],[/^rafters-(men|women)$/,w=>rafters(w==='men'?'M':'W'),3],
 [/^records-([mw])-([a-z]+)$/,records,3],[/^h2h$/,h2hPick,3],[/^h2h-([mw])-(\d+)-(\d+)$/,h2h,3],[/^(nhl|pwhl)$/,pros,3],[/^olympics$/,()=>intl('O','olympics'),3],[/^worlds$/,()=>intl('W','worlds'),3],[/^juniors$/,()=>intl('J','juniors'),3],[/^history$/,history_,3],[/^day$/,day,3],[/^scores$/,scores,1],[/^games$/,games,1],[/^table$/,table,1],[/^leaders$/,()=>leaders(),1],[/^leaders-([a-z]+)$/,leaders,1],[/^videos$/,videos,1],[/^chase$/,chase,3],
 [/^([a-z-]+)-(men|women)$/,(s,w)=>BS[s]?school(s,w==='men'?'M':'W'):schools(),2]];
const TABS=[['home','Home','home'],['scores','Season','cal'],['schools','Schools','school'],['archive','History','cup'],['','Explore','menu']];
async function render(keep){
  const h=location.hash.slice(1)||'home',n=++drawn,old=$('.page',view);if(old)sc[here]=old.scrollTop;const top=keep===1||flat?old?.scrollTop:back?sc[h]:h==='home'?sc.home:0;
  let m;const r=ROUTES.find(r=>m=h.match(r[0]))||ROUTES[0];m||=[];hide();tab=r[2];back=false;
  $('nav').innerHTML=TABS.map(([g,l,i],k)=>`<button ${g?`data-go="${g}"`:'data-menu'} ${k===tab?'aria-current="page"':''}>${ic(i)}${l}</button>`).join('');
  const slow=setTimeout(()=>{if(n===drawn)view.innerHTML='<p class="wait">Loading…</p>'},400);
  try{await r[1](...m.slice(1))}catch(e){if(n===drawn){console.error(e);page('',bar()+`<div class="tile hero"><h2>That didn’t load</h2><p>Check your connection and try again.</p><button class="go" data-retry style="margin-top:12px">Try again</button></div>`)}}
  clearTimeout(slow);if(n!==drawn)return;here=h;mem.set('p',P);const el=$('.page',view);if(el){if(keep===1||flat)el.style.animation='none';el.scrollTop=top||0;$$('.chips:not(.wrap)',el).forEach(c=>{const b=$('[aria-pressed=true]',c);if(b)c.scrollLeft=b.offsetLeft-(c.clientWidth-b.offsetWidth)/2})}flat=false;
}
let back=false,flat=false;
addEventListener('hashchange',()=>{const h=location.hash.slice(1)||'home';if(flat)trail.pop();if(back)trail.pop();else trail.push(h);render()});
function goBack(){if(trail.length>1){back=true;const h=trail[trail.length-2];history.replaceState(history.state,'',location.href);location.hash=h}else go(['home','scores','schools','archive','home'][tab])}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sheet').hidden)shut()});
document.addEventListener('change',e=>{const d=e.target.dataset;if(d.sel){flat=true;go(d.sel+e.target.value)}});
document.addEventListener('click',e=>{
  const a=OUT&&!e.metaKey&&!e.ctrlKey&&e.target.closest('a[data-yt]');if(a){e.preventDefault();return play(a.dataset.yt,a.dataset.t)}
  if(e.target.id==='sheet')return shut();
  const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if('go' in d){if(d.p)P=d.p;const same=(location.hash.slice(1)||'home')===d.go;if('flat' in d){if(same)return render(1);flat=true}if(d.go==='home'&&same){sc.home=0;$('.page',view)?.scrollTo({top:0,behavior:'smooth'});return hide()}if(d.go==='day')dy=null;go(d.go)}
  else if('back' in d)goBack();else if('share' in d)share();else if('menu' in d)menu();else if('x' in d)shut();else if('copy' in d)copy();else if('retry' in d)render();
  else if('more' in d){const t=b.previousElementSibling;b.replaceWith(t.content)}
  else if('fav' in d)favSheet();else if('setfav' in d){const f=BS[d.setfav];mem.set('fav',d.setfav);shut();render(1);toast(f?`${f.n} is now your school.`:'Your school is cleared.')}
  else if('years' in d)yearsSheet(d.years);else if('lgs' in d){ps=+d.id;pv='gp';go(d.lgs)}else if('card' in d)card(cards[+d.card]);
  else if('duo' in d){const i=+d.duo;if(duo.includes(i))return;duo=duo.length<2?[...duo,i]:[duo[0],i];if(duo.length===2)go(`h2h-${P.toLowerCase()}-${duo[0]}-${duo[1]}`);else render(1)}else if('drop' in d){duo.splice(+d.drop,1);render(1)}
  else if('next' in d){quiz.i++;render()}else if('again' in d){quiz=null;render()}else if('qp' in d){qp=d.qp;quiz=null;render(1)}
});
/* back on screen after ten minutes: look for newer scores, and redraw only the pages that show them */
document.addEventListener('visibilitychange',async()=>{if(document.hidden||!H||Date.now()-got<6e5)return;const a=S.at;await season0();if(S.at!==a&&/^(home|scores|games|table|leaders.*|videos)$/.test(location.hash.slice(1)||'home'))render(1)});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({quiz,qp,fq}));
const start=s=>{if(s?.quiz)quiz=s.quiz;if(s?.qp)qp=s.qp;fq=s?.fq||'';
  need('home').then(d=>{H=d;for(const [id,n,s,st,M,W,c] of d.schools)B[id]=BS[s]={id,n,s,st,M,W,c};H.cur12=d.schools.filter(s=>s[3]==='current').map(s=>B[s[0]]);trail=[location.hash.slice(1)||'home'];return season0()}).then(()=>render()).catch(()=>{view.innerHTML='<p class="wait">The history data didn’t load. Close this page and open it again.</p>'})};
hot?.ready?hot.ready(start):start(hot?.data);
}
