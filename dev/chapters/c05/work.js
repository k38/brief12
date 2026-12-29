WORKS.fune=async function(){
 show('zo','fune');const A=SC.zo.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">船つくりの浜${t?'　'+t:''}</div>`;
 const Z=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#c8b88c"/><rect width="100" height="22" fill="#8ab4c0"/>${i}</svg>`,K='<path d="M12 34 Q18 54 50 55 Q82 54 88 34" stroke="#7a5230" stroke-width="4" fill="none"/>';
 await wkAsk(D(),'船は、どこから作る？','木を切りたおし、板もけずった。ノルマンの船大工は、海の上でしなる、じょうぶな船を、早く作ることができる。どんな順番だろう？',[
  {k:'hone',n:'先に骨を全部立ててから、板をはる',svg:Z(K+[24,36,50,64,76].map(x=>`<path d="M${x} 53 V30" stroke="#8f6338" stroke-width="4"/>`).join(''))},
  {k:'ok',n:'背骨の木に、板を下から重ねてとめていく',svg:Z(K+'<path d="M17 42 Q26 51 50 51.5 Q74 51 83 42" stroke="#b38654" stroke-width="5" fill="none"/><path d="M15 37 Q26 45 50 46 Q74 45 85 37" stroke="#9a6c40" stroke-width="5" fill="none"/>'+[30,42,58,70].map(x=>`<circle cx="${x}" cy="48.5" r="1.3" fill="#3a3430"/>`).join(''))},
  {k:'maru',n:'太い木を1本、くりぬく',svg:Z('<path d="M14 40 H86 Q88 54 74 56 H26 Q12 54 14 40Z" fill="#8f6338"/><path d="M24 40 H76 Q74 49 66 49 H34 Q26 49 24 40Z" fill="#5a3e24"/>')}],
  {hone:'それは、もっとあとの時代の、大きな船の作り方。じょうぶだが、骨を正確に作る手間がかかる。このころの北の海の船は、順番が反対だった。',maru:'小さな舟なら作れる。でも、馬を10頭も乗せられるほど太い木は、どこをさがしても見つからない。'});
 await wkOk(D(),'これだ！','まず、背骨になる長い木を1本おく。そこへ、板のはしを少しずつ重ね、鉄のくぎでとめながら、下から上へはっていく。骨を入れるのは、そのあと。軽くて、波に合わせてしなる船になる。バイキングの先祖から受けついだ作り方だ。','船を作る');
 const PL=['背骨をおく','板を重ねる','骨と帆柱'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['まっすぐな、かしの木を、台の上にのせる。印が緑の所に来たら、下ろす。','板のはしを、下の板に少し重ねる。すきまができないように、鉄のくぎを打つ。','板がはれたら、内がわに骨を入れて、かためる。さいごに、まん中へ帆柱を立てる。'][i],2.3+i*.35,['下ろせ！','打て！','立てろ！'][i],[['ズシンッ！','カンカンカンッ！','そーれっ！'][i],'まだまだ…']);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">「ずれているぞ。これじゃ、水が入る」。大工の親方が、首をふった。もう一度。</p>`);await wait(1000);}else await wait(300);}}
 wkSet(`${D()}<b class="t">1せき、できあがり！</b><p>さあ、これを、あと何百せきも。海べは、朝から晩まで、おのとつちの音でいっぱいになった。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
WORKS.yorufune=async function(){
 show('umi5','naka');const A=SC.umi5.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">9月27日の夜　海の上${t?'　'+t:''}</div>`;
 const F=(x,y,s=1,l=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 0 Q-10 6 0 6 Q10 6 12 0Z" fill="#8f6338"/><path d="M0 0 V-18" stroke="#6a4828" stroke-width="2"/><path d="M-8 -16 H8 L7 -4 H-7Z" fill="#c8b48a"/>${l?'<circle cx="0" cy="-21" r="6" fill="#ffb040" opacity=".5"/><circle cx="0" cy="-21" r="2.6" fill="#ffe08a"/>':''}</g>`,Z=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#16233f"/><rect y="42" width="100" height="28" fill="#1e3a58"/>${i}</svg>`;
 await wkAsk(D(),'暗い海で、はぐれないためには？','日がくれて、船団は海へ出た。何百せきもの船が、まっくらな海をわたる。先頭を行くのは、いちばん速いモラ号である。',[
  {k:'tuna',n:'となりの船と、綱でつなぐ',svg:Z(F(26,48,1.1)+F(74,48,1.1)+'<path d="M39 48 Q50 56 61 48" stroke="#d8c48a" stroke-width="2" fill="none"/>')},
  {k:'ok',n:'帆柱の先に明かりをともし、角笛で合図する',svg:Z(F(28,54,1.5,1)+F(62,42,.8,1)+F(82,46,.8,1)+'<path d="M44 48 q5 4 0 9 M49 45 q8 7 0 15" stroke="#e8dcb8" stroke-width="1.8" fill="none"/>')},
  {k:'jiyu',n:'それぞれ、すきな時に出て、むこうで集まる',svg:Z(F(20,46,.8)+F(52,60,.9)+F(84,44,.7)+'<path d="M28 40 l10 -8 M60 56 l14 -2 M80 36 l-4 -10" stroke="#e8dcb8" stroke-width="2"/>')}],
  {tuna:'波で船がゆれるたびに、引っぱりあって、ぶつかったり、ひっくり返ったりしてしまう。',jiyu:'ばらばらに着けば、少ない人数のまま、敵にかこまれてしまう。いっしょに着くことが、何より大切だ。'});
 await wkOk(D(),'明かりをたよりに！','ウィリアムは、すべての船に明かりをともさせ、モラ号の帆柱には、とくに大きな明かりをかかげた。ほかの船は、その光を追いかける。止まる時、進む時は、角笛で知らせた。','明かりをともす');
 const PL=['明かりをともす','角笛をふく','かじを取る'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['ゆれる帆柱の上で、火をうつす。印が緑の所に来たら、火をつける。','角笛を、長く一つ。うしろの船に「ついてこい」と知らせる。','南の風を、帆のまうしろから受ける。めざすのは、北。船のへさきを、北の星へ向けろ。'][i],2.3+i*.35,['ともせ！','ふけ！','いまだ！'][i],[['ボッ……！','ブオォーーッ','ザザザァッ！'][i],'あぶない…']);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">大きな波が来て、船がかたむいた。しっかりつかまって、もう一度。</p>`);await wait(1000);}else await wait(300);}}
 wkSet(`${D()}<b class="t">明かりの列が、海をわたっていく</b><p>うしろに、たくさんの小さな光がつづいている。南の風にのって、モラ号は、ぐんぐん速さを上げた。……少し、速すぎるくらいに。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
