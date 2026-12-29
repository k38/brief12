/* ---------- 第2章 アランソンの橋のとりで：橋か浅瀬をわたり、木のさくを引きたおして、中へ入る ---------- */
const MAPAL=['QIIIIIIQ','QIIIIIIQ','QAXXXXAQ','PPPPPPPP','rRRnnRRR','rRRnnRRR','PPPPPPPP','PPPPPPFP','PFPPPPPP','PPPPPPPP'];
const SAKU2={};
function mkUnitsAL(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o));
 const a=[R({id:'hero',ld:1,cav:1,lan:1,name:'ウィリアム',sk:'wil',col:'black',deco:1,ban:'wi',x:3,y:8,mhp:34,atk:10,def:5,mov:5}),R({id:'fi',cav:1,lan:1,big:1,name:'ギヨーム',sk:'fitk',col:'bay',x:2,y:7,mhp:28,atk:9,def:5,mov:5}),R({id:'ro',cav:1,lan:1,big:1,name:'ロジェ',sk:'rogk',col:'grey',x:5,y:8,mhp:28,atk:9,def:5,mov:5}),
  R({id:'k1',cav:1,lan:1,name:'ノルマンの騎士',sk:'nk2',col:'chest',x:4,y:7,mhp:24,atk:8,def:4,mov:5}),R({id:'s1',name:'馬をおりた騎士',sk:'ns',x:3,y:7,mhp:26,atk:8,def:6,mov:4}),R({id:'s2',name:'馬をおりた騎士',sk:'ns2',x:1,y:7,mhp:26,atk:8,def:6,mov:4}),
  R({id:'x1',name:'弓の兵',sk:'na',x:3,y:9,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:5,y:9,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  E({id:'h1',name:'橋を守る兵',sk:'jo1',x:3,y:4,mhp:20,atk:7,def:5,mov:3,shield:true,mode:'hold'}),E({id:'h2',name:'橋を守る兵',sk:'jo2',x:4,y:4,mhp:20,atk:7,def:5,mov:3,shield:true,mode:'hold'}),E({id:'h3',name:'岸を守る兵',sk:'jo2',x:1,y:3,mhp:18,atk:7,def:4,mov:3,mode:'hold'}),
  E({id:'y1',name:'塔の弓兵',sk:'jy',x:1,y:2,mhp:16,atk:5,def:4,mov:0,mode:'snipe',rng:3,bow:4,bowT:'射て！'}),E({id:'y2',name:'塔の弓兵',sk:'jy',x:6,y:2,mhp:16,atk:5,def:4,mov:0,mode:'snipe',rng:3,bow:4,bowT:'射て！'}),
  E({id:'n1',name:'とりでの兵',sk:'jo1',x:2,y:1,mhp:18,atk:7,def:4,mov:3,mode:'hold'}),E({id:'n2',name:'とりでの兵',sk:'jo2',x:5,y:1,mhp:18,atk:7,def:4,mov:3,mode:'hold'}),E({id:'tc',name:'とりでの隊長',sk:'jot',big:1,ld:1,x:3,y:0,mhp:24,atk:8,def:5,mov:3,mode:'hold'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
function sakuF(x,y){const m=SAKU2[key(x,y)];if(m)tween(.5,k=>{m.rotation.x=-1.45*k;m.position.y=.02;}).then(()=>{m.visible=false;});}
async function turnAL(){const t=F.turn;S.busy=true;if(t===2)await talk(T2A);if(t===6)await talk(T2B);
 if(t>=6&&t<=18){const L=[[7,3],[0,3],[6,3],[1,3],[5,3]];spawnU({id:'an'+t,name:'アンジューの騎士',sk:t%2?'ak1':'ak2',side:'e',cav:1,ban:t===6?'an':null,col:HC[t%5],x:7,y:3,mhp:22,atk:9,def:4,mov:5,pila:0,mode:'atk',popT:'助けに来た！'},L);if(t>8)spawnU({id:'am'+t,name:'アンジューの騎士',sk:'ak2',side:'e',cav:1,ban:null,col:HC[(t+2)%5],x:0,y:3,mhp:22,atk:9,def:4,mov:5,pila:0,mode:'atk',popT:'助けに来た！'},L);}
 S.busy=false;render();}
function decorAL(g){const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});for(const q in SAKU2)delete SAKU2[q];
 for(let i=0;i<26;i++)ad(kigi(rr(1.1,1.7),['#7a7460','#6c6a58','#86806a'][i%3]),(i%2?1:-1)*rr(W/2+.9,W/2+8),0,i<16?rr(.8,H/2+3):rr(-H/2-2,-2.6));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='X')SAKU2[key(x,y)]=ad(place(new THREE.Group(),0,0,0).add(kisaku(.98)),p.x,0,p.z+.3);if(c==='Q'||c==='A'){for(const [dx,dz,r] of y===0?[[0,-.46,0]]:[[0,0,0]])if(c==='Q'&&y<2)ad(kisaku(.98),p.x+(x?.4:-.4),0,p.z,Math.PI/2,1.15);if(c==='Q'&&y===2)ad(kisaku(.98),p.x,0,p.z+.3,0,1.15);if(c==='A')ad(kisaku(.98),p.x,.0,p.z+.44,0,.86);}if(c==='n'){for(let i=0;i<5;i++){const m=mesh(box(.98,.05,.17),M(['#8a6844','#7a5a38','#96744c'][(i+x+y)%3]),p.x,.03,p.z-.4+i*.2);ad(m,p.x,.03,p.z-.4+i*.2);}for(const s of x===3?[-1]:[1])ad(mesh(box(.06,.06,1),M('#5e4329')),p.x+s*.47,.34,p.z);}
  if(c==='P'&&rnd()<.3){const m=mesh(HX8(),M('#eef1f0'),0,0,0,false);ad(m,p.x+rr(-.2,.2),.012,p.z+rr(-.2,.2));m.scale.set(rr(.4,.8),1,rr(.2,.5));}}
 for(let x=1;x<7;x++)ad(kisaku(.98),wp(x,0).x,0,wp(x,0).z-.46,0,1.15);kawaBan(g,-1,1,['#48727f','#3a5f6b'],{isi:1,gc:'#8e8e6c',suna:'#a89c7c',sd:7103,gap:x=>Math.abs(x)<1.06});
 for(const [x,c] of [[1,'#8a5a36'],[6,'#7a4c2e']])ad(kawaH(c),wp(x,2).x,.62,wp(x,2).z+.52,0,.8);
 /* うしろの町 */for(let i=0;i<8;i++)ad(jouB(2,1.8),-7+i*2,0,-H/2-3.4);for(let i=0;i<5;i++)ad(touB(2.4,.9),-8+i*4,0,-H/2-3.3);for(let i=0;i<8;i++)ad(kominka(i%3),-6.4+i*1.8,.8,-H/2-5,rr(-.2,.2),1.25);
 for(const [x,z,r,h] of [[-12,-28,9,3],[11,-29,9,3]])hillAt(g,x,z,r*1.4,h*.7,'#8e9280',.5);ad(hata('wi'),-1.4,0,H/2+.4,0,1.3);}
