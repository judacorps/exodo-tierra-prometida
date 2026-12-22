// Marionetas: arma cada personaje con las piezas dibujadas en Illustrator (hoja de 620 x 140)
'use strict';
const PZ={cab:[0,90,45,76],torso:[90,100,140,62],falda:[190,110,245,10],brz:[300,40,319,9],ant:[340,40,360,8],mus:[380,40,400,8],pie:[420,50,439,8],desc:[470,50,489,8],manto:[520,100,574,10]};
const NOMBRES={moises_joven:'Moisés',moises:'Moisés',moises_viejo:'Moisés',aaron:'Aarón',miriam:'María',sefora:'Séfora',josue:'Josué',hebreo:'Hebreo',hebrea:'Hebrea',anciano:'Anciano',hur:'Hur',guardia:'Guardia',capataz:'Capataz',mago:'Mago de Egipto',faraon:'Faraón',pastor:'Pastor',amalec:'Amalecita',capitan:'Capitán egipcio',caudillo:'Caudillo de Amalec',og:'Og, rey de Basán',nino:'Niño'};
const SIN_MANTO={moises_joven:1,miriam:1,sefora:1,hebreo:1,hebrea:1,hur:1,guardia:1,capataz:1,pastor:1,nino:1,capitan:1};
function pieza(h,n,x,y,r,fn){ const p=PZ[n]; cx.save(); cx.translate(x,y); if(r)cx.rotate(r); const k=h.width/620; cx.drawImage(h,p[0]*k,0,p[1]*k,h.height,p[0]-p[2],-p[3],p[1],140); if(fn)fn(); cx.restore(); }
// o: {pose, t, paso (distancia), vy, mano (imagen), e, f (mira a la izquierda), desc}
function persona(id,x,y,o){ const h=IMG[id]; if(!h)return; const t=o.t||0,q=o.pose||'quieto'; let a1=.12,a2=-.06,b1=-.25,b2=-.2,l1=0,l2=0,k1=0,k2=0,dy=0,in_=0,cb=sen(t*1.7)*.02,mr=.02+sen(t*1.5)*.025,vr=null,fs=0;
  const s=sen(o.paso||0),c=cos(o.paso||0);
  if(q==='anda'){ const A=o.lento?.36:.62; l1=-A*s; l2=A*s; k1=Math.max(0,c)*A*1.5+.06; k2=Math.max(0,-c)*A*1.5+.06; a1=A*.9*s; a2=-A*.9*s; b1=-.45-.2*s; b2=-.45+.2*s; dy=Math.abs(s)*3.4-Math.abs(c)*1.4; in_=o.lento?.03:.1; mr=(o.lento?.14:.34)+c*.05; fs=s*.05; }
  else if(q==='salta'){ const u=o.vy<0; l1=u?-.75:-.35; k1=u?1.15:.35; l2=u?.35:.3; k2=u?.5:.75; a1=u?-1.5:-1.9; a2=u?.7:-1.2; b1=-.5; b2=-.3; mr=u?-.02:.7; in_=.05; }
  else if(q==='agacha'){ l1=-1.05;k1=1.75;l2=-.5;k2=1.45;dy=22;in_=.28;a1=-.5;a2=-.3;b1=-1;b2=-.8; }
  else if(q==='duele'){ in_=-.3;a1=-1;a2=.9;l1=-.4;l2=.2;mr=.4; }
  else if(q==='alza'){ in_=-.05;a1=-2.75+sen(t*9)*.015;b1=-.18;a2=-2.35;b2=-.25;cb=-.16;mr=.3+sen(t*7)*.09;l1=-.12;l2=.16;vr=.1; }
  else if(q==='pega'){ const u=suave(o.u),z=u<.3?u/.3:1; a1=u<.3?mez(-.6,-2.9,z):mez(-2.9,-1.05,suave((u-.3)/.35)); b1=u<.3?-.9:mez(-.9,-.12,suave((u-.3)/.35)); vr=u<.3?mez(0,-.7,z):mez(-.7,1.75,suave((u-.3)/.35)); in_=mez(-.08,.2,suave(u*1.6)); a2=.5;b2=-.6;l1=-.42;k1=.35;l2=.38;mr=.35; }
  else if(q==='carga'||q==='cargaAnda'){ if(q==='cargaAnda'){ l1=-.45*s;l2=.45*s;k1=Math.max(0,c)*.7;k2=Math.max(0,-c)*.7;dy=Math.abs(s)*2.4; } a1=a2=-2.72;b1=b2=-.28;mr=.15; }
  else if(q==='sienta'){ l1=-1.45;l2=-1.35;k1=1.45;k2=1.35;dy=24;a1=-.75;b1=-.8;a2=-.7;b2=-.8; }
  else if(q==='azota'){ const u=(t*1.1)%1; a1=u<.6?-2.7*suave(u/.6):mez(-2.7,-.9,suave((u-.6)/.16)); b1=-.3;in_=u>.6?.18:0;l1=-.2;l2=.25;vr=0; }
  else if(q==='labra'){ in_=.45+sen(t*3.4)*.12;a1=-.9+sen(t*3.4)*.5;a2=-1+sen(t*3.4)*.4;b1=-.5;b2=-.5;l1=-.3;k1=.45;l2=.15;k2=.2;dy=5; }
  else if(q==='baila'){ a1=-2.3+sen(t*5)*.4;a2=-2+cos(t*5)*.4;b1=-.5;b2=-.5;l1=-.3*Math.max(0,sen(t*5));l2=.3*Math.max(0,-sen(t*5));k1=.6*Math.max(0,sen(t*5));dy=-Math.abs(sen(t*5))*7;fs=sen(t*5)*.1;mr=.2*sen(t*5); }
  else if(q==='caido'){ in_=.9;l1=-1.3;k1=2.1;l2=-1;k2=2;dy=32;a1=-.4;a2=-.9;b1=-.5;b2=-.2;cb=.25; }
  else if(q==='apoya'){ a1=-1.7;b1=-.35;a2=-1.8;b2=-.3; }
  else if(o.mano){ a1=-.42+sen(t*1.7)*.02;b1=-.8; }
  if(o.mano&&(q==='anda')){ a1=-.62-.12*s;b1=-.75; } if(q==='anda'&&o.apunta){ a1=-1.1;b1=-.4;vr=1.5; }
  const e=o.e||1; cx.save(); cx.translate(x,y); cx.scale(o.f?-e:e,e); if(o.a!==undefined)cx.globalAlpha*=o.a;
  const pie=o.desc?'desc':'pie', H=-52+dy; if(!SIN_MANTO[id])pieza(h,'manto',-6-in_*-28,H-40,mr+in_*.4);
  cx.save(); cx.translate(0,H); cx.rotate(in_*.9); const br=(ax,ay,a,b,fn)=>pieza(h,'brz',ax,ay,a,()=>{pieza(h,'ant',0,24,b,fn);});
  br(5,-38,a2-in_*.9,b2,q==='apoya'?null:o.mano2?()=>pon(o.mano2,0,30,{ay:.5,r:-(a2+b2)}):null); cx.restore();
  pieza(h,'mus',-4,H,l2,()=>pieza(h,pie,0,25,k2)); pieza(h,'mus',4,H,l1,()=>pieza(h,pie,0,25,k1));
  pieza(h,'falda',0,H,fs+in_*.25); cx.save(); cx.translate(0,H); cx.rotate(in_*.9); pieza(h,'torso',0,2,0); if(o.brillo){ const g=cx.createRadialGradient(8,-78,4,8,-78,70); g.addColorStop(0,'rgba(255,240,180,.95)');g.addColorStop(1,'rgba(255,210,110,0)'); cx.fillStyle=g; cx.fillRect(-70,-156,156,156); } pieza(h,'cab',2,-40,cb-in_*.6);
  br(-4,-38,a1-in_*.9,b1,o.mano?()=>{ const i=IMG[o.mano]; if(!i)return; const u=vr===null?-(a1-in_*.9+b1)-in_*.9:vr-(a1-in_*.9+b1)-in_*.9; cx.translate(0,27); cx.rotate(u); const w=i.width/2,hh=i.height/2; cx.drawImage(i,-w/2,-hh*(o.agarre||.63),w,hh); cx.translate(0,0); }:null); cx.restore(); cx.restore(); }
