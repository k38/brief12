# 第8章を足す。ch01.py 〜 ch07.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c08/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);on(ON);por(POR,NAMES)
scene(rd('scenes.js'),"sen8:scSen8")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
rep("つぎの章：ヘースティングズ（下）（準備中）'}","つぎの章：ヘースティングズ（下）'},\n"+CH)
# 「にげるふりをする」ボタン（BD.nige 回まで。前のにげるふりから2ターンあける。夕方からは出ない）
rep("${BD.ume&&umeT(u)?","${BD.nige&&u.id==='hero'&&!F.yuu&&(F.fn||0)<BD.nige&&(!F.fnT||F.turn>F.fnT+1)&&sasoi().length?'<button data-a=\"nige\" class=\"go2\">にげるふりをする（'+sasoi().length+'部隊をさそう）</button>':''}${BD.ume&&umeT(u)?")
rep(" else if(a==='kabu'){await doKabu(u);return;}"," else if(a==='kabu'){await doKabu(u);return;}\n else if(a==='nige'){await doNige(u);return;}")
save();print(len(s))
