WORKS.ana=async function(){
 show('ana','base');const A=SC.ana.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">エクセターの城壁${t?'　'+t:''}</div>`;
 const Z=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="42" fill="#b8c4cc"/><rect y="42" width="100" height="28" fill="#8a5c46"/><rect y="40" width="100" height="4" fill="#7c8450"/><path d="M22 42 V14 h4 v4 h4 v-4 h4 v4 h4 v-4 h4 V42z" fill="#8f7d76"/><path d="M22 22 h20 M22 30 h20 M22 37 h20 M32 18 v4 M27 22 v8 M37 22 v8 M32 30 v7" stroke="#6e5f5a" stroke-width="1"/>${i}</svg>`;
 await wkAsk(D(),'厚い石の壁を、どうやってくずす？','馬でも、弓でも、びくともしない。だが、どんなに重い壁も、「何かの上」に立っている。いちばん、壁の弱い所をつくには？',[
  {k:'yoji',n:'はしごをかけて、みんなでよじ登る',svg:Z('<path d="M44 42 L58 8 M49 44 L63 10 M47 35 l5 2 M50 28 l5 2 M53 21 l5 2 M56 14 l5 2" stroke="#6a4628" stroke-width="2.4" fill="none"/>')},
  {k:'ok',n:'地面の下に穴をほって、土台の下の土をぬく',svg:Z('<path d="M86 42 L70 58 H22 V48 H64 L74 42z" fill="#2a1c16"/><path d="M28 48 V58 M36 48 V58 M44 48 V58" stroke="#c8a060" stroke-width="2.6"/><path d="M80 40 l8 -7 l8 7z" fill="#6a4628"/>')},
  {k:'tama',n:'門に火をつけて、もえるのを待つ',svg:Z('<path d="M50 42 q-8 -10 2 -20 q0 8 5 9 q3 -6 1 -11 q12 10 5 22z" fill="#ff9a30"/><path d="M53 42 q-3 -6 2 -10 q4 5 3 10z" fill="#ffe070"/>')}],
  {yoji:'上から石と矢がふってくる。古い本にも、この町では、王の軍がたくさんの兵をなくした、とある。',tama:'門のまわりは石の塔。もえるのは、とびらだけだ。町の人は、うらに石をつんで、すぐにふさいでしまう。'});
 await wkOk(D(),'壁の下を、ほる','土台の下をほり、土のかわりに、木の柱でささえておく。さいごに柱をもやせば、壁は、自分の重さでくずれる。イングランドで、この攻め方が記録に出てくるのは、これがはじめてともいわれる。','ほりはじめる');
 const PL=['入口をかくす','土を運び出す','柱でささえる'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['木の屋根の下から、ななめにほり下げる。屋根には、火よけの生皮をかける。','壁の下まで、まっすぐに。かごに入れた土を、人から人へ、そっと手わたす。','いちばん、あぶない所。土をぬいたら、すぐに柱を立てる。……頭の上には、重い壁。'][i],2.3+i*.35,['ほれ！','運べ！','立てろ！'][i],[['ザック、ザック','ずるずる、どさっ','ギシッ……コン！'][i],'土がくずれた…']);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">天井の土が、ばらばらと落ちてきた。いそぎすぎだ。息をととのえて、もう一度。</p>`);await wait(1000);}else await wait(300);}}
 wkSet(`${D()}<b class="t">やり方は、わかった</b><p>これを、町の人にじゃまされながら、二か所でやりとげなければならない。……長い冬の囲みが、はじまる。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
