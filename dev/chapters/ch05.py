# 第5章を足す（戦いのない章）。ch01.py 〜 ch04.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c05/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);ht(HT);por(POR,NAMES)
scene(rd('scenes.js'),"kari:scKari,sui:scSui,zo:scZo,hama5:scHama5,umi5:scUmi5")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));works(rd('work.js'))
rep("つぎの章：船と風（準備中）'}","つぎの章：船と風'},\n"+CH)
save();print(len(s))
