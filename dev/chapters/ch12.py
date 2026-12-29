# 第12章を足す。ch01.py 〜 ch11.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c12/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);por(POR,NAMES)
scene(rd('scenes.js'),"ely:scEly,ono:scOno,num:scNum")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
rep("つぎの章：沼の島イーリー（準備中）'}","つぎの章：沼の島イーリー'},\n"+CH)
rep("${BD.ume&&umeT(u)?","${BD.soda&&sodaT(u)?'<button data-a=\"soda\" class=\"go2\">枝の束をしずめる（あと'+(SODA_N-(F.soT===F.turn?F.so:0))+'回）</button>':''}${BD.ume&&umeT(u)?")
rep(" else if(a==='sagu'){await doSagu(u);return;}"," else if(a==='sagu'){await doSagu(u);return;}\n else if(a==='soda'){await doSoda(u);return;}")
save();print(len(s))
