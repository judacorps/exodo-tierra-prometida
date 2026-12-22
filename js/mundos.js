// Los nueve mundos: orden de los niveles, avance guardado y el camino que Moisés recorre entre ellos
'use strict';
const _h=(b,F,id,t,v,o={})=>({...NIVELES[b],F,id,t,v,tipo:'h',...o}), _c=(k,o={})=>({...CURSOS[k],id:k,tipo:'c',...o}), _j=(k)=>({...JEFES[k],id:'j_'+k,tipo:'j'});
const LUGARES=[[180,265],[985,560],[262,150],[405,395],[560,560],[712,470],[1030,235],[925,95],[745,165]]; // en el mapa de 1280 x 720
const MUNDOS=[
{ t:'Egipto',nuevo:1,fondo:'egipto',cielo:'egipto',suelo:'barro',pie:'#6b3d22',pj:'moises_joven',deco:['columna','palmera','obelisco','casa','ladrillos'],l:[
 _r2('parteras'), _r('canasto'), _h(1,0,'cargas','Las cargas de sus hermanos','Éx 2:11',{nuevo:1,cara:'ladrillos',g:[0],mon(m){Fila(m,1330,B-20,3);Fila(m,2030,B-190,3);Fila(m,2280,B-300,1);Fila(m,2500,B-190,3);Fila(m,3140,B-90,2);Fila(m,3500,B-20,5);}}),
 _c('piton',{nuevo:1}), _h(1,1,'huida','¡Huye al desierto!','Éx 2:15',{nuevo:1,x0:4120,mus:'peligro',g:[1],cara:'guardia'}), {..._j('capitan'),nuevo:1} ]},
{ t:'Madián',fondo:'madian',cielo:'madian',suelo:'arena',pie:'#5b2f33',pj:'moises',deco:['acacia','tienda2','cactusino','palmera','roca1'],l:[
 _c('dunas'), _h(2,0,'pozo','El pozo de Madián','Éx 2:17',{cara:'pozo',mon(m){Fila(m,580,B-170,3);Fila(m,960,B-20,3);}}), _j('alacran'),
 _h(2,1,'zarza','La zarza que no se consumía','Éx 3:2',{x0:2140,pj:'moises',arma:'cayado',g:[2,3],cara:'zarza',mon(m){Fila(m,2430,B-110,4);Fila(m,3165,B-225,3);Fila(m,4650,B-20,5);Fila(m,5040,B-110,4);Fila(m,5780,B-290,4);}}), _r('regreso') ]},
{ t:'Las diez plagas',fondo:'egipto',cielo:'plagas',suelo:'barro',pie:'#5b2f1f',pj:'moises_viejo',deco:['estatua','columna','obelisco','papiro','trono'],l:[
 _r('ladrillos'), PLAGAS[0], _c('canales'), ...PLAGAS.slice(1),
 _h(3,2,'pascua','La noche de la Pascua','Éx 12:13',{x0:7880,cielo:'horeb',mus:'noche',cara:'hisopo',mon(m){Fila(m,8240,B-242,4);Fila(m,8570,B-242,4);}}) ]},
{ t:'El mar Rojo',fondo:'mar',cielo:'mar',suelo:'roca',pie:'#0d1522',pj:'moises_viejo',deco:['tienda','roca2','estandarte','tienda2','roca1'],l:[
 _h(4,0,'salida','La salida','Éx 13:19',{g:[6,7],cara:'ataud',mon(m){Fila(m,840,B-170,3);Fila(m,1560,B-130,4);Fila(m,2540,B-150,5);}}), _c('etam'), _j('carros'),
 _h(4,1,'mar','En seco, por en medio del mar','Éx 14:22',{x0:3640,mus:'peligro',cara:'vara',mon(m){for(let i=0;i<7;i++)Arco(m,4330+i*470,B-150,5,170,60);}}), _r('cantico') ]},
{ t:'El desierto',fondo:'desierto',cielo:'desierto',suelo:'desierto',pie:'#7d4d2a',pj:'moises_viejo',deco:['cactusino','roca1','palmera','roca2','tienda'],l:[
 _c('shur'), _r('elim'), _h(5,0,'mana','Pan del cielo y agua de la peña','Éx 16:15',{g:[8,9],cara:'mana',mon(m){Fila(m,740,B-110,5);Fila(m,785,B-290,2);Fila(m,1640,B-20,5);Fila(m,4960,B-440,4);}}), _j('caudillo'),
 _h(5,1,'amalec','Las manos en alto','Éx 17:11',{x0:5500,cielo:'madian',mus:'peligro',cara:'josue',mon(m){Fila(m,6320,B-110,3);Fila(m,6500,B-200,3);}}), _r('jetro') ]},
{ t:'El monte Sinaí',fondo:'sinai',cielo:'sinai',suelo:'roca',pie:'#22132a',pj:'moises_viejo',deco:['roca1','tienda2','estandarte','roca2','tienda'],l:[
 _h(6,0,'subida','Sube a mí al monte','Éx 19:20',{g:[10],cara:'tablas',mon(m){Fila(m,940,B-120,5);Fila(m,1340,B-1080,3);Fila(m,1880,B-1580,2);}}), _c('humo'),
 _h(6,1,'becerro','El becerro de oro','Éx 32:20',{x0:2900,cara:'becerro',jefe:1,mon(m){Fila(m,3150,B-20,7);}}),
 _r('hendidura'), _h(6,2,'ofrendas','Tablas nuevas y ofrendas','Éx 35:5',{x0:4300,g:[11],cara:'arca',mus:'monte',mon(m){Fila(m,4760,B-20,4);Fila(m,5100,B-170,2);Fila(m,5600,B-20,5);Fila(m,3050,B-20,4);}}), _r('tabernaculo') ]},
{ t:'La tierra prometida',fondo:'canaan',cielo:'canaan',suelo:'valle',pie:'#3c5a2c',pj:'moises_viejo',deco:['acacia','racimo','palmera','roca1','acacia'],l:[
 _r2('codornices'), _r('escol'), _r2('core'), _r2('varaflor'), _c('edom'), _r2('meriba'), _h(7,0,'serpientes','La serpiente de metal','Nm 21:9',{cara:'serpiente_bronce',mon(m){Fila(m,1330,B-110,4);Fila(m,2060,B-20,5);}}), _j('og'), _r2('balaam'),
 _h(7,1,'nebo','La tierra que verás de lejos','Dt 34:4',{x0:2200,cara:'moises_viejo',mon(m){Fila(m,2940,B-130,4);Fila(m,3240,B-250,4);Fila(m,3660,B-350,4);Fila(m,4080,B-470,4);Fila(m,4340,B-590,4);}}),
 _h(7,0,'espias','El cordón de grana','Jos 2:18',{...JOSUE.espias,F:undefined,cara:'rahab'}), _h(7,2,'jordan','Doce piedras en el Jordán','Jos 4:3',{...JOSUE.jordan,cara:'josue'}) ]},
{ t:'Josué y la tierra',fondo:'canaan',cielo:'canaan',suelo:'pasto',pie:'#3c5a2c',pj:'josue',deco:['casa','acacia','casa2','estandarte','palmera'],l:[
 _r2('jerico'), _r2('gabaon'), _r2('caleb'), _r2('refugio'), _r2('siquem') ]},
{ t:'Jueces y David',fondo:'canaan',cielo:'canaan',suelo:'pasto',pie:'#3c5a2c',pj:'gedeon',deco:['acacia','tienda','roca1','casa','estandarte'],l:[
 _r9('aod'), _r9('cison'), _r9('baal'), _r9('trescientos'), _r9('timna'), _r9('quijada'), _r9('gaza'), _r9('dagon'), _r9('pastor'), _r9('goliat') ]}
];
const ETAPAS=[{...NIVELES.NOCHE,w:-1,n:0}]; MUNDOS.forEach((M,w)=>{M.nuevo=1;M.ini=ETAPAS.length;M.l.forEach((e,k)=>{e.w=w;e.n=k+1;e.nuevo=1;if(w>1)e.fuego=1;e.i=ETAPAS.length;ETAPAS.push(e);});});
// pasa el avance de la primera versión (por capítulos) a los mundos
for(const k of ['est','ok','gemas','vasijas','hechos'])S[k]=k==='est'?{...(S.est||{})}:[...(S[k]||[])];
if(S.av>8&&!S.plg)S.av=S.av>13?S.av+6:9; S.plg=1; if(S.av===36&&!S.jer)S.av=37; S.jer=1; if(S.av>0&&!S.rel2){ const v=ETAPAS.filter(e=>!RELATOS9[e.id]&&!RELATOS2[e.id]&&(S.rel||!RELATOS[e.id])),q=v[Math.min(S.av,v.length-1)]; S.av=q.id==='jordan'&&S.ok.includes('jordan')?q.i+1:q.i; } S.rel=S.rel2=1; // el mundo de las plagas pasó de 5 a 11 niveles
if(S.av===undefined){ S.av=S.hechos.includes(7)?MUNDOS[8].ini-1:S.cap?MUNDOS[Math.min(7,S.cap)-1].ini:0; S.hechos.forEach(c=>c&&MUNDOS[c-1].l.forEach(e=>{if(e.tipo==='h'&&!S.ok.includes(e.id))S.ok.push(e.id);})); }
if(!S.jue&&S.ok.includes('siquem'))S.av=Math.max(S.av,MUNDOS[8].ini); S.jue=1; // quien ya había terminado sigue en el mundo 9

