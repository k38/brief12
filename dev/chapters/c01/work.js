/* 絵：夜の村を上から見た図 */
const YO2D=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#3c4a48"/><circle cx="88" cy="11" r="6" fill="#f4ecc8"/>${i}</svg>`;
const IE2D=(x,y,s=1,c='#b8a070',l=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="-6" width="18" height="11" fill="#d8c8a4"/><path d="M-12 -5 L0 -15 L12 -5Z" fill="${c}"/><rect x="-3" y="-2" width="5" height="7" fill="${l?'#ffc860':'#4a3222'}"/></g>`;
const HI2D=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-1" y="0" width="2" height="10" fill="#7a5a38"/><path d="M-3.4 1 Q-3 -5 0 -9 Q3 -5 3.4 1Z" fill="#ff9a3a"/><path d="M-1.6 1 Q-1 -3 0 -5 Q1 -3 1.6 1Z" fill="#ffe08a"/></g>`;
WORKS.kakure=async function(){
 const A0=getScene('yoru').api;if(A0)A0.reset();show('yoru','base');const A=SC.yoru.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">夜の村${t?'　'+t:''}</div>`;
 await wkAsk(D(),'どこへ、にげる？','館の外にも、敵の仲間が見はっている。朝まで、見つからない所へ行かなければならない。あなたがゴーティエなら、幼い公をどこへつれていく？',[
  {k:'siro',n:'馬で大きな道を走り、となりの領主の城へ行く',svg:YO2D('<path d="M8 70 Q40 44 92 40" stroke="#a89468" stroke-width="9" fill="none"/>'+`<g transform="translate(76 30)"><rect x="-12" y="-9" width="24" height="16" fill="#b8b0a0"/><path d="M-12 -9 v-4 h5 v4 M-3 -9 v-4 h6 v4 M7 -9 v-4 h5 v4" fill="#b8b0a0"/><rect x="-3" y="-1" width="6" height="8" fill="#4a3222"/></g>`+HI2D(52,30)+KB2D(26,54,0,'#7a6a3e'))},
  {k:'ok',n:'歩いて、村の農家にたのみ、かくしてもらう',svg:YO2D(IE2D(26,34,1.1,'#a08850')+IE2D(52,26,.9,'#8a7a54')+IE2D(74,48,1.35,'#b09858',1)+'<path d="M12 66 Q36 58 58 56" stroke="#e8dcb8" stroke-width="2" stroke-dasharray="3 4" fill="none"/>')},
  {k:'tou',n:'館の高い塔にのぼって、戸をしめる',svg:YO2D('<rect x="38" y="18" width="22" height="46" fill="#b0a68e"/><path d="M34 19 L49 6 L64 19Z" fill="#6e5c48"/><rect x="46" y="28" width="6" height="9" fill="#ffc860"/><rect x="45" y="52" width="8" height="12" fill="#4a3222"/>'+HI2D(24,46)+HI2D(74,46))}],
  {siro:'ひづめの音は、夜の道に大きくひびく。それに、その領主が味方かどうか、だれにもわからない。',tou:'塔の上は、出口が一つしかない。下で待たれたら、もう、どこへもにげられない。'},'あぶない！');
 await wkOk(D(),'そうだ！','まさか、公がまずしい農家にいるとは、だれも思わない。母エルレーヴァの家族は、町や村の人たちと近い所でくらしてきた。だから、たのめる家を知っていた。','そっと出る');
 const PL=['犬','見はりの火','さいごの道'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['村の犬がいる。こちらを見ていないとき（印が緑の所）に、通りぬけよう。','たいまつを持った見はりがいる。むこうを向いたら、いっきに走る。','奥の家の戸のすきまに、明かりが見える。あと少し。足音をたてるな。'][i],2.2+i*.35,['そっと！','いまだ！','しずかに！'][i],[['しーっ…','タタタッ','…着いた！'][i],'ガサッ！']);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">音をたててしまった！ 物かげで息を止めて……もう一度。</p>`);await wait(1000);}else await wait(300);}}
 wkSet(`${D()}<b class="t">農家の戸が、そっと開いた</b><p>ゴーティエが小さな声で名まえを言うと、中の人は、何も聞かずに、二人を入れてくれた。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
