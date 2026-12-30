# 第14章を足す。ch01.py 〜 ch13.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c14/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);ht(HT);por(POR,NAMES)
scene(rd('scenes.js'),"ger:scGer")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
rep("つぎの章：父と息子（準備中）'}","つぎの章：父と息子'},\n"+CH)
rep("${BD.sute&&suteT(u)?","${BD.uma&&umaT(u)?'<button data-a=\"uma\" class=\"go2\">馬をわたす</button>':''}${BD.sute&&suteT(u)?")
rep(" else if(a==='sute'){await doSute(u);return;}"," else if(a==='sute'){await doSute(u);return;}\n else if(a==='uma'){await doUma(u);return;}")
# 王は、馬から落ちるまで、さくより手前へ下がれない
rep("if(!inb(nx,ny)||(BD.soda&&moeT(nx,ny)))continue;const o=unitAt(nx,ny);if(o&&o.side!==u.side)continue;","if(!inb(nx,ny)||(BD.soda&&moeT(nx,ny))||(BD.uma&&!F.cart&&u.id==='hero'&&ny>5))continue;const o=unitAt(nx,ny);if(o&&o.side!==u.side)continue;")
# のがれた大将は、負けにしない
rep("(u.ld||u.id==='hero')&&u.gone);","(u.ld||u.id==='hero')&&u.gone&&!u.left);")
rep("pop(u,'にがした！ '+F.esc","pop(u,(BD.escP||'にがした！')+' '+F.esc")
save();print(len(s))
