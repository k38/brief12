WORKS.ryusa=async function(){
 show('suna','ryu');const A=SC.suna.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">モン・サン・ミシェルの海辺${t?'　'+t:''}</div>`;
 const Z=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="26" fill="#c4d4d8"/><rect y="26" width="100" height="44" fill="#c0b394"/>${i}</svg>`,SZ=(x,y)=>`<ellipse cx="${x}" cy="${y+2}" rx="15" ry="5" fill="#8a8272"/><rect x="${x-4}" y="${y-13}" width="8" height="14" fill="#7a8a6a"/><circle cx="${x}" cy="${y-17}" r="4.4" fill="#e6bc94"/><path d="M${x-4} ${y-11} l-7 -8 M${x+4} ${y-11} l7 -8" stroke="#7a8a6a" stroke-width="3"/>`,HT=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-4" y="-14" width="8" height="13" fill="#b07a2a"/><circle cx="0" cy="-18" r="4.4" fill="#e6bc94"/><path d="M-4.4 -19 a4.4 4.4 0 0 1 8.8 0z" fill="#c8a050"/><path d="M-2 -1 v10 M2 -1 v10" stroke="#5a4a34" stroke-width="3"/></g>`;
 await wkAsk(D(),'流砂にしずむ兵を、どう助ける？','二人の兵が、腰まで砂にのまれた。もがくほど、しずんでいく。まわりの砂も、ぶよぶよしている。あなたがハロルドなら、どうする？',[
  {k:'hasi',n:'走っていって、力いっぱい腕を引っぱる',svg:Z(SZ(68,50)+HT(34,50,14)+'<path d="M42 38 L58 34" stroke="#b07a2a" stroke-width="3"/><path d="M16 52 h10 M14 45 h9" stroke="#8a7a5a" stroke-width="2"/>')},
  {k:'ok',n:'盾をしいて、はらばいで近づき、ゆっくり引く',svg:Z(SZ(76,50)+'<path d="M18 54 h42 l-5 6 h-34z" fill="#a83038"/><rect x="24" y="46" width="24" height="7" fill="#b07a2a"/><circle cx="52" cy="47" r="4.4" fill="#e6bc94"/><path d="M50 50 L64 44" stroke="#b07a2a" stroke-width="3"/>')},
  {k:'mati',n:'潮がみちて、体がうくのを待つ',svg:Z('<rect y="40" width="100" height="30" fill="#6c98a8"/><path d="M0 42 q12 -5 25 0 t25 0 t25 0 t25 0" stroke="#e8f0f0" stroke-width="2" fill="none"/><circle cx="62" cy="38" r="4.4" fill="#e6bc94"/><path d="M58 44 l-6 -9 M66 44 l6 -9" stroke="#7a8a6a" stroke-width="3"/>')}],
  {hasi:'立ったまま近づくと、体の重さが足の裏に集まって、自分もしずんでしまう。力まかせに引いても、砂は、足をはなしてくれない。',mati:'この海辺の潮は、たいへん速くみちてくる。動けない二人は、水にのまれてしまうだろう。'});
 await wkOk(D(),'重さを、広げる','盾をしいて、はらばいになれば、体の重さが広い面に分かれて、しずみにくくなる。そして、あわてずに、少しずつ引く。砂に水が入って、足がはなれやすくなるからだ。','盾を持って、近づく');
 const PL=['盾をしく','手をつかむ','引き上げる'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['ハロルドは、二つの盾を砂の上にすべらせた。印が緑の所に来たら、手をはなす。','はらばいになって、そろそろと進む。むこうの手が、のびてきた。','「もがくな。わたしの目を見ろ」。息を合わせて、ゆっくりと引く。'][i],2.3+i*.35,['すべらせろ！','つかめ！','引け！'][i],[['ザザッ！','つかんだ！','ズズズ……ズボッ！'][i],'まだだ…']);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">砂がくずれて、二人が、また少ししずんだ。落ちついて、もう一度。</p>`);await wait(1000);}else await wait(300);}}
 wkSet(`${D()}<b class="t">二人とも、助かった！</b><p>泥だらけのハロルドを、ノルマンの兵たちが、大きな歓声でむかえた。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
