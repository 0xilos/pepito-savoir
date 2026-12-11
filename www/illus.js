/* Illustrations de Pépito Savoir : une scène dessinée par thème, déclinée pour chaque article.
   ART(theme, couleur, id) renvoie un <svg>. Variations (étoiles, positions, teintes) tirées de l'id. */
(function(){
function hex(h){h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.substr(i,2),16))}
function mix(a,b,t){const x=hex(a),y=hex(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function rng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const W='#ffffff',Y='#ffd166',K='#0b0b14';
function stars(r,n,c,y0,y1){let s='';for(let k=0;k<n;k++){const x=r()*400,y=y0+r()*(y1-y0),z=1+r()*2.5;s+=`<circle cx="${x|0}" cy="${y|0}" r="${z.toFixed(1)}" fill="${c}" opacity="${(.4+r()*.6).toFixed(2)}"/>`}return s}
function sparkle(x,y,s,c){return `<path d="M${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Q${x} ${y} ${x} ${y-s}Z" fill="${c}"/>`}
function blob(cx,cy,R,c,o){return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${c}" opacity="${o||1}"/>`}
function shadow(cx,cy,rx){return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx*.16}" fill="${K}" opacity=".22"/>`}
const S={
esp(c,r){const L=mix(c,W,.45),D=mix(c,K,.45),p=['#ff9f1c','#ff5d8f','#7bdff2','#b9fbc0'][r()*4|0];
 return stars(r,40,W,0,400)+blob(320,70,26,mix(c,W,.25))+blob(312,62,26,mix(c,W,.55),.6)
 +`<g transform="rotate(${-20+r()*14|0} 200 215)"><ellipse cx="200" cy="215" rx="170" ry="40" fill="none" stroke="${L}" stroke-width="14" opacity=".9"/></g>`
 +blob(200,215,110,p)+`<path d="M110 260a110 110 0 0 0 190-90a120 120 0 0 1-190 90z" fill="${K}" opacity=".18"/>`+blob(165,175,26,W,.25)+blob(240,250,16,K,.12)+blob(215,190,10,K,.12)
 +`<g transform="rotate(${-20+r()*14|0} 200 215)"><path d="M30 215a170 40 0 0 0 340 0" fill="none" stroke="${W}" stroke-width="14" opacity=".9"/></g>`+sparkle(70,90,14,Y)+sparkle(340,320,10,W)},
sci(c,r){const L=mix(c,W,.75),liq=['#38ef7d','#ff5d8f','#ffd166','#7bdff2'][r()*4|0];
 let b='';for(let k=0;k<7;k++)b+=blob(170+r()*60,90+r()*120,5+r()*12,W,.5+r()*.4);
 return shadow(200,362,110)+`<path d="M168 60h64v90l78 160a30 30 0 0 1-27 44H117a30 30 0 0 1-27-44l78-160z" fill="${L}" opacity=".95"/>`
 +`<path d="M128 250h144l38 60a30 30 0 0 1-27 44H117a30 30 0 0 1-27-44z" fill="${liq}"/>`+`<path d="M128 250h144l6 10c-50 20-100-10-156 0z" fill="${W}" opacity=".35"/>`
 +`<rect x="156" y="48" width="88" height="18" rx="9" fill="${W}"/>`+`<path d="M182 80v70l-60 120" stroke="${W}" stroke-width="10" fill="none" opacity=".55" stroke-linecap="round"/>`+b
 +`<g opacity=".9" fill="none" stroke="${W}" stroke-width="6"><ellipse cx="330" cy="90" rx="44" ry="16"/><ellipse cx="330" cy="90" rx="44" ry="16" transform="rotate(60 330 90)"/><ellipse cx="330" cy="90" rx="44" ry="16" transform="rotate(-60 330 90)"/></g>`+blob(330,90,8,Y)},
cor(c,r){const L=mix(c,W,.3);
 return blob(200,200,150,W,.08)+shadow(200,350,120)+`<path d="M200 330C120 270 70 225 70 165a65 65 0 0 1 130-25a65 65 0 0 1 130 25c0 60-50 105-130 165z" fill="${L}"/>`
 +`<path d="M200 330C150 290 110 250 100 200c40 60 140 80 220-10c-10 60-60 100-120 140z" fill="${K}" opacity=".15"/>`+`<ellipse cx="125" cy="150" rx="26" ry="16" fill="${W}" opacity=".45" transform="rotate(-35 125 150)"/>`
 +`<polyline points="10,${215+r()*10|0} 120,215 145,215 165,165 190,265 215,190 232,215 390,215" fill="none" stroke="${W}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>`+sparkle(330,90,16,W)+sparkle(70,300,10,Y)},
ani(c,r){const L=mix(c,W,.35),D=mix(c,K,.35),f=r()<.5;
 const fish=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s}${f?'':' '})"><path d="M0 0q30-26 60 0q-30 26-60 0z" fill="${o}"/><path d="M58 0l22-16v32z" fill="${o}"/>${blob(16,-4,4,K)}</g>`;
 let s='';for(let k=0;k<5;k++)s+=fish(20+r()*300,70+r()*90,.5+r()*.5,[Y,'#ff8fab','#7bdff2'][k%3]);
 return s+`<path d="M0 270q50-20 100 0t100 0t100 0t100 0V400H0z" fill="${D}"/>`
 +shadow(200,330,130)+`<path d="M60 250c0-70 70-110 150-110c90 0 140 50 150 100c5 30-20 60-60 60H110c-30 0-50-20-50-50z" fill="${L}"/>`
 +`<path d="M80 270c60 25 180 30 270 0c-5 20-25 30-50 30H110c-15 0-25-12-30-30z" fill="${W}" opacity=".7"/>`+`<path d="M350 230l40-50l-10 70z" fill="${L}"/>`+blob(130,215,10,K)+blob(127,212,3,W)
 +`<path d="M190 140q10-50-20-80" stroke="${W}" stroke-width="6" fill="none" opacity=".7" stroke-linecap="round"/><path d="M200 135q20-40 55-50" stroke="${W}" stroke-width="6" fill="none" opacity=".7" stroke-linecap="round"/>`},
his(c,r){const L=mix(c,Y,.55),D=mix(c,K,.35),sx=80+r()*240;
 return blob(sx,95,50,Y)+blob(sx,95,72,Y,.18)+`<path d="M0 320q100-30 200-10t200 0V400H0z" fill="${D}"/>`
 +`<path d="M60 320L170 150L280 320z" fill="${L}"/><path d="M170 150L280 320H200z" fill="${K}" opacity=".2"/>`
 +`<path d="M230 320L300 205L370 320z" fill="${mix(L,W,.2)}"/><path d="M300 205L370 320H320z" fill="${K}" opacity=".2"/>`
 +`<g stroke="${K}" stroke-opacity=".12" stroke-width="3">${[190,230,270,300].map(y=>`<line x1="${170-(y-150)*.65}" y1="${y}" x2="${170+(y-150)*.65}" y2="${y}"/>`).join('')}</g>`
 +`<path d="M20 330h360" stroke="${W}" stroke-width="4" opacity=".3"/>`+`<g fill="${K}" opacity=".5"><path d="M40 300l8-24l8 24z"/><rect x="46" y="300" width="4" height="22"/></g>`},
tec(c,r){const L=mix(c,W,.85),A=['#38ef7d','#7bdff2','#ff5d8f'][r()*3|0];
 let w='';for(let k=1;k<4;k++)w+=`<path d="M${300-k*0} ${110-k*22}a${k*30} ${k*30} 0 0 1 ${k*44} 0" fill="none" stroke="${W}" stroke-width="8" opacity="${1-k*.22}" stroke-linecap="round" transform="translate(${-k*22} ${k*8})"/>`;
 return shadow(200,360,100)+`<rect x="120" y="50" width="160" height="300" rx="28" fill="${K}"/><rect x="132" y="70" width="136" height="250" rx="12" fill="${mix(c,W,.2)}"/>`
 +`<rect x="150" y="95" width="100" height="70" rx="10" fill="${A}"/><rect x="150" y="180" width="100" height="12" rx="6" fill="${W}" opacity=".8"/><rect x="150" y="200" width="70" height="12" rx="6" fill="${W}" opacity=".55"/>`
 +`<rect x="150" y="235" width="44" height="44" rx="10" fill="${Y}"/><rect x="206" y="235" width="44" height="44" rx="10" fill="${W}" opacity=".7"/>`+blob(200,335,6,mix(c,W,.4))+w
 +`<g transform="translate(40 230)"><rect width="56" height="56" rx="8" fill="${L}"/><rect x="14" y="14" width="28" height="28" rx="4" fill="${c}"/>${[10,24,38].map(v=>`<rect x="${v}" y="-10" width="6" height="10" fill="${L}"/><rect x="${v}" y="56" width="6" height="10" fill="${L}"/>`).join('')}</g>`},
lan(c,r){const ch=['A','é','Ç','ß','ñ','?','!','ü'],a=ch[r()*8|0],b=ch[r()*8|0];
 return `<path d="M60 70h190a30 30 0 0 1 30 30v90a30 30 0 0 1-30 30h-120l-50 40v-40h-20a30 30 0 0 1-30-30v-90a30 30 0 0 1 30-30z" fill="${W}"/>`
 +`<text x="155" y="180" font-family="Figtree,sans-serif" font-weight="900" font-size="84" fill="${c}" text-anchor="middle" textLength="170" lengthAdjust="spacingAndGlyphs">${a}${b}</text>`
 +`<path d="M190 210h150a28 28 0 0 1 28 28v70a28 28 0 0 1-28 28h-10v34l-40-34h-100a28 28 0 0 1-28-28v-70a28 28 0 0 1 28-28z" fill="${Y}"/>`
 +`<g fill="${K}" opacity=".75">${blob(235,273,11,K)}${blob(275,273,11,K)}${blob(315,273,11,K)}</g>`+sparkle(350,90,16,W)+sparkle(60,320,12,Y)},
geo(c,r){const L=mix(c,W,.3),G='#38ef7d',px=160+r()*80,py=150+r()*70;
 return shadow(200,370,120)+blob(200,200,145,L)+`<g fill="${G}" opacity=".9"><path d="M110 120c30-30 80-20 90 10s-20 50-10 80s-40 40-60 10s-50-70-20-100z"/><path d="M230 220c30-10 70 0 80 30s-30 60-60 50s-50-70-20-80z"/><path d="M250 90c20-10 50 0 50 20s-30 20-50 10z"/></g>`
 +`<path d="M90 300a145 145 0 0 0 250-170a160 160 0 0 1-250 170z" fill="${K}" opacity=".18"/>`+`<g fill="none" stroke="${W}" stroke-width="3" opacity=".45"><ellipse cx="200" cy="200" rx="60" ry="145"/><line x1="55" y1="200" x2="345" y2="200"/><ellipse cx="200" cy="200" rx="145" ry="55"/></g>`
 +`<g transform="translate(${px|0} ${py|0})"><path d="M0 0c-22-30-30-44-30-58a30 30 0 0 1 60 0c0 14-8 28-30 58z" fill="#ff2d6f"/>${blob(0,-58,11,W)}</g>`+blob(150,130,22,W,.25)},
psy(c,r){const L=mix(c,W,.35),D=mix(c,K,.3);
 const gear=(x,y,R,col,rot)=>{let t='';for(let k=0;k<8;k++)t+=`<rect x="${-R*.18}" y="${-R*1.25}" width="${R*.36}" height="${R*.4}" rx="3" transform="rotate(${k*45+rot})" fill="${col}"/>`;return `<g transform="translate(${x} ${y})">${t}<circle r="${R}" fill="${col}"/><circle r="${R*.38}" fill="${L}"/></g>`};
 return shadow(200,370,120)+`<path d="M120 360v-50c-40-20-60-60-60-110c0-80 60-140 150-140c80 0 130 60 130 130c0 20-5 35-5 45l25 45c4 8-2 15-10 15h-20v30c0 20-15 30-35 30h-35v5z" fill="${L}"/>`
 +`<path d="M120 360v-50c-40-20-60-60-60-110c0-30 10-60 30-80c-10 90 60 160 160 170v70z" fill="${K}" opacity=".12"/>`
 +gear(180,170,40,Y,r()*45|0)+gear(250,130,24,W,r()*45|0)+gear(240,220,18,mix(c,W,.85),r()*45|0)+sparkle(350,70,14,Y)+sparkle(50,90,10,W)},
mat(c,r){const L=mix(c,W,.35);let g='';for(let x=20;x<400;x+=40)g+=`<line x1="${x}" y1="0" x2="${x}" y2="400"/>`;for(let y=20;y<400;y+=40)g+=`<line x1="0" y1="${y}" x2="400" y2="${y}"/>`;
 const sym=['π','∞','√','Σ','%'][r()*5|0];
 return `<g stroke="${W}" stroke-opacity=".12" stroke-width="2">${g}</g>`+shadow(200,365,130)
 +`<path d="M70 330L170 120L250 330z" fill="${Y}"/><path d="M170 120L250 330H190z" fill="${K}" opacity=".15"/>`+`<rect x="220" y="200" width="120" height="120" rx="14" fill="${L}" transform="rotate(${-8+r()*16|0} 280 260)"/>`
 +blob(300,120,58,W)+`<text x="300" y="148" font-family="Figtree,sans-serif" font-weight="900" font-size="80" fill="${c}" text-anchor="middle">${sym}</text>`+`<path d="M40 100q40-60 80 0t80 0" stroke="${W}" stroke-width="7" fill="none" stroke-linecap="round"/>`},
eco(c,r){const L=mix(c,W,.3);let s='';const coin=(x,y)=>`<ellipse cx="${x}" cy="${y+8}" rx="44" ry="14" fill="#c9971c"/><ellipse cx="${x}" cy="${y}" rx="44" ry="14" fill="${Y}"/><ellipse cx="${x}" cy="${y}" rx="28" ry="8" fill="none" stroke="#c9971c" stroke-width="3"/>`;
 const n1=3+(r()*3|0),n2=5+(r()*3|0);for(let k=0;k<n1;k++)s+=coin(110,330-k*20);for(let k=0;k<n2;k++)s+=coin(215,330-k*20);
 return shadow(200,348,150)+s+`<path d="M60 230L150 170L210 200L330 80" stroke="${W}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M300 70h45v45z" fill="${W}"/>`
 +`<g transform="translate(320 270)"><rect x="-38" y="-50" width="76" height="90" rx="12" fill="${L}"/><text y="15" font-family="Figtree,sans-serif" font-weight="900" font-size="54" fill="${W}" text-anchor="middle">€</text></g>`},
spo(c,r){const L=mix(c,W,.3),D=mix(c,K,.35);
 return `<g fill="none" stroke="${W}" stroke-width="6" opacity=".35"><path d="M-20 360q220-160 440 0"/><path d="M-20 330q220-160 440 0"/></g>`+shadow(150,350,110)
 +`<g transform="translate(150 230)"><rect x="-120" y="-16" width="240" height="32" rx="10" fill="${K}"/>${[-110,-80,80,110].map(x=>`<rect x="${x-12}" y="-55" width="24" height="110" rx="8" fill="${x>0?L:L}"/>`).join('')}<rect x="-122" y="-55" width="10" height="110" rx="4" fill="${W}" opacity=".35"/></g>`
 +`<g transform="translate(300 120)">${blob(0,0,62,W)}${blob(0,0,50,L)}<rect x="-8" y="-84" width="16" height="22" rx="4" fill="${W}"/><line x1="0" y1="0" x2="${(Math.cos(r()*6)*36)|0}" y2="${(Math.sin(r()*6)*36)|0}" stroke="${K}" stroke-width="7" stroke-linecap="round"/>${blob(0,0,7,K)}</g>`+sparkle(60,80,14,Y)},
mon(c,r){const sky=mix(c,W,.15),fa=mix(c,K,.15),fb=mix(c,K,.35),fc=mix(c,K,.55),sx=60+r()*280;
 let t='';for(let k=0;k<6;k++){const x=20+r()*360,h=40+r()*30;t+=`<path d="M${x|0} ${400-h-10}l${h*.35} ${h}h-${h*.7}z" fill="${K}" opacity=".55"/>`}
 return blob(sx,90,34,W,.9)+`<path d="M-10 300L110 140L190 240L260 120L410 300z" fill="${fa}"/><path d="M110 140l30 40l-15 10l-15-20l-15 22l-25-8z" fill="${W}"/><path d="M260 120l36 50l-20 6l-16-18l-14 22l-22-10z" fill="${W}"/>`
 +`<path d="M260 120L410 300H330z" fill="${K}" opacity=".18"/><path d="M-10 330q100-70 200-20t220-20V400H-10z" fill="${fb}"/><path d="M-10 370q140-40 230-10t200-10V400H-10z" fill="${fc}"/>`+t},
arm(c,r){const L=mix(c,W,.35),D=mix(c,K,.3);let topo='';for(let k=0;k<5;k++)topo+=`<ellipse cx="${80+k*6}" cy="${300-k*4}" rx="${150-k*26}" ry="${70-k*12}" fill="none" stroke="${W}" stroke-opacity=".2" stroke-width="3"/>`;
 const a=r()*360|0;
 return topo+shadow(230,360,110)+`<g transform="translate(230 200)">${blob(0,0,120,mix(c,K,.45))}${blob(0,0,108,L)}${blob(0,0,92,mix(c,W,.75))}`
 +`<g font-family="Figtree,sans-serif" font-weight="900" font-size="24" fill="${K}" text-anchor="middle"><text y="-64">N</text><text y="82">S</text><text x="-70" y="9">O</text><text x="70" y="9">E</text></g>`
 +`<g transform="rotate(${a})"><path d="M0-62l14 62h-28z" fill="#e63946"/><path d="M0 62l14-62h-28z" fill="${D}"/></g>${blob(0,0,9,K)}</g>`+sparkle(60,80,14,Y)},
cui(c,r){const L=mix(c,W,.3),D=mix(c,K,.35);let st='';for(let k=0;k<3;k++){const x=150+k*50;st+=`<path d="M${x} 150q-20-30 0-55t0-55" stroke="${W}" stroke-width="9" fill="none" opacity=".6" stroke-linecap="round"/>`}
 return st+shadow(200,355,140)+`<rect x="70" y="190" width="260" height="140" rx="30" fill="${D}"/><rect x="70" y="190" width="260" height="40" rx="14" fill="${K}" opacity=".25"/><rect x="50" y="172" width="300" height="30" rx="15" fill="${L}"/>`
 +`<rect x="20" y="220" width="60" height="18" rx="9" fill="${D}"/><rect x="320" y="220" width="60" height="18" rx="9" fill="${D}"/><rect x="95" y="245" width="18" height="60" rx="9" fill="${W}" opacity=".25"/>`
 +blob(330,90,28,'#ff5d5d')+`<path d="M330 62q8-20 22-22" stroke="#38ef7d" stroke-width="6" fill="none"/>`+blob(70,100,18,Y)},
art(c,r){const L=mix(c,W,.85);const cols=['#ff5d8f','#ffd166','#38ef7d','#7bdff2','#ff9f1c'];let d='';cols.forEach((k,j)=>{const a=-2.4+j*.7;d+=blob(170+Math.cos(a)*70,210+Math.sin(a)*60,17,k)});
 return shadow(180,350,130)+`<path d="M180 90c90 0 150 55 150 120c0 45-35 60-70 50c-25-8-45 5-40 30c6 30-15 50-50 50c-80 0-130-60-130-125s60-125 140-125z" fill="${L}"/>`
 +blob(250,250,20,mix(c,W,.4))+d+`<g transform="rotate(${30+r()*20|0} 300 140)"><rect x="290" y="20" width="20" height="170" rx="8" fill="${K}"/><path d="M290 190h20l-4 40c-2 10-10 10-12 0z" fill="${cols[r()*5|0]}"/></g>`
 +`<g fill="${W}"><circle cx="60" cy="110" r="14"/><rect x="70" y="40" width="7" height="72"/><path d="M77 40q30 10 20 40q0-20-20-22z"/></g>`},
myt(c,r){const L=mix(c,Y,.6);
 const col=x=>`<rect x="${x}" y="150" width="44" height="170" fill="${L}"/>${[8,20,32].map(v=>`<rect x="${x+v}" y="160" width="4" height="150" fill="${K}" opacity=".1"/>`).join('')}`;
 return blob(200,150,140,W,.07)+shadow(200,355,150)+`<path d="M60 140L200 70L340 140z" fill="${L}"/><rect x="50" y="135" width="300" height="20" fill="${mix(L,W,.3)}"/>`
 +col(80)+col(178)+col(276)+`<rect x="60" y="320" width="280" height="22" fill="${mix(L,W,.3)}"/><rect x="40" y="340" width="320" height="18" fill="${L}"/>`
 +`<g fill="#38ef7d" opacity=".9">${[0,1,2,3,4].map(k=>`<ellipse cx="${40+k*8}" cy="${60+k*16}" rx="12" ry="6" transform="rotate(${-40+k*10} ${40+k*8} ${60+k*16})"/>`).join('')}</g>`+sparkle(350,60,14,Y)},
inv(c,r){const L=mix(c,Y,.2);let rays='';for(let k=0;k<9;k++){const a=-Math.PI+k*Math.PI/8;rays+=`<line x1="${200+Math.cos(a)*120|0}" y1="${170+Math.sin(a)*120|0}" x2="${200+Math.cos(a)*150|0}" y2="${170+Math.sin(a)*150|0}" stroke="${Y}" stroke-width="10" stroke-linecap="round"/>`}
 return rays+shadow(200,370,70)+blob(200,170,100,Y,.25)+`<path d="M200 70a95 95 0 0 1 55 172c-12 10-15 22-15 38h-80c0-16-3-28-15-38a95 95 0 0 1 55-172z" fill="${Y}"/>`
 +`<path d="M145 110a80 80 0 0 0 30 140c-50-40-50-100-30-140z" fill="${W}" opacity=".5"/><rect x="160" y="285" width="80" height="22" rx="8" fill="${mix(c,W,.7)}"/><rect x="168" y="310" width="64" height="20" rx="8" fill="${mix(c,W,.5)}"/><rect x="180" y="333" width="40" height="16" rx="8" fill="${K}" opacity=".5"/>`
 +`<path d="M180 280v-60l20 20l20-20v60" stroke="#c9971c" stroke-width="6" fill="none"/>`},
phi(c,r){const L=mix(c,W,.9),D=mix(c,K,.35);
 return blob(300,90,40,W,.12)+blob(330,60,22,W,.18)+shadow(200,350,150)+`<path d="M200 140c-40-25-100-30-150-20v200c50-10 110-5 150 20z" fill="${L}"/><path d="M200 140c40-25 100-30 150-20v200c-50-10-110-5-150 20z" fill="${mix(L,K,.06)}"/>`
 +`<path d="M200 140v200" stroke="${D}" stroke-width="4"/><g stroke="${D}" stroke-width="5" opacity=".35" stroke-linecap="round">${[0,1,2,3,4,5].map(k=>`<line x1="75" y1="${160+k*24}" x2="175" y2="${154+k*24}"/><line x1="225" y1="${154+k*24}" x2="325" y2="${160+k*24}"/>`).join('')}</g>`
 +`<g transform="translate(110 70)">${blob(0,0,28,W,.9)}${blob(-18,-30,12,W,.6)}${blob(30,-38,8,W,.4)}<text y="12" font-family="Figtree,sans-serif" font-weight="900" font-size="34" fill="${c}" text-anchor="middle">?</text></g>`},
jeu(c,r){const L=mix(c,W,.35),D=mix(c,K,.4);let px='';const pc=['#ff5d8f','#ffd166','#38ef7d','#7bdff2'];for(let k=0;k<14;k++)px+=`<rect x="${(r()*10|0)*40}" y="${(r()*3|0)*40}" width="36" height="36" fill="${pc[k%4]}" opacity="${(.3+r()*.5).toFixed(2)}"/>`;
 return px+shadow(200,355,150)+`<path d="M110 180h180c50 0 80 50 90 110c6 40-30 60-60 30l-40-40H140l-40 40c-30 30-66 10-60-30c10-60 40-110 90-110z" fill="${D}"/>`
 +`<path d="M110 180h180c30 0 50 15 65 40c-80-15-230-15-300 0c15-25 35-40 55-40z" fill="${W}" opacity=".15"/>`
 +`<g fill="${W}"><rect x="112" y="225" width="20" height="56" rx="4"/><rect x="94" y="243" width="56" height="20" rx="4"/></g>`
 +blob(270,235,13,'#ff5d8f')+blob(300,260,13,'#38ef7d')+blob(240,260,13,'#7bdff2')+blob(270,285,13,Y)},
cli(c,r){const L=mix(c,W,.3),t=.3+r()*.5;
 return shadow(170,365,110)+blob(170,200,135,'#3a86ff')+`<g fill="#38ef7d"><path d="M80 130c30-40 90-30 100 10s-20 60-10 90s-50 40-70 10s-50-70-20-110z"/><path d="M200 230c30-10 80 0 90 30s-40 60-70 50s-50-70-20-80z"/></g>`
 +`<path d="M60 280a135 135 0 0 0 230-150a150 150 0 0 1-230 150z" fill="${K}" opacity=".18"/>`
 +`<g transform="translate(330 120)"><rect x="-16" y="-70" width="32" height="150" rx="16" fill="${W}"/>${blob(0,90,30,W)}${blob(0,90,20,'#e63946')}<rect x="-7" y="${-60+120*(1-t)|0}" width="14" height="${150-(-60+120*(1-t))|0}" rx="7" fill="#e63946"/></g>`+sparkle(60,60,14,Y)},
res(c,r){const L=mix(c,W,.85);const N=[[200,90],[90,200],[310,200],[140,320],[260,320]];const off=r()*1.2;
 const P=N.map(([x,y],k)=>[x+Math.cos(off+k)*12|0,y+Math.sin(off+k*2)*12|0]);let l='';[[0,1],[0,2],[1,3],[2,4],[3,4],[1,2]].forEach(([a,b])=>{l+=`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${W}" stroke-width="6" opacity=".55"/>`});
 let n='';P.forEach(([x,y],k)=>{n+=k===0?`<g transform="translate(${x} ${y})"><rect x="-56" y="-26" width="112" height="52" rx="12" fill="${K}"/>${[0,1,2,3].map(j=>blob(-32+j*20,8,5,j<2+(k%2)?'#38ef7d':Y)).join('')}<rect x="-40" y="-60" width="6" height="34" fill="${K}"/><rect x="34" y="-60" width="6" height="34" fill="${K}"/></g>`
 :`<g transform="translate(${x} ${y})">${blob(0,0,34,L)}<rect x="-16" y="-14" width="32" height="22" rx="4" fill="${c}"/><rect x="-6" y="10" width="12" height="8" fill="${c}"/></g>`});
 return l+n+`<circle cx="${(P[1][0]+P[3][0])/2|0}" cy="${(P[1][1]+P[3][1])/2|0}" r="9" fill="${Y}"/><circle cx="${(P[0][0]+P[2][0])/2|0}" cy="${(P[0][1]+P[2][1])/2|0}" r="9" fill="${Y}"/>`},
cyb(c,r){const L=mix(c,W,.25);let bin='';for(let k=0;k<18;k++)bin+=`<text x="${(r()*380)|0}" y="${(20+r()*370)|0}" font-family="monospace" font-size="${16+r()*14|0}" fill="${W}" opacity="${(.12+r()*.25).toFixed(2)}">${r()<.5?'0':'1'}</text>`;
 return bin+shadow(200,365,100)+`<path d="M200 50l130 45v90c0 90-60 145-130 170c-70-25-130-80-130-170V95z" fill="${L}"/><path d="M200 50v305c70-25 130-80 130-170V95z" fill="${K}" opacity=".15"/>`
 +`<rect x="150" y="185" width="100" height="85" rx="14" fill="${W}"/><path d="M168 185v-25a32 32 0 0 1 64 0v25" stroke="${W}" stroke-width="14" fill="none"/>`+blob(200,220,11,c)+`<rect x="195" y="222" width="10" height="28" rx="4" fill="${c}"/>`},
sys(c,r){const L=mix(c,W,.15);let u='';for(let k=0;k<5;k++){const y=70+k*55;u+=`<rect x="110" y="${y}" width="180" height="46" rx="8" fill="${k%2?mix(c,K,.55):mix(c,K,.45)}"/>`+[0,1,2].map(j=>blob(135+j*18,y+23,5,r()<.75?'#38ef7d':Y)).join('')+`<g fill="${W}" opacity=".25">${[0,1,2,3,4].map(j=>`<rect x="${205+j*14}" y="${y+12}" width="7" height="22" rx="2"/>`).join('')}</g>`}
 return blob(200,200,170,W,.06)+shadow(200,360,120)+`<rect x="96" y="56" width="208" height="296" rx="16" fill="${K}"/>`+u+`<rect x="96" y="56" width="16" height="296" rx="8" fill="${W}" opacity=".12"/>`+sparkle(340,80,14,Y)+sparkle(60,320,10,W)},
lin(c,r){const cmd=['ls -la','chmod 755','sudo !!','grep -r','systemctl','ssh root@'][r()*6|0];
 return shadow(200,360,150)+`<rect x="40" y="70" width="320" height="230" rx="16" fill="${K}"/><rect x="40" y="70" width="320" height="34" rx="16" fill="${mix(c,K,.5)}"/><rect x="40" y="90" width="320" height="14" fill="${mix(c,K,.5)}"/>`
 +blob(64,87,7,'#ff5f57')+blob(86,87,7,'#febc2e')+blob(108,87,7,'#28c840')
 +`<g font-family="monospace" font-weight="700" font-size="24"><text x="62" y="150" fill="#38ef7d">$ <tspan fill="${W}">${cmd}</tspan></text><text x="62" y="190" fill="${W}" opacity=".5">drwxr-xr-x root</text><text x="62" y="230" fill="#38ef7d">$ <tspan fill="${W}">█</tspan></text></g>`
 +`<g transform="translate(310 300)">${shadow(0,46,40)}<ellipse cx="0" cy="0" rx="40" ry="48" fill="${K}"/><ellipse cx="0" cy="10" rx="28" ry="36" fill="${W}"/>${blob(-12,-22,7,W)}${blob(12,-22,7,W)}${blob(-12,-21,3,K)}${blob(12,-21,3,K)}<path d="M-10-8h20l-10 12z" fill="${Y}"/><ellipse cx="-16" cy="46" rx="14" ry="6" fill="${Y}"/><ellipse cx="16" cy="46" rx="14" ry="6" fill="${Y}"/></g>`},
vir(c,r){const L=mix(c,W,.9);const box=(x,y,col)=>`<g transform="translate(${x} ${y})"><path d="M0 0l40-20l40 20l-40 20z" fill="${mix(col,W,.3)}"/><path d="M0 0v40l40 20v-40z" fill="${col}"/><path d="M80 0v40l-40 20v-40z" fill="${mix(col,K,.25)}"/></g>`;
 const cs=['#7bdff2','#ffd166','#ff5d8f','#38ef7d'];
 return shadow(200,360,140)+`<path d="M110 220a60 60 0 0 1 10-118a80 80 0 0 1 150-10a62 62 0 0 1 20 128z" fill="${L}"/><path d="M110 220a60 60 0 0 1-30-40c40 30 180 30 240-10a62 62 0 0 1-30 50z" fill="${K}" opacity=".08"/>`
 +box(120,250,cs[r()*4|0])+box(200,250,cs[r()*4|0])+box(160,290,cs[r()*4|0])+box(160,210,cs[r()*4|0])
 +`<g stroke="${W}" stroke-width="5" stroke-dasharray="4 10" stroke-linecap="round" opacity=".7"><line x1="200" y1="225" x2="200" y2="205"/></g>`},
dro(c,r){const L=mix(c,W,.85),G='#c9971c',t=(r()-.5)*14;
 return shadow(200,365,120)+`<rect x="192" y="80" width="16" height="250" rx="6" fill="${Y}"/><rect x="130" y="325" width="140" height="22" rx="10" fill="${Y}"/>`
 +`<g transform="rotate(${t.toFixed(1)} 200 100)"><rect x="70" y="92" width="260" height="14" rx="7" fill="${Y}"/>`
 +`<line x1="90" y1="106" x2="60" y2="210" stroke="${W}" stroke-width="3"/><line x1="90" y1="106" x2="120" y2="210" stroke="${W}" stroke-width="3"/><path d="M45 210h90a45 30 0 0 1-90 0z" fill="${G}"/>`
 +`<line x1="310" y1="106" x2="280" y2="210" stroke="${W}" stroke-width="3"/><line x1="310" y1="106" x2="340" y2="210" stroke="${W}" stroke-width="3"/><path d="M265 210h90a45 30 0 0 1-90 0z" fill="${G}"/></g>`+blob(200,78,16,Y)
 +`<g transform="translate(300 250) rotate(8)"><rect width="76" height="96" rx="8" fill="${L}"/>${[0,1,2,3].map(k=>`<rect x="12" y="${16+k*16}" width="${52-k*6}" height="6" rx="3" fill="${c}" opacity=".6"/>`).join('')}</g>`}
};
window.ART=function(cat,col,id){const r=rng((id+1)*2654435761>>>0);r();const f=S[cat]||S.sci;
 return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${f(col,r)}</svg>`};
})();
