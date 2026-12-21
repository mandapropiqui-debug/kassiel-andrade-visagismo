(()=>{
document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const NS='http://www.w3.org/2000/svg';
const onView=(el,cb,th=.35)=>{const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();cb()}},{threshold:th});io.observe(el)};

/* ===== WhatsApp =====
   NUM: quando o 3minds mandar o número do Kassiel, colocar aqui (só dígitos, ex. 5586999999999)
   e a mensagem passa a sair escrita. Sem número, o botão copia a mensagem e abre o link da bio. */
const NUM='5586994528997';
const LINK='https://wa.me/message/ZECMA5I6GGOTN1';
const toastEl=$('#toast');let tT;
function toast(m){toastEl.textContent=m;toastEl.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>toastEl.classList.remove('on'),3400)}
function waHref(lines){return NUM?`https://wa.me/${NUM}?text=`+encodeURIComponent(lines.join('\n')):LINK}
function waBind(a,getLines){
  const set=()=>{a.href=waHref(getLines())};set();
  a.addEventListener('click',()=>{set();if(!NUM){const txt=getLines().join('\n');navigator.clipboard&&navigator.clipboard.writeText(txt).then(()=>toast('Mensagem copiada. É só colar no WhatsApp.')).catch(()=>{})}});
}
const MSG={
  main:()=>['Olá, Kassiel!','Vim pelo seu site.','Quero agendar uma consultoria de visagismo.'],
  capilar:()=>['Olá, Kassiel!','Vim pelo seu site.','Quero uma avaliação de microagulhamento capilar.','Região: '+capZone.name],
  curso:()=>['Olá, Kassiel!','Vim pelo seu site.','Sou profissional e quero saber da próxima turma de capacitação.']
};
let capZone={name:'Entradas'};
$$('[data-wa]').forEach(a=>waBind(a,MSG[a.dataset.wa]));

/* texto estático equivalente: o conteúdo interativo abaixo já o apresenta, então some para leitores de tela */
$$('.sr-static').forEach(e=>e.setAttribute('aria-hidden','true'));

