/* ---------- 第1章 ヴァル・エス・デューヌ：ひらけた野の騎馬戦。テソンが味方になり、馬から落ちた王を守る ---------- */
const MAPVD=['RRrRRrRR','PPPPPPPP','PPPPPFPP','PPPPPPPP','PPHPPPPP','PPPPPPPP','PPPPPPHP','PFPPPPPP','PPPPPPPP','PPPPPPPP'];
const TES1=[];
function mkUnitsVD(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o)),K=(id,name,sk,col,x,y,o={})=>R(Object.assign({id,name,sk,cav:1,lan:1,col,x,y,mhp:24,atk:8,def:4,mov:5},o)),N=(id,sk,col,x,y,o={})=>E(Object.assign({id,name:'反乱の騎士',sk,cav:1,col,x,y,mhp:21,atk:8,def:4,mov:4},o));
 const a=[R({id:'hero',ld:1,cav:1,lan:1,name:'ウィリアム',sk:'wil',col:'black',deco:1,ban:'wi',x:3,y:8,mhp:32,atk:9,def:5,mov:5}),R({id:'he',ld:1,cav:1,lan:1,name:'王アンリ',sk:'kihk',col:'white',deco:1,ban:'fr',x:5,y:8,mhp:32,atk:8,def:5,mov:5}),
  K('fi','ギヨーム','fitk','bay',2,8,{big:1,mhp:26}),K('k1','ノルマンの騎士','nk2','chest',2,7),K('f1','フランスの騎士','fk1','grey',5,7),K('f2','フランスの騎士','fk2','bay',6,8),R({id:'s1',name:'槍の歩兵',sk:'ns2',x:3,y:7,mhp:26,atk:7,def:6,mov:4}),R({id:'x1',name:'弓の兵',sk:'na',x:4,y:9,mhp:20,atk:6,def:4,mov:4,pila:5,sling:true}),
  E({id:'am',name:'歯のアモン',sk:'hamk',cav:1,big:1,ld:1,col:'black',x:5,y:3,mhp:30,atk:9,def:5,mov:5}),N('r1','rk1','bay',3,3),N('r2','rk2','dun',6,3),N('r3','rk3','chest',4,2),N('r4','rk1','grey',2,2,{mode:'hold'}),N('r5','rk2','bay',6,1,{mode:'hold'}),
  E({id:'s2',name:'反乱の歩兵',sk:'rks',x:3,y:2,mhp:22,atk:7,def:5,mov:3,mode:'hold'}),
  E({id:'gu',name:'ギー',sk:'guyk',cav:1,big:1,ban:'gu',col:'white',x:1,y:1,mhp:26,atk:8,def:5,mov:4,mode:'hold'}),E({id:'rn',name:'ルヌフ',sk:'renk',cav:1,big:1,ban:'#6a4a6a',col:'dun',x:5,y:1,mhp:24,atk:7,def:4,mov:4,mode:'wait'}),
  E({id:'ne',name:'ネール',sk:'neek',cav:1,big:1,deco:1,ld:1,ridge:1,ban:'#3e3e48',col:'black',x:3,y:1,mhp:32,atk:9,def:5,mov:4,mode:'wait'})];
 TES1.forEach(o=>o.visible=true);a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
