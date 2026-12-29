# 第3章を足す。python3 chapters/ch01.py && python3 chapters/ch02.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c03/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);por(POR,NAMES)
scene(rd('scenes.js'),"uma:scUma,arq:scArq,njin:scNjin,sio:scSio,can:scCan")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
rep("つぎの章：潮のみちる川（準備中）'}","つぎの章：潮のみちる川'},\n"+CH)
save();print(len(s))
