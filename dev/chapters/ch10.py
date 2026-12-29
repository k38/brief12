# 第10章を足す。ch01.py 〜 ch09.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c10/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);por(POR,NAMES)
scene(rd('scenes.js'),"exe:scExe,ana:scAna,wmt:scWmt")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
rep("つぎの章：エクセター（準備中）',battle:null}","つぎの章：エクセター',battle:null},\n"+CH)
# 「壁の下をほる」ボタンと、屋根の下の矢（BD.yane＝半分）
rep("${BD.ume&&umeT(u)?","${BD.hori&&horiT(u)!==null&&horiS(horiT(u)).n<HORI_N?'<button data-a=\"hori\" class=\"go2\">壁の下をほる（'+horiS(horiT(u)).n+'/'+HORI_N+'）</button>':''}${BD.ume&&umeT(u)?")
rep(" else if(a==='nige'){await doNige(u);return;}"," else if(a==='nige'){await doNige(u);return;}\n else if(a==='hori'){await doHori(u);return;}")
rep("await hit(t,e.bow||6);await wait(250);if(t.hp<=0)await rout(t);if(e.obj)e.obj.rotation.y=defFace(e);","await hit(t,BD.yane&&MAP[t.y][t.x]==='F'?Math.ceil((e.bow||6)/BD.yane):(e.bow||6));await wait(250);if(t.hp<=0)await rout(t);if(e.obj)e.obj.rotation.y=defFace(e);")
rep("const tcost=(u,x,y)=>{const t=MAP[y][x];","const tcost=(u,x,y)=>{const t=MAP[y][x];if(t==='A'&&BD&&BD.hori)return 99;")
rep("if(c==='F'&&BD.thinF)for","if(c==='F'&&BD.yane);else if(c==='F'&&BD.thinF)for")
save();print(len(s))
