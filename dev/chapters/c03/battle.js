/* ---------- 第3章 ヴァラヴィル：潮がみちて、王の軍が川で二つに分かれる。潮が引く前に、こちら側の敵をたたく ---------- */
const MAPDV=['PPPPPPPP','PPPPPPPP','RRrrrrRR','RRrrrrRR','oooooooo','PPooPPoP','PFPPPPFP','PPPPPPPP','FPPFPPPF','FFPPPPFF'];
/* ターンごとの浅瀬の列（2・3段め）と、岸の泥の段（4段め）が水につかるか */
const SIOT=t=>t<=1?[2,5,0]:t===2?[3,4,0]:t<=8?[9,0,1]:t===9?[3,4,0]:[2,5,0];
const siroK=u=>u.y>3;let KAWA3=null;
function mkUnitsDV(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o));
 const a=[R({id:'hero',ld:1,cav:1,lan:1,name:'ウィリアム',sk:'wil',col:'black',deco:1,ban:'wi',x:3,y:9,mhp:34,atk:10,def:5,mov:5}),R({id:'fi',cav:1,lan:1,big:1,name:'ギヨーム',sk:'fitk',col:'bay',x:2,y:8,mhp:28,atk:9,def:5,mov:5}),R({id:'ro',cav:1,lan:1,big:1,name:'ロジェ',sk:'rogk',col:'grey',x:5,y:8,mhp:28,atk:9,def:5,mov:5}),R({id:'k1',cav:1,lan:1,name:'ノルマンの騎士',sk:'nk2',col:'chest',x:4,y:8,mhp:24,atk:8,def:4,mov:5}),
  R({id:'s1',name:'槍の歩兵',sk:'ns2',x:2,y:9,mhp:26,atk:7,def:6,mov:4}),R({id:'m1',name:'村の人びと',sk:'mur1',x:1,y:8,mhp:22,atk:6,def:3,mov:4}),R({id:'m2',name:'村の人びと',sk:'mur2',x:6,y:8,mhp:22,atk:6,def:3,mov:4}),R({id:'x1',name:'弓の兵',sk:'na',x:4,y:9,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  E({id:'tc',name:'しんがりの隊長',sk:'taik',cav:1,big:1,ld:1,ban:'#8a7a3a',col:'white',x:4,y:5,mhp:28,atk:9,def:5,mov:4,mode:'hold'}),E({id:'a1',name:'フランスの騎士',sk:'fk1',cav:1,col:'bay',x:2,y:5,mhp:22,atk:8,def:4,mov:4,mode:'hold'}),E({id:'a2',name:'アンジューの騎士',sk:'ak1',cav:1,col:'dun',x:6,y:5,mhp:22,atk:8,def:4,mov:4,mode:'hold'}),
  E({id:'b1',name:'盾の歩兵',sk:'jo1',x:3,y:6,mhp:20,atk:7,def:5,mov:3,shield:true,mode:'hold'}),E({id:'b2',name:'盾の歩兵',sk:'jo2',x:5,y:6,mhp:20,atk:7,def:5,mov:3,shield:true,mode:'hold'}),E({id:'y1',name:'弓兵',sk:'jy',x:5,y:5,mhp:16,atk:5,def:3,mov:0,mode:'snipe',rng:3,bow:4,bowT:'射て！'}),
  E({id:'g1',name:'荷物をはこぶ兵',sk:'jo2',x:1,y:4,mhp:18,atk:6,def:4,mov:3,mode:'goal',goal:[2,1]}),E({id:'g2',name:'荷物をはこぶ兵',sk:'jo1',x:6,y:4,mhp:18,atk:6,def:4,mov:3,mode:'goal',goal:[5,1]}),E({id:'w1',name:'浅瀬をわたる兵',sk:'jo1',x:3,y:3,mhp:18,atk:6,def:4,mov:3,mode:'goal',goal:[3,1]}),
  E({id:'he',name:'王アンリ',sk:'kihk',cav:1,big:1,deco:1,ban:'fr',col:'white',x:3,y:0,mhp:40,atk:8,def:9,mov:0,mode:'wait'}),E({id:'ge',name:'ジョフロワ',sk:'geo',cav:1,big:1,ban:'an',col:'black',x:5,y:0,mhp:40,atk:9,def:9,mov:0,mode:'wait'}),E({id:'q1',name:'王の騎士',sk:'fk2',cav:1,col:'grey',x:1,y:1,mhp:22,atk:8,def:4,mov:5,mode:'wait'}),E({id:'q2',name:'王の騎士',sk:'fk1',cav:1,col:'chest',x:6,y:1,mhp:22,atk:8,def:4,mov:5,mode:'wait'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
async function sioF(t){const [a,b,mz]=SIOT(t);
 for(const y of [2,3])for(let x=0;x<W;x++){const c=x>=a&&x<=b?'r':'R';if(MAP[y][x]!==c)setTile(x,y,c);}
 for(let x=0;x<W;x++){const c=mz?'w':'o';if(MAP[4][x]!==c)setTile(x,4,c);}
 if(KAWA3){const k0=KAWA3.near.position.z,k1=mz?1:0;if(k0!==k1){KAWA3.mashi.visible=!!mz;await tween(.7,k=>{KAWA3.near.position.z=k0+(k1-k0)*ease(k);});}}
 for(const u of U.filter(u=>!u.gone&&MAP[u.y][u.x]==='R')){
  if(u.side==='e'){pop(u,'水にのまれた','r');await wait(450);await leaveU(u);continue;}
  u.hp=Math.max(1,u.hp-6);paint(u);pop(u,'流された！ -6','r');let best=null;for(let y=4;y<H;y++)for(let x=0;x<W;x++){if(unitAt(x,y)||tcost(u,x,y)>=99)continue;const d=Math.abs(x-u.x)+Math.abs(y-u.y);if(!best||d<best[2])best=[x,y,d];}if(best)await moveU(u,best[0],best[1],{});await wait(300);}
}
async function turnDV(){const t=F.turn;S.busy=true;await sioF(t);if(t===3){await talk(T3A);for(const u of U)if(u.side==='e'&&!u.gone&&u.mode==='goal')u.mode=siroK(u)?'atk':'wait';}
 if(t===4)for(const u of U)if(u.side==='e'&&!u.gone&&u.mode==='hold'){u.mode='atk';}
 if(t===9){await talk(T3B);for(const u of U)if(u.side==='e'&&!u.gone&&u.y<2&&u.mov)u.mode='atk';}
 if(t>=9&&t<=20)for(let i=0;i<(t>10?3:2);i++)spawnU({id:'v'+t+i,name:'王の騎士',sk:['fk1','ak2','fk2'][(t+i)%3],side:'e',cav:1,ban:null,col:HC[(t+i)%5],x:2+i*2,y:1,mhp:22,atk:9,def:4,mov:5,pila:0,mode:'atk',popT:'もどって来た！'},[[4,1],[3,1],[5,1],[1,1],[7,1],[0,1],[1,0],[7,0]]);
 S.busy=false;render();}
function decorDV(g){const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};
 for(let i=0;i<30;i++)ad(kigi(rr(1.1,1.7),['#6f8250','#7c8e58','#64784a'][i%3]),i<18?(i%2?1:-1)*rr(W/2+.8,W/2+7):rr(-W/2-3,W/2+3),0,i<18?rr(1.6,H/2+3):H/2+rr(.9,3));
 for(let y=4;y<6;y++)for(let x=0;x<W;x++){const p=wp(x,y);if(rnd()<.75)for(let k=0;k<5;k++){const m=mesh(cone(.016,.2,4),M(k%2?'#a09a5c':'#7d9050'),p.x+rr(-.46,.46),.09,p.z+rr(-.46,.46),false);ad(m,m.position.x,m.position.y,m.position.z);}}
 for(let x=0;x<W;x++){const p=wp(x,1);for(let k=0;k<3;k++){const m=mesh(cone(.018,.24,4),M('#8d9c5a'),0,0,0,false);ad(m,p.x+rr(-.45,.45),.1,p.z+.44);}}
 KAWA3=kawaBan(g,-3,-1,['#41778a','#346274'],{mashi:1,gc:'#8f9a5c',sd:7105});
 {const r=RN(4601),L=[];for(let i=0;i<30;i++)L.push([-6+r()*12,-H/2-1.2-r()*2.2,Math.PI*0+(r()-.5)*.5,i%3?0:1]);ad(gun('dvA',L,'f',.8),0,0,0);}
 for(let i=0;i<9;i++)ad(kominka(i%3),-9+i*2.3,0,-H/2-6-(i%2)*1.4,rr(-.3,.3),1.2);for(const [x,z,r,h] of [[-12,-26,9,3],[0,-30,11,3.2],[11,-27,9,3]])hillAt(g,x,z,r*1.4,h*.7,'#8f9e6a',.5);
 ad(hata('wi'),-1.4,0,H/2+.4,0,1.3);for(const [x,y,k] of [[1,5,'hako'],[7,5,'fukuro'],[0,5,'taru']]){const p=wp(x,y);ad(komono('dv'+k,[[k,0,0,.3,.8]]),p.x+.28,0,p.z+.28);}}
