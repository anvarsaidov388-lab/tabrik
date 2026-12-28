'use strict';
const $=i=>document.getElementById(i),T=window.Telegram&&Telegram.WebApp,Q=new URLSearchParams(location.search);
const inTg=!!(T&&T.platform&&T.platform!=='unknown'),BOT=(Q.get('b')||'ProTabrik_bot').replace(/\W/g,''),num=(k,d)=>/^\d{1,7}$/.test(Q.get(k)||'')?+Q.get(k):d;
const PR={n:num('n',50),p:num('p',100),nc:num('nc',0),pc:num('pc',0),free:num('fr',1)};
const EV={newyear:'Yangi yil',birthday:'Tug‘ilgan kun',wedding:'To‘y taklifnomasi',womens:'8-mart',navruz:'Navro‘z',hayit:'Hayit'};
const TONES={qizil:['Qizil','#a3222f'],yashil:['Yashil','#1f7a58'],kok:['Ko‘k','#2c62a8'],binafsha:['Binafsha','#7550b0'],oltin:['Oltin','#e2b25a'],och:['Och','#f4efe6'],qora:['Qora','#1b1b22']};
let D,ev='newyear',tone='',tier='oddiy',cur=0,photo=null,F={name:'',from:'',text:'',date:'',place:''},scr='home',V='?v=3';
try{const s=JSON.parse(localStorage.getItem('pt')||'{}');for(const k in F)if(typeof s[k]==='string')F[k]=s[k]}catch(e){}
const keep=()=>{try{localStorage.setItem('pt',JSON.stringify(F))}catch(e){}};
if(T)try{T.ready();T.expand();T.setHeaderColor&&T.setHeaderColor('#0a1226');T.setBackgroundColor&&T.setBackgroundColor('#0a1226');T.disableVerticalSwipes&&T.disableVerticalSwipes()}catch(e){}
const hap=(k,v)=>{try{const h=T&&T.HapticFeedback;h&&(k==='i'?h.impactOccurred(v||'light'):k==='n'?h.notificationOccurred(v):h.selectionChanged())}catch(e){}};
/* ---- tovush ---- */
let ac,mus=true,started=false;try{mus=localStorage.getItem('mus')!=='0'}catch(e){}
function A(){if(!ac)try{ac=new(window.AudioContext||webkitAudioContext)}catch(e){}if(ac&&ac.state==='suspended')ac.resume();return ac}
function tone_(f,d,g,ty='sine',dl=0){if(!mus||!A())return;const t=ac.currentTime+dl,o=ac.createOscillator(),v=ac.createGain();o.type=ty;o.frequency.value=f;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.004);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d)}
const tick=()=>{tone_(1900,.05,.05,'triangle');tone_(950,.07,.04)},bell=(f=1318)=>[[1,.13,1.5],[2.01,.05,1],[2.76,.035,.7],[5.4,.015,.35]].forEach(([r,g,d])=>tone_(f*r,d,g)),chime=()=>[1047,1319,1568,2093].forEach((f,i)=>setTimeout(()=>bell(f),i*75));
const au=$('au');au.volume=.55;
function music(on){$('mus').classList.toggle('on',on);if(on)au.play().catch(()=>$('mus').classList.remove('on'));else au.pause()}
addEventListener('pointerup',()=>{if(!started){started=true;if(mus)music(true)}});
$('mus').onclick=()=>{const on=!$('mus').classList.contains('on');mus=on;try{localStorage.setItem('mus',on?'1':'0')}catch(e){}started=true;music(on)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)au.pause();else if(started&&mus)music(true)});
/* ---- bosilish effekti ---- */
const PS='.btn,.ev,.row,.chip,.cd1,.tier,.ph,#mus';let dn;
document.addEventListener('pointerdown',e=>{const b=e.target.closest(PS);if(!b||b.disabled)return;b.classList.add('p');dn=b;requestAnimationFrame(()=>b.classList.add('dn'));const r=b.getBoundingClientRect(),s=document.createElement('i'),z=Math.max(r.width,r.height)*2;if(b.id!=='mus'){s.className='rp';s.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px;width:${z}px;height:${z}px`;b.append(s);setTimeout(()=>s.remove(),560)}});
const up=()=>{if(dn){const b=dn;dn=null;setTimeout(()=>b.classList.remove('dn'),70)}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
document.addEventListener('click',e=>{const b=e.target.closest(PS);if(!b)return;const g=b.classList.contains('gold');hap('i',g?'medium':'light');g?bell(1568):tick();if(g)burst(e.clientX||innerWidth/2,e.clientY||innerHeight/2)},true);
/* ---- qor ---- */
const sc=$('snow'),sx=sc.getContext('2d');let SW,SH,fl=[],ps=[],wind=0,lx=null,hid=false;
const spr=[0,1,2].map(k=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);[[0,.95],[[.45,.62,.2][k],[.9,.75,.38][k]],[1,0]].forEach(([o,a])=>g.addColorStop(o,`rgba(255,255,255,${a})`));x.fillStyle=g;x.fillRect(0,0,32,32);return c});
function size(){const r=Math.min(devicePixelRatio||1,1.5);SW=innerWidth;SH=innerHeight;sc.width=SW*r;sc.height=SH*r;sx.setTransform(r,0,0,r,0,0);const n=Math.min(95,Math.round(SW*SH/4200));fl=[...Array(n)].map(()=>nf(Math.random()*SH));cw()}
function nf(y=-20){const z=Math.random();return{x:Math.random()*SW,y,z,r:z>.93?7+Math.random()*7:1+z*2.6,p:Math.random()*6.3,s:18+z*46}}
function burst(x,y,n=22){for(let i=0;i<n;i++){const a=Math.random()*6.3,v=60+Math.random()*190;ps.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,r:1.5+Math.random()*3.5,l:1})}}
addEventListener('pointermove',e=>{if(lx!==null)wind=Math.max(-160,Math.min(160,wind+(e.clientX-lx)*1.6));lx=e.clientX},{passive:true});addEventListener('pointerup',()=>lx=null);
let pt=0;function snow(t){requestAnimationFrame(snow);if(document.hidden)return;const dt=Math.min(.05,(t-pt)/1000);pt=t;sx.clearRect(0,0,SW,SH);wind*=.975;const dim=scr==='home'?1:.6;
 for(const f of fl){f.y+=f.s*(f.r>6?1.7:1)*dt;f.x+=(Math.sin(f.p+t/1400*(.6+f.z))*12+wind*(.3+f.z))*dt;if(f.y>SH+16)Object.assign(f,nf());if(f.x>SW+16)f.x=-14;if(f.x<-16)f.x=SW+14;sx.globalAlpha=(f.r>6?.32:.45+.5*f.z)*dim;sx.drawImage(spr[f.r>6?2:f.z>.5?0:1],f.x-f.r,f.y-f.r,f.r*2,f.r*2)}
 ps=ps.filter(p=>(p.l-=dt*1.25)>0);for(const p of ps){p.vy+=260*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;sx.globalAlpha=p.l;sx.drawImage(spr[0],p.x-p.r,p.y-p.r,p.r*2,p.r*2)}sx.globalAlpha=1}
/* ---- tabrik chizish (bot bilan bir xil joylashuv) ---- */
const AR={open:[270,1120,780,720,290,160],narrow:[240,1130,680,650,290,150],wreath:[270,1085,640,640,325,145],card:[240,1120,690,670,350,145],notch:[240,1120,690,670,350,145],arch:[330,1130,640,660,405,140],round:[300,1130,640,660,350,145],oval:[290,1075,640,640,325,140]},TS=[1,.92,1.04,1.12,.74,.84,.92],NS=[1,.98,1.14],ims={};
const fonts=Promise.all(['t0','t1','t2','t3','t4','t5','t6','n0','n1','n2','sans'].map(n=>new FontFace('C'+n,`url(${n}.woff2)`,/n0|n2|sans/.test(n)?{weight:'100 900'}:{}).load().then(f=>document.fonts.add(f)).catch(()=>0)));
const im=b=>new Promise((ok,no)=>{const i=new Image,u=URL.createObjectURL(b);i.onload=()=>{ok(i);URL.revokeObjectURL(u)};i.onerror=no;i.src=u});
/* suratlar bitta faylga yig'ilgan: kichiklari birdan, kattasi faqat kerakli bo'lagi (Range) yuklanadi */
const packs={},pack=e=>packs[e]||(packs[e]=fetch(`t_${e}.bin${V}`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(x=>{delete packs[e];throw x}));
const get=(big,e,i)=>{const k=(big?'b':'t')+e+i;return ims[k]||(ims[k]=(big?(()=>{const[a,z]=D[e].b[i];return fetch(`b_${e}.bin${V}`,{headers:{Range:`bytes=${a}-${z-1}`}}).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer().then(q=>r.status===206?q:q.slice(a,z))})})():pack(e).then(q=>q.slice(...D[e].t[i]))).then(q=>im(new Blob([q],{type:'image/webp'}))).catch(x=>{delete ims[k];throw x}))};
const mc=document.createElement('canvas').getContext('2d');
function wrap(t,f,w){mc.font=f;const o=[];for(const p of t.split('\n')){let c='';for(const x of p.split(/\s+/).filter(Boolean)){const q=(c+' '+x).trim();if(mc.measureText(q).width<=w||!c)c=q;else{o.push(c);c=x}}o.push(c)}return o}
function fit(t,k,s,w,n,wt){for(;;){const f=`${wt||400} ${s}px C${k}`,l=wrap(t,f,w);if((l.length<=n&&l.every(x=>mc.measureText(x).width<=w))||s<=15)return[f,l,s];s-=2}}
function norm(s){return(s||'').replace(/['`ʻʼ´’]/g,'‘').replace(/[^\u0000-\u024f\u0400-\u04b3‘“”–—…№\n]/g,'').replace(/[ \t]+/g,' ').trim()}
function draw(c,e,i,big){const m=D[e].d[i];c.dataset.k=e+i;return Promise.all([(big?get(1,e,i).catch(()=>get(0,e,i)):get(0,e,i)),fonts]).then(([im])=>{if(c.dataset.k!==e+i)return;const W=big?720:360;c.width=W;c.height=W*1.25;const x=c.getContext('2d'),z=W/1080;x.drawImage(im,0,0,W,W*1.25);x.scale(z,z);
 let[top,bot,tw,bw,cy,r]=AR[m.layout];if(m.shift){top=335;cy=465;r=135}if(m.short)bot=1035;top=m.top||top;bot=m.bottom||bot;tw=m.tw||tw;bw=m.bw||bw;cy=m.cy||cy;r=m.r||r;
 const w=e==='wedding',ph={name:w?'Sardor va Malika':'Dilnoza opa',from:'Jasur va oilasi',date:'15-yanvar, soat 18:00',place:'Urganch, “Xiva” to‘yxonasi'},g=k=>norm(F[k])||ph[k],body=tier!=='oddiy'&&norm(F.text)||D[e].body;
 const tf=m.font,nf=/[Ҳҳ]/.test(g('name')+g('from'))?2:tf%3,pic=big&&tier==='premium'&&photo;
 if(pic){x.save();x.fillStyle=m.acc;x.beginPath();x.arc(540,cy,r+10,0,7);x.fill();x.beginPath();x.arc(540,cy,r,0,7);x.clip();const s=Math.max(2*r/pic.width,2*r/pic.height),pw=pic.width*s,q=pic.height*s;x.drawImage(pic,540-pw/2,cy-r-(q-2*r)*.4,pw,q);x.restore();top=cy+r+26}
 const lay=k=>{const b=[],add=(t,K,s,col,n,lh,gap,wt,mw=bw)=>{const[f,l,S]=fit(t,K,Math.floor(s*k),mw,n,wt);b.push([f,l,col,S*lh,gap*k])};
  if(w){add(D[e].title,'t'+tf,132*TS[tf],m.acc,1,1.2,20,0,tw);add(body,'sans',33,m.ink,5,1.42,36,500);add(g('name'),'n'+nf,78*NS[nf],m.acc,2,1.15,32,700);add(g('date'),'sans',40,m.ink,2,1.3,12,700);add(g('place'),'sans',34,m.ink,2,1.35,0,500)}
  else{add(D[e].title,'t'+tf,112*TS[tf],m.acc,2,1.14/TS[tf]**.35,32,0,tw);add(g('name'),'n'+nf,82*NS[nf],m.ink,2,1.15,28,700);add(body,'sans',34,m.ink,6,1.45,32,500);add('— '+g('from'),'n'+nf,41*NS[nf],m.acc,2,1.25,0,700,bw-70)}
  return[b,b.reduce((a,q)=>a+q[1].length*q[3]+q[4],0)]};
 let k=pic?.86:1,b,h;for(;;){[b,h]=lay(k);if(h<=bot-top||k<.5)break;k-=.04}
 let y=top+Math.max(0,(bot-top-h)/2);x.textAlign='center';x.textBaseline='middle';for(const[f,l,col,lh,gp]of b){x.font=f;x.fillStyle=col;for(const q of l){x.fillText(q,540,y+lh/2);y+=lh}y+=gp}
 if(tier==='oddiy'&&big){const t=`@${BOT} da yasaldi`;x.font='600 27px Csans';const q=x.measureText(t).width/2+24;x.fillStyle='#14141c';x.beginPath();x.roundRect?x.roundRect(540-q,1288,2*q,48,24):x.rect(540-q,1288,2*q,48);x.fill();x.fillStyle='#fff';x.fillText(t,540,1313)}
 }).catch(()=>{})}
