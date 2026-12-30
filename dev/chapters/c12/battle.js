/* ---------- 第12章 イーリー：沼に枝の束をしずめて道をのばし、島へわたる。枯れたアシには、火がつけられる ---------- */
const MAPEL=['IIIIIIII','PPPPPPPP','MMMMMMMM','MFMMMMFM','MFMMMMFM','MMMnMMMM','PPPPPPPP','PPPPPPPP','PPPPPPPP','PPPPPPPP'];let EL_G=null;const HI_T=[3,6,9,12],SODA_N=2;
function mkUnitsEL(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o));
 const a=[R({id:'hero',ld:1,cav:1,lan:1,name:'ウィリアム',sk:'wil',col:'black',deco:1,ban:'wi',x:3,y:8,mhp:36,atk:10,def:5,mov:5}),R({id:'li',cav:1,lan:1,big:1,name:'リゾワ',sk:'lisk',col:'bay',x:4,y:8,mhp:30,atk:9,def:5,mov:5}),
  R({id:'d1',name:'道をつくる兵',sk:'ns2',x:3,y:6,mhp:26,atk:7,def:5,mov:4}),R({id:'d2',name:'道をつくる兵',sk:'ns',x:1,y:6,mhp:26,atk:7,def:5,mov:4}),R({id:'s1',name:'ノルマンの歩兵',sk:'ns',x:3,y:7,mhp:28,atk:8,def:6,mov:4}),R({id:'s2',name:'ノルマンの歩兵',sk:'ns2',x:4,y:7,mhp:28,atk:8,def:6,mov:4}),R({id:'g1',name:'味方のイングランド兵',sk:'hust',x:1,y:7,mhp:26,atk:8,def:5,mov:4}),
  R({id:'x1',name:'弓の兵',sk:'na',x:2,y:7,mhp:20,atk:6,def:4,mov:4,pila:9,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:5,y:7,mhp:20,atk:6,def:4,mov:4,pila:9,sling:true}),
  E({id:'y1',name:'沼の弓兵',sk:'yk11',x:2,y:1,mhp:16,atk:5,def:4,mov:0,mode:'snipe',rng:3,bow:4,bowT:'射て！'}),E({id:'y2',name:'沼の弓兵',sk:'yk11',x:5,y:1,mhp:16,atk:5,def:4,mov:0,mode:'snipe',rng:3,bow:4,bowT:'射て！'}),
  E({id:'n1',name:'島を守る兵',sk:'sak1',x:3,y:1,mhp:20,atk:7,def:4,mov:4,mode:'hold'}),E({id:'n2',name:'島を守る兵',sk:'sak2',x:6,y:1,mhp:20,atk:7,def:4,mov:4,mode:'hold'}),E({id:'n4',name:'古い親衛隊の兵',sk:'husk',axe:1,x:4,y:1,mhp:20,atk:9,def:5,mov:3,mode:'hold'}),E({id:'n3',name:'おのを持つ島の兵',sk:'sak3',axe:1,x:1,y:0,mhp:20,atk:9,def:4,mov:4,mode:'hold'}),
  E({id:'he',name:'ヘリワード',sk:'hewk',big:1,ld:1,ban:'#4a7a3a',x:4,y:0,mhp:28,atk:10,def:5,mov:4,mode:'hold'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
/* 目の前（上のマス）の沼に、枝の束をしずめる */
const sodaT=u=>BD&&BD.soda&&!u.cav&&(F.soT===F.turn?F.so:0)<SODA_N&&u.y>0&&MAP[u.y-1][u.x]==='M'?[u.x,u.y-1]:null;
async function doSoda(u){const t=sodaT(u);if(!t)return;S.busy=true;u.done=true;S.mode='busy';if(F.soT!==F.turn){F.soT=F.turn;F.so=0;}F.so++;render();const [x,y]=t;setTile(x,y,'n');if(EL_G){const m=sodaM(EL_G,x,y);if(!reduce)await tween(.45,k=>{m.position.y=.7*(1-ease(k));});m.position.y=0;}pop(u,'道が、のびた！（あと'+(SODA_N-F.so)+'）','s');await wait(350);reset();S.busy=false;render();await after();}
function sodaM(g,x,y){const p=wp(x,y),m=new THREE.Group();for(let i=0;i<3;i++)m.add(place(dote(i),0,-.12,0,0,1).translateX(0));m.scale.set(.56,.42,.455);m.position.set(p.x,0,p.z);m.traverse(q=>q.userData.noPick=1);g.add(m);return m;}
async function turnEL(){const t=F.turn;S.busy=true;
 if(HI_T.includes(t)){if(t===HI_T[0])await talk(HI12);F.hi=t;for(let y=2;y<5;y++)for(let x=0;x<W;x++)if(MAP[y][x]==='F'&&EL_G){const p=wp(x,y),k=kemuri(EL_G,p.x,.3,p.z,{s:.5,h:1.6,a:.5,c:'#6a625a',n:4});(EL_G.userData.kemu=EL_G.userData.kemu||[]).push(k);}for(const u of U)if(!u.gone&&MAP[u.y][u.x]==='F')pop(u,'こげくさい！ つぎのターンに火！','d');await wait(400);}
 if(F.hi&&t===F.hi+1){if(F.hi===HI_T[0])await talk(HI12B);const fs=[];for(let y=2;y<5;y++)for(let x=0;x<W;x++)if(MAP[y][x]==='F'&&EL_G){const p=wp(x,y);for(const d of [-.22,.2])fs.push(addFire(EL_G,p.x+d,.25,p.z+d*.6,.95));}await wait(600);for(const u of U.slice())if(!u.gone&&MAP[u.y][u.x]==='F'){pop(u,'火につつまれた −10','d');await hit(u,10);if(u.hp<=0)await rout(u);}await wait(500);F.hiF=fs;F.hi=0;S.busy=false;if(await checkEnd())return;S.busy=true;}
 else if(F.hiF){for(const f of F.hiF){vis(f,0);}if(EL_G)EL_G.userData.fires=[];F.hiF=null;}
 if(t===5)await talk(T12H);if(t>=15){F.breach=true;S.busy=false;await checkEnd();return;}
 if([4,7,10].includes(t)&&U.some(u=>u.side==='r'&&!u.gone&&u.y<=4))spawnU(bu({id:'v'+t,side:'e',ban:null,name:'島を守る兵',sk:t%2?'sak1':'sak2',x:t%2?3:5,y:0,mhp:18,atk:7,def:4,mov:4,mode:'atk',popT:'かけつけた！'}),[[2,0],[6,0],[0,0]]);
 S.busy=false;render();}
function decorEL(g){EL_G=g;g.userData.fires=[];g.userData.kemu=null;const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});
 for(let i=0;i<16;i++)ad(kigi(rr(1.1,1.7),['#6a7c46','#76884e','#5e7040'][i%3]),(i%2?1:-1)*rr(W/2+1.1,W/2+7),0,rr(1.8,H/2+3));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='F')ad(asiM((x+y)%3),p.x,0,p.z);if(c==='n')sodaM(g,x,y);if('PI'.includes(c)&&rnd()<.42)for(let k=0;k<3;k++)ad(mesh(cone(.018,.14,4),M(k%2?'#a0a45c':'#7f9050'),0,0,0,false),p.x+rr(-.45,.45),.07,p.z+rr(-.45,.45));
  if(c==='M'){const m=mesh(HX8(),M(['#5e6a44','#6c764c','#545f3e'][(x+y)%3]),0,0,0,false);if(rnd()<.6){ad(m,p.x+rr(-.25,.25),.012,p.z+rr(-.25,.25));m.scale.set(rr(.25,.6),1,rr(.15,.35));}if(rnd()<.35){const a=asiM(1);ad(a,p.x+rr(-.3,.3),0,p.z+rr(-.35,.35),0,.4);}}}
 /* 盤の外の沼とアシ、岸 */for(const s of [-1,1]){const m=mesh(new THREE.PlaneGeometry(18,4).rotateX(-Math.PI/2),M('#46554a'),0,0,0,false);ad(m,s*(W/2+9),.014,wp(0,3).z+.5);for(let i=0;i<16;i++)ad(asiM(i%3),s*rr(W/2+.6,W/2+6),0,wp(0,3).z+.5+rr(-1.8,1.8),0,rr(.8,1.1));}
 for(let i=0;i<9;i++)ad(kisaku(.98),wp(0,0).x+i-.5,0,wp(0,0).z-.55,0,1.05);ad(kyokaiEi(0),1.4,0,wp(0,0).z-3.4,-.2,.95);for(const [x,z] of [[-3.0,-2.2],[-1.2,-2.6],[3.8,-2.4]])ad(kominka(Math.abs(x|0)%3),x,0,wp(0,0).z+z+.4,rr(-.3,.3),.9);
 for(const [x,z,c] of [[-5.9,3.8,'#3a5a9a'],[5.9,3.2,'#c8a040']])ad(tento('#d8ccae',c),x,0,z,x<0?.5:-.5,1.2);ad(hata('wi'),1.4,0,H/2+.4,0,1.3);}

/* もえているアシ：火が消えるまで（そのターンのあいだ）、敵も味方も入れない */
const moeT=(x,y)=>!!(F&&F.hiF&&F.hiF.length)&&MAP[y][x]==='F';
const asiTx=()=>F&&F.hiF?['もえるアシ','<b>いまは、入れない。</b>つぎのターンに消える。火がついた時、中にいた部隊は、敵も味方も体力−10']:F&&F.hi?['こげくさいアシ','<b>つぎのターンに火がつく！</b>　中にいる部隊は、敵も味方も体力−10。いまのうちに外へ']:['枯れたアシ','守+1、矢のきずが半分。ただし、3・6・9・12ターンめに「こげくさい」と出て、つぎのターンに火。中にいると体力−10'];
