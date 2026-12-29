/* ---------- 第13章 ドルからの退却：荷車とけが人を、下の「林の道」へのがす。宝をすてて足をはやめる／橋を落とす ---------- */
const MAPDO=['QQQQQQQQ','PPPPPPPP','PPPPPPPP','PPFPPFPP','PPPPPPPP','RrRnnRrR','PPPPPPPP','PPPPPPPP','FPPPPPPF','FFuuuuFF'];const HASI13={};let DO_G=null;
function mkUnitsDO(){for(const q in HASI13)delete HASI13[q];
 const R=o=>bu(Object.assign({side:'r'},o)),N=o=>R(Object.assign({ref:1,noatk:1},o)),E=o=>bu(Object.assign({side:'e',ban:null},o));
 const a=[R({id:'hero',ld:1,cav:1,lan:1,name:'ウィリアム',sk:'wil',col:'black',deco:1,ban:'wi',x:3,y:2,mhp:36,atk:10,def:5,mov:5}),R({id:'li',cav:1,lan:1,big:1,name:'リゾワ',sk:'lisk',col:'bay',x:5,y:2,mhp:30,atk:9,def:5,mov:5}),R({id:'k1',cav:1,lan:1,name:'ノルマンの騎士',sk:'nk2',col:'chest',x:1,y:2,mhp:26,atk:8,def:4,mov:5}),
  R({id:'s1',name:'ノルマンの歩兵',sk:'ns',x:2,y:2,mhp:28,atk:8,def:6,mov:4}),R({id:'s2',name:'ノルマンの歩兵',sk:'ns2',x:4,y:2,mhp:28,atk:8,def:6,mov:4}),R({id:'g1',name:'味方のイングランド兵',sk:'hust',x:6,y:2,mhp:26,atk:8,def:5,mov:4}),
  R({id:'x1',name:'弓の兵',sk:'na',x:2,y:4,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:5,y:4,mhp:20,atk:6,def:4,mov:4,pila:8,sling:true}),
  N({id:'c1',cart:1,nib:1,name:'宝の荷車',sk:'ns',x:3,y:3,mhp:20,atk:1,def:4,mov:1}),N({id:'c2',cart:1,nib:1,name:'食べ物の荷車',sk:'ns',x:4,y:3,mhp:20,atk:1,def:4,mov:1}),N({id:'c3',cart:1,nib:1,name:'天幕の荷車',sk:'ns',x:4,y:4,mhp:20,atk:1,def:4,mov:1}),N({id:'h1',name:'けがをした兵',sk:'ns2',x:3,y:4,mhp:14,atk:1,def:3,mov:2}),N({id:'h2',name:'けがをした兵',sk:'na',x:1,y:4,mhp:14,atk:1,def:3,mov:2}),
  E({id:'b1',name:'ドルの町の兵',sk:'bre1',x:2,y:1,mhp:18,atk:7,def:4,mov:4,mode:'hold'}),E({id:'b2',name:'ドルの町の兵',sk:'bre2',x:5,y:1,mhp:18,atk:7,def:4,mov:4,mode:'hold'}),E({id:'f01',name:'フランスの騎士',sk:'fk1',cav:1,col:'white',x:0,y:1,mhp:20,atk:8,def:4,mov:5,mode:'atk'}),E({id:'f02',name:'フランスの騎士',sk:'fk2',cav:1,col:'bay',x:7,y:1,mhp:20,atk:8,def:4,mov:5,mode:'atk'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;}
const suteT=u=>BD&&BD.sute&&u.nib&&!u.karu;
/* 宝をすてる：足が2ふえ、3マス以内の敵は、つぎのターン、宝をひろって動かない */
async function doSute(u){S.busy=true;S.mode='busy';render();u.karu=1;u.mov+=1;u.hp=Math.max(4,u.hp-8);const p=u.obj.position.clone(),ry=u.obj.rotation.y;BT.units.remove(u.obj);if(u.bar)u.bar.remove();mkUnitEl(u);u.obj.position.copy(p);u.obj.rotation.y=ry;if(DO_G){const m=place(baked('takar13',()=>{const f=new THREE.Group(),r=RN(9861);bx(f,.34,.18,.22,'#6a4628',0,.09,0,0,.4,0);for(let i=0;i<16;i++)cy(f,.028,.028,.012,'#f0cc50',(r()-.5)*.7,.012,(r()-.5)*.6,0,0,0,7);cy(f,.045,.03,.12,'#e8c04a',.24,.06,.1,0,0,0,8);return f;}),p.x+.1,0,p.z-.1);m.traverse(q=>q.userData.noPick=1);DO_G.add(m);}
 pop(u,'宝をすてた！ 移+1','s');if(!F.sute){F.sute=1;await talk(SUTE13);}let n=0;for(const e of U)if(e.side==='e'&&!e.gone&&md(e,u)<=3){e.toru=1;n++;pop(e,'宝だ！','s');}await wait(500);u.done=false;reset();S.busy=false;render();}
function hasiF(x,y){const m=HASI13[key(x,y)];if(m)tween(.6,k=>{m.rotation.x=.9*k;m.position.y=-.35*k;}).then(()=>vis(m,0));}
async function turnDO(){const t=F.turn;S.busy=true;if(t===2){await talk(T13A);for(const e of U)if(e.side==='e'&&e.mode==='hold')e.mode='atk';}if(t===3)await talk(T13B);
 const K=(i,x,y=1)=>({id:'f'+t+i,name:'フランスの騎士',sk:i%2?'fk1':'fk2',side:'e',cav:1,ban:null,col:HC[(t+i)%5],x,y,mhp:20,atk:8,def:4,mov:5,pila:0,mode:'atk',popT:'フランスの騎士！'}),L=[[0,1],[7,1],[1,1],[6,1],[3,1],[4,1],[2,1],[5,1]];
 const N={2:[0,7,3],3:[4,1],4:[6,0],5:[1,4],6:[7,2],7:[0,7],8:[3,5],9:[1,6]}[t]||[];N.forEach((x,i)=>spawnU(K(i,x),L));if(t===4||t===6){if(t===4)await talk(T13C);for(const x of [0,7])spawnU(Object.assign(K(x?5:6,x,6),{id:'m'+t+x,popT:'まわりこんだ！'}),[[x,7]]);}
 if(t===4)spawnU({id:'ph',name:'王フィリップ',sk:'phik',side:'e',cav:1,big:1,ld:1,ban:'fr',col:'white',x:4,y:1,mhp:28,atk:9,def:5,mov:4,pila:0,mode:'atk',popT:'王フィリップ！'},L);
 S.busy=false;render();}
function decorDO(g){DO_G=g;g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});
 for(let i=0;i<40;i++){const f=i<20;ad(kigi(rr(1.1,1.7),['#a08a48','#8a8a4c','#7c7a44'][i%3]),(i%2?1:-1)*(f?rr(2.4,W/2+4):rr(W/2+1.1,W/2+7)),0,f?rr(H/2+.6,H/2+3.6):rr(-2.5,H/2+2));}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='Q')ad(jouBf(1,1.0),p.x,0,p.z);if(c==='P'&&rnd()<.4)for(let k=0;k<3;k++)ad(mesh(cone(.018,.14,4),M(k%2?'#a8a05c':'#8a9050'),0,0,0,false),p.x+rr(-.45,.45),.07,p.z+rr(-.45,.45));
  if(c==='n'){const m=baked('hasi13',()=>{const f=new THREE.Group();for(let i=0;i<5;i++)bx(f,.98,.05,.19,['#8a6844','#7a5a38','#96744c'][i%3],0,.07,-.42+i*.21);return f;});HASI13[key(x,y)]=ad(m,p.x,0,p.z);for(const s of x===3?[-1]:[1])ad(mesh(box(.05,.05,1.1),M('#5e4329')),p.x+s*.47,.3,p.z);}}
 for(const s of [-1,1])for(let i=0;i<3;i++)ad(jouBf(2,1.0),s*(W/2+1+i*2),0,wp(0,0).z);for(const x of [-4.2,-1.2,1.2,4.2])ad(touBf(1.6,.7),x,0,wp(0,0).z);for(let i=0;i<8;i++)ad(kominka(i%3),-5+i*1.45,0,wp(0,0).z-1.5-(i%2)*.8,rr(-.2,.2),.85);ad(romakyo(),1.2,0,wp(0,0).z-3.4,-.1,.75);
 kawaBan(g,0,1,['#4f7d8a','#41697a'],{isi:1,gc:'#94945f',suna:'#a89c78',sd:7131,gap:x=>Math.abs(x)<1.04});
 for(const [x,y,c] of [[0,3,'#3a5a9a'],[7,3,'#c8a040'],[0,2,'#a89a7a']])ad(tento('#d8ccae',c),wp(x,y).x-(x?-1.3:1.3),0,wp(x,y).z,x?-.5:.5,1.0);
 {const m=mesh(new THREE.PlaneGeometry(3.6,4).rotateX(-Math.PI/2),M('#a89468'),0,0,0,false);ad(m,0,.006,H/2+2);}}