const ZM=.72; // el mapa se ve de más lejos que los niveles
class MapaMundo{
  constructor(w,de){ if(IMG.n_hur){copias();dibujos2();} const M=MUNDOS[w],W=V.w/ZM,n=M.l.length,H=[0,-64,-20,-96,-40],dx=W/(n+(n>6?.1:.35)); this.w=w; this.M=M; this.ents=[]; this.guiones=[]; this.t=0; this.nx=M.l.map((_,i)=>dx*(i+.68)); this.ny=M.l.map((_,i)=>B-172+H[i%5]);
    const nx=this.nx,ny=this.ny; this.m=new Mundo({nuevo:M.nuevo,sinPrimer:1,ancho:W,fondo:M.fondo,cielo:M.cielo,suelo:M.suelo,pie:M.pie,pj:M.pj,arma:M.pj==='moises_viejo'?'vara':null,techo:-3000,x0:nx[0],y0:ny[0],crea(m){ for(let i=0;i<n;i++)m.S(i?(nx[i-1]+nx[i])/2:-300,i<n-1?(nx[i]+nx[i+1])/2:W+300,ny[i]); M.deco.forEach((d,i)=>{ if(i<n)m.A(d,nx[i]+(i%2?-1:1)*dx*.33,ny[i],{e:d==='trono'?.9:1}); }); if(w===3)m.oscuro=m.oscuroM=0; }});
    this.j=this.m.j; this.j.sue={}; const c=this.m.cam; c.x=W/2; c.y=B+120-720/ZM/2; this.pos=lim(de??0,0,n-1); this.sel=this.pos; this.cola=[]; this.u=0; this.pone(); }
  pone(){ this.j.x=this.nx[this.pos];this.j.y=this.ny[this.pos];this.j.vx=0;this.j.sue={}; }
  ve(i){ const n=this.nx.length; i=lim(i,0,n-1); if(this.M.l[i].i>S.av)return; this.sel=i; this.cola=[]; const p=this.des??this.pos; for(let k=p;k!==i;k+=sg(i-k))this.cola.push(k+sg(i-k)); J.carta(); }
  paso(dt){ this.t+=dt; const m=this.m,j=this.j; m.t+=dt; j.t+=dt; m.sac=0; if(m.nCielo)m.nCielo=null; for(const p of m.efs)p.t+=dt; m.efs=m.efs.filter(f=>f.t*FX[f.n].f<FX[f.n].n);
    if(this.des===undefined&&this.cola.length){ this.des=this.cola.shift(); this.u=0; j.f=this.des<this.pos?1:0; } if(this.des!==undefined){ const a=this.pos,b=this.des; this.u+=dt/.62; const u=Math.min(1,this.u),sa=Math.abs(this.ny[a]-this.ny[b])>4&&u>.24&&u<.76; j.x=mez(this.nx[a],this.nx[b],u); const q=lim((u-.24)/.52,0,1); j.y=mez(this.ny[a],this.ny[b],suave(q))-(sa?sen(q*PI)*70:0); j.sue=sa?null:{}; j.vy=q<.5?-1:1; j.vx=300; j.pas+=dt*9; if(u>=1){ this.pos=b; this.des=undefined; this.pone(); if(!this.cola.length){Son.s('ok');m.polvo(j.x,j.y,.4);} } } }
  medalla(i,x,y){ const e=this.M.l[i],ab=e.i<=S.av,ok=S.ok.includes(e.id),r=e.tipo==='j'||e.jefe?46:38,act=i===this.sel; cx.save(); cx.translate(x,y); if(act){ cx.fillStyle='rgba(255,224,138,'+(.35+.2*sen(this.t*5))+')';cx.beginPath();cx.arc(0,0,r+15,0,7);cx.fill(); } cx.fillStyle='#2b1710';cx.beginPath();cx.arc(0,3,r+6,0,7);cx.fill(); cx.fillStyle=!ab?'#6b5a4a':ok?'#e3ab3d':e.tipo==='j'||e.jefe?'#a5321f':'#f3e3c0';cx.beginPath();cx.arc(0,0,r+3,0,7);cx.fill(); cx.fillStyle=!ab?'#4a3c34':'#1f4f7a';cx.beginPath();cx.arc(0,0,r-3,0,7);cx.fill(); cx.save(); cx.beginPath();cx.arc(0,0,r-3,0,7);cx.clip(); if(!ab)cx.globalAlpha=.28; const c=e.cara||(e.tipo==='c'?'p_estandarte':null),im=IMG[c]; if(retrato(cx,c,-r,-r,r*2)); else if(im&&im.width/im.height>4&&NOMBRES[c]){ const k=im.width/620; cx.drawImage(im,8*k,2*k,82*k,82*k,-r,-r+2,r*2,r*2); } else if(im){ const s=(r*1.7)/Math.max(im.width,im.height); cx.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s); } else { cx.fillStyle='#fff3d6';cx.font='700 '+r*1.2+'px Almendra';cx.textAlign='center';cx.fillText(e.n,0,r*.42); } cx.restore();
    if(e.tipo==='c'&&ab)for(let k=0;k<3;k++)pon('estrella',-24+k*24,r+16+(k===1?5:0),{ay:.5,e:.42,a:(S.est[e.id]||[]).includes(k)?1:.25}); cx.restore(); }
  dib(){ const a=V.w,b=V.h; V.w=a/ZM;V.h=b/ZM; cx.save(); cx.scale(ZM,ZM); this.m.dib(); const oy=V.h/2-this.m.cam.y; cx.translate(0,oy); const n=this.nx.length; for(let i=0;i<n-1;i++){ const ab=this.M.l[i+1].i<=S.av; cx.fillStyle=ab?'#fff3d6':'rgba(30,16,14,.5)'; for(let k=1;k<10;k++){ const u=k/10,x=mez(this.nx[i],this.nx[i+1],u); if(u<.24||u>.76)continue; cx.beginPath();cx.arc(x,mez(this.ny[i],this.ny[i+1],suave((u-.2)/.6))+64,6,0,7);cx.fill(); } } for(let i=0;i<n;i++)this.medalla(i,this.nx[i],this.ny[i]+66); cx.restore(); V.w=a;V.h=b; }
}
