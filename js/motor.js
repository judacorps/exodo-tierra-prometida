// Motor: imágenes, controles, sonido y utilidades
'use strict';
const V={w:1280,h:720,k:1}, IMG={}, FX={fuego:{n:24,c:6,w:160,h:240,f:24},senal:{n:20,c:5,w:320,h:320,f:26},rayo:{n:10,c:5,w:256,h:512,f:18},polvo:{n:14,c:7,w:200,h:160,f:26},agua:{n:16,c:4,w:256,h:256,f:12},nube:{n:20,c:5,w:192,h:320,f:14},chorro:{n:14,c:7,w:160,h:320,f:20}};
const lim=(v,a,b)=>v<a?a:v>b?b:v, mez=(a,b,t)=>a+(b-a)*t, sg=Math.sign, sen=Math.sin, cos=Math.cos, PI=Math.PI, az=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const suave=t=>t<0?0:t>1?1:t*t*(3-2*t);
const choca=(a,b)=>a.x-a.w/2<b.x+b.w/2&&a.x+a.w/2>b.x-b.w/2&&a.y-a.h<b.y&&a.y>b.y-b.h; // x al centro, y en los pies

function carga(avisa){ const L=[...PIEZAS_ARTE.map(n=>['arte/'+n,n.replace(/\.\w+$/,'')]),...Object.keys(FX).map(n=>['fx/'+n+'.webp','fx_'+n])]; let k=0;
  return Promise.all(L.map(([u,n])=>new Promise(ok=>{ let r=0; const im=new Image(); im.onload=()=>{IMG[n]=im;avisa(++k/L.length);ok();}; im.onerror=()=>{ if(r++<2)setTimeout(()=>im.src=u+'?r='+r,400); else{console.warn('falta',u);avisa(++k/L.length);ok();} }; im.src=u; }))); }

/* controles */
const T={izq:0,der:0,arr:0,aba:0,salto:0,pega:0,alza:0,usa:0}, P1={}; // T: apretado, P1: recién apretado
const TECLAS={ArrowLeft:'izq',KeyA:'izq',ArrowRight:'der',KeyD:'der',ArrowDown:'aba',KeyS:'aba',ArrowUp:'usa',KeyW:'salto',Space:'salto',KeyZ:'salto',KeyX:'pega',KeyJ:'pega',KeyC:'alza',KeyK:'alza',KeyE:'usa',Enter:'usa'};
function baja(k){ if(!T[k])P1[k]=1; T[k]=1; } function sube(k){ T[k]=0; }
addEventListener('keydown',e=>{ const k=TECLAS[e.code]; Son.despierta(); if(e.repeat){ if(k)e.preventDefault(); return; } if(window.J&&J.tecla(e)){e.preventDefault();return;} if(k){ if(document.activeElement&&document.activeElement.tagName==='BUTTON'&&J.menu)return; baja(k); e.preventDefault(); } });
addEventListener('keyup',e=>{ const k=TECLAS[e.code]; if(k)sube(k); }); addEventListener('blur',()=>{for(const k in T)T[k]=0;});
let mando={}; function leeMando(){ const g=navigator.getGamepads&&[...navigator.getGamepads()].find(q=>q); if(!g)return; const n={izq:g.axes[0]<-.35||g.buttons[14]?.pressed,der:g.axes[0]>.35||g.buttons[15]?.pressed,aba:g.axes[1]>.5||g.buttons[13]?.pressed,salto:g.buttons[0]?.pressed,pega:g.buttons[2]?.pressed,alza:g.buttons[3]?.pressed||g.buttons[7]?.pressed,usa:g.buttons[1]?.pressed}; for(const k in n){ if(n[k]&&!mando[k])baja(k); if(!n[k]&&mando[k])sube(k); } mando=n; }

/* dibujo */
let cx;
function im(n){return IMG[n];}
// dibuja centrado en x y apoyado en y; las hojas están al doble de tamaño
function pon(n,x,y,o={}){ const i=IMG[n]; if(!i)return; const e=(o.e||1)/2,w=i.width*e,h=i.height*e; cx.save(); cx.translate(x,y); if(o.r)cx.rotate(o.r); if(o.f)cx.scale(-1,1); if(o.a!==undefined)cx.globalAlpha*=o.a; cx.drawImage(i,-w*(o.ax??.5),-h*(o.ay??1),w,h); cx.restore(); }
function fx(n,x,y,t,o={}){ const i=IMG['fx_'+n],q=FX[n]; if(!i)return; const k=o.k!==undefined?lim(o.k|0,0,q.n-1):Math.floor(t*q.f)%q.n,w=i.width/q.c,h=i.height/Math.ceil(q.n/q.c),e=o.e||1; cx.save(); cx.translate(x,y); if(n==='senal'||n==='rayo')cx.globalCompositeOperation='lighter'; if(o.a!==undefined)cx.globalAlpha*=o.a; if(o.f)cx.scale(-1,1); if(o.r)cx.rotate(o.r); const W=(o.w||q.w*e),H=(o.h||q.h*e); cx.drawImage(i,(k%q.c)*w,((k/q.c)|0)*h,w,h,-W/2,-H*(o.ay??1),W,H); cx.restore(); }
const _pat={}; function patron(n){ return _pat[n]||(IMG[n]&&(_pat[n]=cx.createPattern(IMG[n],'repeat'))); }

