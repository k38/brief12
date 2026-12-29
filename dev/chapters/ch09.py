# 第9章を足す（戦いのない章）。ch01.py 〜 ch08.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c09/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);nb(NB);por(POR,NAMES)
rep("bi2:{c:'#e4dcc8',st:'#7a3a5a',mi:1}};","bi2:{c:'#e4dcc8',st:'#7a3a5a',mi:1},"+SPK+"};")
scene(rd('scenes.js'),"lon9:scLon9,zu9:scZu9,wes:scWes")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));works(rd('work.js'))
rep("つぎの章：クリスマスの王（準備中）'}","つぎの章：クリスマスの王'},\n"+CH)
save();print(len(s))
