WORKS.mawaru=async function(){
 show('zu9','base');const A=SC.zu9.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">天幕の中の地図${t?'　'+t:''}</div>`;
 const Z=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#dcc898"/><path d="M0 44 Q18 34 26 44 T50 40 T100 38" stroke="#5a8aa0" stroke-width="6" fill="none"/><path d="M52 34 a12 10 0 0 1 24 0z" fill="#a8a08c"/><rect x="58" y="28" width="5" height="6" fill="#8a5a34"/><rect x="66" y="27" width="5" height="7" fill="#8a5a34"/><rect x="62.5" y="34" width="3" height="10" fill="#7a5634"/>${i}</svg>`,Y=p=>`<path d="${p}" stroke="#2a4f8a" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
 await wkAsk(D(),'ロンドンを、どうやって手に入れる？','橋は、かたく守られている。冬も近い。兵は病み上がりで、数も多くない。いちばん少ない戦いで、町に門をあけさせるには？',[
  {k:'hasi',n:'全部の兵で、橋を正面から攻める',svg:Z(Y('M64 64 V48')+'<path d="M59 53 L64 46 L69 53" fill="#2a4f8a"/>')},
  {k:'ok',n:'遠回りして川をわたり、町へ入る道をふさいでいく',svg:Z(Y('M58 56 Q34 60 20 50 Q14 38 24 26 Q40 12 66 14')+'<path d="M62 9 L71 14 L63 20z" fill="#2a4f8a"/>')},
  {k:'mati',n:'春になるまで、海べの城で待つ',svg:Z('<rect x="68" y="54" width="9" height="9" fill="#8a6640"/><path d="M66 54 h13 l-6.5 -6z" fill="#6a4a2c"/><circle cx="30" cy="16" r="7" fill="none" stroke="#6a5a3a" stroke-width="2"/><path d="M30 12 v4 h4" stroke="#6a5a3a" stroke-width="1.6" fill="none"/>')}],
  {hasi:'橋は一本だけ。せまい所では、大軍の強みがいかせない。前へ出た兵から、つぎつぎにたおれてしまう。',mati:'待つあいだに、若い王エドガーのもとへ、北から新しい軍が集まってくる。時間は、相手の味方だ。'});
 await wkOk(D(),'ぐるりと、まわる','西へ大きく遠回りして、浅い所で川をわたり、北へ出る。道をおさえれば、ロンドンには、食べ物も、助けの軍も、とどきにくくなる。……ただし、通り道の村は、うばわれ、焼かれていった。','駒を、動かす');
 const PL=['川をさかのぼる','北へ出る','道をふさぐ'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['80キロ上流のウォリングフォード。ここなら、川をわたれる。印が緑の所に来たら、駒を進める。','川の北がわを、東へ。村の人が、丘の上から、だまって見ている。','ロンドンへつづく道に、つぎつぎに駒をおく。町は、しずかに、とりのこされていく。'][i],2.3+i*.35,['進め！','北へ！','おけ！'][i],[['ザブザブザブッ','コトン。','コトン、コトン。'][i],'まだ早い…']);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">「あせるな。はなれすぎると、うしろをおそわれる」。駒を、もとの場所にもどした。もう一度。</p>`);await wait(1000);}else await wait(300);}}
 wkSet(`${D()}<b class="t">まず一人、来た</b><p>ウォリングフォードで、カンタベリー大司教のスティガンドが、いちばん先に頭を下げた。……ロンドンの中で、人びとの心が、ゆれはじめている。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
WORKS.taikan=async function(){
 show('wes','toi');const A=SC.wes.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">ウェストミンスターの教会${t?'　'+t:''}</div>`;
 const Z=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#4a4038"/><path d="M34 70 V32 a16 16 0 0 1 32 0 V70z" fill="#6a5c48"/>${i}</svg>`,B=(x,c)=>`<circle cx="${x}" cy="38" r="5" fill="#e6bc94"/><path d="M${x-5} 35 l5 -10 l5 10z" fill="#f0e8d8"/><path d="M${x-7} 66 q0 -22 7 -22 q7 0 7 22z" fill="${c}"/>`,F=(x,y,t,c)=>`<rect x="${x}" y="${y}" width="30" height="15" rx="4" fill="${c}"/><text x="${x+15}" y="${y+11}" font-size="9" text-anchor="middle" fill="#fff">${t}</text>`;
 await wkAsk(D(),'半分ずつちがう言葉の人に、どうたずねる？','古いならわしでは、冠をのせる前に、集まった人びとに「この人を王とみとめるか」とたずねる。みなが、心から「はい」と答えられるようにするには？',[
  {k:'fr',n:'勝った側の、フランス語だけでたずねる',svg:Z(B(50,'#7a3a6a')+F(56,8,'仏語','#2a4f8a'))},
  {k:'ok',n:'司教がふたりで、フランス語と英語の両方でたずねる',svg:Z(B(34,'#c8a040')+B(66,'#7a3a6a')+F(3,8,'英語','#a8482e')+F(67,8,'仏語','#2a4f8a'))},
  {k:'nasi',n:'たずねるのをやめて、だまって冠をのせる',svg:Z(B(50,'#c8a040')+'<path d="M42 16 l3 -7 l5 5 l5 -5 l3 7z" fill="#f0c84a"/>')}],
  {fr:'イングランドの人びとには、何を聞かれたのか、わからない。みとめたことに、ならないだろう。',nasi:'むかしからのならわしをやぶれば、「力でうばっただけの王」と言われる。ウィリアムは、正しい王だと、みとめられたかった。'});
 await wkOk(D(),'二つの言葉で','ノルマンの司教ジョフロワがフランス語で、大司教エアルドレッドが英語でたずねる。みんなに声をあげて答えてもらうこのやり方は、このあとの戴冠式にも、うけつがれていった。','たずねる');
 const PL=['フランス語で','英語で','冠をのせる'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['「この人を、王とみとめるか」。まず、ノルマンの人びとへ。教会のおくまで、とどくように。','つぎは、イングランドの人びとへ。一人ひとりの顔を見て、ゆっくりと。','冠は、重い。まっすぐ、しずかに、頭の上へ。'][i],2.3+i*.35,['問え！','問え！','のせる'][i],[['「おおーーっ！」','「イェーーア！」','…………コトリ。'][i],'声が小さい…']);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">声が、高い天井にすいこまれて、とどかなかった。もう一度。</p>`);await wait(1000);}else await wait(300);}}
 wkSet(`${D()}<b class="t">王、ウィリアム</b><p>二つの言葉の、大きなさけび声が、教会をゆるがした。その声は、外にまで、ひびいていった。……外にまで。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
