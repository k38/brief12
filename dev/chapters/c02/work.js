WORKS.toride4=async function(){
 show('dom','tori');const A=SC.dom.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">ドンフロン${t?'　'+t:''}</div>`;
 const YK=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#a8aa92"/><path d="M0 60 Q30 54 50 58 T100 54" stroke="#6a8c98" stroke-width="5" fill="none"/>${i}</svg>`,IW=`<path d="M28 44 L36 20 L46 14 L58 15 L68 22 L74 44Z" fill="#8a8474"/><path d="M36 20 L46 14 L58 15 L68 22" stroke="#eef2f2" stroke-width="2.4" fill="none"/><rect x="45" y="2" width="13" height="13" fill="#cabfa6"/><path d="M43 3 L51.5 -5 L60 3Z" fill="#6e5c48"/>`,TD=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-9 7 Q0 -3 9 7Z" fill="#7d8a55"/><rect x="-4" y="-9" width="8" height="10" fill="#7a5a38"/><path d="M-5 -9 h2.4 v-2.6 h1.6 v2.6 h2 v-2.6 h1.6 v2.6 h2.4z" fill="#7a5a38"/></g>`;
 await wkAsk(D(),'高い岩の上の城を、どう攻める？','坂は二つだけ。城には、食べ物がたくわえてある。冬は、始まったばかり。あなたがウィリアムなら、どうする？',[
  {k:'hasi',n:'はしごを持って、全員で、いっきに岩をのぼる',svg:YK(IW+'<path d="M30 46 L42 18 M35 48 L47 20 M32 41 h5 M34.4 35.6 h5 M36.8 30 h5 M39 24.6 h5" stroke="#5a3e26" stroke-width="2"/><circle cx="33" cy="38" r="3" fill="#2a4f8a"/><circle cx="38" cy="27" r="3" fill="#2a4f8a"/>')},
  {k:'ok',n:'まわりに木のとりでをきずいて、道をふさぐ',svg:YK(IW+TD(14,38)+TD(88,38)+TD(24,62)+TD(78,62))},
  {k:'kae',n:'冬がすぎるまで、いったん国へ帰る',svg:YK(IW+'<path d="M56 60 Q36 68 12 58" stroke="#2a4f8a" stroke-width="3.4" fill="none"/><path d="M16 52 L8 57 L16 64" stroke="#2a4f8a" stroke-width="3.4" fill="none"/>')}],
  {hasi:'坂の上から、石と矢がふってくる。じっさい、ウィリアムも、はじめはいきなり攻めて、うまくいかなかったらしい。',kae:'帰っているあいだに、城には、食べ物と兵がどんどん運びこまれるだろう。春には、もっと強い城になっている。'});
 await wkOk(D(),'これだ！','食べ物も、助けの兵も、道を通らなければ入れない。道をぜんぶふさいでしまえば、城は、だんだん弱っていく。ウィリアムは、4つのとりでを作らせたと伝えられる。','とりでを作る');
 const PL=['土をもる','さくを立てる','やぐらを組む'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['1つめは、できた。2つめは、東の坂の下。こおった土をほって、山にもる。印が緑の所に来たら、おそう。','3つめは、川のむこう。先をとがらせた丸太を、すきまなくならべて打ちこむ。','さいごは、森の道の出口。城を見はるやぐらを、いちばん高く組み上げる。'][i],2.3+i*.35,['ほれ！','打て！','上げろ！'][i],[['ザクッ！','ドンッ！','よいしょっ！'][i],'まだまだ…']);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">手がかじかんで、力が入らない。火にあたって、もう一度。</p>`);await wait(1000);}else await wait(300);}}
 wkSet(`${D()}<b class="t">4つのとりでが、城をかこんだ</b><p>もう、麦ひとふくろも、城には入れない。あとは、待つだけ。……だが、待っているのは、こちらだけではなかった。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
