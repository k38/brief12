/* ---------- 第4章 ディナン：木の城のさくに火をつけ、もえ落ちた所から中へ入る ---------- */
const MAPDN=['QQQAAQQQ','QIIIIIIQ','QIIIIIIQ','QXXXXXXQ','oooooooo','PPPPPPPP','PPPPPFPP','PFPPPPPP','PPPPPPPP','PPPPPPPP'];
const SAKU4={};let DN_G=null;
function mkUnitsDN(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o));
 const a=[R({id:'hero',ld:1,cav:1,lan:1,name:'ウィリアム',sk:'wil',col:'black',deco:1,ban:'wi',x:3,y:9,mhp:34,atk:10,def:5,mov:5}),R({id:'ha',ld:1,axe:1,big:1,name:'ハロルド',sk:'harf',ban:'#b07a2a',x:4,y:8,mhp:34,atk:10,def:6,mov:4}),R({id:'hu',axe:1,name:'ハロルドの親衛隊',sk:'hus',x:5,y:8,mhp:28,atk:9,def:5,mov:4}),R({id:'fi',cav:1,lan:1,big:1,name:'ギヨーム',sk:'fitk',col:'bay',x:2,y:8,mhp:28,atk:9,def:5,mov:5}),R({id:'ro',cav:1,lan:1,big:1,name:'ロジェ',sk:'rogk',col:'grey',x:6,y:9,mhp:28,atk:9,def:5,mov:5}),
  R({id:'s1',name:'たいまつの兵',sk:'ns2',x:3,y:7,mhp:26,atk:7,def:6,mov:4}),R({id:'s2',name:'たいまつの兵',sk:'ns',x:4,y:7,mhp:26,atk:7,def:6,mov:4}),R({id:'x1',name:'弓の兵',sk:'na',x:4,y:9,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  E({id:'y1',name:'塔の弓兵',sk:'jy',x:3,y:0,mhp:16,atk:5,def:4,mov:0,mode:'snipe',rng:4,bow:4,bowT:'射て！'}),E({id:'y2',name:'塔の弓兵',sk:'jy',x:4,y:0,mhp:16,atk:5,def:4,mov:0,mode:'snipe',rng:4,bow:4,bowT:'射て！'}),
  E({id:'co',name:'コナン',sk:'conk',big:1,ld:1,ban:'#2f6a4a',x:4,y:1,mhp:28,atk:9,def:5,mov:3,mode:'hold'}),E({id:'n1',name:'城の兵',sk:'bre1',x:2,y:2,mhp:20,atk:7,def:5,mov:3,shield:true,mode:'hold'}),E({id:'n2',name:'城の兵',sk:'bre2',x:5,y:2,mhp:20,atk:7,def:5,mov:3,shield:true,mode:'hold'}),E({id:'n3',name:'城の兵',sk:'bre1',x:3,y:1,mhp:18,atk:7,def:4,mov:3,mode:'hold'}),
  E({id:'k1',name:'ブルターニュの騎兵',sk:'brk1',cav:1,col:'bay',x:1,y:5,mhp:20,atk:7,def:3,mov:5,mode:'kite'}),E({id:'k2',name:'ブルターニュの騎兵',sk:'brk2',cav:1,col:'dun',x:6,y:5,mhp:20,atk:7,def:3,mov:5,mode:'kite'}),E({id:'k3',name:'ブルターニュの騎兵',sk:'brk1',cav:1,col:'grey',x:3,y:5,mhp:20,atk:7,def:3,mov:5,mode:'atk'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
/* 火をつける。2ターンでもえ落ちる。つぎのターンに、となりの1つへもえうつる */
function hiTuke(x,y){const s=SAKU4[key(x,y)];if(!s||s.t)return;s.t=F.turn;const p=wp(x,y);if(DN_G)s.f=[-.24,.2].map((o,i)=>addFire(DN_G,p.x+o,.2,p.z+.34,.95+i*.25));}
async function turnDN(){const t=F.turn;S.busy=true;
 for(const q in SAKU4){const s=SAKU4[q],[x,y]=unkey(q);if(!s.t||s.end)continue;
  if(t-s.t>=2){s.end=1;(s.f||[]).forEach(f=>{f.visible=false;});tween(.6,k=>{s.m.rotation.x=-1.5*k;}).then(()=>{s.m.visible=false;});setTile(x,y,'e');}
  else for(const d of [1,-1]){const X=x+d;if(SAKU4[key(X,y)]&&!SAKU4[key(X,y)].t&&MAP[y][X]==='X'){setTile(X,y,'y');hiTuke(X,y);break;}}}
 if(t===2)await talk(T4A);if(t===7)await talk(T4B);
 if(t>=7&&t<=20){const L=[[0,9],[7,9],[0,8],[7,8],[0,7],[7,7]];for(let i=0;i<(t>8?2:1);i++)spawnU({id:'an'+t+i,name:'アンジューの騎士',sk:(t+i)%2?'ak1':'ak2',side:'e',cav:1,ban:t===7?'an':null,col:HC[(t+i)%5],x:i?0:7,y:9,mhp:22,atk:9,def:4,mov:5,pila:0,mode:'atk',popT:'助けに来た！'},L);}
 S.busy=false;render();}
function decorDN(g){DN_G=g;g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});for(const q in SAKU4)delete SAKU4[q];
 for(let i=0;i<28;i++)ad(kigi(rr(1.1,1.7),['#6f8250','#7c8e58','#64784a'][i%3]),(i%2?1:-1)*rr(W/2+.9,W/2+8),0,rr(-H/2+2.5,H/2+3));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='X'){const m=ad(place(new THREE.Group(),0,0,0).add(kisaku(.98)),p.x,0,p.z+.3);SAKU4[key(x,y)]={m};}
  if(c==='Q'&&y&&y<4)ad(kisaku(.98),p.x+(x?.4:-.4),0,p.z,Math.PI/2,1.15);if(c==='Q'&&y===3)ad(kisaku(.98),p.x,0,p.z+.3,0,1.15);if(c==='Q'&&!y)ad(kisaku(.98),p.x,0,p.z+.1,0,1.2);if(c==='A')ad(kisaku(.98),p.x,0,p.z+.42,0,.7);
  if(c==='o')for(let k=0;k<4;k++){const m=mesh(HX8(),M(['#5e5236','#6a5d3e'][k%2]),0,0,0,false);ad(m,p.x+rr(-.4,.4),.014+k*.001,p.z+rr(-.3,.3));m.scale.set(rr(.3,.6),1,rr(.14,.3));}
  if(c==='P'&&rnd()<.4)for(let k=0;k<3;k++)ad(mesh(cone(.018,.14,4),M(k%2?'#a0a45c':'#7f9050'),0,0,0,false),p.x+rr(-.45,.45),.07,p.z+rr(-.45,.45));}
 /* 盛り土と、木の塔 */ad(mesh(cyl(1.8,3.5,2.2,18),M('#87925c')),0,1.0,-H/2-3.3);ad(kiyagura(1),0,2.05,-H/2-3.3,0,1.0);for(let i=0;i<18;i++){const a=i/18*6.283;ad(cylP(i),Math.sin(a)*1.65,2.35,-H/2-3.3+Math.cos(a)*1.65);}
 for(const [x,z,v] of [[-5.6,-H/2-2.4,0],[5.4,-H/2-2.2,1],[-7.6,-H/2-4.4,2],[7.6,-H/2-4.2,0]])ad(kominka(v),x,0,z,x<0?.3:-.3,1.25);for(const [x,z,r,h] of [[-12,-28,9,3],[11,-29,9,3]])hillAt(g,x,z,r*1.4,h*.7,'#8f9e6a',.5);
 ad(hata('wi'),-1.4,0,H/2+.4,0,1.3);ad(hata('#b07a2a'),1.6,0,H/2+.4,0,1.3);}
const cylP=i=>{const m=mesh(cyl(.07,.07,.65,6),M(['#8a6640','#7a5836','#96744c'][i%3]));return m;};