/* ===== títulos palavra a palavra ===== */
$$('[data-words]').forEach(h=>{
  let n=0;const walk=(node,gold)=>{[...node.childNodes].forEach(c=>{
    if(c.nodeType===3){const frag=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){frag.append(' ');return}
      const o=document.createElement('span');o.className='ww';const i=document.createElement('span');i.textContent=w;i.style.setProperty('--wi',n++);if(gold)i.className='g';o.append(i);frag.append(o)});c.replaceWith(frag)}
    else if(c.nodeType===1&&!c.classList.contains('sr'))walk(c,gold||c.tagName==='EM')})};
  walk(h,false);
});
function startEnter(){
  if(RM||!('IntersectionObserver' in window)){$$('[data-e]').forEach(e=>e.classList.add('in'));$$('[data-words]').forEach(e=>e.classList.add('go'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.hasAttribute('data-words')?'go':'in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  $$('[data-e],[data-words]').forEach(e=>io.observe(e));
}

/* ===== fios de ouro no fundo ===== */
(()=>{const c=$('#fios'),x=c.getContext('2d');let W,H,dpr,run=true;
 function rs(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
 rs();addEventListener('resize',rs);document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)requestAnimationFrame(f)});
 const DKF=matchMedia('(min-width:900px) and (pointer:fine)').matches,NL=DKF?9:5;const M={x:0,y:0,on:false};if(DKF){addEventListener('pointermove',e=>{M.x=e.clientX;M.y=e.clientY;M.on=true});document.addEventListener('pointerleave',()=>M.on=false)}
 const L=[...Array(NL)].map((_,i)=>({y:.1+i*.82/(NL-1),a:18+(i%5)*9,f:.0022+(i%5)*.0007,s:.00012+(i%5)*.00004,o:(DKF?.08:.05)+(i%2)*.04,p:i*1.7}));
 function f(t){if(!run)return;x.clearRect(0,0,W,H);
  L.forEach(l=>{x.beginPath();for(let px=-20;px<=W+20;px+=14){let py=l.y*H+Math.sin(px*l.f+t*l.s*6+l.p)*l.a+Math.sin(px*l.f*2.3-t*l.s*4)*l.a*.4;if(M.on){const dx=px-M.x,dy=M.y-py;py+=dy*Math.exp(-dx*dx/30000)*Math.exp(-dy*dy/90000)*.6}px<0?x.moveTo(px,py):x.lineTo(px,py)}
   const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(210,174,107,0)');g.addColorStop(.5,`rgba(246,231,189,${l.o})`);g.addColorStop(1,'rgba(210,174,107,0)');x.strokeStyle=g;x.lineWidth=1;x.stroke()});
  if(!RM)requestAnimationFrame(f)}
 requestAnimationFrame(f)})();

/* ===== abertura: o K ===== */
const open=$('#open'),menu=$('#menu'),hero=$('#capa');
const svg=$('#osvg'),kg=$('#kg'),kgH=$('#kgHole');
let W0,H0,s0,cx0,cy0;
function layout(){W0=innerWidth;H0=innerHeight;svg.setAttribute('viewBox',`0 0 ${W0} ${H0}`);
  s0=Math.min(W0*.5/560,H0*.34/674);cx0=W0/2;cy0=H0*.43;
  const tr=`translate(${cx0} ${cy0}) scale(${s0}) translate(-322 337)`;kg.setAttribute('transform',tr);kgH.setAttribute('transform',tr);
  $('.o-txt').style.top=(cy0+674*s0/2+26)+'px'}
layout();addEventListener('resize',()=>{if(!open.classList.contains('gone')&&!exiting)layout()});
const KL=$('#Kp').getTotalLength();$('.kstroke').style.strokeDasharray=KL;$('.kstroke').style.strokeDashoffset=KL;
let tl,exiting=false,ended=false;
function finish(){if(ended)return;ended=true;open.classList.add('gone');document.body.classList.remove('lock');menu.classList.add('show');hero.classList.add('on');startEnter()}
function exit(){
  if(exiting)return;exiting=true;
  if(typeof gsap==='undefined'||RM){finish();return}
  tl&&tl.progress(1).kill();
  const o={S:s0,px:322,py:-337,cx:cx0,cy:cy0};
  const Sf=Math.max(W0,H0)/30;
  const x=gsap.timeline({onComplete:finish});
  x.to('.o-txt,.o-hint,.guides,.o-skip',{opacity:0,duration:.35,ease:'power1.out'},0)
   .to('#kgold',{opacity:0,duration:.5,ease:'power2.inOut'},.1)
   .to(o,{S:Sf,px:157,py:-330,cx:W0/2,cy:H0/2,duration:1.25,ease:'power3.in',onUpdate(){const tr=`translate(${o.cx} ${o.cy}) scale(${o.S}) translate(${-o.px} ${-o.py})`;kg.setAttribute('transform',tr);kgH.setAttribute('transform',tr)}},.25)
   .to('#veil',{opacity:0,duration:.35},1.3);
}
if(typeof gsap!=='undefined'&&!RM){
  tl=gsap.timeline({delay:.25});
  tl.to('.gd',{strokeDashoffset:0,duration:1.5,stagger:.12,ease:'power2.inOut'},0)
    .to('.kstroke',{strokeDashoffset:0,duration:1.6,ease:'power2.inOut'},.15)
    .fromTo('#kfill',{attr:{y:0,height:0}},{attr:{y:-700,height:700},duration:1,ease:'power2.inOut'},1.25)
    .to('.kstroke',{opacity:.35,duration:.6},1.9)
    .fromTo('#ksheen',{attr:{x:-300}},{attr:{x:900},duration:1.1,ease:'power2.inOut'},1.95)
    .to('.ow>span',{y:0,yPercent:0,duration:1,stagger:.12,ease:'power4.out'},1.35)
    .to('.o-sub',{opacity:1,duration:.8},1.8)
    .to('.o-hint',{opacity:1,duration:.6},2.3)
    .to('.guides',{opacity:.55,duration:1.2,ease:'sine.inOut',yoyo:true,repeat:1},2.4);
  gsap.set('.ow>span',{yPercent:110});
  setTimeout(exit,4400);
}else{setTimeout(finish,300)}
open.addEventListener('pointerdown',e=>{if(e.target.closest('#skip'))return;exit()});
$('#skip').addEventListener('click',e=>{e.stopPropagation();exiting=true;tl&&tl.kill();finish()});

/* ===== menu, progresso e voltar ===== */
const secs=['capa','lente','giro','metodo','comparar','capilar','leitura','visagista','duvidas','cursos','casa'].map(id=>document.getElementById(id));
const navMap={capa:'#topo',lente:'#lente',giro:'#giro',metodo:'#giro',comparar:'#giro',capilar:'#capilar',leitura:'#leitura',visagista:'#leitura',duvidas:'#leitura',cursos:'#casa',casa:'#casa'};
let cur=0;
function onScroll(){
  const y=scrollY+innerHeight*.4;let i=0;secs.forEach((s,k)=>{if(s.offsetTop<=y)i=k});cur=i;
  const h=navMap[secs[i].id];$$('#menu a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')===h));
  $('#mbar').style.transform=`scaleX(${clamp(scrollY/(document.body.scrollHeight-innerHeight))})`;
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ===== rostos em traço ===== */
const F={
 head:'M150 72C108 72 94 106 95 150C96 192 103 224 118 247C130 265 141 276 150 278C159 276 170 265 182 247C197 224 204 192 205 150C206 106 192 72 150 72Z',
 earL:'M95 150C84 145 80 170 88 183C91 188 95 188 97 184',earR:'M205 150C216 145 220 170 212 183C209 188 205 188 203 184',
 browL:'M114 141Q127 135 140 140',browR:'M160 140Q173 135 186 141',eyeL:'M119 154Q128 149 137 154',eyeR:'M163 154Q172 149 181 154',
 nose:'M150 152L146 190Q150 195 156 191',mouth:'M136 215Q150 220 164 215',
 neck:'M126 263L124 300M174 263L176 300',sh:'M124 300Q82 308 46 334M176 300Q218 308 254 334'
};
const HAIR=[
 ['M95 140C90 96 112 60 152 58C192 57 212 88 205 140C202 118 195 104 186 98C160 92 128 96 110 90C102 104 97 120 95 140Z','M118 92Q140 78 172 72'],
 ['M96 132C94 90 118 62 150 62C186 62 208 90 204 132C196 117 186 113 176 117L168 106L158 117L146 104L136 117L124 106L112 120C106 122 100 126 96 132Z'],
 ['M95 138C88 80 116 44 156 46C196 48 214 84 205 138C202 112 196 98 182 92C164 84 132 84 116 92C104 100 98 116 95 138Z','M120 70Q150 56 186 64','M116 82Q150 66 194 78'],
 ['M93 160C82 96 112 52 158 52C204 54 220 96 208 150C204 128 199 112 190 104C170 96 140 108 118 104C106 120 98 138 93 160Z','M112 104Q102 140 98 178']
];
const BEARD=[
 ['M98 182C102 222 120 262 150 279C180 262 198 222 202 182C195 200 186 208 176 210C168 222 132 222 124 210C114 208 105 200 98 182Z','M132 204Q150 198 168 204'],
 [{d:'M99 186C105 226 122 262 150 276C178 262 195 226 201 186',c:'dots'},{d:'M134 205Q150 200 166 205',c:'dots'}],
 ['M95 176C97 236 118 288 150 300C182 288 203 236 205 176C198 198 186 206 176 208C168 224 132 224 124 208C114 206 102 198 95 176Z','M131 203Q150 196 169 203','M150 284V296'],
 ['M134 205Q150 198 166 205','M139 225Q150 246 161 225L159 221Q150 227 141 221Z']
];
const MESSY={hair:['M90 150C80 104 104 58 150 56C200 54 224 100 210 152','M98 120Q104 92 122 80Q112 98 116 112','M206 118Q200 90 180 78Q192 98 186 110','M120 70Q136 52 150 66Q160 50 178 64Q168 72 160 70','M130 60Q118 84 102 92','M172 58Q190 72 200 98'],
 beard:[{d:'M98 184C100 214 112 244 124 258',c:'dots'},{d:'M202 186C200 216 190 240 178 256',c:'dots'},'M128 252Q140 270 150 268Q164 272 176 254','M120 222Q128 238 134 236','M180 224Q172 240 166 236','M134 206Q142 203 150 206Q160 209 166 205']};
function paths(g,list,cls){const out=[];list.forEach(p=>{const d=typeof p==='string'?p:p.d;const e=document.createElementNS(NS,'path');e.setAttribute('d',d);e.setAttribute('pathLength','1');e.setAttribute('class',['dr',cls,p.c].filter(Boolean).join(' '));g.append(e);out.push(e)});return out}
function grp(svgEl,cls){const g=document.createElementNS(NS,'g');if(cls)g.setAttribute('class',cls);svgEl.append(g);return g}
function draw(els,step=60,delay=0){els.forEach((e,i)=>setTimeout(()=>e.classList.add('on'),delay+i*step))}
const BASE=['head','earL','earR','neck','sh'],FEAT=['browL','browR','eyeL','eyeR','nose','mouth'];

/* ===== O GIRO ===== */
const LOOKS=[
 {w:'Autoridade',m:'Linhas limpas e barba desenhada: presença que se impõe sem esforço.',c:'Clássico com risca lateral',b:'Cheia, curta e alinhada'},
 {w:'Leveza',m:'Textura e barba por fazer: proximidade sem perder a forma.',c:'Texturizado com franja curta',b:'Por fazer, contorno suave'},
 {w:'Presença',m:'Volume para trás e barba cheia: a imagem chega antes da fala.',c:'Volume penteado para trás',b:'Cheia, com desenho marcado'},
 {w:'Criativo',m:'Fios mais longos e assinatura no rosto: personalidade à vista.',c:'Fios longos com movimento',b:'Cavanhaque e bigode'}
];
(()=>{const face=$('#giroFace'),dial=$('#dial'),ring=$('.dial-ring'),ticks=$('#ticks');
 for(let i=0;i<72;i++){const a=i*5*Math.PI/180,big=i%18===0,r1=big?170:176,r2=184;const l=document.createElementNS(NS,'line');l.setAttribute('x1',200+Math.sin(a)*r1);l.setAttribute('y1',200-Math.cos(a)*r1);l.setAttribute('x2',200+Math.sin(a)*r2);l.setAttribute('y2',200-Math.cos(a)*r2);if(big)l.setAttribute('class','big');ticks.append(l)}
 const gb=grp(face),gl=grp(face,'look');let idx=-1,ang=0,user=false,auto;
 const base=paths(gb,[...BASE,...FEAT].map(k=>F[k]));
 function set(i,fromDrag){i=((i%4)+4)%4;if(i===idx)return;idx=i;const L=LOOKS[i];
  [...gl.children].forEach(e=>{e.style.transition='opacity .45s,filter .45s';e.style.opacity=0;e.style.filter='blur(4px)';setTimeout(()=>e.remove(),460)});
  const els=paths(gl,[...HAIR[i],...BEARD[i]],'gold');requestAnimationFrame(()=>draw(els,90,80));
  ['gWord','gMsg','gCut','gBeard'].forEach(id=>$('#'+id).classList.add('sw'));
  setTimeout(()=>{$('#gWord').textContent=L.w;$('#gMsg').textContent=L.m;$('#gCut').textContent=L.c;$('#gBeard').textContent=L.b;['gWord','gMsg','gCut','gBeard'].forEach(id=>$('#'+id).classList.remove('sw'))},300);
  $$('.dl').forEach(d=>d.classList.toggle('on',+d.dataset.i===i));
  dial.setAttribute('aria-valuenow',i);dial.setAttribute('aria-valuetext',L.w);
  if(!fromDrag){ang=Math.round((ang-i*90)/360)*360+i*90;ring.style.transform=`rotate(${ang}deg)`}
 }
 function stop(){user=true;clearInterval(auto)}
 let drag=false,a0=0,ang0=0;
 const angAt=e=>{const r=dial.getBoundingClientRect();return Math.atan2(e.clientX-(r.left+r.width/2),-(e.clientY-(r.top+r.height/2)))*180/Math.PI};
 dial.addEventListener('pointerdown',e=>{if(e.target.closest('.dl'))return;stop();drag=true;dial.setPointerCapture(e.pointerId);a0=angAt(e);ang0=ang;ring.style.transition='none'});
 dial.addEventListener('pointermove',e=>{if(!drag)return;let d=angAt(e)-a0;if(d>180)d-=360;if(d<-180)d+=360;ang=ang0+d;a0=angAt(e);ang0=ang;ring.style.transform=`rotate(${ang}deg)`;set(Math.round(ang/90),true)});
 const up=()=>{if(!drag)return;drag=false;ring.style.transition='';const i=Math.round(ang/90);ang=i*90;ring.style.transform=`rotate(${ang}deg)`;set(i,true)};
 dial.addEventListener('pointerup',up);dial.addEventListener('pointercancel',up);
 $$('.dl').forEach(d=>d.addEventListener('click',()=>{stop();set(+d.dataset.i)}));
 dial.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowUp'){stop();set(idx+1);e.preventDefault()}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){stop();set(idx-1);e.preventDefault()}});
 onView(dial,()=>{draw(base,70);setTimeout(()=>set(0),500);if(!RM)auto=setInterval(()=>{if(!user)set(idx+1)},3800)});
})();

/* ===== ANTES E DEPOIS (fotos reais) ===== */
(()=>{const c=$('#cmp'),A=$('#cmpA'),B=$('#cmpBi');
 const CASES=[['c1_antes','c1_depois'],['c2_antes','c2_depois']];
 let p=50,dr=false,used=false;const setP=v=>{p=clamp(v,3,97);c.style.setProperty('--p',p+'%');c.setAttribute('aria-valuenow',Math.round(p))};
 const at=e=>{const r=c.getBoundingClientRect();return(e.clientX-r.left)/r.width*100};
 c.addEventListener('pointerdown',e=>{used=true;dr=true;c.setPointerCapture(e.pointerId);setP(at(e))});
 c.addEventListener('pointermove',e=>{if(dr)setP(at(e))});
 ['pointerup','pointercancel'].forEach(t=>c.addEventListener(t,()=>dr=false));
 c.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')setP(p-5);if(e.key==='ArrowRight')setP(p+5)});
 $$('.cases button').forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('on'))return;$$('.cases button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});
  c.classList.add('sw');setTimeout(()=>{const k=CASES[+b.dataset.c];A.src=`assets/img/${k[0]}.webp`;B.src=`assets/img/${k[1]}.webp`;setTimeout(()=>c.classList.remove('sw'),60)},300)}));
 CASES.flat().forEach(n=>{const i=new Image();i.src=`assets/img/${n}.webp`});
 onView(c,()=>{if(RM||typeof gsap==='undefined')return;const o={v:50};
  gsap.timeline({delay:.6}).to(o,{v:18,duration:1.1,ease:'power2.inOut',onUpdate:()=>!used&&setP(o.v)}).to(o,{v:82,duration:1.5,ease:'power2.inOut',onUpdate:()=>!used&&setP(o.v)}).to(o,{v:50,duration:1,ease:'power2.inOut',onUpdate:()=>!used&&setP(o.v)})});
})();

