/* ---------- 第8章 ヘースティングズ（下）：にげるふりで壁の兵をさそい出し、かこむ（2回まで）。夕方、壁の盾が上がったら、ハロルドの旗へ ---------- */
const MAPH8=['SSSSSSSS','SSSSSSSS','HHHHHHHH','HHHHHHHH','PPPPPPPP','MPPPPPPM','MPPPPPPM','PPPPPPPP','PPPPPPPP','PPPPPPPP'];let H8_G=null;
function mkUnitsH8(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o));
 const a=[R({id:'hero',ld:1,cav:1,lan:1,name:'ウィリアム',sk:'wil',col:'chest',deco:1,ban:'wi',x:3,y:6,mhp:36,atk:10,def:5,mov:5}),R({id:'fi',cav:1,lan:1,big:1,name:'ギヨーム',sk:'fitk',col:'bay',x:4,y:6,mhp:30,atk:9,def:5,mov:5}),
  R({id:'eu',cav:1,lan:1,big:1,name:'ウスタシュ',sk:'eusk',col:'white',ban:'ss',x:6,y:5,mhp:30,atk:9,def:5,mov:5}),R({id:'al',cav:1,lan:1,big:1,name:'アラン',sk:'alak',col:'grey',ban:'#3f7a5a',x:1,y:5,mhp:30,atk:9,def:5,mov:5}),
  R({id:'b1',name:'ブルターニュの歩兵',sk:'bre1',x:1,y:4,mhp:26,atk:8,def:5,mov:4}),R({id:'b2',name:'ブルターニュの歩兵',sk:'bre2',x:2,y:5,mhp:26,atk:8,def:5,mov:4}),R({id:'s1',name:'ノルマンの歩兵',sk:'ns',x:4,y:4,mhp:28,atk:8,def:6,mov:4}),R({id:'s2',name:'ノルマンの歩兵',sk:'ns2',x:5,y:5,mhp:28,atk:8,def:6,mov:4}),
  R({id:'x1',name:'弓の兵',sk:'na',x:3,y:5,mhp:22,atk:7,def:4,mov:4,pila:8,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:6,y:4,mhp:22,atk:7,def:4,mov:4,pila:8,sling:true}),
  E({id:'ha',name:'ハロルド',sk:'king_k',ld:1,big:1,axe:1,ban:'dr',x:4,y:0,mhp:32,atk:10,def:5,mov:0,mode:'wait'}),E({id:'gy',name:'ギュルス',sk:'gyrk',big:1,axe:1,x:3,y:0,mhp:26,atk:9,def:5,mov:0,mode:'wait'}),E({id:'le',name:'レオフウィン',sk:'leok',big:1,axe:1,ban:'fm',x:5,y:0,mhp:26,atk:9,def:5,mov:0,mode:'wait'})];
 for(let x=0;x<8;x++)a.push(Object.assign(tateU('w'+x,x,1),{mhp:24}));
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
/* さそい出せる敵：盾の壁の部隊のうち、味方が2マス以内にいるもの */
const sasoi=()=>U.filter(e=>e.side==='e'&&!e.gone&&e.shield&&/^w/.test(e.id)&&U.some(r=>r.side==='r'&&!r.gone&&md(r,e)<=2));
async function doNige(c){const L=sasoi();if(!L.length)return;S.busy=true;S.mode='busy';render();F.fn=(F.fn||0)+1;F.fnT=F.turn;await talk(F.fn===1?NIGE8:NIGE8B);
 const rs=U.filter(u=>u.side==='r'&&!u.gone&&u.y<7).sort((a,b)=>b.y-a.y);for(const u of rs)u.done=true;c.done=true;const js=[];for(const u of rs){let ty=u.y;for(let k=3;k>=1;k--){const y=u.y+k;if(y<H&&!unitAt(u.x,y)&&tcost(u,u.x,y)<99){ty=y;break;}}if(ty===u.y)continue;const a=wp(u.x,u.y);u.y=ty;const b=wp(u.x,ty);u.obj.rotation.y=Math.PI;js.push(tween(1.0,k=>{u.obj.position.lerpVectors(a,b,ease(k));u.obj.position.y+=Math.abs(Math.sin(k*Math.PI*6))*.05;}).then(()=>{u.obj.rotation.y=defFace(u);}));}
 await Promise.all(js);for(const e of L){e.shield=false;e.oi=1;e.mode='atk';e.mov=4;e.def=4;e.name='かけおりた兵';paint(e);pop(e,'にげたぞ、追え！','s');}await wait(700);reset();S.busy=false;render();await after();}
async function turnH8(){const t=F.turn;S.busy=true;U.forEach(u=>{if(u.side==='r')u.amb=0;});
 if(F.fnT&&t===F.fnT+1){await talk(MUKI8);for(const u of U)if(u.side==='r'&&!u.gone){u.amb=1;pop(u,'攻+3','s');}await wait(400);}
 /* 壁のあいた所は、となりの兵が寄ってふさごうとするが、だんだん足りなくなる */
 if(!F.yuu&&(t>=7||((F.fn||0)>=2&&!U.some(u=>u.oi&&!u.gone)))){F.yuu=t;F.cart=t;await talk(YUU8);if(H8_G)H8_G.traverse(o=>{if(o.isDirectionalLight){const a=o.color.clone(),b=new THREE.Color('#ff9a60');tween(1.6,k=>{o.color.copy(a).lerp(b,k);});}});
  for(const e of U)if(e.side==='e'&&!e.gone){if(e.shield){e.shield=false;paint(e);pop(e,'盾が、上を向いた','s');}e.hp=Math.max(4,e.hp-4);paint(e);}for(const u of U)if(u.side==='r'&&!u.gone){u.hp=Math.min(u.mhp,u.hp+6);if(u.sling)u.pila+=4;paint(u);}await wait(600);await goalCard('つづける');}
 if(t===11)await talk([{sp:'fitz',right:1,t:'日がしずむぞ！ あと少しで、まっくらだ。急げ！'}]);
 if(t>=13){F.breach=true;S.busy=false;await checkEnd();return;}
 S.busy=false;render();}
function decorH8(g){H8_G=g;decorSL(g);}
