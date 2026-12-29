WORKS.tuti=async function(){
 show('hes','tuti');const A=SC.hes.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">ヘースティングズの丘${t?'　'+t:''}</div>`;
 const Z=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#b8d0dc"/><rect y="56" width="100" height="14" fill="#8d965c"/>${i}</svg>`,T=(y=0)=>`<path d="M41 ${28+y} h18 v-18 h-18z" fill="#8a6640"/><path d="M39 ${11+y} h22 v-4 h-22z" fill="#6a4a2c"/><path d="M47 ${10+y} v18 M53 ${10+y} v18" stroke="#5e4329" stroke-width="1.2"/>`;
 await wkAsk(D(),'くずれない土の山は、どう作る？','高さは、家の屋根より高く。上に、重い木の塔をのせる。雨がふっても、くずれては困る。どうやって、もり上げよう？',[
  {k:'suna',n:'浜のかわいた砂を、いっきに高くもる',svg:Z('<path d="M8 56 Q36 44 50 26 Q64 44 92 56Z" fill="#dccb98"/><path d="M30 50 l-8 5 M70 50 l8 5" stroke="#b8a470" stroke-width="2"/>')},
  {k:'ok',n:'まわりをほり、出た土をうすく重ねて、ふみかためる',svg:Z('<path d="M20 56 L24 49 H76 L80 56Z" fill="#7a6242"/><path d="M24 49 L28 42 H72 L76 49Z" fill="#a08a5e"/><path d="M28 42 L32 35 H68 L72 42Z" fill="#6e5838"/><path d="M32 35 L36 28 H64 L68 35Z" fill="#94804f"/><path d="M4 56 h13 l-3 8 h-7z M83 56 h13 l-3 8 h-7z" fill="#4e4228"/>'+T())},
  {k:'isi',n:'大きな石を運んできて、つみ上げる',svg:Z('<g fill="#a49c8a" stroke="#6e685a"><rect x="26" y="44" width="16" height="12"/><rect x="42" y="44" width="16" height="12"/><rect x="58" y="44" width="16" height="12"/><rect x="34" y="32" width="16" height="12"/><rect x="50" y="32" width="16" height="12"/></g>')}],
  {suna:'かわいた砂は、さらさらとくずれて、急な山にはならない。重い塔をのせたら、しずんでしまう。',isi:'じょうぶだけれど、石を切って運ぶだけで、何か月もかかる。ハロルドは、それまで待ってはくれない。'});
 await wkOk(D(),'重ねて、ふむ！','まわりをほれば、敵をふせぐ「ほり」ができ、出た土は、そのまま山になる。ちがう土を、うすく重ねて、そのたびに足や道具でふみかためると、中のすきまがへって、かたくしまる。刺しゅうの山が、しまもようなのは、この重なりをあらわしたのかもしれない。','土をほる');
 const PL=['ほりをほる','ふみかためる','塔の骨組み'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['丸く、ほりをほって、土を内がわへ投げ上げる。印が緑の所に来たら、投げる。','土をまいたら、みんなで足なみをそろえて、いっせいにふむ。','切りそろえてきた柱を引き上げて、骨組みを立てる。力を合わせて、綱を引く。'][i],2.3+i*.35,['投げろ！','ふめ！','引け！'][i],[['ザクッ、ドサッ！','ドン！ ドン！','ゴトンッ！'][i],'もう一回…']);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">土が、ばらばらとくずれ落ちた。「息が合っていないぞ！」。もう一度。</p>`);await wait(1000);}else await wait(300);}}
 wkSet(`${D()}<b class="t">高い所から、海が見える</b><p>土の山と、塔の骨組みができた。だが、塔の壁も、ふもとのさくも、まだこれから。工事は、夜も昼もつづく。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
