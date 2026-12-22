// Niveles de plataformas. Cada uno estrena una mecánica y tiene tres estrellas escondidas
'use strict';
const escena=(m,L)=>L.forEach(([im,x,y=B,o])=>m.A(im,x,y,o||{}));
const CURSOS={
/* 1-2 ─ obras de ladrillo */
piton:{ t:'Las ciudades de los bastimentos',v:'Éx 1:11',fondo:'egipto',suelo:'barro',ancho:7300,pj:'moises_joven',mus:'egipto',pie:'#6b3d22',techo:-700,
 crea(m){ m.S(-200,900);m.S(1080,1700);m.S(1700,2100,B-110);m.S(2300,3100);m.S(3700,4500);m.S(4500,4800,B-130);m.S(4800,5050,B-250);m.S(5700,7500);
  escena(m,[['casa',160],['ladrillos',420],['palmera',640],['estandarte',1150],['ladrillos',1480,B,{e:1.1}],['obelisco',1930,B-110],['casa2',2520],['ladrillos',2900],['estatua',3860],['casa',4240],['ladrillos',4640,B-130],['columna',5800],['columna',6020],['estatua',6400],['palmera',6700]]);
  m.pista=[[360,'Salta encima de los capataces'],[780,'Rompe las vasijas con la cabeza']]; Fila(m,300,B-20,5); Vasijas(m,760,B-150,'m');Vasijas(m,818,B-150,'c'); Arco(m,890,B-70); Rival(m,'capataz',560,480,860,{hp:1,vel:70,ale:220,mano:'latigo'});
  Rival(m,'capataz',1360,1200,1640,{hp:1,vel:80,ale:240,mano:'latigo'}); m.O(1240,B-150,150);Fila(m,1265,B-170,3);m.O(1450,B-285,140);Estrella(m,0,1520,B-300); Cobra(m,2060,B-110,-1,2.8);
  Ida(m,2110,B-120,130,60,-120,1.2); Fogata(m,2380); Vasijas(m,2640,B-150);Vasijas(m,2698,B-150,'n');Vasijas(m,2756,B-150); if(m.n.nuevo)Encuentro(m,2330,3080,[['capataz','guardia'],['guardia','capataz','guardia']],{en:2480}); else Rival(m,'guardia',2800,2560,3050,{hp:2,vel:80,ale:260});
  // tablones que caen
  Cae(m,3130,B-30);Cae(m,3300,B-80);Cae(m,3480,B-40);Arco(m,3140,B-120,8,440,70);m.O(3340,B-230,110);Estrella(m,1,3395,B-245);
  Fogata(m,3780); Espinas(m,3990,B,96); Rival(m,'capataz',4300,4150,4480,{hp:1,vel:90,ale:260,mano:'latigo'}); Cobra(m,4780,B-130,-1,2.4,1); Fila(m,4850,B-275,3);
  Ida(m,5080,B-240,130,230,0,1.1);Ida(m,5420,B-160,130,120,90,1.3,1);Fila(m,5200,B-330,4);
  Fogata(m,5780); m.BL(6000,B-110,110,110);m.BL(6110,B-220,110,220);m.BL(6220,B-330,110,330); m.O(6420,B-420,120);Estrella(m,2,6480,B-435); Fila(m,6400,B-20,5); if(m.n.nuevo)Encuentro(m,6345,6930,[['guardia','guardia'],['capataz','guardia','capataz']],{en:6460,t:'¡No pasarán!'}); else Rival(m,'guardia',6560,6400,6800,{hp:2,vel:90,ale:280}); Meta(m,7000); } },
/* 2-1 ─ dunas y arena movediza */
dunas:{ t:'Peregrino en tierra ajena',v:'Éx 2:22',fondo:'madian',cielo:'desierto',suelo:'arena',ancho:7600,pj:'moises_joven',mus:'calma',pie:'#7d4d2a',techo:-700,
 crea(m){ m.S(-200,1100);m.S(1480,2050);m.S(2050,2400,B-100);m.S(2850,3500,B-40);m.S(3950,4700);m.S(4700,5000,B-140);m.S(5000,5300,B-270,'roca');m.S(6100,7800); Movediza(m,1100,1480,B+6);Movediza(m,3500,3950,B+6); [1100,3500].forEach((x,i)=>{const s=m.S(x,x+(i?450:380),B+135);s.oculto=1;s.no=1;});
  escena(m,[['roca1',260],['cactusino',520],['arbusto',900],['acacia',1700],['cactusino',2200,B-100],['roca2',3000,B-40],['tienda2',3250,B-40],['roca1',4100],['acacia',4450],['arbusto',4860,B-140],['roca2',6250],['acacia',6900]]); m.pista=[[960,'La arena se hunde: sigue saltando']];
  Fila(m,380,B-20,5); Bicho(m,'escorpion',760,620,1020); m.O(1180,B-60,100);Arco(m,1120,B-130,6,320,60); Buitre(m,1700,B-300,1500,2050); Fogata(m,1560); Vasijas(m,1900,B-150);Vasijas(m,1958,B-150,'c'); m.O(1720,B-160,130);m.O(1880,B-300,120);Estrella(m,0,1940,B-315);
  Cae(m,2440,B-140);Cae(m,2640,B-110);Arco(m,2440,B-200,6,320,70); Bicho(m,'serpiente',3150,2920,3440,{y:B-40}); Fogata(m,2920,B-40);
  Ida(m,3580,B-70,110,180,0,1);Fila(m,3640,B-130,5); m.O(3700,B-215,110);Estrella(m,1,3755,B-230); Bicho(m,'escorpion',4250,4000,4600);Bicho(m,'escorpion',4420,4000,4660); Buitre(m,4300,B-330,4000,4700); Vasijas(m,4180,B-150,'n');
  Espinas(m,4780,B-140,96); Fogata(m,5080,B-270); Soplo(m,5420,B-20,{h:380,per:2.6,on:1.7}); m.BL(5370,B-20,100,60,'roca'); m.O(5520,B-330,130);Fila(m,5540,B-350,3); Ida(m,5740,B-300,120,160,80,1.1);m.O(5830,B-460,110);m.O(5660,B-430,90);Estrella(m,2,5885,B-475);
  Fogata(m,6180); Bicho(m,'serpiente',6500,6300,6800);Buitre(m,6600,B-300,6300,7000);Fila(m,6400,B-20,8); m.BL(6880,B-90,90,90); Meta(m,7300); } },
/* 3-2 ─ canales del Nilo */
canales:{ t:'Los canales del Nilo',v:'Éx 7:19',fondo:'egipto',cielo:'plagas',suelo:'barro',ancho:7800,pj:'moises_viejo',arma:'vara',vara:1,mus:'peligro',pie:'#5b2f1f',techo:-700,
 crea(m){ const R='#8d1a18'; m.S(-200,700);m.S(1500,1900);m.S(2700,3150,B-40,'palacio');m.S(3150,3500,B-160,'palacio');m.S(4300,4750);m.S(5650,6050,B-60,'palacio');m.S(6750,8000); [[700,1500],[1900,2700],[3500,4300],[4750,5650],[6050,6750]].forEach(([a,b])=>m.agua(a,b,B+40,R));
  const tr=(x,dx,v,f=0)=>Ida(m,x,B+4,150,dx,0,v,f,{im:'tronco',e:1.05,ay:.1}); escena(m,[['palmera',200],['casa',450],['papiro',660],['papiro',1530],['palmera',1720],['columna',2800,B-40],['columna',3060,B-40],['estatua',3320,B-160],['casa2',4500],['papiro',4720],['columna',5720,B-60],['columna',5980,B-60],['palmera',6900],['obelisco',7100]]); m.pista=[[560,'Los cocodrilos también sirven de escalón'],[1660,'Los que saltan avisan con burbujas']];
  Fila(m,260,B-20,5); tr(740,150,.9);tr(1130,180,.9,2);Arco(m,760,B-80,8,640,60); m.O(1010,B-145,110);Estrella(m,0,1065,B-160);
  Fogata(m,1580); Rival(m,'guardia',1780,1640,1880,{hp:2,vel:70}); m.O(1950,B-10,130,{im:'puente',ay:0});CocoSalta(m,2150);m.O(2220,B-30,130,{im:'puente',ay:0});CocoSalta(m,2420,B+30,1.4);m.O(2480,B-20,150,{im:'puente',ay:0}); Arco(m,2080,B-120,4,140,50);Arco(m,2350,B-130,4,140,50);
  Fogata(m,2780,B-40); Vasijas(m,2940,B-190,'n');Vasijas(m,2998,B-190); Cobra(m,3460,B-160,-1,2.6); Bicho(m,'serpiente',3240,3180,3420,{y:B-160});
  [3620,3860,4100].forEach((x,i)=>Bicho(m,'cocodrilo',x,0,0,{y:B+34,f:i%2})); Arco(m,3540,B-150,9,680,50); m.O(3560,B-120,70);m.O(4180,B-60,90); m.O(3750,B-240,130);Estrella(m,1,3815,B-255);
  Fogata(m,4400); Rival(m,'guardia',4600,4450,4730,{hp:2}); tr(4800,120,1.1);CocoSalta(m,5130,B+30,.6,3.6);Cae(m,5180,B-60,130);tr(5380,110,1,1);Fila(m,5200,B-110,4);
  Fogata(m,5720,B-60); Vasijas(m,5860,B-210,'c'); Gemita(m,6000); m.O(6100,B-90,120);Cae(m,6290,B-150);m.O(6480,B-90,120);CocoSalta(m,6255,B+30,2);CocoSalta(m,6445,B+30,.8);Estrella(m,2,6350,B-300); Arco(m,6120,B-180,6,440,60);
  Fogata(m,6820); Rival(m,'guardia',7100,6950,7300,{hp:2});Rival(m,'guardia',7220,6950,7350,{hp:2});Fila(m,6960,B-20,7); Meta(m,7550); } },
/* 4-2 ─ de noche, detrás de la columna de fuego */
etam:{ t:'La columna de fuego',v:'Éx 13:21',fondo:'desierto',cielo:'horeb',suelo:'roca',ancho:8000,pj:'moises_viejo',arma:'vara',vara:1,mus:'noche',pie:'#1a1428',techo:-700,
 crea(m){ m.S(-200,900);m.S(1060,1700);m.S(1700,2000,B-110);m.S(2180,2500,B-60);m.S(3050,3700);m.S(3900,4150,B-90);m.S(4320,4550,B-180);m.S(4720,5400);m.S(6080,6700);m.S(6880,8200); m.oscuro=m.oscuroM=.94; m.luzJ=135;
  escena(m,[['roca2',300],['arbusto',700],['cactusino',1300],['roca1',1850,B-110],['tienda',3300],['arbusto',3560],['roca2',4900],['cactusino',5200],['roca1',6300],['tienda2',7200],['acacia',7450]]); m.pista=[[240,'Sigue la columna: solo a su luz se ve el camino']];
  const j=m.j,c=m.E({x:460,y:B,w:80,h:420,sobre:1,vis:600,v:0,paso(dt){ const d=this.x-j.x; const v=d>620?0:d>420?120:d>200?235:330; this.v+=(v-this.v)*Math.min(1,dt*3); this.x=Math.min(7560,this.x+this.v*dt); this.lz.x=this.x; this.lz2.x=this.x-260; if(d>-60)return; }, dib(t){ const p=Math.min(B,m.piso(this.x,-9999)); this.py=(this.py??B)+((p>1e8?B:p)-(this.py??B))*.08; fx('fuego',this.x,this.py+10,t,{w:180,h:620,a:.9});fx('fuego',this.x+18,this.py+10,t+.4,{w:120,h:470,a:.85}); }}); c.lz={x:460,y:B-190,r:560}; c.lz2={x:200,y:B-150,r:380}; m.luces.push(c.lz,c.lz2);
  Fila(m,420,B-20,5);Arco(m,880,B-70); Bicho(m,'escorpion',1400,1150,1640);Bicho(m,'serpiente',1560,1200,1660); Vasijas(m,1220,B-150);Vasijas(m,1278,B-150,'c'); m.O(1440,B-160,120);m.O(1590,B-290,110);Estrella(m,0,1645,B-305);
  Arco(m,1990,B-170); Cae(m,2540,B-100);Cae(m,2710,B-60);Cae(m,2880,B-90);Fila(m,2560,B-150,8,56); Fogata(m,3120); Rival(m,'guardia',3400,3250,3650,{hp:2,ale:240}); m.O(3480,B-145,110);Estrella(m,1,3535,B-160);
  Arco(m,3690,B-90); Espinas(m,3990,B-90,96); Fogata(m,4780); Buitre(m,5000,B-320,4750,5400); Espinas(m,5080,B,96); Ida(m,5430,B-40,130,190,0,1);Ida(m,5780,B-60,130,150,-90,1.1,1.5);Fila(m,5500,B-120,8,60); m.O(5700,B-240,100);Estrella(m,2,5750,B-255);
  Fogata(m,6160); Rodadora(m,6690,B,-1,3.2,240); Fila(m,6300,B-20,5); Arco(m,6690,B-70); Rival(m,'guardia',7100,6950,7300,{hp:2,ale:260}); Vasijas(m,7000,B-150,'n'); Meta(m,7700); } },
/* 5-1 ─ tres días sin agua */
shur:{ t:'Tres días sin agua',v:'Éx 15:22',fondo:'desierto',cielo:'desierto',suelo:'desierto',ancho:8000,pj:'moises_viejo',arma:'vara',vara:1,mus:'calma',pie:'#7d4d2a',techo:-700,
 crea(m){ m.S(-200,1200);m.S(1400,1900,B-60);m.S(2330,3000);m.S(3000,3300,B-120);m.S(3480,3760,B-220,'roca');m.S(4100,4900);m.S(5350,5900);m.S(6500,8200); Movediza(m,1900,2330,B+6);Movediza(m,4900,5350,B+6); m.sed=1; m.clima='arena';
  escena(m,[['cactusino',240],['roca1',560],['arbusto',980],['roca2',1600,B-60],['cactusino',2560],['arbusto',3150,B-120],['roca1',4300],['cactusino',4700],['acacia',5600],['palmera',7300],['palmera',7440],['tienda2',7150]]); m.pista=[[300,'Junta odres de agua antes de que gane la sed'],[620,'Mantén ↓ para aguantar las ráfagas']];
  m.cont=()=>['Agua',m.sed,'#3a9aa3']; m.E({x:0,y:0,w:1,h:1,vis:1,paso(dt){ if(m.blq||J.dlg)return; m.sed-=dt/42; if(m.sed<=0){m.sed=.3;m.j.dano(1,0,1);J.toast('La sed','Busca un odre.','odre');} }});
  Viento(m,500,1800,-190);Viento(m,2400,3700,-190);Viento(m,5400,7000,-200); Odre(m,1000,B-20);Odre(m,1760,B-80);Odre(m,2700,B-20);Odre(m,3620,B-240);Odre(m,4560,B-20);Odre(m,5740,B-20);Odre(m,6760,B-20); Fila(m,380,B-20,5); Bicho(m,'escorpion',820,700,1120);
  Arco(m,1190,B-90); m.O(1500,B-210,120);m.O(1660,B-340,110);Estrella(m,0,1715,B-355); m.O(2010,B-70,100);m.O(2180,B-90,90);Arco(m,1930,B-160,6,360,50); Fogata(m,2420); Buitre(m,2700,B-320,2450,3000);Bicho(m,'serpiente',2820,2600,2980); Vasijas(m,2600,B-150,'c');
  Fogata(m,3540,B-220); Cae(m,3800,B-200);Cae(m,3960,B-120);Estrella(m,1,3930,B-350);m.O(3880,B-330,100); Bicho(m,'escorpion',4350,4150,4500);Buitre(m,4600,B-330,4150,4900); m.O(4980,B-60,110);Ida(m,5120,B-100,110,120,0,1.2);Arco(m,4960,B-170,6,340,50);
  Fogata(m,5430); Rodadora(m,5890,B,-1,3.4,230,1); Vasijas(m,5620,B-150,'n'); Ida(m,5930,B-50,120,170,0,1);Ida(m,6260,B-70,120,130,-80,1.2,1);Fila(m,5980,B-130,8,60);m.O(6180,B-270,100);Estrella(m,2,6230,B-285);
  Fogata(m,6580); Bicho(m,'serpiente',6900,6700,7100);Bicho(m,'escorpion',7000,6700,7150);Buitre(m,6900,B-320,6600,7200); Meta(m,7650); } },
/* 6-2 ─ bajada con peñascos y fuego */
humo:{ t:'Todo el monte se estremeció',v:'Éx 19:18',fondo:'sinai',cielo:'sinai',suelo:'roca',ancho:7700,pj:'moises_viejo',arma:'vara',vara:1,mus:'monte',pie:'#22132a',techo:-1700,y0:B-900,
 crea(m){ m.n.hoyo=B+230; const y=k=>B-900+k*100; m.S(-200,900,y(0));m.S(900,1300,y(1));m.S(1300,1800,y(2));m.S(1980,2500,y(2.5));m.S(2500,2900,y(3.5));m.S(3500,4100,y(4));m.S(4100,4500,y(5));m.S(4500,4900,y(6));m.S(5100,5500,y(6.5));m.S(6050,7900,B); m.oscuro=m.oscuroM=.2;
  escena(m,[['roca2',260,y(0)],['arbusto',640,y(0)],['roca1',1100,y(1)],['roca2',1500,y(2)],['cactusino',2200,y(2.5)],['roca1',2700,y(3.5)],['arbusto',3700,y(4)],['roca2',4300,y(5)],['roca1',4700,y(6)],['tienda',6600],['tienda2',6950]]); m.pista=[[300,'Los peñascos ruedan cuesta abajo: salta o rómpelos con X']];
  Rodadora(m,60,y(0),1,4,250,2); Fila(m,400,y(0)-20,5);Soplo(m,820,y(0),{fuego:1,h:190,per:3,on:1.1}); Fila(m,1000,y(1)-20,4); m.O(1120,y(1)-160,120);m.O(1290,y(1)-280,110);Estrella(m,0,1345,y(1)-295); Bicho(m,'serpienteF',1600,1400,1760,{y:y(2)}); Vasijas(m,1450,y(2)-150);Vasijas(m,1508,y(2)-150,'c');
  Arco(m,1790,y(2)-70); Fogata(m,2060,y(2.5)); Soplo(m,2280,y(2.5),{fuego:1,h:200,per:2.8,on:1});Soplo(m,2430,y(2.5),{fuego:1,h:200,per:2.8,on:1,f:1.4}); Rodadora(m,2010,y(2.5),1,4.4,260); Fila(m,2560,y(3.5)-20,5);
  Cae(m,2930,y(3.4));Cae(m,3110,y(3.6));Cae(m,3290,y(3.8));Arco(m,2940,y(2.6),7,450,60); m.O(3120,y(1.9),100);Estrella(m,1,3170,y(1.9)-15);m.O(2960,y(2.7),90); Fogata(m,3580,y(4)); Bicho(m,'serpienteF',3850,3700,4050,{y:y(4)});Vasijas(m,3760,y(4)-150,'n');
  Soplo(m,4040,y(4),{fuego:1,h:190,per:3,on:1.2}); Rodadora(m,3640,y(4),1,4.2,270,1); Fila(m,4180,y(5)-20,5);Espinas(m,4620,y(6),96); Fogata(m,5160,y(6.5)); Arco(m,4890,y(6)-70);
  Ida(m,5530,y(6.8),130,190,0,1.1);Ida(m,5830,y(7.6),130,80,60,1.2,1);Soplo(m,5780,B-10,{fuego:1,h:260,per:3,on:1});m.O(5640,y(5.4),110);Estrella(m,2,5695,y(5.4)-15); Fila(m,5560,y(6),5);
  Fogata(m,6130); Bicho(m,'serpienteF',6500,6300,6800); Fila(m,6300,B-20,7); m.BL(6850,B-100,100,100); Meta(m,7350); } },
/* 7-1 ─ rodeando Edom */
edom:{ t:'Rodeando la tierra de Edom',v:'Nm 21:4',fondo:'canaan',cielo:'desierto',suelo:'desierto',ancho:8600,pj:'moises_viejo',arma:'vara',vara:1,mus:'monte',pie:'#6a4a2a',techo:-1100,
 crea(m){ m.S(-200,900);m.S(1050,1400,B-100,'roca');m.S(1950,2500,B-330,'roca');m.S(2500,2900,B-200,'roca');m.S(3350,3900);m.S(4500,4900,B-120,'roca');m.S(4900,5250,B-260,'roca');m.S(5900,6500,B-300,'roca');m.S(7000,8800); Movediza(m,2900,3350,B+6);
  escena(m,[['roca1',240],['cactusino',600],['roca2',1200,B-100],['arbusto',2150,B-330],['roca1',2700,B-200],['acacia',3700],['roca2',4700,B-120],['cactusino',5100,B-260],['arbusto',6150,B-300],['acacia',7300],['palmera',7700]]); m.pista=[[1300,'El aire caliente te levanta']];
  Fila(m,360,B-20,5); Bicho(m,'serpienteF',680,500,860); Buitre(m,700,B-330,400,900); Arco(m,900,B-130,4,150,50); Rodadora(m,1390,B-100,-1,3.6,220,2);
  m.BL(1480,B-60,110,60,'roca');Soplo(m,1535,B-60,{h:430,per:2.8,on:1.9});m.BL(1700,B-160,110,60,'roca');Soplo(m,1755,B-160,{h:420,per:2.8,on:1.9,f:1.2}); m.O(1590,B-330,100);Fila(m,1500,B-300,1);Fila(m,1610,B-350,2);m.O(1660,B-560,110);Estrella(m,0,1715,B-575);
  Fogata(m,2030,B-330); Bicho(m,'serpienteF',2300,2120,2460,{y:B-330});Vasijas(m,2200,B-480,'c');Vasijas(m,2258,B-480); Cobra(m,2860,B-200,-1,2.6); m.O(2980,B-80,110);Ida(m,3130,B-110,110,120,0,1.1);Arco(m,2960,B-180,6,340,50);
  Fogata(m,3430); Bicho(m,'escorpion',3650,3500,3850);Bicho(m,'serpienteF',3780,3500,3880); m.O(3560,B-160,120);m.O(3720,B-290,110);Estrella(m,1,3775,B-305); Cae(m,3940,B-40);Cae(m,4110,B-90);Cae(m,4290,B-120);Arco(m,3950,B-160,7,440,50);
  Fogata(m,4580,B-120); Espinas(m,4740,B-120,96); Buitre(m,4900,B-560,4600,5250); Ida(m,5290,B-260,130,190,0,1);Ida(m,5620,B-280,130,130,-60,1.2,1.3); m.O(5520,B-440,100);Estrella(m,2,5570,B-455);Fila(m,5330,B-330,7,60);
  Fogata(m,5980,B-300); Vasijas(m,6120,B-450,'n'); Bicho(m,'serpienteF',6250,6100,6460,{y:B-300});Buitre(m,6300,B-600,6000,6500); Cae(m,6540,B-240);Cae(m,6720,B-150);Cae(m,6880,B-70,110);Arco(m,6540,B-320,6,400,-60);
  Fogata(m,7080); Bicho(m,'serpienteF',7400,7200,7600);Bicho(m,'serpienteF',7600,7300,7800);Rodadora(m,7950,B,-1,3.4,240);Fila(m,7200,B-20,9); Meta(m,8250); } }
};
function Gemita(m,x){ Corazon(m,x,B-80); }
// la huida del capítulo 1 sigue por las afueras hasta la frontera
function huidaLarga(m){ m.w=9500; m.S(6900,9700); [['casa',6980],['casa2',7420],['palmera',7700],['roca1',8000],['arbusto',8260],['cactusino',8700],['roca2',9200]].forEach(([i,x])=>m.A(i,x)); m.BL(6840,B-100,80,100);m.O(6860,B-190,250,{oculto:1});m.O(7315,B-160,210,{oculto:1});m.BL(7620,B-90,90,90);m.BL(7900,B-120,100,120);m.O(8080,B-150,130);m.BL(8420,B-80,90,80);m.BL(8640,B-130,90,130);m.BL(8900,B-90,110,90); [4900,5300,5700].forEach(x=>Fila(m,x-80,B-210,4)); Fila(m,6900,B-210,4);Arco(m,7600,B-130,5,140,60);Fila(m,8100,B-170,3);Arco(m,8400,B-120,5,140,60);Arco(m,8880,B-130,5,150,60); }
