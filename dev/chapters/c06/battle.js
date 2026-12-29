/* ---------- 第6章 ヘースティングズ：つくりかけの城を、さくの切れ目をふさぎながら守る。敵は手前（下）の森から来る ---------- */
const MAPHC=['QIIBBIIQ','QIIIIIIQ','QIIIIIIQ','QIIIIIIQ','QssQQssQ','PPPPPPPP','PPPPPPPP','PFPPPPFP','PPPPPPPP','FPPPPPPF'];
const SAKU6={};let HC_G=null,HC_M=null;
function mkUnitsHC(){
 const R=o=>bu(Object.assign({side:'r',face:Math.PI},o));
 const a=[R({id:'hero',ld:1,cav:1,lan:1,name:'ウィリアム',sk:'wil',col:'black',deco:1,ban:'wi',x:3,y:1,mhp:34,atk:10,def:5,mov:5}),R({id:'fi',cav:1,lan:1,big:1,name:'ギヨーム',sk:'fitk',col:'bay',x:4,y:1,mhp:28,atk:9,def:5,mov:5}),
  R({id:'s1',name:'槍の兵',sk:'ns',x:3,y:3,mhp:26,atk:7,def:6,mov:4}),R({id:'s2',name:'槍の兵',sk:'ns2',x:4,y:3,mhp:26,atk:7,def:6,mov:4}),R({id:'d1',name:'城をつくる兵',sk:'ns2',x:2,y:2,mhp:22,atk:6,def:5,mov:4}),R({id:'d2',name:'城をつくる兵',sk:'ns',x:5,y:2,mhp:22,atk:6,def:5,mov:4}),
  R({id:'x1',name:'弓の兵',sk:'na',x:3,y:2,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:4,y:2,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  sakE('e1',0,1,7),sakE('e2',1,3,7),sakE('e3',0,5,7),sakE('e4',1,6,8),bu({id:'sk',side:'e',face:0,name:'村の隊長',sk:'saks',big:1,ban:'#4a7a3a',axe:1,x:4,y:9,mhp:30,atk:9,def:5,mov:3,mode:'atk'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
/* 土地の人びと。ax=1 はおの（さくを早くこわす） */
function sakE(id,ax,x,y,mode){return bu({id,side:'e',face:0,ban:null,name:ax?'おのを持つ村人':'土地の槍の兵',sk:ax?'sak3':(x%2?'sak1':'sak2'),axe:ax,x,y,mhp:ax?22:20,atk:ax?9:7,def:4,mov:4,mode:mode||(x%2?'atk':'goal'),goal:[x<4?3:4,0]});}
/* さくを立てる：しるしのマスが、通れない「さく」になる */
function sakuT6(x,y){const s=SAKU6[key(x,y)];if(!s)return;s.hp=3;s.t.visible=false;s.m.visible=true;s.m.rotation.x=0;const m=s.m;tween(.4,k=>{m.position.y=-.8*(1-ease(k));});}
async function turnHC(){const t=F.turn;S.busy=true;
 /* さくのすぐ外にいる敵が、おのや槍でこわす */for(const q in SAKU6){const s=SAKU6[q],[x,y]=unkey(q);if(MAP[y][x]!=='Q')continue;const es=U.filter(u=>u.side==='e'&&!u.gone&&u.y===y+1&&u.x===x);for(const e of es){s.hp-=e.axe?2:1;pop(e,s.hp>0?'さくが、きずついた':'さくをこわした！','d');await tween(.25,k=>{s.m.position.x=wp(x,y).x+Math.sin(k*18)*.05*(1-k);});if(s.hp<=0){setTile(x,y,'s');tween(.5,k=>{s.m.rotation.x=1.5*k;}).then(()=>{s.m.visible=false;s.t.visible=true;});break;}}}
 if(HC_M)HC_M.userData.dan(t<5?6.5:7);
 if(t===3)await talk(T6B);if(t===5)await talk(T6A);
 const L=[[0,9],[7,9],[2,9],[5,9],[3,9],[4,9],[1,8],[6,8]],N={2:[[1,0],[6,1]],3:[[2,1],[5,0],[7,0]],4:[[0,1],[5,1]],5:[[3,1],[6,0],[1,1]],6:[[2,0],[5,1]]}[t]||[];
 N.forEach(([x,ax],i)=>spawnU(Object.assign(sakE('v'+t+i,ax,x,9),{popT:'森から来た！'}),L));
 S.busy=false;render();}
function decorHC(g){HC_G=g;g.userData.fires=[];const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});for(const q in SAKU6)delete SAKU6[q];
 for(let i=0;i<34;i++){const f=i<16;ad(kigi(rr(1.1,1.7),['#77824c','#8a8a4e','#6a7444'][i%3]),(i%2?1:-1)*(f?rr(.4,W/2+4):rr(W/2+.9,W/2+7)),0,f?rr(H/2+1.4,H/2+4):rr(-.6,H/2+1));}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);
  if(c==='s'){const t=new THREE.Group();t.add(baked('sirusi6',()=>{const f=new THREE.Group();/* 立てる所のしるし：くいと綱、ねかせた丸太 */for(const e of [-.42,.42])cy(f,.03,.035,.34,'#a08058',e,.17,.3,0,0,0,5);segM(f,[-.42,.28,.3],[.42,.28,.3],.012,.012,'#e0d0a0');for(let i=0;i<3;i++)cy(f,.055,.06,.7,['#8a6844','#7a5a38','#96744c'][i],0,.06,-.05+i*.12-.1,0,0,Math.PI/2,7);return f;}));ad(t,p.x,0,p.z);const m=ad(place(new THREE.Group(),0,0,0).add(kisaku(.98)),p.x,0,p.z+.3);m.visible=false;SAKU6[key(x,y)]={m,t,hp:0};}
  if(c==='Q'&&y===4)ad(kisaku(.98),p.x,0,p.z+.3,0,1.1);if(c==='Q'&&y<4)ad(kisaku(.98),p.x+(x?.35:-.35),0,p.z,Math.PI/2,1.1);
  if(c==='B'){ad(zaimoku(x%2),p.x,0,p.z,x%2?.2:-.15,.62);}
  if(c==='P'&&rnd()<.4)for(let k=0;k<3;k++)ad(mesh(cone(.018,.14,4),M(k%2?'#a0a45c':'#7f9050'),0,0,0,false),p.x+rr(-.45,.45),.07,p.z+rr(-.45,.45));}
 HC_M=ad(motte(),0,0,-H/2-2.3,0,.5);HC_M.userData.dan(6.5);
 for(const [x,z,c] of [[-5.6,-2.6,'#3a5a9a'],[5.7,-3.2,'#a89a7a'],[-6.4,-5.4,'#c8a040']])ad(tento('#d8ccae',c),x,0,z,x<0?.5:-.5,1.3);{const w=mizuK(90,30,0,.02,-H/2-31);w.userData.iro('#5a7c9c','#8aa0b0','#d4c0b0','#fff0e0',.3,4);ad(w,0,.02,-H/2-31);}
 ad(hata('wi'),-1.6,0,-H/2-.5,0,1.3);}