/* ===== MICROAGULHAMENTO: mapa ===== */
(()=>{const ZN=[
 {n:'Entradas',d:'As têmporas, onde muitos homens notam a linha do cabelo recuar. Na avaliação o Kassiel olha essa região de perto e diz se o microagulhamento faz sentido para o seu caso.'},
 {n:'Frontal',d:'A linha da frente aparece em toda conversa e em toda foto. Ela entra na avaliação capilar e também na leitura de visagismo do corte.'},
 {n:'Topo',d:'A parte de cima da cabeça, que costuma chamar atenção sob luz direta. A avaliação define se ela entra no plano das sessões.'},
 {n:'Coroa',d:'A parte de trás do topo, difícil de ver sozinho no espelho. Na avaliação ela é olhada com calma, junto com o resto do couro cabeludo.'}];
 const map=$('#capMap'),sc=$('#scalp'),lens=$('#capLens'),lin=$('#capLensIn');
 const clone=sc.cloneNode(true);clone.removeAttribute('id');clone.querySelector('pattern').id='hatch2';clone.querySelectorAll('.z').forEach(z=>z.style.fill='');lin.append(clone);
 clone.querySelector('.sc-lbl').remove();
 const st=document.createElement('style');st.textContent='#capLensIn .z.on{fill:url(#hatch2)}';document.head.append(st);
 const Z=4;clone.style.transition='left .9s cubic-bezier(.16,1,.3,1),top .9s cubic-bezier(.16,1,.3,1)';
 let cur=-1,user=false,timer;
 function sel(i){cur=i;const z=ZN[i];capZone.name=z.n;
  $$('.z',sc).forEach(e=>e.classList.toggle('on',+e.dataset.z===i));$$('.z',clone).forEach(e=>e.classList.toggle('on',+e.dataset.z===i));
  $$('.cap-zbtns button').forEach(b=>b.setAttribute('aria-selected',+b.dataset.z===i));
  const bb=$(`.z[data-z="${i}"]`,sc).getBBox(),k=sc.clientWidth/300,zx=(bb.x+bb.width/2)*k,zy=(bb.y+bb.height/2)*k;
  map.style.setProperty('--lx',zx+'px');map.style.setProperty('--ly',zy+'px');
  const Ls=lens.clientWidth,M=1.8;clone.style.width=sc.clientWidth*M+'px';clone.style.left=(Ls/2-zx*M)+'px';clone.style.top=(Ls/2-zy*M)+'px';
  ['cpT','cpD'].forEach(id=>$('#'+id).classList.add('sw'));
  setTimeout(()=>{$('#cpK').textContent='Região 0'+(i+1);$('#cpT').textContent=z.n;$('#cpD').textContent=z.d;$('#cpBtn').textContent='Região: '+z.n;['cpT','cpD'].forEach(id=>$('#'+id).classList.remove('sw'))},280);
  const a=$('[data-wa="capilar"]');a.href=waHref(MSG.capilar());
 }
 const pick=i=>{user=true;clearInterval(timer);sel(i)};
 $$('.z',sc).forEach(e=>e.addEventListener('click',()=>pick(+e.dataset.z)));
 $$('.cap-zbtns button').forEach(b=>b.addEventListener('click',()=>pick(+b.dataset.z)));
 sel(0);addEventListener('resize',()=>sel(cur));
 onView(map,()=>{sel(0);if(!RM)timer=setInterval(()=>{if(!user)sel((cur+1)%4)},4200)});
})();

