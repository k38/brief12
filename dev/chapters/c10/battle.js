/* ---------- 第10章 エクセター：木の屋根の下から、壁の下を二か所ほる。門から打って出る町の兵から、ほる兵を守る ---------- */
const MAPEX=['IIIIIIII','IIIIIIII','QAXQQXAQ','PPFPPFPP','PPPPPPPP','PPPPPPPP','PPPPPPPP','PPPPPPPP','PPPPPPPP','PPPPPPPP'];const HORI_N=14,EX={};let EX_G=null;
function mkUnitsEX(){for(const q in EX)delete EX[q];
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o));
 const a=[R({id:'hero',ld:1,cav:1,lan:1,name:'ウィリアム',sk:'wil',col:'black',deco:1,ban:'wi',x:3,y:7,mhp:36,atk:10,def:5,mov:5}),R({id:'me',cav:1,lan:1,big:1,name:'ボードゥアン',sk:'meuk',col:'grey',x:4,y:7,mhp:30,atk:9,def:5,mov:5}),R({id:'k1',cav:1,lan:1,name:'ノルマンの騎士',sk:'nk2',col:'chest',x:6,y:7,mhp:26,atk:8,def:4,mov:5}),
  R({id:'d1',sap:1,name:'ほる兵',sk:'ns2',x:2,y:5,mhp:24,atk:6,def:5,mov:4}),R({id:'d2',sap:1,name:'ほる兵',sk:'ns',x:5,y:5,mhp:24,atk:6,def:5,mov:4}),
  R({id:'s1',name:'ノルマンの歩兵',sk:'ns',x:3,y:5,mhp:28,atk:8,def:6,mov:4}),R({id:'g1',name:'味方のイングランド兵',sk:'hust',x:4,y:5,mhp:26,atk:8,def:5,mov:4}),R({id:'g2',name:'味方のイングランド兵',sk:'hust2',x:1,y:6,mhp:26,atk:8,def:5,mov:4}),
  R({id:'x1',name:'弓の兵',sk:'na',x:3,y:6,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:5,y:6,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),
  E({id:'y1',name:'城壁の弓兵',sk:'jy',x:1,y:2,mhp:16,atk:5,def:4,mov:0,mode:'snipe',rng:3,bow:4,bowT:'射て！'}),E({id:'y2',name:'城壁の弓兵',sk:'jy',x:6,y:2,mhp:16,atk:5,def:4,mov:0,mode:'snipe',rng:3,bow:4,bowT:'射て！'}),
  exE('e1',0,3,3),exE('e2',1,4,3)];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
/* 町の兵。ax=1 はおの。屋根の下（F）をめざし、ほっている穴をうめる */
function exE(id,ax,x,y){return bu({id,side:'e',ban:null,name:ax?'おのを持つ町の兵':'槍を持つ町の兵',sk:ax?'sak3':(x%2?'sak1':'sak2'),axe:ax,x,y,mhp:ax?22:20,atk:ax?9:7,def:4,mov:4,mode:'atk'});}
const horiS=x=>EX[x]||(EX[x]={n:0});
const horiT=u=>BD&&BD.hori&&!u.cav&&u.y>0&&MAP[u.y-1][u.x]==='X'?u.x:null;
async function doHori(u){const x=horiT(u);if(x===null)return;const s=horiS(x);S.busy=true;u.done=true;S.mode='busy';render();s.n=Math.min(HORI_N,s.n+(u.sap?2:1));pop(u,'ほった！ '+s.n+'/'+HORI_N,'s');
 if(s.m)await tween(.4,k=>{s.m.position.x=s.x0+Math.sin(k*20)*.025*(1-k);s.m.position.y=-.05*s.n/HORI_N;});if(s.t)s.t.scale.setScalar(.3+.7*s.n/HORI_N);
 if(s.n>=HORI_N){F.ho=(F.ho||0)+1;if(F.ho===1)pop(u,'一つめが、ほりぬけた！','s');else{F.fall=true;}
  if(F.ho===1){await wait(500);await talk(HO10);}else for(const q in EX){const o=EX[q];if(!o.m)continue;if(!reduce)tween(1.6,k=>{o.m.position.y=-1.25*ease(k);o.m.rotation.x=.35*ease(k);o.m.position.x=o.x0+Math.sin(k*40)*.03*(1-k);});o.k&&vis(o.k,1);setTile(+q,2,'L');}}
 await wait(450);reset();S.busy=false;render();await after();}
const HO10=[{sp:'daik',right:1,t:'こちらは、ほりぬけました！ 柱でささえてあります。もう一方も、いそぎましょう！'}];
async function turnEX(){const t=F.turn;S.busy=true;
 for(const e of U)if(e.side==='e'&&!e.gone&&MAP[e.y][e.x]==='F'){const s=horiS(e.x);if(s.n>0&&s.n<HORI_N){s.n=Math.max(0,s.n-2);pop(e,'穴をうめた！ '+s.n+'/'+HORI_N,'d');if(s.t)s.t.scale.setScalar(.3+.7*s.n/HORI_N);await wait(450);}}
 if(t===2)await talk(T10A);if(t===4)await talk(T10B);if(t===6)await talk(T10C);if(t===10)await talk(T10D);if(t>=13){F.breach=true;S.busy=false;await checkEnd();return;}
 const L=[[3,3],[4,3],[3,4],[4,4],[1,3],[6,3],[0,3],[7,3]],N={2:[0,1],3:[0],4:[2],5:[1,0],6:[0],7:[1,0],8:[0],9:[1,0],10:[0],11:[1,1],12:[0,1]}[t]||[];
 N.forEach((ax,i)=>{const o=exE('v'+t+i,ax===1?1:0,i?4:3,3);if(ax===2)Object.assign(o,{id:'cap',name:'ハロルドの家来だった隊長',sk:'husk',axe:1,big:1,mhp:30,atk:10,def:5,ban:'dr'});spawnU(Object.assign(o,{popT:'打って出た！'}),L);});
 S.busy=false;render();}
function decorEX(g){EX_G=g;g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});
 for(let i=0;i<22;i++)ad(kigi(rr(1.1,1.7),['#7a7460','#6c6a58','#86806a'][i%3]),(i%2?1:-1)*rr(W/2+1.2,W/2+7),0,rr(-1.5,H/2+3));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);
  if(c==='X'){const m=new THREE.Group();m.add(exK(1,1.25,3));ad(m,p.x,0,p.z);const s=horiS(x);s.m=m;s.x0=p.x;s.t=ad(baked('exts',()=>{const f=new THREE.Group(),r=RN(9651);for(let i=0;i<16;i++){const q=mesh(RK(),M(['#94604a','#7a5c40','#8a5844'][i%3]),(r()-.5)*.36,.04+r()*.12,(r()-.5)*.24);q.scale.setScalar(.35+r()*.35);f.add(q);}return f;}),p.x+.38,0,p.z+1.36);s.t.scale.setScalar(.3);s.k=ad(baked('exgr',()=>{const f=new THREE.Group(),r=RN(9653);for(let i=0;i<44;i++){const q=mesh(RK(),M([...EXC,...EXD][i%8]),(r()-.5)*.95,.06+r()*.22,(r()-.5)*1.0);q.scale.set(.5+r()*.6,.4+r()*.4,.5+r()*.6);q.rotation.set(r()*3,r()*6,0);f.add(q);}return f;}),p.x,0,p.z);vis(s.k,0);}
  if(c==='Q'&&(x<3||x>4))ad(exK(1,1.25,x%3),p.x,0,p.z);if(c==='A'){ad(exK(1,.5,1),p.x,0,p.z+.42,0,1);}
  if(c==='F'){/* 壁に立てかけた、片流れの屋根。ほる兵が見えるように、手前はあける */ad(baked('exyn',()=>{const f=new THREE.Group();for(const a of [-.46,.46]){cy(f,.028,.032,.86,'#5e4329',a,.43,.02,0,0,0,6);segM(f,[a,.86,.04],[a,1.12,-.5],.03,.03,'#54402a');}bx(f,1.0,.05,.05,'#54402a',0,.86,.03);for(let i=0;i<5;i++){const m=bx(f,.2,.03,.62,['#8a6844','#7a5a38','#6c4e30'][i%3],-.41+i*.205,1.02,-.23);m.rotation.x=.45;}return f;}),p.x,0,p.z);}
  if(c==='P'&&rnd()<.4)for(let k=0;k<3;k++)ad(mesh(cone(.018,.14,4),M(k%2?"#a09a6c":"#8a8a62"),0,0,0,false),p.x+rr(-.45,.45),.07,p.z+rr(-.45,.45));}
 {const p=wp(3,2);ad(exMon(),p.x+.5,0,p.z-.05,0,.47);}for(const s of [-1,1])for(let i=0;i<3;i++)ad(exK(2,1.25,i),s*(W/2+1+i*2),0,wp(0,2).z);
 for(let i=0;i<10;i++)ad(kominka(i%3),-5.4+(i%5)*2.7+rr(-.2,.2),0,wp(0,0).z+.3-Math.floor(i/5)*1.7,rr(-.3,.3),.86);ad(kyokaiEi(0),-1.4,0,wp(0,0).z-2.6,.2,.8);
 for(const [x,z,c] of [[-5.9,3.4,'#3a5a9a'],[5.9,2.8,'#c8a040'],[6.2,5.2,'#a89a7a']])ad(tento('#cfc6b0',c),x,0,z,x<0?.5:-.5,1.2);ad(hata('wi'),1.4,0,H/2+.4,0,1.3);}
