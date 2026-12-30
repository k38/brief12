/* ---------- 第14章 ジェルブロワ：3ターンめに王が馬から落ちる。トキが「馬をわたす」と、王はすぐ動ける。王とルーファスを「陣への道」へ ---------- */
const MAPGE=['QQQQQQQQ','PPPPPPPP','PPPPPPPP','PPPPPPPP','PPPPPPPP','PPPPPPPP','XXPPPPXX','PPPPPPPP','PPPPPPPP','PPuuuuPP'];let GE_G=null;
const geE=(id,x,y,o={})=>Object.assign({id,name:'ロベールの騎士',sk:['rk1','rk2','wkg'][(x+y)%3],side:'e',cav:1,ban:null,col:['bay','grey','black','dun'][(x+y)%4],x,y,mhp:20,atk:8,def:4,mov:5,pila:0,mode:'atk',popT:'打って出た！'},o);
function mkUnitsGE(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o));
 const a=[R({id:'hero',ld:1,cav:1,lan:1,name:'ウィリアム',sk:'wil',col:'black',deco:1,ban:'wi',x:3,y:4,mhp:36,atk:10,def:5,mov:5}),R({id:'ru',cav:1,lan:1,big:1,name:'ルーファス',sk:'rufk',col:'chest',x:5,y:4,mhp:28,atk:9,def:5,mov:5}),R({id:'tk',cav:1,lan:1,name:'トキ',sk:'tok',col:'bay',x:2,y:5,mhp:26,atk:8,def:5,mov:5}),
  R({id:'k1',cav:1,lan:1,name:'ノルマンの騎士',sk:'nk2',col:'grey',x:0,y:3,mhp:26,atk:8,def:4,mov:5}),R({id:'s1',name:'ノルマンの歩兵',sk:'ns',x:2,y:3,mhp:28,atk:8,def:6,mov:4}),R({id:'s2',name:'ノルマンの歩兵',sk:'ns2',x:5,y:3,mhp:28,atk:8,def:6,mov:4}),R({id:'g1',name:'イングランドの歩兵',sk:'hust',x:4,y:3,mhp:26,atk:8,def:5,mov:4}),R({id:'g2',name:'イングランドの歩兵',sk:'hust2',x:7,y:3,mhp:26,atk:8,def:5,mov:4}),
  R({id:'x1',name:'弓の兵',sk:'na',x:3,y:5,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:5,y:5,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),
  E(geE('e1',2,1)),E(geE('e2',5,1)),E({id:'j1',name:'城の歩兵',sk:'rks',x:3,y:1,mhp:22,atk:7,def:5,mov:4,mode:'atk'}),E({id:'j2',name:'城の歩兵',sk:'rks',x:4,y:1,mhp:22,atk:7,def:5,mov:4,mode:'atk'}),
  E({id:'y1',name:'城の石弓',sk:'jy',x:1,y:1,mhp:16,atk:5,def:3,mov:0,mode:'snipe',rng:3,bow:4,bowT:'石弓！'}),E({id:'y2',name:'城の石弓',sk:'jy',x:6,y:1,mhp:16,atk:5,def:3,mov:0,mode:'snipe',rng:3,bow:4,bowT:'石弓！'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
const umaT=u=>{const h=U.find(o=>o.id==='hero');return u.id==='tk'&&u.cav&&F.cart&&!h.cav&&!h.gone&&md(u,h)===1;};
/* 馬をわたす：王が馬に乗り、すぐ動ける。トキは、石弓にうたれて退く（筋書きなので、評価では数えない） */
async function doUma(u){const h=U.find(o=>o.id==='hero');S.busy=true;S.mode='busy';render();noriU(u,false);noriU(h,true);h.hp=Math.min(h.mhp,h.hp+4);h.done=false;paint(h);pop(h,'馬に乗った！','s');await wait(500);await talk(UMA14);const hp=u.hp;pop(u,'石弓！','r');await wait(300);await rout(u);F.lost--;u.ref=1;u.left=1;u.hp=hp;reset();S.busy=false;render();await after();}
async function turnGE(){const t=F.turn;S.busy=true;const L=[[3,1],[4,1],[2,1],[5,1],[0,1],[7,1],[3,2],[4,2]];
 if(t===2){spawnU(geE('br',4,1,{name:'ギヨームの長男',sk:'rk3',big:1,ld:1,ban:'#8a3a2a',col:'white',mhp:28,atk:9,def:5}),L);await talk(T14A);}
 if(t===3){const h=U.find(u=>u.id==='hero'),ru=U.find(u=>u.id==='ru'),N=[[h.x,h.y-1],[h.x+1,h.y],[h.x-1,h.y],[h.x+1,h.y-1],[h.x-1,h.y-1],[h.x,h.y-2]].filter(([x,y])=>x>=0&&x<W&&y>=1&&'PF'.includes(MAP[y][x]));
  const ok=spawnU(geE('rbt',N[0][0],N[0][1],{name:'かぶとの騎士',sk:'robk',col:'white',big:1,mhp:40,popT:'かぶとの騎士！'}),N.slice(1).concat(L));const r=U.find(u=>u.id==='rbt');if(ok&&r&&r.obj)faceTo(r,h.x,h.y);await wait(700);await talk(OTI14.slice(0,1));
  F.cart=t;noriU(h,false);h.mov=1;h.hp=Math.max(8,h.hp-14);paint(h);pop(h,'馬から落ちた！ 移1','r');h.ref=1;ru.ref=1;const st=h.obj.userData.st;if(!reduce){st.rotation.z=1.2;await tween(.7,k=>{st.rotation.z=1.2*(1-ease(k));});}await wait(300);await talk(OTI14.slice(1));
  if(r&&r.obj){r.obj.rotation.y=Math.PI;const z0=r.obj.position.z;await tween(.6,k=>{r.obj.position.z=z0-1.2*k;});await leaveU(r);}
  await goalCard('つづける');}
 if(t===4){const ru=U.find(u=>u.id==='ru');if(!ru.gone){ru.hp=Math.max(6,ru.hp-6);ru.mov=4;paint(ru);pop(ru,'傷をうけた 移4','r');await talk(RUF14);}}
 const K={2:[3],3:[2,5],4:[1,4,6],5:[0,3,7],6:[2,5,4],7:[1,6,3],8:[0,4,7],9:[2,5,3]}[t]||[];K.forEach((x,i)=>spawnU(geE('n'+t+i,x,1),L));if(t>=4&&t<=7)for(const x of [0,7])spawnU(geE('m'+t+x,x,7,{popT:'さくをまわりこんだ！'}),[[x,8]]);
 S.busy=false;render();}
function decorGE(g){GE_G=g;g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});const z0=wp(0,0).z;
 for(let i=0;i<34;i++)ad(kigi(rr(1.0,1.6),['#6e6858','#625e50','#7a725e'][i%3]),(i%2?1:-1)*rr(W/2+1.2,W/2+7),0,rr(-2.0,H/2+3));
 for(let i=0;i<8;i++)ad(kigi(rr(.9,1.4),['#6e6858','#7a725e'][i%2]),(i%2?1:-1)*rr(2.6,W/2+3),0,rr(H/2+.7,H/2+3));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='Q'&&x!==3&&x!==4)ad(jouBf(1,1.1),p.x,0,p.z);if(c==='X')ad(kisaku(1),p.x,0,p.z,0,.8);if(c==='P'&&rnd()<.35)for(let k=0;k<3;k++)ad(mesh(cone(.018,.13,4),M(k%2?'#948c62':'#7c7c58'),0,0,0,false),p.x+rr(-.45,.45),.065,p.z+rr(-.45,.45));}
 for(const s of [-1,1])for(let i=0;i<3;i++){ad(jouBf(2,1.1),s*(W/2+1+i*2),0,z0);ad(kisaku(1.9),s*(W/2+1+i*2),0,wp(0,6).z,0,.8);}
 for(const x of [-4.2,-1.3,1.3,4.2])ad(touBf(1.8,.75),x,0,z0);ad(baked('gemon',()=>{const f=new THREE.Group();f.add(place(monBf(2.0,1.6,.4,.95,.8),0,0,-.1));archK(f,['#c8bca0','#b4a88c','#d4c8ac','#a89c80'],0,0,.12,.95,.8,'#2a1e14',9,.12);return f;}),0,0,z0);
 ad(touBf(3.2,2.0),1.6,0,z0-2.6);for(let i=0;i<7;i++)ad(kominka(i%3),-5+i*1.6,0,z0-1.6-(i%2)*.7,rr(-.2,.2),.85);
 for(const [x,y,c,r] of [[-1.5,7,'#3a5a9a',.5],[8.5,7,'#c8a040',-.5],[-1.6,8.6,'#a89a7a',.5],[8.7,8.6,'#7a3a5a',-.5]])ad(tento('#d8ccae',c),(x-3.5)*1,0,wp(0,Math.floor(y)).z+(y%1),r,1.0);
 {const m=mesh(new THREE.PlaneGeometry(3.8,4).rotateX(-Math.PI/2),M('#a08e6a'),0,0,0,false);ad(m,0,.006,H/2+2);}}
