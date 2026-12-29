# 第4章を足す。ch01.py → ch02.py → ch03.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c04/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
hB=ht;exec(rd('data.py'));ht=hB
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);ht(HT);por(POR,NAMES)
scene(rd('scenes.js'),"umi4:scUmi4,pon:scPon,suna:scSuna,din:scDin,bay:scBay")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
rep("つぎの章：海から来た客（準備中）'}","つぎの章：海から来た客'},\n"+CH)
save();print(len(s))