/* 馬から落ちる／また乗る：駒を作り直す */
function noriU(u,cav){u.cav=cav;u.lan=cav;u.mov=cav?5:3;BT.units.remove(u.obj);if(u.bar)u.bar.remove();mkUnitEl(u);}
async function turnVD(){
 const t=F.turn,H0=U.find(u=>u.id==='he'),A=U.find(u=>u.id==='am'),hero=U.find(u=>u.id==='hero');S.busy=true;
 if(t===3){TES1.forEach(o=>o.visible=false);await talk(T1A);const T=(id,name,sk,col,x,y,o={})=>Object.assign({id,name,sk,col,x,y,side:'r',cav:1,lan:1,ban:null,pila:0,mode:'atk',mhp:24,atk:8,def:4,mov:5,popT:'味方になった！'},o),L=[[0,5],[0,6],[0,7],[1,5],[1,6],[0,8],[1,8],[0,4]];spawnU(T('te','ラウール・テソン','tes','chest',0,5,{big:1,ban:'#c87a2a',mhp:28,atk:9}),L);spawnU(T('t1','テソンの騎士','tk1','bay',0,6),L);spawnU(T('t2','テソンの騎士','tk2','grey',0,7),L);await wait(500);}
 if(t===4&&A&&!A.gone&&H0&&!H0.gone){await talk(T1B);H0.hp=Math.max(10,H0.hp-7);H0.done=false;noriU(H0,0);pop(H0,'馬から落ちた！','r');F.oti=1;await wait(600);}
 if(t===6&&F.oti&&H0&&!H0.gone){await talk(T1C);noriU(H0,1);H0.hp=Math.min(H0.mhp,H0.hp+6);pop(H0,'また馬に乗った！ +6','s');paint(H0);await wait(500);}
 if(t===5){const r=U.find(u=>u.id==='rn'&&!u.gone);if(r){await talk(T1D);r.obj.rotation.y=0;await leaveU(r);const s=U.find(u=>u.id==='r5'&&!u.gone);if(s){s.obj.rotation.y=0;await leaveU(s);}}for(const u of U.filter(u=>u.side==='e'&&!u.gone&&u.mode==='hold')){u.mode='atk';pop(u,'進め！','r');}}
 if(t===7){const u=U.find(u=>u.id==='ne'&&!u.gone);if(u){await talk(T1E);u.mode='atk';u.mov=5;}}
 if(t>=9&&t<=20&&t%2)spawnU({id:'z'+t,name:'おくれて来た反乱の騎士',sk:['rk1','rk2','rk3'][t%3],side:'e',cav:1,ban:null,col:HC[t%5],x:6,y:1,mhp:22,atk:8,def:4,mov:5,pila:0,mode:'atk',popT:'川をわたって来た！'},[[2,1],[5,1],[1,1],[4,1]]);
 S.busy=false;render();
}
function decorVD(g){
 const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};
 for(let i=0;i<18;i++)ad(zoki(rr(1.1,1.7)),(i%2?1:-1)*rr(W/2+3.4,W/2+9),0,rr(-H/2-4,H/2+2));
 for(const [x,z,r,h] of [[-12,-25,9,3],[-1,-29,11,3.4],[11,-26,9,2.8]])hillAt(g,x,z,r*1.4,h*.7,'#8f9a62',.5);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='R'||c==='r'){if(y===0&&rnd()<.8)for(let k=0;k<4;k++){const m=mesh(cone(.02,.26,4),M('#8a9a4a'),p.x+rr(-.45,.45),.1,p.z-.48,false);np(m);g.add(m);}}else if(c==='P'&&rnd()<.4)for(let k=0;k<3;k++){const m=mesh(cone(.018,.13,4),M(k%2?'#a8a860':'#8a9a50'),p.x+rr(-.42,.42),.06,p.z+rr(-.42,.42),false);np(m);g.add(m);}}
 {const w=water(40,3.6,'#4a7f98');ad(w,W/2+20,.012,-H/2+.5);const w2=water(40,3.6,'#4a7f98');ad(w2,-W/2-20,.012,-H/2+.5);}
 /* 野のはしで、ようすを見ているテソンの隊 */TES1.length=0;for(const [k,c,x,z,f] of [['tes','chest',-1.0,.1,'#c87a2a'],['tk1','bay',-1.5,1.0],['tk2','grey',-1.7,-.8],['tk1','dun',-2.3,.3]]){const r=rider(k,c,{flag:f});ad(r,-W/2+x,0,.6+z,-1.2,1.25);TES1.push(r);}
 for(const [x,z,c] of [[-1.6,.9,'#3a5a9a'],[-.4,1.2,'#a89a7a'],[1.2,.9,'#c8a040'],[2.4,1.2,'#a89a7a']])ad(tento('#d8ccb0',c),x,0,H/2+z+.3,0,.85);ad(hata('wi'),-1.0,0,H/2+.35,0,1.3);ad(hata('fr'),1.8,0,H/2+.35,0,1.3);
}
