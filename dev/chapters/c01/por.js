/* 子どもの立ち絵：目を大きく低く、肩をせまく、ほおを赤く */
const koF=q=>`<g transform="translate(14 0) scale(.8 1)">${q}</g>`,hoho='<ellipse cx="55" cy="88" rx="5" ry="3" fill="#e89a80" opacity=".5"/><ellipse cx="85" cy="88" rx="5" ry="3" fill="#e89a80" opacity=".5"/>';
const POR={
 wil:svgP(kao('#ecc4a0',24,31)+kusS('#2a4f8a','#1c3560')+kamiS('#8a4a26','bowl')+mayu(-2,3.3,'#6a3418')+me2('#5a6a4a',75,1.1)+hana()+kuti(0)),
 wil_k:svgP(kao('#ecc4a0',24,31)+kusS('#2a4f8a','#1c3560')+mayu(-2,3.3,'#6a3418')+me2('#5a6a4a',76,1.05)+kuti(0)+kabuN()),
 wil_c:svgP(kao('#f6d2b2',25,27)+koF(humei('#2a4f8a','#e8d8b0'))+kamiS('#9a5228','bowl')+mayu(1,2.2,'#7a4020',70)+me2('#5a6a4a',80,1.5)+hoho+hana(84)+kuti(1,94)),
 rollo:svgP(kamiU('#c88a44','long')+kao('#e4b48c',25,31)+humei('#7a3a2a','#8a7a5a')+kamiS('#c88a44')+mayu(-3,3.8,'#8a5a24')+me2('#4a7a9a',75,1)+hana()+siwa+kuti(1)+hige('#c88a44',3)),
 robf:svgP(kao('#eac09a',24,30)+kinu('#2a4f8a')+kamiS('#7a4424','bowl')+mayu(0,3.1,'#5a3018')+me2('#5a6a4a',75,1.05)+hana()+kuti(4)+hige('#7a4424',2)+`<path d="M46 46 Q70 36 94 46 L93 53 Q70 43 47 53Z" fill="#f0c84a" stroke="#a87a20" stroke-width="1.2"/>`),
 herl:svgP(`<path d="M32 150 C26 86 36 32 70 28 C104 32 114 86 108 150Z" fill="#f0e8d8"/>`+kao('#f0caa6',22,29)+humei('#8a5a6a','#f0e8d8')+`<path d="M46 62 C46 42 58 36 70 36 C82 36 94 42 94 62 C86 50 54 50 46 62Z" fill="#8a4a26"/><path d="M40 60 C44 36 58 30 70 30 C82 30 96 36 100 60 C94 44 82 38 70 38 C58 38 46 44 40 60Z" fill="#f0e8d8"/>`+mayu(0,2.4,'#6a3a20')+me2('#5a6a4a',76,1.1)+hana()+kuti(3)),
 osb:svgP(kao('#dcae88',24,31)+humei('#6a4a3a','#d8c49a')+kamiS('#6a5a4a','bowl')+mayu(0,3.2,'#4a3c30')+me(76,.95)+hana()+siwa+kuti(2)+hige('#6a5a4a',3)),
 walt:svgP(kao('#e2b48c',24,30)+humei('#7a6a3e','#d8c49a')+kamiS('#8a4a26','bowl')+mayu(-1,3.2,'#6a3418')+me(75,1.05)+hana()+kuti(0)+hige('#8a4a26',1)),
 guy_c:svgP(kao('#f4d4b4',24.5,27)+koF(humei('#5a7a3a','#e8dcc0'))+kamiS('#d0a256','bowl')+mayu(-.6,2.1,'#9a7434',70)+me2('#4a7a8a',80,1.42)+hoho+hana(84)+kuti(4,94)),
 guy:svgP(kao('#eec8a2',23,30)+kusS('#5a7a3a','#3c5426')+kamiS('#c89a4a','bowl')+mayu(-1,2.8,'#8a6a30')+me2('#4a7a8a',75,1)+hana()+kuti(-1)),
 golet:svgP(kao('#ecbe94',23,28)+humei('#c8a030','#a83a5a')+`<path d="M36 100 C32 50 50 28 70 28 C90 28 108 50 104 100 L96 104 C98 72 90 50 70 50 C50 50 42 72 44 104Z" fill="#a83a5a"/><path d="M52 34 C40 20 26 24 20 40 C30 36 38 40 44 50Z M88 34 C100 20 114 24 120 40 C110 36 102 40 96 50Z" fill="#c8a030"/><circle cx="20" cy="42" r="4.5" fill="#f0d880"/><circle cx="120" cy="42" r="4.5" fill="#f0d880"/>`+mayu(3,2.8,'#5a3a22')+me(76,1.25)+hana(79)+`<ellipse cx="70" cy="97" rx="5" ry="4" fill="#7a2a24"/>`),
 hubert:svgP(kao('#dcae88',24,30)+humei('#7a6a4a','#d8ccb0')+kamiS('#a8a29a','bowl')+mayu(0,3.2,'#8a857c')+me(76,.9)+hana()+siwa+kuti(2)+hige('#a8a29a',3)),
 henri:svgP(kao('#e6ba92',24,31)+kinu('#3a4a8a','#efe6d2')+kamiS('#5a4030','bowl')+mayu(-1,3.4,'#3a2a1e')+me(75,1)+hana()+siwa+kuti(1)+hige('#5a4030',3)+okan(40)),
 henri_k:svgP(kao('#e6ba92',24,31)+kusS('#d8c07a','#3a4a8a')+mayu(-2,3.4,'#3a2a1e')+me(76,1)+kuti(0)+hige('#5a4030',3)+kabuN('nas')+`<path d="M41 56 L39 38 L50 46 L59 34 L70 45 L81 34 L90 46 L101 38 L99 56 Q70 47 41 56Z" fill="#f0c84a" stroke="#a87a20" stroke-width="1.3"/>`),
 fitz:svgP(kao('#e8bc94',24,29.5)+kusS('#7a3a2a','#5a2a20')+kamiS('#3a2a1e','bowl')+mayu(0,3.2,'#2a1c12')+me(75,1.1)+hana()+kuti(3)),
 neel:svgP(kao('#dcac84',25,31)+kusS('#3e3e48','#2a2a34')+kamiS('#2a201a','bowl')+mayu(-3.5,3.9,'#1c1410')+me(75,.95)+hana()+kuti(-3)+hige('#2a201a',3)),
 neel_k:svgP(kao('#dcac84',25,31)+kusS('#3e3e48','#2a2a34')+mayu(-4,3.9,'#1c1410')+me(76,.95)+kuti(-2)+hige('#2a201a',3)+kabuN()),
 renouf:svgP(kao('#e4bc98',23,29)+kusS('#6a4a6a','#4a3048')+kamiS('#7a6a5a','bowl')+mayu(3,2.8,'#5a4c40')+me(76,1.1)+hana()+siwa+kuti(-2)+hige('#7a6a5a',2)),
 hamon:svgP(kao('#dca882',26,31)+kusS('#8a4a2a','#5a3020')+mayu(-4,4,'#3a2014')+me(76,.95)+`<path d="M60 93 q10 7 20 0 q-2 8 -10 8 q-8 0 -10 -8z" fill="#f6f0e4" stroke="#7a2a20" stroke-width="1.6"/>`+hige('#4a2a1a',1)+kabuN()),
 tesson:svgP(kao('#e2b48c',24,30)+kusS('#c87a2a','#8a4e18')+mayu(1.5,3.2,'#4a3422')+me(76,1.05)+kuti(-1)+hige('#6a4a2a',2)+kabuN()),
 nofu:svgP(kao('#d8a880',24,30)+humei('#8a7a5a','#c8b890')+kamiS('#a8a098','bowl')+mayu(-1,3,'#8a8278')+me(77,.85)+hana()+siwa+kuti(3)+hige('#a8a098',2)),
 sikyo:svgP(kao('#e8bc96',23,31)+`<path d="M12 170 C18 130 44 114 70 112 C96 114 122 130 128 170Z" fill="#efe6d4"/><path d="M52 114 L62 170 M88 114 L78 170" stroke="#c8a23a" stroke-width="9"/>`+mayu(0,3,'#8a8278')+me(76,.9)+hana()+siwa+kuti(1)+`<path d="M46 58 C46 36 60 18 70 10 C80 18 94 36 94 58Z" fill="#f4efe2"/><path d="M45 52 Q70 44 95 52 V61 Q70 53 45 61Z M66 14 h8 v36 h-8z" fill="#d8b04a"/>`),
 kerai:svgP(kao('#e6ba92',23,30)+kusS('#5a6a7a')+mayu(-1,3,'#6a4424')+me(76,1)+kuti(-1)+kabuN()),
 noruman:mon_(`<path d="M30 90 C44 112 96 112 110 90 L98 94 H42Z" fill="#8a5a30"/><path d="M110 90 q8 -10 2 -22 q8 0 8 8 M30 90 q-8 -10 -2 -22" stroke="#8a5a30" stroke-width="6" fill="none"/><path d="M68 92 V40 h4 V92" fill="#5a3a22"/><path d="M46 46 H94 V84 Q70 92 46 84Z" fill="#f0e6d0"/><path d="M54 46 V85 M70 46 V88 M86 46 V85" stroke="#b03028" stroke-width="7"/>`,'#2f4a6a','#e8dcb8')
};
