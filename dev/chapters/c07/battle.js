/* ---------- 第7章 ヘースティングズ（上）：盾の壁をせめる → 左がくずれ、「公が死んだ」のうわさ → かぶとを上げる → 丘をおりた敵をかこむ ---------- */
const MAPSL=['SSSSSSSS','SSSSSSSS','HHHHHHHH','HHHHHHHH','PPPPPPPP','MPHPPPPM','MPPPPPPM','PPPPPPPP','PPPPPPPP','PPPPPPPP'];
function mkUnitsSL(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o));
 const a=[R({id:'hero',ld:1,cav:1,lan:1,name:'ウィリアム',sk:'wil',col:'black',deco:1,ban:'wi',x:3,y:7,mhp:34,atk:10,def:5,mov:5}),R({id:'fi',cav:1,lan:1,big:1,name:'ギヨーム',sk:'fitk',col:'bay',x:4,y:7,mhp:28,atk:9,def:5,mov:5}),
  R({id:'eu',cav:1,lan:1,big:1,name:'ウスタシュ',sk:'eusk',col:'white',ban:'ss',x:6,y:7,mhp:28,atk:9,def:5,mov:5}),R({id:'al',cav:1,lan:1,big:1,name:'アラン',sk:'alak',col:'grey',ban:'#3f7a5a',x:1,y:7,mhp:28,atk:9,def:5,mov:5}),
  R({id:'b1',name:'ブルターニュの歩兵',sk:'bre1',x:1,y:5,mhp:24,atk:7,def:5,mov:4}),R({id:'b2',name:'ブルターニュの歩兵',sk:'bre2',x:2,y:6,mhp:24,atk:7,def:5,mov:4}),R({id:'s1',name:'ノルマンの歩兵',sk:'ns',x:4,y:5,mhp:26,atk:7,def:6,mov:4}),
  R({id:'x1',name:'弓の兵',sk:'na',x:3,y:5,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:5,y:5,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  E({id:'ha',name:'ハロルド',sk:'king_k',ld:1,big:1,axe:1,ban:'dr',x:4,y:0,mhp:40,atk:10,def:7,mov:0,mode:'wait'}),E({id:'gy',name:'ギュルス',sk:'gyrk',big:1,axe:1,ban:null,x:3,y:0,mhp:32,atk:9,def:6,mov:0,mode:'wait'}),E({id:'le',name:'レオフウィン',sk:'leok',big:1,axe:1,ban:'fm',x:5,y:0,mhp:32,atk:9,def:6,mov:0,mode:'wait'})];
 for(let x=0;x<8;x++)a.push(tateU('w'+x,x,1));
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
/* 盾の壁の部隊：動かず、となりに来た相手とだけ戦う */
function tateU(id,x,y){const h=x%2;return bu({id,side:'e',ban:null,name:h?'王の親衛隊':'盾の壁の兵',sk:h?'hust':'sak1t',axe:h,x,y,mhp:26,atk:h?9:8,def:6,mov:0,shield:true,mode:'wait'});}
const oiU=(id,x,y)=>bu({id,side:'e',ban:null,oi:1,name:'かけおりた兵',sk:x%2?'sak3':'sak2',axe:x%2,x,y,mhp:24,atk:8,def:4,mov:4,mode:'atk'});
/* 部隊を手前へ下がらせる */
async function sagaru(u,n){let ty=u.y;for(let k=n;k>=1;k--){const y=u.y+k;if(y<H&&!unitAt(u.x,y)&&tcost(u,u.x,y)<99){ty=y;break;}}if(ty===u.y)return;const a=wp(u.x,u.y);u.y=ty;const b=wp(u.x,ty);u.obj.rotation.y=Math.PI;await tween(.8,k=>{u.obj.position.lerpVectors(a,b,ease(k));u.obj.position.y+=Math.abs(Math.sin(k*Math.PI*5))*.05;});u.obj.rotation.y=defFace(u);}
async function turnSL(){const t=F.turn;S.busy=true;U.forEach(u=>{if(u.side==='r')u.amb=0;if(u.sk==='wilh7'&&!u.gone){u.sk='wil';BT.units.remove(u.obj);if(u.bar)u.bar.remove();mkUnitEl(u);}});
 if(t===3){/* 左がくずれる */
  const L=U.filter(u=>u.side==='r'&&!u.gone&&['al','b1','b2'].includes(u.id)).sort((a,b)=>b.y-a.y);for(const u of L)if(u.y<6)await sagaru(u,Math.min(4,7-u.y));for(const u of L){u.hp=Math.max(8,u.hp-4);paint(u);pop(u,'くずれた！','r');}
  for(const id of ['w0','w1','w2']){const w=U.find(u=>u.id===id);if(w&&!w.gone){w.gone=true;w.oi=0;BT.units.remove(w.obj);if(w.bar)w.bar.remove();}}
  const A=[[0,2],[2,2],[1,3],[3,3],[2,4],[4,3],[0,3],[1,4]];[[0,2],[2,2],[1,3],[3,3],[2,4]].forEach(([x,y],i)=>spawnU(Object.assign(oiU('o'+i,x,y),{popT:i===2?'追え！ 追え！':'おりてきた！'}),A));await wait(500);
  await talk(T7A);F.uwa=1;F.uwaT=t;}
 else if(F.uwa===1){const f=U.filter(u=>u.side==='r'&&!u.gone&&!u.ld).sort((a,b)=>md(b,U.find(q=>q.id==='hero'))-md(a,U.find(q=>q.id==='hero')))[0];if(f){pop(f,'にげだした……','r');await wait(500);await rout(f);}if(t-F.uwaT>=3){F.breach=true;S.busy=false;await checkEnd();return;}await talk(T7N);}
 if(F.uwa===1)for(const u of U)if(u.side==='r'&&!u.gone&&u.id!=='hero'){u.done=true;pop(u,'……？','r');}
 if(F.uwa===2&&!F.tojita){F.tojita=1;for(const x of [0,1,2])spawnU(Object.assign(tateU('v'+x,x,1),{popT:'列をつめろ！'}));await talk(T7C);}
 S.busy=false;render();}
/* 「かぶとを上げる」：全部の部隊が、もう一度動けるようになる。4マス以内の部隊は攻+3、体力+4 */
async function doKabu(c){S.busy=true;S.mode='busy';render();c.sk='wilh7';BT.units.remove(c.obj);if(c.bar)c.bar.remove();mkUnitEl(c);c.obj.rotation.y=Math.PI;pop(c,'わたしは、生きている！','s');await wait(900);await midScene(KABU7);
 F.uwa=2;F.cart=F.turn;for(const u of U)if(u.side==='r'&&!u.gone&&u!==c){u.done=false;if(md(u,c)<=4){u.amb=1;u.hp=Math.min(u.mhp,u.hp+4);paint(u);pop(u,'攻+3','s');}else pop(u,'公は生きている！','s');}c.done=true;await wait(700);c.obj.rotation.y=defFace(c);reset();S.busy=false;render();await goalCard('つづける');await after();}
function decorSL(g){g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};
 for(let i=0;i<26;i++){const b=i<14;ad(kigi(rr(1.2,1.8),['#8a7c42','#7c7a44','#96803e','#6e7442'][i%4]),b?-7+i*1.05+rr(-.3,.3):(i%2?1:-1)*rr(W/2+1.1,W/2+6),0,b?rr(-H/2-3.4,-H/2-1.6):rr(-3,H/2+2));}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if('PH'.includes(c)&&rnd()<.45)for(let k=0;k<3;k++)ad(mesh(cone(.018,.14,4),M(k%2?'#a8a05c':'#8a9050'),0,0,0,false),p.x+rr(-.45,.45),(c==='H'?.12:.07)+(y<4?.05:0),p.z+rr(-.45,.45));}
 for(const [x,z,c] of [[-2.6,1.4,'#3a5a9a'],[2.8,1.5,'#c8a040']])ad(tento('#d8ccb0',c),x,0,H/2+z,0,.85);ad(hata('wi'),-.9,0,H/2+.4,0,1.3);}