/* ===== A LEITURA (triagem) ===== */
(()=>{const face=$('#triFace'),box=$('#tri'),Q=$$('.q',box),ans={};let step=0;
 const gHead=grp(face),gFeat=grp(face),gHi=grp(face),gSig=grp(face);
 const hd=paths(gHead,BASE.map(k=>F[k])),ft=paths(gFeat,FEAT.map(k=>F[k]));
 const ghost=paths(grp(face,'soft'),BASE.map(k=>F[k]));draw(ghost,0);ghost.forEach(e=>e.style.opacity=.45);
 function hi(v){gHi.innerHTML='';let els=[];
  if(v==='Corte')els=paths(gHi,HAIR[0],'gold');
  else if(v==='Barba')els=paths(gHi,BEARD[0],'gold');
  else if(v==='Queda')els=paths(gHi,[{d:'M104 108Q150 54 196 108',c:'dots'},'M118 96Q150 70 182 96','M150 60V40M136 48L150 40L164 48'],'gold');
  else els=paths(gHi,['M90 112H210','M90 150H210','M90 190H210','M90 230H210','M150 60V286'],'gold');
  draw(els,110)}
 function show(i){step=i;Q.forEach((q,k)=>q.classList.toggle('on',k===i));$('#triN').textContent=i<4?`${i+1} de 4`:'Pronta';$('#triBar').style.width=(Math.min(i+1,4)*25)+'%'}
 function answer(k,v){ans[k]=v;
  if(k==='faz')draw(hd,90);
  if(k==='quer'){draw(ft,80);const w=$('#triWord');w.style.opacity=0;setTimeout(()=>{w.textContent=v;w.style.opacity=1},250)}
  if(k==='inc')hi(v);
  if(k==='cid'){gSig.innerHTML='';draw(paths(gSig,['M150 8A160 160 0 1 1 149.9 8','M70 318Q150 330 230 318'],'gold'),200);$('#triCity').textContent=v;fin()}
  setTimeout(()=>show(step+1),k==='cid'?700:520)}
 const lines=()=>['Olá, Kassiel!','Vim pelo seu site.','O que faço: '+(ans.faz||''),'Quero transmitir: '+(ans.quer||''),'O que incomoda hoje: '+(ans.inc||''),'Cidade: '+(ans.cid||''),'Quero agendar minha consulta de visagismo.'];
 function fin(){$('#triMsg').textContent=lines().join('\n');$('#triGo').href=waHref(lines())}
 waBind($('#triGo'),lines);
 Q.forEach(q=>{const k=q.dataset.k,oth=$('.other',q);
  $$('.ops button',q).forEach(b=>b.addEventListener('click',()=>{$$('.ops button',q).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');
   if(b.hasAttribute('data-other')){oth.classList.add('on');$('input',oth).focus();return}oth&&oth.classList.remove('on');answer(k,b.textContent.trim())}));
  if(oth){const go=()=>{const v=$('input',oth).value.trim();if(v)answer(k,v)};$('.ok',oth).addEventListener('click',go);$('input',oth).addEventListener('keydown',e=>{if(e.key==='Enter')go()})}});
 $('#triRedo').addEventListener('click',()=>{[...hd,...ft].forEach(e=>e.classList.remove('on'));gHi.innerHTML='';gSig.innerHTML='';$('#triWord').textContent='';$('#triCity').textContent='';$$('.ops button',box).forEach(b=>b.classList.remove('sel'));$$('.other',box).forEach(o=>o.classList.remove('on'));show(0)});
})();

