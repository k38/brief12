# 序章と第1章を組み立てる。chapters/base.html（brief6 から場面・台本を取りのぞいた土台）→ src.html
# 直すときは chapters/c01/ を書きかえて、これをもう一度動かす。第2章からは src.html に足していく（ch01.py は動かさない）
import re,os
H=os.path.dirname(os.path.abspath(__file__));C=os.path.join(H,'c01')
s=open(os.path.join(H,'base.html'),encoding='utf-8').read()
rd=lambda n:open(os.path.join(C,n),encoding='utf-8').read().rstrip('\n')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
def cut(a,b,new,inc=False):
    """a で始まる所から b の手前（inc なら b もふくむ）までを new にかえる"""
    global s
    assert s.count(a)>=1,a[:80];i=s.index(a);j=s.index(b,i+1)+(len(b) if inc else 0);s=s[:i]+new+s[j:]
# --- 地図
rep("const LON0=-2,LON1=45,LAT0=23,LAT1=53,MK=2,CF=.77,","const LON0=-9,LON1=14,LAT0=45,LAT1=61,MK=4,CF=.6,");rep("CLON=20,CLAT=40;","CLON=1,CLAT=52;")
s=re.sub(r"/\* ヴァン湖[^\n]*\n",'',s);s=re.sub(r"const LAKES=\[\[\[[^\n]*","const LAKES=[[[6.15,46.2],[6.25,46.32],[6.5,46.46],[6.85,46.42],[6.9,46.38],[6.6,46.36],[6.3,46.24]]];",s)
cut("/* 山なみ：","/* かわいた土地",rd('map.js')+"\n");s=re.sub(r"/\* かわいた土地[^\n]*\n",'',s);s=re.sub(r"function SUNA[^\n]*\n",'',s)
cut("const RV={","function tube(",rd('rv.js')+"\n")
s=re.sub(r"const SUC=new THREE\.Color\('#d9bf84'\);",'',s);s=re.sub(r"  if\(h>0&&h<\.7&&lat<38\.5\)[^\n]*\n",'',s)
s=re.sub(r"const TEX=\{[^}]*\}",  "const TEX={nd:overlayTex('nd'),kuni:overlayTex('kuni')}",s);rep("map:TEX.byz","map:TEX.nd")
cut(" const CP=[28.98"," const L=(t,lon,lat",rd('mapr.js')+"\n");cut(" const labels=["," const clouds=",rd('maplab.js')+"\n");cut(" const PAN={"," let cur='base'",rd('mappan.js')+"\n")
rep("openV:'med'","openV:'kita'")
s=s.replace("Math.max(50,d*1.8)","Math.max(50,d*2.2)")
s=s.replace('V3(0,78,4)','V3(0,108,4)').replace('clouds.position.set(c[0],30,c[2]+6);clouds.scale.setScalar(1.8)','clouds.position.set(c[0],44,c[2]+6);clouds.scale.setScalar(2.3)')
# --- 旗：wi ウィリアム fr フランス王 gu ギー
rep("/^(bo|ro|po|se)$/","/^(bo|ro|po|se|wi|fr|gu)$/")
rep(" else p(w,h,k,w/2,y);"," else if(k==='wi'){p(w,h,'#2a4f8a',w/2,y);tail('#2a4f8a');p(.04,.26,'#f0c84a',w/2,y,0,.013);p(.22,.04,'#f0c84a',w/2,y+.02,0,.013);}\n else if(k==='fr'){p(w/2,h,'#3a4a8a',w/4,y);p(w/2,h,'#e8c04a',w*.75,y);tail('#e8c04a');}\n else if(k==='gu'){p(w,h,'#5a7a3a',w/2,y);tail('#5a7a3a');p(w,.07,'#e8dcb8',w/2,y,0,.013);}\n else p(w,h,k,w/2,y);")
rep(" else f(k,0,0,W,H);"," else if(k==='wi'){const m=o('#2a4f8a')/2;f('#f0c84a',m-14,26,28,204);f('#f0c84a',m-72,86,144,28);}\n else if(k==='fr'){const B=o('#e8c04a');f('#3a4a8a',0,0,B/2,H);}\n else if(k==='gu'){const B=o('#5a7a3a');f('#e8dcb8',0,100,B,56);}\n else f(k,0,0,W,H);")
# --- 人
ch=re.split(r'^(KN|NB|ON|HT)\n',rd('chars.txt'),flags=re.M);D=dict(zip(ch[1::2],ch[2::2]))
def ent(k,mark):
    global s
    t=D[k].strip('\n').rstrip(',');assert s.count(mark)==1,(s.count(mark),mark);s=s.replace(mark,",\n"+t+mark)