/* ---- ekranlar ---- */
const show=s=>{scr=s;document.querySelectorAll('.scr').forEach(m=>m.classList.toggle('on',m.id===s));if(T&&T.BackButton)try{s==='home'?T.BackButton.hide():T.BackButton.show()}catch(e){}};
const back=()=>{hap('i');if(scr==='view'){show('list');paint()}else show(scr==='list'?'types':'home')};if(T&&T.BackButton)try{T.BackButton.onClick(back)}catch(e){}
addEventListener('popstate',()=>{if(scr!=='home')back()});const push=()=>{if(!inTg)history.pushState(1,'')};
function price(s,c){return c?`${s?s+' ⭐ yoki ':''}${c/1000} ming`:s+' ⭐'}
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)};
const SUB={newyear:'Yaqinlarga Yangi yil tabrigi',birthday:'Ism yozilgan tabrik',wedding:'Sana, vaqt va manzil bilan',womens:'Ona, opa-singil va ustozga',navruz:'Bahor bayrami tabrigi',hayit:'Hayit ayyomi tabrigi'};
const send=o=>{const msg=JSON.stringify(o);setTimeout(()=>{if(inTg&&T.sendData&&!T.initData)T.sendData(msg);else if(inTg){toast('Chatdagi “Tabrik yasash” tugmasi orqali oching');setTimeout(()=>T.openTelegramLink(`https://t.me/${BOT}?start=app`),1500)}else location.href=`https://t.me/${BOT}?start=app`},650)};
const MX=num('m',0),MC=num('mc',0);$('more').innerHTML=(MX||MC?`<button class=row data-a=custom><svg viewBox="0 0 24 24"><path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/></svg><div><b>Maxsus tabrik</b><span>Xohishingizni yozasiz, alohida yasab beramiz</span></div><u>${price(MX,MC)}</u></button>`:'')+(Q.has('m')?`<button class=row data-a=ref><svg viewBox="0 0 24 24"><rect x=4 y=10 width=16 height=10 rx=1.5 /><path d="M3 7h18v3H3zM12 7v13M12 7c-5 0-5-4-3-4s3 4 3 4 1-4 3-4 2 4-3 4"/></svg><div><b>Bepul tabrik olish</b><span>2 ta do‘stingizni taklif qiling</span></div></button>`:'');
$('more').onclick=e=>{const b=e.target.closest('.row');if(b){chime();hap('n','success');send({v:1,a:b.dataset.a})}};
$('evs').innerHTML=Object.entries(EV).map(([k,v])=>`<button class=ev data-e=${k}><img src=ev_${k}.webp${V} alt=""><b>${v}<span>${SUB[k]}</span></b></button>`).join('');
$('evs').onclick=e=>{const b=e.target.closest('.ev');if(b)open_(b.dataset.e)};$('go').onclick=()=>{$('types').scrollTop=0;push();show('types')};$('sw').onclick=()=>{$('types').scrollTop=0;show('types')};
const FD={g:[['name','Kimga','Dilnoza opa',40],['from','Kimdan','Jasur va oilasi',40]],w:[['name','Kelin va kuyov','Sardor va Malika',45],['date','Sana va soat','15-yanvar, soat 18:00',45],['place','Manzil','Urganch, “Xiva” to‘yxonasi',70]]};
const flds=()=>FD[ev==='wedding'?'w':'g'];
function open_(e){if(!D)return;ev=e;tone='';$('lt').textContent=EV[e];
 $('form').innerHTML=flds().map(([k,l,p,n])=>`<label data-k=${k}><span>${l}</span><input maxlength=${n} placeholder="${p}" enterkeyhint=done autocomplete=off></label>`).join('')+'<label data-k=text><span>O‘z matningiz (Normal va Premium)</span><textarea rows=2 maxlength=220 placeholder="Bo‘sh qoldirsangiz, tayyor matn yoziladi"></textarea></label>';
 $('form').querySelectorAll('label').forEach(l=>{const i=l.lastElementChild,k=l.dataset.k;i.value=F[k];i.oninput=()=>{F[k]=i.value;keep();clearTimeout(open_.t);open_.t=setTimeout(paint,90)};i.onkeydown=x=>{if(x.key==='Enter'&&i.tagName==='INPUT')i.blur()};i.onfocus=()=>hap('s')});
 chips();grid();$('list').scrollTop=0;push();show('list')}