/* ===== O VISAGISTA: anel ===== */
(()=>{const IM=['dw5g_1','dqaw_2','dwmr_1','dmv5_1','dofs_1','dlom_1','dqaw_1','dwmr_3'];
 const QT=['“Se sua imagem não comunica, seu corte é só um gasto, não investimento.”','“A primeira impressão não tem uma segunda chance.”','“Detalhes constroem autoridade, e imagem é feita de detalhe.”','“Quando imagem e personalidade estão em sintonia, a presença se torna assinatura.”','“95% da nossa imagem é não verbal.”'];
 const ring=$('#ring'),orb=$('#orbit'),N=IM.length,dots=$('#qDots');dots.innerHTML='<i></i>'.repeat(N);const dd=$$('i',dots);
 const cards=IM.map((n,i)=>{const d=document.createElement('div');d.className='card';d.innerHTML=`<img src="assets/img/${n}.webp" alt="Kassiel Andrade" loading="eager" draggable="false">`;ring.append(d);return d});
 let R=0;function lay(){const w=cards[0].offsetWidth;R=w*(innerWidth>=900?1.48:1.36);cards.forEach((c,i)=>c.style.transform=`rotateY(${i*360/N}deg) translateZ(${R}px)`)}
 lay();addEventListener('resize',lay);
 let rot=0,vel=RM?0:-9,dr=false,lx=0,lt=0,front=-1,vis=false,last=performance.now();
 function tick(t){const dt=Math.min(.05,(t-last)/1000);last=t;
  if(!dr){vel+= ((RM?0:-9)-vel)*Math.min(1,dt*1.2);rot+=vel*dt}
  ring.style.transform=`translateZ(${-R}px) rotateX(-9deg) rotateY(${rot}deg)`;
  const f=((Math.round(-rot/(360/N))%N)+N)%N;if(f!==front){front=f;cards.forEach((c,i)=>c.classList.toggle('on',i===f));dd.forEach((d,i)=>d.classList.toggle('on',i===f));const q=$('#qTxt');q.classList.add('sw');setTimeout(()=>{q.textContent=QT[f%QT.length];q.classList.remove('sw')},300)}
  if(vis)requestAnimationFrame(tick)}
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){last=performance.now();requestAnimationFrame(tick)}}).observe(orb);
 orb.addEventListener('pointerdown',e=>{dr=true;lx=e.clientX;lt=performance.now();orb.setPointerCapture(e.pointerId);orb.style.cursor='grabbing'});
 orb.addEventListener('pointermove',e=>{if(!dr)return;const dx=e.clientX-lx,now=performance.now();rot+=dx*.35;vel=dx*.35/Math.max(.016,(now-lt)/1000);lx=e.clientX;lt=now});
 ['pointerup','pointercancel'].forEach(t=>orb.addEventListener(t,()=>{dr=false;orb.style.cursor=''}));
})();

