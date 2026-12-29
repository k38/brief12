# 第7章を足す。ch01.py 〜 ch06.py のあとに動かす
import os,sys
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c07/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);por(POR,NAMES)
scene(rd('scenes.js'),"sen:scSen")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE.strip())
rep("つぎの章：ヘースティングズ（上）（準備中）'}","つぎの章：ヘースティングズ（上）'},\n"+CH)
# 旗：ss 教皇からの旗 dr 竜 fm 戦う人
rep("|wi|fr|gu|an)$/","|wi|fr|gu|an|ss|dr|fm)$/")
rep(" else if(k==='an'){p("," else if(k==='ss'){p(w,h,'#f4f0e4',w/2,y);tail('#2a4f8a');p(.045,.26,'#d8a83a',w/2,y,0,.013);p(.24,.045,'#d8a83a',w/2,y,0,.013);}\n else if(k==='dr'){p(w,h,'#a8282a',w/2,y);tail('#a8282a');p(.24,.05,'#f0c84a',w/2,y,0,.013);p(.05,.16,'#f0c84a',w/2+.03,y+.03,0,.013);}\n else if(k==='fm'){p(w,h,'#7a2430',w/2,y);tail('#7a2430');p(.05,.24,'#f0c84a',w/2,y,0,.013);p(.18,.04,'#f0c84a',w/2,y+.04,0,.013);}\n else if(k==='an'){p(")
rep(" else if(k==='an'){const B"," else if(k==='ss'){const B=o('#f4f0e4'),m=B/2;f('#2a4f8a',0,0,B,18);f('#2a4f8a',0,238,B,18);f('#d8a83a',m-17,34,34,188);f('#d8a83a',m-80,111,160,34);}\n else if(k==='dr'){const B=o('#a8282a');x.fillStyle=x.strokeStyle='#f0c84a';x.lineWidth=22;x.lineCap='round';x.beginPath();x.moveTo(B*.14,190);x.quadraticCurveTo(B*.1,140,B*.3,150);x.quadraticCurveTo(B*.55,166,B*.62,110);x.quadraticCurveTo(B*.66,64,B*.84,74);x.stroke();x.beginPath();x.moveTo(B*.34,150);x.lineTo(B*.3,48);x.lineTo(B*.46,92);x.lineTo(B*.54,54);x.lineTo(B*.62,130);x.fill();x.beginPath();x.moveTo(B*.78,50);x.lineTo(B*.98,80);x.lineTo(B*.78,100);x.fill();x.lineWidth=12;for(const q of [.32,.52]){x.beginPath();x.moveTo(B*q,158);x.lineTo(B*(q+.02),206);x.lineTo(B*(q+.1),210);x.stroke();}}\n else if(k==='fm'){const B=o('#7a2430'),m=B/2;x.fillStyle=x.strokeStyle='#f0c84a';x.beginPath();x.arc(m,62,21,0,7);x.fill();f('#f0c84a',m-20,86,40,70);x.lineWidth=16;x.lineCap='round';for(const L of [[[m-10,150],[m-34,224]],[[m+10,150],[m+36,222]],[[m-16,96],[m-58,120]],[[m+16,96],[m+52,74],[m+58,22]]]){x.beginPath();L.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke();}x.beginPath();x.arc(m-62,122,24,0,7);x.fill();}\n else if(k==='an'){const B")
# 「かぶとを上げる」ボタン
rep("${BD.ume&&umeT(u)?","${BD.kabu&&u.id==='hero'&&F.uwa===1?'<button data-a=\"kabu\" class=\"go2\">かぶとを上げる</button>':''}${BD.ume&&umeT(u)?")
rep(" else if(a==='ume'){await doUme(u);return;}"," else if(a==='ume'){await doUme(u);return;}\n else if(a==='kabu'){await doKabu(u);return;}")
save();print(len(s))
