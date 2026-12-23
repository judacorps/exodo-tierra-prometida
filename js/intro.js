// Intro: el mar se abre, el pueblo cruza y cae el título. Todo se dibuja con las piezas del juego (antes era un video)
'use strict';
const AZUL=['#071a4e','#0b3a8c','#0f76b4','#1fc3c4','#7df3e2','#f2fffb'],hz=(a,b=0)=>{const q=Math.sin(a*127.1+b*311.7)*43758.5453;return q-Math.floor(q);};
/* ---------- logo: 1000 de ancho, centrado en 0,0. g(i): 0→1 por letra; s1, s2 los renglones; ola: 0→1 ---------- */
function LogoEx(c,{g=()=>1,s1=1,s2=1,ola=1,br=-1}={}){
 const pol=(P,f)=>{c.beginPath();P.forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fillStyle=f;c.fill();};
 if(ola>0)for(const l of [-1,1]){ c.save(); c.scale(l*ola,1); c.translate((1-ola)*60,0);
  const F=[[14,150],[30,-40],[70,-190],[128,-262],[150,-214],[214,-292],[232,-232],[306,-276],[312,-214],[392,-226],[384,-166],[462,-150],[440,-96],[506,-52],[470,-14],[520,48],[474,70],[498,128],[430,150]];
  c.lineJoin='miter';c.miterLimit=3;c.beginPath();F.forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.lineWidth=26;c.strokeStyle=TINTA;c.stroke(); pol(F,AZUL[1]);
  c.save();c.beginPath();F.forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.clip();
  pol([[0,170],[30,-20],[84,-150],[170,-206],[270,-196],[376,-130],[440,-30],[470,90],[440,170]],AZUL[2]);
  pol([[0,170],[52,20],[110,-96],[200,-150],[300,-120],[380,-40],[420,60],[420,170]],AZUL[1]);
  pol([[0,170],[90,40],[170,-60],[262,-66],[340,20],[380,170]],AZUL[0]);
  for(const [x,y,x2,y2,w,k] of [[46,-90,128,-252,20,5],[150,-206,212,-282,17,5],[232,-226,304,-268,15,5],[318,-206,388,-220,14,5],[390,-158,456,-146,13,4],[442,-92,500,-52,13,4],[474,-10,514,46,12,4],[60,-10,120,-130,12,3],[210,-172,300,-160,11,3],[340,-120,410,-50,11,3],[424,0,452,80,10,3]]){ const a=Math.atan2(y2-y,x2-x),q=Math.cos(a)*w,s=Math.sin(a)*w; pol([[x,y],[(x+x2)/2+s*.9,(y+y2)/2-q*.9],[x2,y2],[(x+x2)/2-s*.2,(y+y2)/2+q*.2]],AZUL[k]); }
  c.restore(); c.restore(); }
 if(ola>0){ c.save();c.lineCap='butt';c.lineJoin='miter';c.miterLimit=2; for(const [w,q] of [[46,TINTA],[28,'#b5521c'],[19,'#ff9a26'],[7,'#fff3b8']]){c.beginPath();for(const [x,y] of [[0,160+(w>40?8:0)],[0,-262],[10,-306],[40,-336],[80,-334],[104,-304],[98,-268],[72,-252+(w>40?-4:0)]])c.lineTo(x-30,160+(y-160)*ola);c.lineWidth=w;c.strokeStyle=q;c.stroke();} c.restore(); }
 const letra=(t,x,y,s,G,o={})=>{ c.font='700 '+s+'px Almendra';c.textAlign='center';c.lineJoin='miter';c.miterLimit=2.5; c.lineWidth=s*.17;c.strokeStyle=TINTA; for(let k=o.ex||0;k>=0;k-=2)c.strokeText(t,x+k*.35,y+k); if(o.ex){c.fillStyle=o.ce;for(let k=o.ex;k>=2;k-=2)c.fillText(t,x+k*.35,y+k); c.lineWidth=s*.035;c.strokeStyle=o.ce;for(let k=o.ex;k>=2;k-=2)c.strokeText(t,x+k*.35,y+k);} const q=c.createLinearGradient(x-(o.b!==undefined&&t.length<2?s*.1:0),y-s*.72,x+(t.length<2?s*.1:0),y+s*.05);G.forEach(([p,k])=>q.addColorStop(p,k)); c.fillStyle=q;c.fillText(t,x,y); if(o.b){c.save();c.globalAlpha=o.b;c.fillStyle='#fff';c.fillText(t,x,y);c.restore();} };
 const ORO=[[0,'#fffbe0'],[.4,'#fff0a8'],[.4,'#ffd23f'],[.68,'#ffc02e'],[.68,'#ff8a1f'],[1,'#f0631a']],CREMA=[[0,'#ffffff'],[.52,'#fff6d8'],[.52,'#ffe08a'],[1,'#ffc94a']];
 c.font='700 270px Almendra'; const L=[...'ÉXODO'],w=L.map(a=>c.measureText(a).width+8),W=w.reduce((a,b)=>a+b),e=880/W; let x=-440;
 const O=[]; L.forEach((a,i)=>{O.push([a,x+w[i]*e/2,i]);x+=w[i]*e;});
 for(const [a,X,i] of O){ const u=g(i); if(u<=0)continue; const k=1+(1-Math.min(1,u))*2.2; c.save();c.translate(X,-60+[0,-7,3,-7,0][i]);c.rotate([-.05,.03,-.02,.03,.05][i]+(1-Math.min(1,u))*(i%2?.5:-.5));c.scale(k,k);c.globalAlpha*=Math.min(1,u*3); letra(a,0,95,270*e,ORO,{ex:20,ce:'#a3261c',b:Math.max(u<1?.8:Math.max(0,.8-(u-1)*3),br>=0?Math.max(0,.75-Math.abs(br*7-1-i)*.9):0)}); c.restore(); }
 if(s1>0){ c.save();c.globalAlpha*=Math.min(1,s1*2);c.translate((1-Math.min(1,s1))*-260,0);c.transform(1,-.035,0,1,0,0); pol([[-214,68],[222,68],[196,96],[222,124],[-214,124],[-188,96]],TINTA);pol([[-196,74],[204,74],[182,96],[204,118],[-196,118],[-172,96]],'#c22a26');pol([[-196,74],[204,74],[193,85],[-184,85]],'#ee4a34'); letra('CAMINO A LA',2,112,43,[[0,'#fff'],[1,'#ffeeb8']]); c.restore(); }
 if(s2>0){ const u=Math.min(1,s2),k=1+(1-u)*1.4; c.save();c.globalAlpha*=Math.min(1,u*2.5);c.translate(0,200);c.scale(k,k); c.font='700 100px Almendra'; const z=100*940/c.measureText('TIERRA PROMETIDA').width; letra('TIERRA PROMETIDA',0,0,z,CREMA,{ex:12,ce:'#5a1fd0',b:u<1?.7:Math.max(0,.7-(s2-1)*3)}); c.restore(); }
}
/* ---------- la escena ---------- */
class Entrada{
 constructor(){ this.t=0; this.sac=0; this.hechos=new Set(); this.m=null; this.gente=[['g_viejo',1.25],['n_aaron',1.12],['n_miriam',1.05],['n_hebreo',1.12],['n_nino',.95],['n_hebrea',1.05],['n_anciano',1.05],['n_hebreo',1.15],['n_hebrea',1],['n_nino',.9]].filter(a=>IMG[a[0]]); }
 una(k,t,f){ if(this.t>=t&&!this.hechos.has(k)){this.hechos.add(k);f();} }
 paso(dt){ this.t+=dt; this.sac=Math.max(0,this.sac-dt*2.4); const U=(k,t,s,q=0)=>this.una(k,t,()=>{[].concat(s).forEach(a=>Son.s(a));this.sac=Math.max(this.sac,q);});
  U('a',.05,'viento'); U('b',.55,'trueno',.5); U('c',1.35,'alerta'); U('d',1.5,['silba','vara']); U('e',2.35,['pumm','agua','trueno'],1.3); U('f',3.2,'senal'); U('g',4.4,['bocina','agua'],.3); U('h',5.6,'viento'); U('i',6.75,'silba');
  for(let i=0;i<5;i++)U('l'+i,7.12+i*.17,['pum','piedra'],.45); U('s1',8.12,'viento'); U('s2',8.5,['pumm','trueno'],1.2); U('br',9.3,'luz');
  if(this.t>=FIN_INTRO&&J.menu==='intro')J.saltaIntro(); if(J.menu!=='intro')this.ido=Math.min(1,(this.ido||0)+dt*2); }
 // pasillo entre las aguas, visto de frente. a: qué tan abierto; v: avance
 pasillo(a,v,W,H,luz){ const X=W/2,Y=H*.47,g=W*.055*a,fh=H*.062,wh=H*.15*a,t=this.t; const P=(l,s,q)=>[X+l*s*g,Y+s*(fh-(fh+wh)*q)];
  const f=(L,c)=>{cx.beginPath();L.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.fillStyle=c;cx.fill();};
  if(a<=0)return; cx.save(); // cielo que se abre y rayos
  if(luz>0){ cx.globalAlpha=luz; const G=cx.createLinearGradient(0,0,0,Y+20);G.addColorStop(0,'#3a1c8c');G.addColorStop(.42,'#e0407a');G.addColorStop(.72,'#ff8a2a');G.addColorStop(1,'#ffe27a');cx.fillStyle=G;cx.fillRect(0,0,W,Y+20); for(let i=0;i<18;i++){const b=Math.PI+i/18*Math.PI+t*.05%(Math.PI/18),d=Math.PI/36;f([[X,Y],[X+cos(b)*W*1.2,Y+sen(b)*W*1.2],[X+cos(b+d)*W*1.2,Y+sen(b+d)*W*1.2]],'rgba(255,240,150,.3)');} const r=H*.12;for(const [k,c] of [[1.5,'rgba(255,244,190,.45)'],[1,'#fff6c8']]){cx.beginPath();for(let i=0;i<=12;i++)cx.lineTo(X+cos(i/12*2*PI)*r*k,Y+sen(i/12*2*PI)*r*k);cx.fillStyle=c;cx.fill();} cx.globalAlpha=1; }
  const N=13,r=1.32,fr=v-Math.floor(v),b0=Math.floor(v),S=i=>i<0?1:Math.max(1,Math.pow(r,i+fr));
  // suelo seco del mar
  f([P(-1,1,0),P(1,1,0),P(1,60,0),P(-1,60,0)],'#6a3a52'); for(let i=N;i>=0;i--){const s=S(i-1),z=S(i),k=i-b0;f([P(-1,s,0),P(1,s,0),P(1,z,0),P(-1,z,0)],(k&1)?'#7d4658':'#5c3050'); const q=hz(k)*1.5-.75; f([[X+q*s*g,Y+s*fh],[X+(q+.24)*s*g,Y+s*fh],[X+(q+.1)*z*g,Y+z*fh]],'rgba(255,170,90,.35)'); }
  f([[X-g*.35,Y+fh],[X+g*.35,Y+fh],[X+g*5,Y+fh*16],[X-g*5,Y+fh*16]],'rgba(255,214,110,'+.3*luz+')');
  for(const l of [-1,1])for(let i=N;i>=0;i--){ const s=S(i-1),z=S(i),k=i-b0; if(z<=s)continue; const h=(q,n)=>{const w=hz(q,n+(l>0?9:0));return w;},top=q=>1+(h(q,1)-.35)*.2+sen(t*3+q)*.02; const ta=top(k-1),tb=top(k);
   f([P(l,s,-.02),P(l,z,-.02),P(l,z,tb),P(l,s,ta)],AZUL[(k&1)?1:2]);
   let q0=0;for(const [q,c] of [[.2,0],[.5,1],[.8,2],[1,3]]){const A=q0+h(k-1,q*7)*.1,Bq=q0+h(k,q*7)*.1; f([P(l,s,q0?A:-.02),P(l,z,q0?Bq:-.02),P(l,z,Math.min(tb,q+h(k,q*9)*.13)),P(l,s,Math.min(ta,q+h(k-1,q*9)*.13))],AZUL[c]);q0=q;}
   for(let n=0;n<3;n++){const u=(hz(k,n*3+l)+t*(.35+n*.12))%1,m=(s+z)/2,ww=(z-s)*.09; f([P(l,m,1-u),P(l,m+ww,.93-u*.95),P(l,m,Math.max(0,.7-u))],AZUL[4]);}
   f([P(l,s,ta-.07),P(l,(s+z)/2,(ta+tb)/2-.13),P(l,z,tb-.07),P(l,z,tb+.05),P(l,(s*.4+z*.6),(ta+tb)/2+.12),P(l,s,ta+.05)],AZUL[5]); f([P(l,s,0),P(l,z,0),P(l,z,.05+hz(k,5)*.06),P(l,s,.05+hz(k-1,5)*.06)],'#d6fff6'); }
  cx.restore(); }
 fondo(n,W,H,z,dx=0){ const i=IMG[n]; if(!i)return; const e=Math.max(W/i.width,H/i.height)*z,w=i.width*e,h=i.height*e; cx.drawImage(i,(W-w)/2+dx,(H-h)*.3,w,h); }
 rayo(x,y,t0,W,H){ const u=this.t-t0; if(u<0||u>.42)return; const P=[[x,-20]]; for(let k=1;k<9;k++)P.push([x+(hz(k,t0)-.5)*W*.09,y*k/8]); cx.save();cx.globalAlpha=u<.07||u>.13&&u<.2?1:Math.max(0,1-u*2.4);cx.lineJoin='miter';for(const [w,c] of [[20,TINTA],[13,'#38e1ff'],[5,'#ffffff']]){cx.beginPath();P.forEach(p=>cx.lineTo(...p));cx.lineWidth=w;cx.strokeStyle=c;cx.stroke();}cx.globalAlpha*=.3;cx.fillStyle='#8fe9ff';cx.fillRect(0,0,W,H);cx.restore(); }
 dib(){ const t=this.t,W=V.w,H=V.h,e=H/720,mo=this.t; cx.save(); cx.fillStyle='#071226';cx.fillRect(0,0,W,H); if(this.sac>0)cx.translate(az(-1,1)*this.sac*16*e,az(-1,1)*this.sac*12*e);
  const poly=(L,c)=>{cx.beginPath();L.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.fillStyle=c;cx.fill();};
  const pie=(x,y,a)=>{ poly([[x-190*a,H+30],[x-168*a,y+34*a],[x-120*a,y+2],[x+112*a,y+2],[x+150*a,y+46*a],[x+214*a,H+30]],TINTA); poly([[x-120*a,y+2],[x+112*a,y+2],[x+92*a,y+22*a],[x-96*a,y+20*a]],'#38e1ff'); poly([[x-112*a,y+10*a],[x+104*a,y+10*a],[x+130*a,y+60*a],[x+40*a,y+90*a],[x-130*a,y+66*a]],'#3c2466'); };
  if(t<2.35){ const u=t/2.35,z=1.12+u*.12; this.fondo('f_mar',W,H,z,-u*30); cx.fillStyle='rgba(18,8,60,.34)';cx.fillRect(0,0,W,H); this.rayo(W*.72,H*.36,.55,W,H); this.rayo(W*.3,H*.34,1.2,W,H);
   const x=W*.4,y=H*.78,a=e*(1.9+u*.25); pie(x,y,a*.85); pose('g_viejo',t<.8?0:t<2.05?11:9,x,y-(t>2.05?Math.sin(Math.min(1,(t-2.05)/.3)*PI)*90*e:0)+4,{e:a*1.05,borde:t>.8?'#9ff4ff':'#ffd98a',bw:4,sy:1+sen(t*5)*.012});
   for(let k=0;k<70;k++){const X=((hz(k)*W+W-t*900*(.6+hz(k,2)))%W+W)%W,Y=((hz(k,3)*H+t*1500*(.6+hz(k,2)))%H);cx.strokeStyle='rgba(190,235,255,.5)';cx.lineWidth=2.4*e;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X-15*e,Y+34*e);cx.stroke();}
   if(t>1.35&&t<2.1){ const q=(t-1.35)/.75,h=H*.3*Math.min(1,q*7,(1-q)*7),yy=H*.38; if(h>2){cx.save();cx.beginPath();cx.moveTo(-40,yy-h/2+20);cx.lineTo(W+40,yy-h/2-24);cx.lineTo(W+40,yy+h/2-20);cx.lineTo(-40,yy+h/2+24);cx.closePath();cx.fillStyle='#b81f2c';cx.fill();cx.lineWidth=14*e;cx.strokeStyle=TINTA;cx.stroke();cx.clip();for(let i=0;i<16;i++){cx.fillStyle='rgba(255,220,140,.5)';cx.fillRect(((i*173-t*2400)%(W+300)+W+300)%(W+300)-200,yy-H*.16+i*H*.021,220*e,4*e);} {const xr=W*.5-H*.31+q*30;retrato(cx,'moises_viejo',xr,yy-H*.2,H*.6);const g=cx.createLinearGradient(xr-2,0,xr+H*.17,0);g.addColorStop(0,'rgba(184,31,44,1)');g.addColorStop(1,'rgba(184,31,44,0)');cx.fillStyle=g;cx.fillRect(xr-3,0,H*.17,H);}cx.restore();} }
   cx.globalAlpha=Math.max(0,1-t*2.4);cx.fillStyle='#fff3cf';cx.fillRect(-40,-40,W+80,H+80);cx.globalAlpha=1; }
  else if(t<4.4){ const u=t-2.35,a=lim(1-Math.pow(1-Math.min(1,u/1.25),3),0,1); this.fondo('f_mar',W,H,1.2); cx.fillStyle='rgba(18,8,60,.34)';cx.fillRect(0,0,W,H); this.pasillo(a,u*1.6,W,H,lim((u-.5)*1.4,0,1)); const x=W/2,y=H*.83,s=e*(1.75-u*.12);
   if(u<.8){cx.save();cx.globalAlpha=1-u/.8;const w=(60+u*70)*e;poly([[W/2-w*.6,-20],[W/2+w*.6,-20],[W/2+w,H*.86],[W/2-w,H*.86]],'#38e1ff');poly([[W/2-w*.25,-20],[W/2+w*.25,-20],[W/2+w*.5,H*.86],[W/2-w*.5,H*.86]],'#fff');cx.restore();}
   cx.save();cx.globalAlpha=.45;cx.fillStyle=TINTA;cx.beginPath();cx.ellipse(x,y+4,95*s,15*s,0,0,7);cx.fill();cx.restore(); pose('g_viejo',u<.42?6:11,x,y+4,{e:s*1.05,borde:'#fff3b8',bw:5});
   for(let k=0;k<46;k++){const l=k%2?1:-1,q=(hz(k)+u*(.7+hz(k,1)*.6))%1,X=W/2+l*(W*.1+q*W*.5)*a,Y=H*.75-sen(q*PI)*H*(.3+hz(k,2)*.4)+q*H*.2,z=(5+hz(k,4)*13)*e;cx.save();cx.translate(X,Y);cx.rotate(k+t*5);poly([[-z,z],[z*1.3,0],[-z*.4,-z]],AZUL[3+k%3]);cx.restore();}
   if(u<.16){cx.globalAlpha=1-u/.16;cx.fillStyle='#fff';cx.fillRect(-40,-40,W+80,H+80);cx.globalAlpha=1;} }
  else if(t<6.95){ const u=t-4.4,sx=u*560*e,y=H*.85; { const G=cx.createLinearGradient(0,0,0,H);G.addColorStop(0,AZUL[2]);G.addColorStop(.35,AZUL[1]);G.addColorStop(1,AZUL[0]);cx.fillStyle=G;cx.fillRect(-40,-40,W+80,H+80); }
   // la muralla de agua al fondo: láminas que caen y peces grandes
   for(const [d,an,c,al] of [[.25,250,2,.5],[.45,190,3,.32]]){const o=sx*d,n0=Math.floor(o/(an*e))-1;for(let i=n0;i<n0+W/(an*e)+3;i++){const X=i*an*e-o,h=(.3+hz(i,d)*.45)*H,q=((t*(.25+hz(i,2)*.25)+hz(i,3))%1);cx.globalAlpha=al;poly([[X,q*H*.3-20],[X+an*.55*e,q*H*.2-40],[X+an*.4*e,h*.6+q*H*.3],[X+an*.16*e,h+q*H*.35]],AZUL[c]);}} cx.globalAlpha=1;
   for(let k=0;k<6;k++){const z=(1+hz(k,7)*1.5)*e*(k===2?2.6:1),X=((hz(k)*W*1.6+t*70-sx*.3)%(W*1.6)+W*1.6)%(W*1.6)-W*.3,Y=H*(.16+hz(k,2)*.36)+sen(t*2+k)*9;cx.save();cx.translate(X,Y);cx.scale(z,z);cx.globalAlpha=.6;const c=sen(t*9+k)*7;poly([[56,0],[22,-20],[-26,-12],[-50,-2+c*.4],[-78,-20+c],[-68,c*.6],[-78,18+c],[-50,4+c*.4],[-22,14],[20,16]],'#06143c');poly([[4,-17],[-14,-32],[-20,-13]],'#06143c');cx.restore();}
   { const L=[];for(let i=0;i<=26;i++)L.push([i*W/26,H*.07+(i%2?H*.045:0)+sen(t*4+i)*6*e]);poly([[-40,-60],...L.map(p=>[p[0],p[1]+13*e]),[W+40,-60]],AZUL[4]);poly([[-40,-60],...L,[W+40,-60]],AZUL[5]); }
   poly([[-40,y-40*e],[W+40,y-40*e],[W+40,H+40],[-40,H+40]],TINTA);poly([[-40,y-34*e],[W+40,y-34*e],[W+40,H+40],[-40,H+40]],'#8a4a5c'); { const n0=Math.floor(sx/(150*e))-1;for(let i=n0;i<n0+W/(150*e)+3;i++){const X=i*150*e-sx;poly([[X,y-34*e],[X+90*e,y-34*e],[X+(40+hz(i)*40)*e,y+(10+hz(i,1)*30)*e]],'#b0647a');poly([[X+20*e,H+40],[X+130*e,H+40],[X+80*e,y+(40+hz(i,2)*20)*e]],'#5c2c4c');} cx.fillStyle='rgba(255,214,150,.8)';cx.fillRect(-40,y-34*e,W+80,5*e); }
   // el pueblo delante, los carros detrás
   const lle=u*.1*W; this.gente.map((p,i)=>[p,i]).reverse().forEach(([[n,k],i])=>{ const X=W*.8+lle*.35-i*W*.077-(i%2)*20*e,Yp=y+(i%3-1)*16*e+6*e,s=k*e*1.12,d=(t*300+i*70); if(X<-150)return; if(n==='g_viejo')pose('g_viejo_c',Math.floor(t*13)%8,X+30*e,y+12*e,{e:s*1.12,borde:'#fff3b8',bw:4}); else camina(n,X,Yp,d,{e:s/1,corre:1}); fx('polvo',X-46*e,Yp+8*e,t+i*.21,{a:.5,e:.7*e}); });
   if(u>1.05){ const q=lim((u-1.05)/1.2,0,1),b=1-Math.pow(1-q,2); for(let i=2;i>=0;i--){const X=-W*.36+b*W*.44-i*W*.17,Yp=y+(26+i*5)*e,k=Math.floor(t*11+i)%2; pose('g_carro',k,X,Yp-Math.abs(sen(t*15+i))*6*e,{e:e*1.35}); fx('polvo',X-130*e,Yp+8*e,t+i*.3,{a:.75,e:1.2*e});} }
   for(let k=0;k<12;k++){cx.fillStyle='rgba(235,255,250,.5)';cx.fillRect(W-((hz(k)*W+t*2600)%(W+400)),H*(.1+hz(k,1)*.8),(120+hz(k,2)*200)*e,3*e);}
   if(u<.14){cx.globalAlpha=1-u/.14;cx.fillStyle='#fff';cx.fillRect(-40,-40,W+80,H+80);cx.globalAlpha=1;} if(u>2.35){const q=(u-2.35)/.2;poly([[W*(1.1-q*1.3),-40],[W*1.4,-40],[W*1.4,H+40],[W*(1-q*1.3),H+40]],AZUL[5]);} }
  else { const u=t-6.95; this.pasillo(1,u*.5,W,H,1); const z=Math.min(W*.8/1000,H*.78/620)*(1+u*.006); cx.fillStyle='rgba(20,6,50,.2)';cx.fillRect(-40,-40,W+80,H+80);
   cx.save();cx.globalAlpha=1-(this.ido||0);cx.translate(W/2,H*.5+30*z);cx.scale(z,z); LogoEx(cx,{ola:lim(1-Math.pow(1-u/.35,3),0,1),g:i=>(u-.05-i*.17)/.12,s1:(u-1.05)/.22,s2:(u-1.4)/.15,br:u>2.3?(u-2.3)/1.1:-1}); cx.restore();
   for(let k=0;k<40;k++){const X=((k*197+t*(20+k%5*14))%(W+40))-20,Y=H-((k*131+t*(40+k%7*22))%(H+40)),r=(2+k%4*1.8)*e;cx.save();cx.translate(X,Y);cx.rotate(t*2+k);cx.globalAlpha=.8;poly([[-r,r],[r*1.4,0],[-r*.4,-r]],k%2?'#ffd23f':'#7df3e2');cx.restore();}
   for(const [t0,x,y,c] of [...[0,1,2,3,4].map(i=>[.17+i*.17,(-352+i*176),-20,30]),[1.55,0,180,60]]){const q=(u-t0)/.4;if(q>0&&q<1)for(let k=0;k<c*.5;k++){const b=hz(k,t0)*7,d=(60+hz(k,3)*280)*(1-(1-q)**2)*z,X=W/2+x*z+cos(b)*d,Y=H*.5+30*z+y*z+sen(b)*d*.7,r=(5+hz(k,5)*13)*(1-q)*e;cx.save();cx.translate(X,Y);cx.rotate(b+q*6);poly([[-r,r],[r*1.5,0],[-r*.4,-r]],k%3?'#ffd23f':'#fff');cx.restore();}}
   if(u<.16){cx.globalAlpha=1-u/.16;cx.fillStyle=AZUL[5];cx.fillRect(-40,-40,W+80,H+80);cx.globalAlpha=1;} if(u>1.55&&u<1.75){cx.globalAlpha=.6*(1-(u-1.55)/.2);cx.fillStyle='#fff';cx.fillRect(-40,-40,W+80,H+80);cx.globalAlpha=1;} }
  cx.restore(); if(this.ido){cx.globalAlpha=this.ido*.55;cx.fillStyle='#12061f';cx.fillRect(0,0,W,H);cx.globalAlpha=1;} { const b=H*.075;cx.fillStyle='#050817'; const q=t<6.95?1:Math.max(0,1-(t-6.95)*3);cx.fillRect(0,0,W,b*q);cx.fillRect(0,H-b*q,W,b*q); } }
}
const FIN_INTRO=12.2;