/* ===== DÚVIDAS em conversa ===== */
(()=>{const log=$('#log'),A=$$('.ans p').map(p=>p.textContent);let busy=false;
 function ask(i,btn){if(busy)return;busy=true;btn&&btn.classList.add('done');
  const q=document.createElement('div');q.className='b-q';q.textContent=$(`.qs [data-q="${i}"]`).textContent;log.append(q);
  const a=document.createElement('div');a.className='b-a';a.innerHTML='<span class="av">K</span><p class="typing"><i></i><i></i><i></i></p>';
  setTimeout(()=>{log.append(a);const p=$('p',a);setTimeout(()=>{p.classList.remove('typing');p.textContent='';const s=A[i];let k=0;
   const ty=()=>{k+=2;p.textContent=s.slice(0,k);if(k<s.length)setTimeout(ty,RM?0:16);else busy=false};ty()},700)},250)}
 $$('.qs button').forEach(b=>b.addEventListener('click',()=>ask(+b.dataset.q,b)));
 onView($('#chat'),()=>ask(0,$('.qs [data-q="0"]')),.4);
})();

/* ===== assinatura: K em metal girando ===== */
(()=>{const sg=$('#sg'),D=$('#Kp').getAttribute('d');const n=15;
 for(let i=0;i<n;i++){const z=(i-(n-1)/2)*1.1,edge=i>0&&i<n-1;
  sg.insertAdjacentHTML('beforeend',`<svg viewBox="20 -700 610 720" style="transform:translateZ(${z}px)"><defs><linearGradient id="sgg${i}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${edge?'#5c4520':'#8C6A2E'}"/><stop offset=".55" stop-color="${edge?'#8C6A2E':'#F6E7BD'}"/><stop offset="1" stop-color="${edge?'#6b5226':'#D2AE6B'}"/></linearGradient></defs><path d="${D}" transform="scale(1,-1)" fill="url(#sgg${i})"/></svg>`)}
})();

/* ===== O MÉTODO (rolagem) ===== */
(()=>{const sl=$('#mSlices'),af=$('#mAfter'),N=6;[sl,af].forEach(L=>{for(let i=0;i<N;i++){const e=document.createElement('i');e.style.left=(i*100/N)+'%';e.style.width=(100/N+.15)+'%';e.style.backgroundPosition=`${i/(N-1)*100}% 0`;L.append(e)}})
 const g=$('#mPlan .grid');for(let i=1;i<10;i++){g.insertAdjacentHTML('beforeend',`<line x1="${i*10}" y1="0" x2="${i*10}" y2="105"/><line x1="0" y1="${i*10.5}" x2="100" y2="${i*10.5}"/>`)}
 const steps=$$('#mSteps li'),prog=$('#mProg');
 const setStep=p=>{const k=Math.min(3,Math.floor(p*4.001));steps.forEach((s,i)=>s.classList.toggle('on',i===k));prog.style.transform=`scaleX(${p})`};
 if(typeof gsap==='undefined'||typeof ScrollTrigger==='undefined'||RM){$$('.m-plan path,.m-plan ellipse').forEach(e=>e.style.strokeDashoffset=0);
   addEventListener('scroll',()=>{const s=$('#metodo'),r=s.getBoundingClientRect();setStep(clamp(-r.top/(s.offsetHeight-innerHeight)))},{passive:true});return}
 gsap.registerPlugin(ScrollTrigger);
 const slices=$$('i',sl),aslices=$$('i',af);gsap.set('.m-plan .grid',{opacity:0});
 const t=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#metodo',start:'top top',end:'bottom bottom',scrub:.6,onUpdate:s=>setStep(s.progress)}});
 t.fromTo('#mSlices',{scale:1.08},{scale:1,duration:1},0)
  .to('.m-plan .thirds > *',{strokeDashoffset:0,duration:.8,stagger:.12},0)
  .to('#mSlices',{filter:'grayscale(1) brightness(.75)',duration:.6},1)
  .to('.m-tags span',{opacity:1,y:0,duration:.4,stagger:.15},1.05)
  .to('.m-tags span',{opacity:0,duration:.3},1.9)
  .to(slices,{yPercent:i=>i%2?7:-7,opacity:.45,duration:.7,stagger:.04},2)
  .to('.m-plan .grid',{opacity:1,duration:.5},2)
  .to('#mSlices',{filter:'grayscale(1) brightness(.55)',duration:.5},2)
  .to(slices,{yPercent:0,opacity:1,duration:.7,stagger:.04},3)
  .fromTo('#mAfter',{opacity:0},{opacity:1,duration:.6},3.15)
  .fromTo(aslices,{yPercent:i=>i%2?-6:6},{yPercent:0,duration:.6,stagger:.04},3.15)
  .to('#mSlices',{filter:'grayscale(0) brightness(1)',duration:.7},3)
  .to('.m-plan .grid',{opacity:0,duration:.5},3)
  .to('.m-plan .thirds > *',{opacity:.25,duration:.6},3.2);
})();

