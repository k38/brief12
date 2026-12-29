# 第6章を足す。ch01.py 〜 ch05.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c06/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);on(ON);ht(HT);por(POR,NAMES)
scene(rd('scenes.js'),"peve:scPeve,hes:scHes,mura6:scMura6")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
rep("つぎの章：木の城（準備中）',battle:null}","つぎの章：木の城',battle:null},\n"+CH)
save();print(len(s))