function chips(){const have=new Set(D[ev].d.map(m=>m.tone));$('chips').innerHTML='<button class="chip" data-t="">Hammasi</button><button class=chip data-t=free>Bepul</button>'+(D[ev].d.some(m=>m.real)?'<button class=chip data-t=real>Suratli</button>':'')+Object.entries(TONES).filter(([k])=>have.has(k)).map(([k,[n,c]])=>`<button class=chip data-t=${k}><i style="background:${c}"></i>${n}</button>`).join('');mark()}
const mark=()=>$('chips').querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.t===tone));
$('chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;tone=b.dataset.t;mark();grid();const l=$('list'),y=document.querySelector('.bar').offsetTop;if(l.scrollTop>y)l.scrollTop=y};
const ids=()=>D[ev].d.map((m,i)=>i).filter(i=>!tone||(tone==='free'?D[ev].d[i].free:tone==='real'?D[ev].d[i].real:D[ev].d[i].tone===tone)).sort((a,b)=>(D[ev].d[b].real||0)-(D[ev].d[a].real||0)||a-b);
const vis=new Set,io=new IntersectionObserver(es=>es.forEach(x=>{const c=x.target.firstElementChild;if(x.isIntersecting){vis.add(x.target);dt(x.target)}else{vis.delete(x.target);c.dataset.k='';c.width=c.height=0}}),{root:$('list'),rootMargin:'350px'});
const dt=b=>{const t=tier;tier=F.text.trim()?'normal':'oddiy';draw(b.firstElementChild,ev,+b.dataset.i,false);tier=t};
function paint(){vis.forEach(b=>{const t=tier;draw(b.firstElementChild,ev,+b.dataset.i,false)})}
function grid(){io.disconnect();vis.clear();$('grid').innerHTML=ids().map(i=>`<button class=cd1 data-i=${i} aria-label="${i+1}-dizayn"><canvas></canvas>${D[ev].d[i].free?'<em>Bepul</em>':''}</button>`).join('');$('grid').querySelectorAll('.cd1').forEach(b=>io.observe(b))}
$('grid').onclick=e=>{const b=e.target.closest('.cd1');if(b)view(+b.dataset.i)};
function cw(){const h=innerHeight-(innerHeight<640?250:318);document.documentElement.style.setProperty('--cw',Math.round(Math.min(innerWidth*.8,h*.8,430))+'px')}
let L=[];
function view(i){L=ids();cur=L.indexOf(i);const fr=D[ev].d[i].free;if(!fr&&tier==='oddiy')tier='normal';if(fr&&!F.text.trim()&&tier==='normal')tier='oddiy';
 $('rail').innerHTML=L.map(()=>'<div><canvas></canvas></div>').join('');push();show('view');tiers();const r=$('rail');r.style.scrollSnapType='none';requestAnimationFrame(()=>{r.scrollLeft=r.children[cur].offsetLeft-(innerWidth-r.children[cur].offsetWidth)/2;r.style.scrollSnapType='';near()})}
function near(){[...$('rail').children].forEach((d,k)=>{d.classList.toggle('cur',k===cur);const c=d.firstChild;if(Math.abs(k-cur)<2){if(!c.width||c.dataset.k!==ev+L[k])draw(c,ev,L[k],false).then(()=>draw(c,ev,L[k],true));else draw(c,ev,L[k],true)}else if(c.width){c.dataset.k='';c.width=c.height=0}});$('vn').textContent=`${L[cur]+1}-dizayn`}
$('rail').onscroll=()=>{const r=$('rail'),w=r.children[0].offsetWidth+14,k=Math.max(0,Math.min(L.length-1,Math.round((r.scrollLeft)/w)));if(k!==cur){cur=k;hap('s');if(!D[ev].d[L[cur]].free&&tier==='oddiy')tier='normal';tiers();near()}};
$('rail').onclick=e=>{const d=e.target.closest('.rail>div');if(d)d.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})};
function tiers(){const fr=D[ev].d[L[cur]].free;$('tiers').innerHTML=[['oddiy','Oddiy',PR.free?'Bepul':'Tugagan',fr?'Pastida bot nomi':'“Bepul” belgililarda'],['normal','Normal',price(PR.n,PR.nc),'Bot nomisiz, o‘z matningiz'],['premium','Premium',price(PR.p,PR.pc),'Rasmingiz va video']].map(([k,n,p,s])=>`<button class="tier${tier===k?' on':''}" data-t=${k} ${k==='oddiy'&&!fr?'disabled':''}><b>${n}</b><u>${p}</u><span>${s}</span></button>`).join('');$('prem').hidden=tier!=='premium';$('ok').firstElementChild.textContent=tier==='oddiy'?'Bepul olish':tier==='premium'?'Davom etish: '+price(PR.p,PR.pc):'Sotib olish: '+price(PR.n,PR.nc)}
$('tiers').onclick=e=>{const b=e.target.closest('.tier');if(b&&!b.disabled){tier=b.dataset.t;tiers();cw();near()}};
$('pf').onchange=e=>{const f=e.target.files[0];if(!f)return;const i=new Image;i.onload=()=>{photo=i;$('pt').textContent='Boshqa rasm';near();chime()};i.onerror=()=>toast('Bu rasmni ocha olmadim');i.src=URL.createObjectURL(f)};
$('ok').onclick=()=>{const miss=flds().find(([k])=>!norm(F[k]));if(miss){hap('n','warning');show('list');paint();const l=$('form').querySelector(`[data-k=${miss[0]}]`);$('list').scrollTo({top:0,behavior:'smooth'});l.classList.remove('bad');void l.offsetWidth;l.classList.add('bad');toast(`Avval “${miss[1]}” joyini to‘ldiring`);setTimeout(()=>l.lastElementChild.focus(),350);return}
 const f={};flds().forEach(([k])=>f[k]=norm(F[k]));if(tier!=='oddiy'&&norm(F.text))f.text=norm(F.text);
 const msg={v:1,e:ev,d:L[cur],t:tier,f};chime();hap('n','success');burst(innerWidth/2,innerHeight*.45,70);
 send(msg)};
