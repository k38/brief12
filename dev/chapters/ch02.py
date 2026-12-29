# 第2章を足す。python3 chapters/ch01.py のあとに動かす（src.html に足す。ch01.py からやり直せば、何回でも作り直せる）
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c02/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);nb(NB);on(ON);por(POR,NAMES)
rep("ba:{c:'#4a7a8a',h:'#6a5a4a',hl:'cap',hr:'#2a1c14'}",AR+",ba:{c:'#4a7a8a',h:'#6a5a4a',hl:'cap',hr:'#2a1c14'}")
scene(rd('scenes.js'),"hiro:scHiro,rans:scRans,dom:scDom,aln:scAln,eu:scEu")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
rep("つぎの章：とめられた結婚（準備中）'}","つぎの章：とめられた結婚'},\n"+CH)
# 旗 an：アンジュー伯
rep("|wi|fr|gu)$/","|wi|fr|gu|an)$/")
rep(" else if(k==='gu'){p("," else if(k==='an'){p(w,h,'#a83038',w/2,y);tail('#a83038');for(const d of [-.08,.08])p(w,.05,'#e8c04a',w/2,y+d,0,.013);}\n else if(k==='gu'){p(")
rep(" else if(k==='gu'){const B"," else if(k==='an'){const B=o('#a83038');for(const y of [58,160])f('#e8c04a',0,y,B,36);}\n else if(k==='gu'){const B")
save();print(len(s))
