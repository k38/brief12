WORKS.kotoba=async function(){
 show('nok','syok');const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">まざった言葉${t?'　'+t:''}</div>`;
 const T=(a,b)=>`<svg viewBox="0 0 230 74" style="width:100%;max-width:310px;display:block;margin:6px auto"><rect width="230" height="74" rx="3" fill="#ecdfbd"/><path d="M115 6 V68" stroke="#a8905c" stroke-width="1.4"/><text x="57" y="16" font-size="9.5" text-anchor="middle" fill="#7a2a24">${a[0]}</text><text x="172" y="16" font-size="9.5" text-anchor="middle" fill="#2a4a7a">${b[0]}</text>${a.slice(1).map((t,i)=>`<text x="57" y="${34+i*16}" font-size="12.5" text-anchor="middle" fill="#2e241a">${t}</text>`).join('')}${b.slice(1).map((t,i)=>`<text x="172" y="${34+i*16}" font-size="12.5" text-anchor="middle" fill="#2e241a">${t}</text>`).join('')}</svg>`;
 await wkAsk(D('一'),'食卓の「牛」は、どれ？',`牧場にいる牛は、英語で cow。フランス語で牛は bœuf（ブフ）。では、フランス語から来た、「牛肉」の英語は？`,[
  {k:'ok',n:'beef（ビーフ）'},{k:'milk',n:'milk（ミルク）'},{k:'bread',n:'bread（ブレッド）'}],{milk:'milk は「牛の乳」。これは、もとからの英語である。',bread:'bread は「パン」。これも、もとからの英語。bœuf と、音がにているのは？'});
 await wkOk(D(),'ブフ → ビーフ','bœuf が beef に。おなじように、ぶたは pig で、ぶた肉は、フランス語の porc から pork（ポーク）。言葉の中に、海をわたって来た人びとの足あとがある。','つぎの言葉');
 await wkAsk(D('二'),'フランス語から来たのは？',`左と右の、どちらかのなかまは、ウィリアムたちのあとに、フランス語から英語に入った。どちらだろう？${T(['左','house 家','bread パン','mother 母'],['右','castle 城','crown 冠','judge 裁判官'])}`,[
  {k:'hid',n:'左：くらしの言葉'},{k:'ok',n:'右：城や政治の言葉'}],{hid:'家やパンや母は、国を取った人が来る、ずっと前から、毎日使われていた言葉。新しく入ってきたのは、何の言葉だろう？'});
 await wkOk(D(),'城の言葉','力を持つ人が使った言葉は、城や、法や、政治の言葉として、英語に入った。家の中の言葉は、もとのまま、のこった。','もう一つだけ');
 await wkAsk(D('三'),'この説明を、どう思う？','「肉を食べるのはフランス語の貴族、牛を育てるのは英語の農民。だから、すぐに cow と beef に分かれた」。本やインターネットで、よく見かける話だ。この話を広めたのは、1819年に出た小説だった。',[
  {k:'sinji',n:'有名な話だから、まちがいない'},{k:'ok',n:'むかしの文で、使われ方をしらべてみる'},{k:'zenbu',n:'小説が書いたことだから、ぜんぶうそ'}],
  {sinji:'有名なことと、正しいことは、べつである。小説が書かれたのは、ウィリアムから750年もあとだ。',zenbu:'beef がフランス語から来たのは、ほんとうのこと。うたがわしいのは「すぐに分かれた」のほうだ。'});
 await wkOk(D(),'たしかめてみる','むかしの文をしらべた人によると、beef は、生きている牛をさすこともあった。いまのように、はっきり分かれたのは、18〜19世紀ごろだという。きれいにまとまった話ほど、一度、たしかめてみよう。','つぎへ');
 W.classList.remove('on');
};