/* guardado */
const G0={cap:0,gemas:[],vasijas:[],hechos:[],est:{},ok:[],mon:0,sinSon:0,vio:0}; let S=G0; try{S=Object.assign({},G0,JSON.parse(localStorage.getItem('exodo1')||'{}'));}catch(e){}
function guarda(){ try{localStorage.setItem('exodo1',JSON.stringify(S));}catch(e){} }

/* sonido: todo sintetizado, sin archivos */
const Son={ a:null, despierta(){ if(this.a){ if(this.a.state==='suspended')this.a.resume(); return; } const A=window.AudioContext||window.webkitAudioContext; if(!A)return; const a=this.a=new A(); this.m=a.createGain(); this.m.gain.value=S.sinSon?0:.8; const c=a.createDynamicsCompressor(); this.m.connect(c); c.connect(a.destination); this.mus=a.createGain(); this.mus.gain.value=.55; this.mus.connect(this.m);
    const L=a.sampleRate*2.4,b=a.createBuffer(2,L,a.sampleRate); for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6);} this.rev=a.createConvolver(); this.rev.buffer=b; const rg=a.createGain(); rg.gain.value=.34; this.rev.connect(rg); rg.connect(this.m);
    const R=a.createBuffer(1,a.sampleRate*2,a.sampleRate),r=R.getChannelData(0); for(let i=0;i<r.length;i++)r[i]=Math.random()*2-1; this.ru=R; if(this.tema)this.toca(this.tema); },
  mudo(v){ S.sinSon=v?1:0; guarda(); if(this.m)this.m.gain.value=v?0:.8; },
  nota(f,t,d,o={}){ const a=this.a; if(!a)return; t=t||a.currentTime; const s=a.createOscillator(),g=a.createGain(),v=o.v||.2; s.type=o.t||'triangle'; s.frequency.setValueAtTime(f,t); if(o.a)s.frequency.exponentialRampToValueAtTime(o.a,t+d); if(o.vib){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.012,t+Math.min(.4,d*.6));l.connect(lg);lg.connect(s.frequency);l.start(t);l.stop(t+d+.1);} g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+(o.at||.008)); g.gain.exponentialRampToValueAtTime(.0008,t+d); let u=s; if(o.fl){const q=a.createBiquadFilter();q.type='lowpass';q.frequency.value=o.fl;s.connect(q);u=q;} u.connect(g); g.connect(o.mus?this.mus:this.m); if(o.rev)g.connect(this.rev); s.start(t); s.stop(t+d+.05); },
  ruido(t,d,o={}){ const a=this.a; if(!a)return; t=t||a.currentTime; const s=a.createBufferSource(),g=a.createGain(),q=a.createBiquadFilter(); s.buffer=this.ru; q.type=o.ti||'bandpass'; q.frequency.setValueAtTime(o.f||900,t); if(o.f2)q.frequency.exponentialRampToValueAtTime(o.f2,t+d); q.Q.value=o.q||.8; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(o.v||.2,t+(o.at||.005)); g.gain.exponentialRampToValueAtTime(.0008,t+d); s.connect(q);q.connect(g);g.connect(o.mus?this.mus:this.m); if(o.rev)g.connect(this.rev); s.start(t,Math.random()); s.stop(t+d+.05); },
  s(n){ if(!this.a)return; const t=this.a.currentTime,N=(f,d,o,r=0)=>this.nota(f,t+r,d,o),R=(d,o,r=0)=>this.ruido(t+r,d,o); ({
    salto(){N(240,.16,{a:430,v:.1,t:'sine'});}, cae(){R(.09,{f:300,v:.12});}, vara(){R(.16,{f:900,f2:2600,v:.16,q:1.4});}, golpe(){R(.12,{f:420,v:.4});N(150,.14,{a:60,v:.3});}, piedra(){R(.3,{f:240,v:.5});N(90,.25,{a:40,v:.3});},
    duele(){N(300,.24,{a:120,v:.2,t:'sawtooth',fl:1400});R(.12,{f:600,v:.2});}, item(){[587,740,880].forEach((f,i)=>N(f,.28,{v:.13,rev:1},i*.07));}, mana(){N(1174+az(120),.14,{v:.07,t:'sine',rev:1});},
    gema(){[587,622,740,880,1174].forEach((f,i)=>N(f,.6,{v:.13,rev:1},i*.09));}, mision(){[440,587,740,880].forEach((f,i)=>N(f,.9,{v:.13,rev:1,t:'triangle'},i*.13));N(147,1.4,{v:.2},.39);},
    senal(){[147,220,294,370,440,587].forEach(f=>N(f,2.6,{v:.09,at:.3,rev:1,t:'sawtooth',fl:1300}));R(2,{f:300,f2:2400,v:.16,at:.6,rev:1});N(60,1.4,{a:38,v:.4});}, trueno(){R(1.7,{f:160,f2:60,v:.9,ti:'lowpass',rev:1});R(.2,{f:2400,v:.2});}, agua(){R(2.4,{f:420,f2:1200,v:.4,at:.5,rev:1});}, plas(){R(.3,{f:800,f2:300,v:.22});},
    bocina(){N(220,1.7,{t:'sawtooth',fl:900,v:.22,at:.16,rev:1});N(330,1.2,{t:'sawtooth',fl:1100,v:.2,at:.1,rev:1},.8);}, oveja(){N(420,.4,{t:'sawtooth',fl:1100,v:.09,vib:1,a:360});}, rana(){N(140,.09,{t:'square',fl:700,v:.1,a:230});N(150,.1,{t:'square',fl:700,v:.1,a:250},.12);}, voz(){R(.025,{f:1500+az(500),v:.035,q:3});}, menu(){N(440,.1,{v:.08});}, ok(){N(587,.14,{v:.1});N(880,.2,{v:.09},.07);}, alerta(){N(466,.12,{t:'square',fl:1500,v:.1});N(622,.2,{t:'square',fl:1500,v:.1},.12);} , silba(){R(.4,{f:5200,v:.06,q:2});} })[n]?.(); },
  // música: tambor de marco, dron y melodía en modo hijaz (la escala del desierto)
  toca(n){ this.tema=n; clearInterval(this.rel); if(!this.a||!n)return; const a=this.a,Q={calma:[72,.5,.7],egipto:[92,.8,1],peligro:[132,1,.8],noche:[60,.25,.8],monte:[84,.9,.6],fiesta:[116,1,1],final:[76,.6,1]}[n]||[80,.6,.8],E=[0,1,4,5,7,8,10,12,13,16],b=60/Q[0]/2; let p=0,t=a.currentTime+.1,g=4,se=n.length*7919+3; const al=()=>(se=(se*16807)%2147483647)/2147483647; const fr=[]; for(let i=0;i<32;i++){ if(al()<.62*Q[2]&&(i%8!==7)){ g=lim(g+Math.round(al()*4-2),0,9); if(i%16===0)g=al()<.5?0:4; fr.push(g);}else fr.push(-1);} const fr2=fr.map((v,i)=>i>=24?(v<0?-1:lim(v-1,0,9)):v), R=147*(n==='peligro'?1.122:n==='monte'?.89:1);
    this.rel=setInterval(()=>{ if(document.hidden)return; if(t<a.currentTime)t=a.currentTime+.05; while(t<a.currentTime+.35){ const c=p%8,f=(p>>5)%4,m=(f%2?fr2:fr)[p%32];
      if(p%16===0){this.nota(R/2,t,b*17,{mus:1,v:.2,t:'sawtooth',fl:260,at:.6});this.nota(R*.75,t,b*17,{mus:1,v:.09,t:'sawtooth',fl:340,at:.8});}
      if(Q[1]>.2){ if(c===0||c===3&&Q[1]>.4||c===6&&Q[1]>.7)this.nota(96,t,.3,{mus:1,a:52,v:.42*Q[1],t:'sine'}); if(c===2||c===5||c===7&&Q[1]>.7)this.ruido(t,.07,{mus:1,f:1900,v:.11*Q[1],q:1.2}); if(Q[1]>.9&&c%2)this.ruido(t,.03,{mus:1,f:5200,v:.05,q:2}); }
      if(m>=0&&f!==3){ const h=R*2*Math.pow(2,E[m]/12); this.nota(h,t+al()*.012,b*(al()<.3?3.4:1.8),{mus:1,v:.12,t:'triangle',vib:1,at:.05,rev:1}); if(n==='fiesta'||n==='egipto')this.nota(h*2,t,b*.7,{mus:1,v:.03,t:'square',fl:2400}); }
      if(f===3&&p%4===0)this.nota(R*Math.pow(2,E[[0,3,2,1][(p>>2)%4]]/12)*2,t,b*4,{mus:1,v:.1,vib:1,at:.12,rev:1});
      p++; t+=b; } },90); } };
