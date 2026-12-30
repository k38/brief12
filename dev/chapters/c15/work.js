WORKS.shirabe=async function(){
 show('doom','kiku');const A=SC.doom.api;A.reset();const W=$('#wk');W.classList.add('on');const F=['','',''];const D=t=>`<div class="wkday">村の調べ${t?'　'+t:''}</div>`;
 const form=()=>`<svg viewBox="0 0 220 52" style="width:100%;max-width:300px;display:block;margin:6px auto"><rect width="220" height="52" rx="3" fill="#ecdfbd"/>${[['すきを引く牛',8],['水車',84],['村の値うち',146]].map(([n,x],i)=>`<text x="${x}" y="16" font-size="9.5" fill="#7a2a24">${n}</text><text x="${x}" y="38" font-size="${i===2?9.5:14}" fill="#2e241a">${F[i]||'……'}</text>`).join('')}</svg>`;
 const Z=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#8e9a64"/><rect width="100" height="26" fill="#c8d4d8"/>${i}</svg>`,H=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="5" fill="#e6bc94"/><path d="M${x-7} ${y+22} q0 -17 7 -17 q7 0 7 17z" fill="${c}"/>`;
 await wkAsk(D('一'),'だれに、どうやって聞く？','税が重くなるのは、いやなもの。領主は、土地を少なめに言うかもしれない。ほんとうの数を知るには、どうする？',[
  {k:'ryo',n:'領主に、こっそり聞く',svg:Z(H(38,30,'#8a3a2a')+H(62,30,'#4a5a7a')+'<path d="M46 22 h8" stroke="#3a2a1e" stroke-width="2" stroke-dasharray="2 2"/>')},
  {k:'ok',n:'司祭と村長と村人6人に誓わせ、みんなの前で聞く',svg:Z([14,28,42,56,70,84].map((x,i)=>H(x,38,['#7a6a4a','#5a6a4a','#8a5a3a'][i%3])).join('')+H(36,18,'#2c2830')+H(62,18,'#4a5a7a'))},
  {k:'omo',n:'遠くから見て、だいたいの数を書く',svg:Z(H(20,34,'#4a5a7a')+'<path d="M28 30 L70 34" stroke="#3a2a1e" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M68 44 h16 v-9 h-16z" fill="#d8c49a"/><path d="M65 35 h22 l-11 -9z" fill="#8a6a3a"/>')}],
  {ryo:'領主だけの話では、うそがあっても気づけない。',omo:'畑の持ち主も、二十年前のことも、見ただけではわからない。'});
 await A.go(0,true);
 await wkOk(D(),'みんなの前で','土地の人びとは、領主がだれで、牛が何頭いるか、よく知っている。おおぜいの前で誓って答えれば、うそはつきにくい。しかも、あとから、べつの役人が、もう一度たしかめに来ることもあった。','聞きはじめる');
 await wkAsk(D('二'),'牛は、何頭？',`村長「この村の畑をたがやす、すきは、4組です」。……このころの調べでは、すき1組を、牛8頭と数える。では、牛は何頭？${form()}`,[
  {k:'n12',n:'12頭'},{k:'ok',n:'32頭'},{k:'n4',n:'4頭'}],{n12:'4と8を、たしてしまった。1組に8頭ずつ、それが4組ある。',n4:'4は、すきの組の数。1組を引くのに、牛が8頭いる。'});
 F[0]='32頭';await A.go(1,true);
 await wkAsk(D('三'),'話が、くいちがった！',`領主の家来「水車は、ない」。すると、村人が、みな顔を見合わせた。「川のところに、ひとつ、あります……」。どうする？${form()}`,[
  {k:'nasi',n:'えらい人の言うとおり「なし」と書く'},{k:'ok',n:'川まで行って、たしかめて書く'},{k:'han',n:'間をとって「半分」と書く'}],{nasi:'それでは、わざわざ、おおぜいに聞いた意味がない。',han:'持ち主が二人なら「水車半分」と書くことも、ほんとうにあった。だが、いまは、あるか、ないか、の話だ。'});
 F[1]='1つ';await A.go(2,true);
 await wkAsk(D('四'),'いつの、値うち？',`村の値うち（一年に領主へ入るお金）を、三つの時で聞いた。答えは、下がって、また上がっている。本には、どう書く？<span style="display:flex;gap:6px;margin:8px 0 2px">${[['1066年まで','エドワード王の時','60'],['そのあと','新しい領主がもらった時','20'],['1086年','この調べの年','50']].map(([a,b,c],i)=>`<span style="flex:1;padding:4px 2px;text-align:center;line-height:1.35;border:1px solid #d9a44188;border-radius:6px;font-size:11px"><b style="color:#f2c25a;font-size:13px">${i?'→ ':''}${a}</b><br>${b}<br><b style="font-size:17px">${c}</b>シリング</span>`).join('')}</span>${form()}`,[
  {k:'ima',n:'1086年の「50」だけを書く'},{k:'hei',n:'三つをならして、一つの数にする'},{k:'ok',n:'三つの時を、ならべて書く'}],{ima:'それでは、ふえたのか、へったのか、わからない。',hei:'ならしてしまうと、いちど、がくんと下がったことが、消えてしまう。'});
 F[2]='60→20→50';let ok=false;while(!ok){ok=await wkGauge(D('五'),`羊の皮の紙に、羽ペンで書く。インクは、けずらないと消えない。ゆっくり、まっすぐに。${form()}`,2.6,'書く！',['カリカリカリ……','インクが、ぽたり…']);await A.go(3,ok);if(!ok){wkSet(`${D('五')}<p class="ng">にじんだ字を、小刀でけずって、書きなおした。もう一度。</p>`);await wait(1000);}}
 wkSet(`${D()}<b class="t">一つの村が、書けた</b>${form()}<p>これで、一つ。……のこりは、一万三千あまり。役人たちは荷物をまとめて、つぎの村へ、歩きだした。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
WORKS.yomu=async function(){
 show('doom','kaku');const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">本を読む${t?'　'+t:''}</div>`;
 const G=(L)=>`<svg viewBox="0 0 230 104" style="width:100%;max-width:310px;display:block;margin:6px auto"><rect width="230" height="104" rx="3" fill="#ecdfbd"/>${L.map(([n,a],j)=>{const x=12+j*74;return `<text x="${x+28}" y="14" font-size="10" text-anchor="middle" fill="#7a2a24">${n}</text>`+a.map((v,i)=>`<rect x="${x+i*20}" y="${84-v*.88}" width="15" height="${Math.max(v*.88,.8)}" fill="${['#8a7450','#a86a4a','#4a6a8a'][i]}"/><text x="${x+i*20+7.5}" y="${81-v*.88}" font-size="8" text-anchor="middle" fill="#2e241a">${v}</text><text x="${x+i*20+7.5}" y="95" font-size="7" text-anchor="middle" fill="#5a4a34">${['前','中','今'][i]}</text>`).join('');}).join('')}</svg>`;
 const T=G([['東の村',[40,40,50]],['南の村',[60,20,50]],['北の村',[50,0,4]]]);
 await wkAsk(D('一'),'北の村に、何があった？',`三つの村の値うち（シリング）。前＝エドワード王の時、中＝領主がかわった時、今＝1086年。村の名と数は、れいとして作ったもの。${T}`,[
  {k:'umi',n:'村人が、みな海ぞいへ引っこして、はたらいている'},{k:'ok',n:'1069年の冬、王の軍に焼かれた'},{k:'men',n:'書記が、北の村をきらって、少なく書いた'}],
  {umi:'一つの村なら、そういうこともあるかもしれない。だが、北では、何百もの村が、同じようにへっている。',men:'書記は、同じ質問の答えを、同じ書き方で書いた。へったのは、数字ではなく、村そのものだ。'});
 await wkOk(D(),'数字の記憶','南の村は、軍が通った道の近く。いちど下がって、立ち直った。北の村は、十七年たっても、もどっていない。命令した王の本に、その命令の結果が、書きのこされた。','もう一つ、考える');
 await wkAsk(D('二'),'この本だけでは、わからないことは？','ドゥームズデイ・ブックは、900年いじょう前の国を、村ごとに知ることのできる、めずらしい本だ。それでも、この本からは、わからないことがある。',[
  {k:'ryo',n:'その村の、領主の名前'},{k:'sui',n:'その村に、水車があったか'},{k:'ok',n:'畑をたがやす人の名前と、思い'}],
  {ryo:'領主の名は、いちばん大切なこととして、村ごとに書かれている。',sui:'水車の数は、書かれている。粉をひくお金が、領主に入るからだ。'});
 await wkOk(D(),'名前のない人','「村人、7人。小屋に住む者、5人」。土地をたがやす人は、ほとんど、数だけで書かれている。名前も、くらしの思いも、のこっていない。……書かれていないことに気づくのも、本の読み方の一つである。','つぎへ');
 W.classList.remove('on');
};