/* sharlar: tebranadi va jiringlaydi */
[...$('hang').children].forEach((b,i)=>{let a=0,v=0,run=false;const st=()=>{v+=-a*.018;v*=.982;a+=v;b.style.transform=`rotate(${a}deg)`;if(Math.abs(a)+Math.abs(v)>.05)requestAnimationFrame(st);else run=false};const hit=k=>{v+=k;if(!run){run=true;st()}};b.onclick=()=>{hit(3.6*(Math.random()<.5?-1:1));bell([1319,1568,1976][i]);hap('i','medium');const r=b.getBoundingClientRect();burst(r.left+22,r.top+70,12)};setInterval(()=>{if(scr==='list'&&!run)hit((Math.random()-.5)*.7)},3200+i*700)});
/* sanoq: Toshkent vaqti */
const NY=Date.UTC(2026,11,31,19);function cdn(){let s=Math.floor((NY-Date.now())/1000);if(s<=0){$('cd').style.display='none';$('kick').textContent='Yangi yilingiz muborak!';return}const p=[['kun',Math.floor(s/86400)],['soat',Math.floor(s/3600)%24],['daqiqa',Math.floor(s/60)%60],['soniya',s%60]];if(!$('cd').children.length)$('cd').innerHTML=p.map(q=>`<div><b></b><span>${q[0]}</span></div>`).join('');p.forEach((q,i)=>$('cd').children[i].firstChild.textContent=String(q[1]).padStart(2,'0'));setTimeout(cdn,1000)}$('kick').textContent='Yangi 2027-yilgacha';cdn();
addEventListener('resize',size);size();requestAnimationFrame(snow);
fetch('d.json'+V).then(r=>r.json()).then(j=>{D=j}).catch(()=>toast('Internetni tekshiring va qayta oching'));
