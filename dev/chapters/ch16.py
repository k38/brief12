# 終章を足す（戦いのない章、番号は16）。ch01.py 〜 ch15.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c16/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);ht(HT);por(POR,NAMES)
scene(rd('scenes.js'),"nok:scNok")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));works(rd('work.js'))
rep("つぎの章：のこったもの（準備中）'","つぎの章：のこったもの'")
i=s.index("つぎの章：のこったもの'");j=s.index("}",i)+1;s=s[:j]+",\n"+CH+s[j:]
save();print(len(s))