function sombra(x,y,w,a=.28){ cx.fillStyle='rgba(20,8,10,'+a+')'; cx.beginPath(); cx.ellipse(x,y+2,w,w*.17,0,0,7); cx.fill(); }
// serpiente: cuerpo ondulado y cabeza de Illustrator
function serpiente(x,y,t,f,o={}){ const L=o.l||74,C=o.fuego?['#6b1f10','#d2552a','#ffd27a']:o.c||['#4d6322','#7d9a3c','#d9cf83'],e=o.e||1; cx.save(); cx.translate(x,y); cx.scale((f?-1:1)*e,e); for(let k=0;k<3;k++){ cx.beginPath(); cx.lineCap='round'; for(let i=0;i<=14;i++){ const u=i/14,X=L*.5-u*L,Y=-7-(1-u)*(1-u)*(o.alza||16)+sen(u*9+t*9)*4*(u+.2)-(k===2?2:0); i?cx.lineTo(X,Y):cx.moveTo(X,Y); } cx.strokeStyle=C[k]; cx.lineWidth=[13,9.5,2.4][k]; if(k===2)cx.setLineDash([6,7]); cx.stroke(); cx.setLineDash([]); } if(o.fuego)cx.filter='hue-rotate(-60deg) saturate(2)'; pon('serp_cabeza',L*.5+6,-14-(o.alza||16)+7+sen(t*9)*4*.2,{ay:.5}); cx.restore(); if(o.fuego)fx('fuego',x,y+4,t+x,{e:.42*e,a:.8}); }
function oveja(x,y,t,f,anda,e=1){ const s=anda?sen(t*12):0; cx.save(); cx.translate(x,y); cx.scale(f?-e:e,e); for(const [dx,k] of [[-20,1],[-12,-1],[14,1],[22,-1]])pon('oveja_pata',dx,-20,{ay:0,r:s*k*.45}); pon('oveja_cuerpo',0,-14+Math.abs(s)*-2); pon('oveja_cabeza',38,-34+sen(t*2+x)*1.5,{ay:.5}); cx.restore(); }
function carroGuerra(x,y,t,f,pj='guardia'){ const s=t*15; cx.save(); cx.translate(x,y-Math.abs(sen(s))*3); cx.scale(f?-1:1,1); persona(pj,-62,-26,{pose:'quieto',mano:'lanza',t}); pon('carro',-46,-10); cx.save(); cx.translate(-68,-30); cx.rotate(t*9); pon('rueda',0,0,{ay:.5}); cx.restore(); pon('caballo2',112,-2+sen(s+1)*4,{e:.78,r:sen(s+1)*.06}); pon('caballo2',88,6+sen(s)*4,{e:.82,r:sen(s)*.06}); cx.restore(); }