s=re.sub(r",\s*\n\};\nfor\(const k of \['nk'","\n};\nfor(const k of ['nk'",s)
ent('KN',"\n};\nfor(const k of ['nk'");ent('NB',"};\nconst ON={");ent('ON',"};\nconst HT_={");ent('HT',"};\nconst SP_={")
rep("gr:{c:'#26222a',hr:'#26222a'}}","gr:{c:'#26222a',hr:'#26222a'},bi2:{c:'#e4dcc8',st:'#7a3a5a',mi:1}}")
# 小さい人（bo）の体つきは、大きさで合わせる
# --- 場面
s=re.sub(r"/\* タイトル：[^\n]*\n",'/* タイトル：丘をこえるウィリアムの一行 */\n',s);cut("function scTitle(","\n/* ",rd('title.js'))
cut("const SCN={","/*SCN*/","const SCN={map:buildMap,hill:scTitle,vik:scVik,fale:scFale,yk:scYk,neya:scNeya,yoru:scYoru,noka:scNoka,mitu:scMitu,kake:scKake,val:scVal,bri:scBri,kyu:scKyu};")
rep("function scVoid(){",rd('scenes.js')+"\nfunction scVoid(){")
# --- 立ち絵・記録・台本
cut("const POR={","const NAMES={",rd('por.js')+"\n");s=re.sub(r"const NAMES=\{[^\n]*",lambda m:rd('names.js'),s)
cut("const PEOPLE={","/* 関係図。",rd('people.js')+"\n");cut("const CHART=[","const EVENTS=[",rd('chart.js')+"\n")
i=s.index("const EVENTS=[");j=s.index("\n];",i)+3;s=s[:i]+rd('events.js')+s[j:]
rep("/*YOMI*/'"," 私生児:しせいじ 諸侯:しょこう 巡礼:じゅんれい 副伯:ふくはく 伯:はく 道化:どうけ 聖遺物:せいいぶつ 洗礼:せんれい 修道院:しゅうどういん 修道士:しゅうどうし 詩人:しじん 寝室:しんしつ 農家:のうか 河口:かこう 潮:しお 浅瀬:あさせ 休戦:きゅうせん 恩:おん 館:やかた 下流:かりゅう 役人:やくにん 不満:ふまん 華麗公:かれいこう 皮:かわ 職人:しょくにん 姉妹:しまい 包囲:ほうい 水車:すいしゃ/*YOMI*/'")
rep("/*STORY*/",rd('story.js'));rep("/*WORKS*/",rd('work.js'))
cut("WORKS.totsugeki=","/* 絵：夜の村",'')
rep("/*BATTLE_CODE*/",rd('battle.js')+"\n"+rd('yobi.js')+"\n/*BATTLE_CODE*/")
cut("const CH=[","function goalCard(",rd('chap.js')+"\n")
# --- 題と説明
s=re.sub(r'<meta name="claude:search"[^\n]*','<meta name="claude:search" content="ノルマンディー公ウィリアムとノルマン・コンクエストの物語をたどる、シミュレーションゲーム。中学1年生向けの学習ゲーム。">',s)
s=re.sub(r"   IDEA: ローポリ3D[^\n]*","   IDEA: ローポリ3Dのジオラマ。鎖かたびらの騎士、丘の木の城、ウィリアムの青い旗",s);s=re.sub(r"   COLOUR and TYPE:[^\n]*","   COLOUR and TYPE: ウィリアムの青と金、ボタンの赤。Shippori Mincho B1（見出し・名札）+ Zen Maru Gothic（本文）",s)
s=re.sub(r'(white-space:nowrap">)ボエモン</h1>(<p class="ch"[^>]*>)[^<]*',r'\1ウィリアム</h1>\2海をわたった公の物語',s)
s=re.sub(r'<p class="ss">試作版[^<]*</p>','<p class="ss">試作版　ノルマン・コンクエスト（1066年）と、その前とあとを、当時の年代記などをもとにえがく物語です</p>',s)
open(os.path.join(H,'..','src.html'),'w',encoding='utf-8').write(s);print(len(s))