/* ===== A LENTE (WebGL) ===== */
(()=>{const box=$('.lens-box'),cv=$('#lensCv');
 const gl=cv.getContext('webgl',{antialias:false,premultipliedAlpha:false});
 if(!gl){box.classList.add('nogl');return}
 const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}';
 const FS=`precision highp float;varying vec2 v;uniform sampler2D T0,T1;uniform vec2 res,L,sc,fo;uniform float R,zm;
 vec2 im(vec2 uv){return fo+(uv-.5)*sc/zm;}
 vec3 gray(vec2 uv){vec3 c=texture2D(T0,im(uv)).rgb;return vec3(dot(c,vec3(.299,.587,.114)));}
 float ln(vec2 uv){return texture2D(T1,im(uv)).a;}
 void main(){vec2 px=v*res;vec2 d=px-L;float dl=length(d);float r=dl/R;
  vec3 col=gray(v)*.56*vec3(1.,.97,.92);col*=1.-.42*length(v-vec2(.5,.45));
  if(r<1.02){float e=smoothstep(.42,1.,r);vec2 dir=dl>0.?d/dl:vec2(0.);
   vec2 q=L+d/1.22-dir*R*.07*pow(e,3.);float k=R*.028*e;
   vec2 q1=(q+dir*k)/res,q2=q/res,q3=(q-dir*k)/res;
   vec3 g1=gray(q1),g2=gray(q2),g3=gray(q3);
   vec3 c2=g2*.74*vec3(1.,.96,.88)+.015;
   float l1=ln(q1),l2=ln(q2),l3=ln(q3);
   c2=mix(c2,c2*.6,max(l2,.0)*.35);
   c2+=vec3(.96,.82,.52)*l1*.35+vec3(.86,.66,.34)*l2*.7+vec3(.55,.4,.18)*l3*.35;
   c2+=max(g1-g3,0.)*vec3(.95,.76,.42)*1.2+max(g3-g1,0.)*vec3(.55,.4,.18)*1.2;
   float ring=smoothstep(.9,.98,r)*(1.-smoothstep(.98,1.005,r));c2+=ring*vec3(.36,.33,.27);
   c2+=pow(max(0.,dot(dir,normalize(vec2(-.6,-.8)))),6.)*smoothstep(.55,.96,r)*.32;
   col=mix(col,c2,1.-smoothstep(.985,1.005,r));}
  gl_FragColor=vec4(col,1.);}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
 let P;try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P)}catch(err){box.classList.add('nogl');return}
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const ap=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(P,n);
 function tex(unit,src){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
  [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(w=>gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)}
 const img=new Image();img.src='assets/img/dqaw_2.webp';
 img.onload=()=>{
  /* camada de leitura: linhas de ouro sobre o rosto (coordenadas medidas na foto) */
  const S=img.naturalWidth,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');const P=(a,b)=>[a*S,b*S];
  x.strokeStyle='#fff';x.fillStyle='#fff';x.lineWidth=S*.0028;x.lineCap='round';
  const L=(a,b,c2,d)=>{x.beginPath();x.moveTo(...P(a,b));x.lineTo(...P(c2,d));x.stroke()};
  L(.493,.03,.468,.56);[.10,.215,.32,.47].forEach(y=>L(.30,y,.74,y));
  x.setLineDash([S*.008,S*.01]);x.beginPath();x.ellipse(.505*S,.27*S,.17*S,.23*S,-.06,0,Math.PI*2);x.stroke();
  x.beginPath();x.arc(.5*S,.27*S,.33*S,0,Math.PI*2);x.stroke();x.setLineDash([]);
  x.lineWidth=S*.0034;x.beginPath();[[.385,.30],[.40,.385],[.44,.44],[.48,.475],[.56,.455],[.62,.40],[.655,.33]].forEach((p,i)=>i?x.lineTo(...P(...p)):x.moveTo(...P(...p)));x.stroke();
  L(.405,.25,.605,.25);[[.43,.25],[.56,.25],[.47,.31],[.45,.37]].forEach(p=>{x.beginPath();x.arc(...P(...p),S*.006,0,7);x.fill()});
  x.font=`600 ${S*.026}px KSans, sans-serif`;x.textAlign='right';
  [['terço superior',.16],['terço médio',.27],['terço inferior',.40]].forEach(([t,y])=>{x.fillText(t.toUpperCase(),.29*S,y*S+S*.009);L(.295,y-.045,.295,y+.045)});
  x.textAlign='left';x.fillText('EIXO',.505*S,.05*S);x.fillText('MANDÍBULA',.63*S,.47*S);x.fillText('OLHAR',.62*S,.245*S);
  tex(0,img);tex(1,c);gl.uniform1i(U('T0'),0);gl.uniform1i(U('T1'),1);start()};
 let W,H,dpr,lens={x:0,y:0},tgt={x:0,y:0},lastIn=-1e9,run=false,t0=performance.now();
 const FO=[.52,.4],ZM=1.18;
 function size(){dpr=Math.min(2,devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;cv.width=W*dpr;cv.height=H*dpr;gl.viewport(0,0,cv.width,cv.height);
  const ra=W/H;gl.uniform2f(U('sc'),ra<1?ra:1,ra<1?1:1/ra);gl.uniform2f(U('fo'),...FO);gl.uniform1f(U('zm'),ZM);gl.uniform2f(U('res'),cv.width,cv.height);gl.uniform1f(U('R'),Math.min(W,H)*.27*dpr)}
 const toScr=(ix,iy)=>{const ra=W/H,s=[ra<1?ra:1,ra<1?1:1/ra];return{x:((ix-FO[0])*ZM/s[0]+.5)*W,y:((iy-FO[1])*ZM/s[1]+.5)*H}};
 function frame(t){if(!run)return;
  if(t-lastIn>2600){const k=(t-t0)/1000*.55,c=toScr(.52,.29);tgt.x=c.x+Math.sin(k)*W*.2;tgt.y=c.y+Math.sin(k*2)*H*.1}
  lens.x+=(tgt.x-lens.x)*.1;lens.y+=(tgt.y-lens.y)*.1;
  gl.uniform2f(U('L'),lens.x*dpr,lens.y*dpr);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);requestAnimationFrame(frame)}
 function start(){size();const c=toScr(.52,.29);lens.x=tgt.x=c.x;lens.y=tgt.y=c.y;addEventListener('resize',size);
  new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!run){run=true;requestAnimationFrame(frame)}else if(!v)run=false}).observe(box)}
 const mv=e=>{const r=box.getBoundingClientRect();tgt.x=e.clientX-r.left;tgt.y=e.clientY-r.top;lastIn=performance.now();box.parentElement.classList.add('used')};
 box.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)mv(e)});box.addEventListener('pointerdown',mv);
})();


/* ===== DESKTOP: cursor, letreiro, profundidade ===== */
(()=>{
 const hk=$('#heroK');hk.innerHTML=`<path pathLength="1" transform="scale(1,-1)" d="${$('#Kp').getAttribute('d')}"/>`;
 const mq=$('#mq');const W=['visagismo','corte','barba','microagulhamento','posicionamento de imagem'];
 mq.innerHTML=(W.map((w,i)=>`<span class="${i%2?'f':''}">${w}</span><i></i>`).join('')).repeat(2);
 const DK=matchMedia('(min-width:900px) and (pointer:fine)').matches;if(!DK)return;
 /* letreiro que anda com a rolagem */
 let mx=0,ly=scrollY,half=0;const meas=()=>half=mq.scrollWidth/2;meas();addEventListener('resize',meas);document.fonts&&document.fonts.ready.then(meas);
 const mtick=()=>{const dy=scrollY-ly;ly=scrollY;mx-=(RM?0:.7)+dy*.55;if(mx<-half)mx+=half;if(mx>0)mx-=half;mq.style.transform=`translate3d(${mx}px,0,0)`;requestAnimationFrame(mtick)};requestAnimationFrame(mtick);
 /* cursor */
 const cur=document.createElement('div');cur.id='cur';document.body.append(cur);let cx=0,cy=0,tx=0,ty=0;
 const LBL=[['.cmp','arraste'],['.orbit','arraste'],['.dial','gire']];
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.clientX;ty=e.clientY;cur.classList.add('on');
  const t=e.target;let lab='';for(const [s,l] of LBL){if(t.closest(s)){lab=l;break}}
  cur.textContent=lab;cur.classList.toggle('big',!!lab);cur.classList.toggle('hide',!!t.closest('.lens-box')||!!t.closest('#open'));
  cur.classList.toggle('act',!lab&&!!t.closest('a,button,.z,.dl,input'));
  const sec=t.closest('.sec');if(sec){const r=sec.getBoundingClientRect();sec.style.setProperty('--mx',(e.clientX-r.left)+'px');sec.style.setProperty('--my',(e.clientY-r.top)+'px')}});
 document.addEventListener('pointerleave',()=>cur.classList.remove('on'));
 const ctick=()=>{cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.transform=`translate3d(${cx}px,${cy}px,0)`;requestAnimationFrame(ctick)};requestAnimationFrame(ctick);
 if(RM)return;
 /* profundidade */
 const hero=$('#capa'),ph=$('.hero-ph');
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ph.style.transform=`rotateY(${x*-7}deg) rotateX(${y*5}deg) translate3d(${x*-14}px,${y*-10}px,0)`;hk.style.transform=`translateY(-50%) translate3d(${x*26}px,${y*18}px,0)`});
 hero.addEventListener('pointerleave',()=>{ph.style.transform='';hk.style.transform=''});
 $$('.cap-panel,.tri-q,.chat,.g-spec').forEach(el=>{el.setAttribute('data-tilt','');
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(1100px) rotateY(${x*5}deg) rotateX(${y*-4}deg)`});
  el.addEventListener('pointerleave',()=>el.style.transform='')});
 if(typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined'){gsap.registerPlugin(ScrollTrigger);
  gsap.to('.hero-in',{yPercent:-10,opacity:.2,ease:'none',scrollTrigger:{trigger:'#capa',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-k',{rotate:-8,ease:'none',scrollTrigger:{trigger:'#capa',start:'top top',end:'bottom top',scrub:true}})}
})();


/* vídeo da aula: toca só quando aparece */
(()=>{const v=$('.cur-b video');if(!v||RM)return;new IntersectionObserver(es=>{es[0].isIntersecting?v.play().catch(()=>{}):v.pause()},{threshold:.3}).observe(v);
 const m=$('.cur-media');if(matchMedia('(min-width:900px) and (pointer:fine)').matches){m.addEventListener('pointermove',e=>{const r=m.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;$$('figure',m).forEach((f,i)=>f.style.transform=`rotateY(${x*(6+i*3)}deg) rotateX(${y*-5}deg) translateZ(${i*24}px)`)});m.addEventListener('pointerleave',()=>$$('figure',m).forEach(f=>f.style.transform=''))}})();

})();
