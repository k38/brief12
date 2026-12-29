WORKS.numa=async function(){
 show('num','base');const A=SC.num.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">イーリーの沼${t?'　'+t:''}</div>`;
 const Z=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="34" fill="#b8c8c8"/><rect y="34" width="100" height="16" fill="#56665a"/><rect y="50" width="100" height="20" fill="#3a3428"/><path d="M0 34 h16 v36 h-16z" fill="#84885a"/><path d="M84 34 h16 v36 h-16z" fill="#7c8456"/><path d="M88 34 v-10 h7 v10z" fill="#bcb39c"/>${i}</svg>`;
 await wkAsk(D(),'底のない泥の上に、どうやって道をつくる？','さおをさしても、底にとどかない。重い物は、どんどん、しずんでいく。どうすれば、人が歩ける道になる？',[
  {k:'isi',n:'大きな石を、つぎつぎに投げこむ',svg:Z('<circle cx="34" cy="60" r="6" fill="#a49c8a"/><circle cx="50" cy="64" r="6" fill="#8a8272"/><circle cx="64" cy="58" r="6" fill="#b0a890"/><path d="M34 40 v10 M50 42 v12 M64 38 v10" stroke="#e8e0c8" stroke-width="1.6" stroke-dasharray="3 3"/>')},
  {k:'ok',n:'枝の束をしいて、その上に丸太と土をのせる',svg:Z('<path d="M16 47 h68 M16 50 h68 M16 53 h68" stroke="#8a6c40" stroke-width="2.4" stroke-dasharray="7 2"/><path d="M16 43 h68" stroke="#a07c50" stroke-width="4"/><path d="M16 39 h68" stroke="#6e5c40" stroke-width="3"/>')},
  {k:'oyo',n:'よろいのまま、泳いでわたる',svg:Z('<circle cx="50" cy="42" r="6" fill="#aab2ba"/><path d="M38 48 q12 -5 24 0" stroke="#737a81" stroke-width="5" fill="none"/><path d="M50 52 v10 m-4 -4 l4 5 l4 -5" stroke="#e8e0c8" stroke-width="2" fill="none"/>')}],
  {isi:'石は重い。やわらかい泥に、すっぽりと飲みこまれて、いくら投げても、頭が出てこない。',oyo:'よろいは、10キロよりずっと重い。足は泥に取られ、体は、水草にからまってしまう。'});
 await wkOk(D(),'重さを、広げる','たくさんの枝を束ねてしくと、重さが広い面に広がって、しずみにくくなる。雪の上を歩く「かんじき」と同じ考え方だ。このやり方は「そだ」とよばれ、日本の川や海の工事でも、むかしから使われている。','つくりはじめる');
 const PL=['枝の束をしく','丸太をわたす','土と板をのせる'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['ヤナギの枝を束ねて、泥の上へ。すきまなく、たがいちがいに。','束の上に、長い丸太をならべる。とびとびにならないように、つないでいく。','丸太の上に土をかけ、板をならべる。これで、人の足なら、しずまない。'][i],2.3+i*.35,['しけ！','わたせ！','のせろ！'][i],[['バサッ、バサッ','ゴロン……ドン。','ザザッ、トントン'][i],'ずぶずぶ…'],);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">かたよって置いたので、はしから泥にしずんでしまった。もう一度、ひらたく広げよう。</p>`);await wait(1000);}else await wait(300);}}
 wkSet(`${D()}<b class="t">道が、のびていく</b><p>一人なら、歩ける。二人でも、歩ける。……だが、何百人もの兵が、よろいを着て、いちどに乗ったら？</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
