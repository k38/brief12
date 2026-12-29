# 第13章を足す。ch01.py 〜 ch12.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c13/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);on(ON);por(POR,NAMES)
scene(rd('scenes.js'),"utg:scUtg")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
rep("つぎの章：伯たちの宴（準備中）'}","つぎの章：伯たちの宴'},\n"+CH)
rep("${BD.ume&&umeT(u)?","${BD.sute&&suteT(u)?'<button data-a=\"sute\" class=\"go2\">宝をすてる（移+1）</button>':''}${BD.ume&&umeT(u)?")
rep(" else if(a==='soda'){await doSoda(u);return;}"," else if(a==='soda'){await doSoda(u);return;}\n else if(a==='sute'){await doSute(u);return;}")
rep("else if(u.cart){const c=gissha(mt);","else if(u.nib){const c=nibaS(u.karu?0:1);c.scale.setScalar(.62);c.position.z=.12;st.add(c);}\n else if(u.cart){const c=gissha(mt);")
rep("async function enemyAct(e){\n","async function enemyAct(e){\n if(e.toru){e.toru=0;pop(e,'宝をひろっている','s');await wait(350);return;}\n")
# 荷車とけが人は、にげる向き（手前）を向く
rep("const defFace=u=>u.face!==undefined?u.face:(u.side==='r'?0:Math.PI);","const defFace=u=>u.nib||(u.ref&&BD&&BD.sute)?Math.PI:u.face!==undefined?u.face:(u.side==='r'?0:Math.PI);")
save();print(len(s))
