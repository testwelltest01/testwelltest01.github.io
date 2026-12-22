// 그림: 전부 이 파일에서 그린다.
// 엽서 그림을 바꾸려면 IMAGES["등급-번호"]="주소". 번호는 도시마다 등급별 장수(8,6,4,2)만큼 밀린다.
// 예: 안개 항구 첫 일반 "0-0", 눈꽃 산맥 첫 일반 "0-8", 눈꽃 산맥 첫 레전드 "3-2"
const IMAGES={};
const INK="#1c2238";
const LOOK=[
 {f:"#e3b25f",b:"#c4452f",y:84,s:"Q78 54 135 84 T248 84"},
 {f:"#e6ebe6",b:"#23679c",y:112,s:"L78 62 L135 112 L192 62 L248 112"},
 {f:"#c4452f",b:"#f2d38a",y:60,s:"C40 185 230 185 248 60"},
 {f:"#2b3a68",b:"#f0b742",y:72,s:"Q50 130 78 92 T135 92 T192 92 T248 72"},
 {f:"#a9c6d6",b:"#fbf4e2",y:92,s:"Q40 48 70 74 Q92 28 128 62 Q160 32 186 70 Q222 50 248 92"},
 {f:"#2f6d69",b:"#d8ecd9",y:70,s:"H66 V114 H112 V74 H158 V118 H204 V70 H248"},
 {f:"#cfc4da",b:"#4d3f72",y:150,s:"C60 28 210 28 248 150"},
 {f:"#7c2744",b:"#f3e7cd",y:110,s:"L74 104 L98 54 L135 122 L172 54 L196 104 L248 110"}];
const o=`stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const MOTIF=[
 b=>`<path d="M96 206H174V258H96Z" fill="#fbf4e2" ${o}/><path d="M96 206L135 236L174 206" fill="${b}" ${o}/>`,
 b=>`<path d="M78 236L198 190L154 274L132 246ZM132 246L198 190" fill="${b}" ${o}/>`,
 b=>`<path d="M135 184L184 232L135 280L86 232Z" fill="${b}" ${o}/><path d="M135 208L160 232L135 256L110 232Z" fill="#c4452f" ${o}/>`,
 b=>`<path d="M120 186H150M120 272H150M135 272V292" ${o}/><path d="M122 190H148Q178 230 148 270H122Q92 230 122 190Z" fill="${b}" ${o}/><path d="M127 192Q112 230 127 268M143 192Q158 230 143 268" fill="none" ${o}/>`,
 b=>`<path d="M84 254Q72 226 100 222Q108 192 138 204Q164 188 176 216Q206 222 192 254Z" fill="${b}" ${o}/>`,
 b=>`<path d="M78 236Q118 186 170 230L200 206V262L170 242Q118 286 78 236Z" fill="${b}" ${o}/><circle cx="108" cy="230" r="5" fill="${INK}"/><path d="M130 212Q144 234 130 258" fill="none" ${o}/>`,
 b=>`<path d="M152 186A48 48 0 1 0 184 262A38 38 0 0 1 152 186Z" fill="${b}" ${o}/><circle cx="118" cy="238" r="6" fill="#cfc4da"/><circle cx="136" cy="258" r="4" fill="#cfc4da"/>`,
 b=>`<path d="M135 180L149 216L188 219L158 244L168 282L135 261L102 282L112 244L82 219L121 216Z" fill="${b}" ${o}/>`];
const seamPath=k=>`M22 ${LOOK[k].y} ${LOOK[k].s}`;
const bodyArt=(k,g)=>{const l=LOOK[k],f=g?"#f2c14b":l.f;return`<path d="M10 ${l.y}L22 ${l.y} ${l.s} L260 ${l.y}V350H10Z" fill="${f}" ${o}/><path d="M12 316H258" stroke="${l.b}" stroke-width="13" stroke-dasharray="17 12"/>${MOTIF[k](l.b)}<path d="M30 148H74M30 160H60" stroke="${INK}" stroke-width="3" opacity="${l.y>130?0:.45}"/>`};
const lidArt=(k,g)=>{const l=LOOK[k];return`<path d="M10 ${l.y}L22 ${l.y} ${l.s} L260 ${l.y}V10H10Z" fill="${g?"#f2c14b":l.f}" ${o}/><path d="M12 22H258" stroke="${INK}" stroke-width="3" stroke-dasharray="3 7" opacity=".6"/>`};
const packArt=(k,g)=>`<svg viewBox="0 0 270 360" aria-hidden="true"><g stroke-width="8">${bodyArt(k,g)}${lidArt(k,g)}</g><path d="${seamPath(k)}" fill="none" stroke="${[3,5,7].includes(k)?"#f3e7cd":INK}" stroke-width="5" stroke-dasharray="10 9"/></svg>`;
const BACK=`<svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="140" fill="#fbf4e2"/><path d="M4 4H96V136H4Z" fill="none" stroke="#c4452f" stroke-width="4" stroke-dasharray="7 4 2 4"/><path d="M50 22V118" stroke="${INK}" stroke-width="1.2"/><path d="M58 70H88M58 82H88M58 94H80M14 40H42M14 52H42M14 64H36" stroke="${INK}" stroke-width="1.2" opacity=".55"/><path d="M68 18H88V44H68Z" fill="#2f6d69" stroke="${INK}" stroke-width="1.6"/><circle cx="64" cy="42" r="11" fill="none" stroke="#c4452f" stroke-width="1.5"/><path d="M55 40H73M55 44H73" stroke="#c4452f" stroke-width="1.2"/></svg>`;
// 도시 풍경: 오려 붙인 색종이처럼 평평하게
const SKYS=[["#8fb7b5","#e9d9a8"],["#8aa3c4","#f3efe6"],["#e29a5a","#f2d38a"],["#2b3a68","#4a3f72"],["#e8b7a0","#f6e6c8"],["#1f5560","#2f7d78"],["#2a2b45","#46466b"],["#30203f","#7c2744"]];
function scene(r,i){
 const n=ser(r,i),j=i%COUNT[r],v=r*8+j*5,x=14+v*17%70,y=15+v*7%22,[a,b]=SKYS[n],w=(d,f,e="")=>`<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" ${e}/>`,dk=n===3||n>4;
 let h="",q=v%3,m=(v*11)%26-13;
 if(n===0)h=w("M0 88Q12 82 25 88T50 88T75 88T100 88V130H0Z","#2f6d69")+w("M0 104Q12 98 25 104T50 104T75 104T100 104V130H0Z","#234f5c")+`<g transform="translate(${m})">${w("M62 88L66 46H78L82 88Z","#fbf4e2")}${w("M65 58H79L80 68H64Z","#c4452f")}${w("M64 46H80L72 34Z","#c4452f")}</g>`+`<g transform="translate(${-m} ${q*5})">${w("M16 100H46L40 110H22Z","#dc9f2e")}${w("M30 98V72L46 96Z","#fbf4e2")}</g>`;
 if(n===1)h=w(`M-6 130L${26+j*3} 48L62 130Z`,"#6d86ab")+w(`M34 130L${70-j*2} 38L112 130Z`,"#46587f")+w(`M${70-j*2} 38L${59-j*2} 64L66 60L72 67L78 60L${84-j*2} 64Z`,"#fff")+w("M0 108Q50 92 100 108V130H0Z","#f8f5ec")+[14+q*8,44,82-q*7].map((t,z)=>w(`M${t} ${92+z*3}L${t-9} ${116+z*2}H${t+9}Z`,"#2f6d69")).join("");
 if(n===2)h=`<g transform="translate(${m})">${w("M34 96V72H66V96ZM34 72Q36 50 50 44Q64 50 66 72Z","#c4452f")}${w("M22 96V60H30V96ZM70 96V60H78V96ZM21 60L26 48L31 60ZM69 60L74 48L79 60Z","#fbf4e2")}${w("M45 96V84Q50 76 55 84V96Z",INK)}</g>`+w("M0 98Q30 78 56 94T100 88V130H0Z","#dc9f2e")+w("M0 116Q36 98 66 112T100 108V130H0Z","#b0682c");
 if(n===3)h=w("M0 66L12 56V130H0ZM88 130V58L100 66V130Z","#1c2238")+[4,37,70].map((t,z)=>w(`M${t} 92H${t+26}V122H${t}Z`,"#7c2744")+w(`M${t-3} 80H${t+29}L${t+27} 93H${t-1}Z`,["#c4452f","#dc9f2e","#2f6d69"][(z+j)%3])+w(`M${t+4} 98H${t+22}V108H${t+4}Z`,"#ffe3a0")).join("")+w("M0 120H100V130H0Z","#1c2238")+`<path d="M0 40Q50 64 100 40" fill="none" stroke="#f3e7cd" stroke-width="1.2"/>`+[16,38,62,84].map((t,z)=>w(`M${t-5} ${50+[0,4,4,0][z]}h10v11h-10z`,["#f0b742","#c4452f"][(z+j)%2])).join("");
 if(n===4)h=w("M-4 112Q-2 94 16 98Q22 82 40 90Q58 76 70 92Q92 84 104 104V130H-4Z","#fbf4e2")+`<g transform="translate(${m} ${-q*4})">${w("M24 84H76V60H24Z","#2f6d69")}${w("M20 60H80L74 50H26Z","#c4452f")}${w("M30 66H42V76H30ZM48 66H60V76H48ZM66 66H72V84H66Z","#ffe3a0")}</g>`+w("M-4 124Q10 104 28 114Q46 100 60 114Q82 102 104 118V130H-4Z","#a9c6d6");
 if(n===5)h=w("M0 118Q30 106 54 116T100 110V130H0Z","#dcc48c")+`<g transform="translate(${m})">${w("M24 114V84A26 26 0 0 1 76 84V114Z","#a8d3c8")}${w("M36 114V88H46V114ZM54 114V78H64V114Z","#fbf4e2")}</g>`+w(`M${70-q*20} 48q10-10 20 0l8-6v12l-8-6q-10 10-20 0z`,"#dc9f2e")+w("M8 118Q2 100 10 88Q18 100 12 118ZM90 114Q84 96 92 82Q100 96 95 114Z","#c4452f")+[20,48,82].map((t,z)=>`<circle cx="${t}" cy="${66-z*14}" r="${2+z}" fill="none" stroke="#d8ecd9" stroke-width="1.4"/>`).join("");
 if(n===6)h=w("M0 98Q50 80 100 98V130H0Z","#cfc4da")+[[22,112,8],[60,106,6],[82,118,9]].map(t=>`<ellipse cx="${t[0]}" cy="${t[1]}" rx="${t[2]}" ry="${t[2]/2.6}" fill="#9d90b0" stroke="${INK}" stroke-width="1.4"/>`).join("")+`<g transform="translate(${m})">${w("M34 94V74L48 62L62 74V92Z","#fbf4e2")}${w("M30 76L48 58L66 76Z","#4d3f72")}${w("M44 92V80H52V92Z","#dc9f2e")}</g>`;
 if(n===7)h=w("M0 100H100V130H0Z",INK)+`<path d="M0 108H100M0 120H100" stroke="#dc9f2e" stroke-width="2"/><path d="M8 104V126M26 104V126M44 104V126M62 104V126M80 104V126" stroke="#8c5a2b" stroke-width="3"/><g transform="translate(${m})">${w("M18 100V72H60V100Z","#c4452f")}${w("M60 100V60H82V100Z","#2f6d69")}${w("M26 72V56H34V72Z","#dc9f2e")}${w("M65 66H77V78H65Z","#ffe3a0")}<circle cx="30" cy="101" r="7" fill="#f3e7cd" stroke="${INK}" stroke-width="2"/><circle cx="70" cy="101" r="7" fill="#f3e7cd" stroke="${INK}" stroke-width="2"/></g>`;
 const st=dk&&n!==5?Array.from({length:6+r*5},(_,t)=>`<circle cx="${(t*37+v*11)%100}" cy="${(t*23+v*5)%48}" r="${t%3?.8:1.5}" fill="#fbf4e2"/>`).join(""):"";
 const orb=n===5?"":n===6?w(`M${x-11} ${y+4}a11 11 0 1 1 22 0a11 11 0 1 1-22 0`,"#5c93b5")+w(`M${x-8} ${y}q6-6 10 0q-2 7-10 0`,"#2f6d69"):w(`M${x-8-r} ${y+4}a${8+r} ${8+r} 0 1 1 ${16+r*2} 0a${8+r} ${8+r} 0 1 1-${16+r*2} 0`,["#fbf4e2","#f0b742","#c4452f","#ffe066"][r]);
 return`<svg viewBox="0 0 100 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="130" fill="${a}"/><path d="M0 60Q50 44 100 60V130H0Z" fill="${b}"/>${st}${orb}${h}</svg>`;
}
// 조각보
const CLOTH=(()=>{const c=["#2f6d69","#d9bd8b","#c4452f","#3f5680","#e9dcbc","#dc9f2e","#7f9d97","#7c2744","#b9a27a"];
 const g=[[0,0,120,90],[120,0,150,56],[270,0,120,120],[120,56,84,104],[204,56,66,64],[0,90,70,120],[70,90,50,70],[70,160,134,74],[204,120,110,92],[314,120,76,150],[0,210,70,124],[70,234,92,100],[162,234,42,60],[204,212,110,82],[162,294,90,126],[0,334,96,86],[96,334,66,86],[252,294,62,60],[314,270,76,84],[252,354,138,66]];
 return g.map(([x,y,w,h],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c[(i*4+Math.floor(i/3))%9]}"/>`).join("")+`<g fill="none" stroke="#f3e7cd" stroke-width="1.6" stroke-dasharray="6 5" opacity=".75">${g.map(([x,y,w,h])=>`<rect x="${x+4}" y="${y+4}" width="${w-8}" height="${h-8}"/>`).join("")}</g><g fill="none" stroke="${INK}" stroke-width="1.4" opacity=".35">${g.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("")}</g>`})();
const BIRD=(x,y,c)=>`<g class="bd" style="transform-box:fill-box"><g transform="translate(${x} ${y})"><path d="M2 24Q6 8 20 12Q22 2 31 3Q38 5 37 12L43 14L37 17Q38 32 22 33Q6 33 2 24Z" fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="31" cy="10" r="2" fill="${INK}"/><path d="M8 23Q16 16 24 23" fill="none" stroke="${INK}" stroke-width="2.2"/></g></g>`;
const FACE=n=>{const c=["#dc9f2e","#2f6d69","#7c2744","#3f5680"][n%4];return`<svg viewBox="0 0 46 46" aria-hidden="true"><path d="M5 44Q7 30 23 30Q39 30 41 44Z" fill="${c}" ${o.replace('"4"','"2.5"')}/><circle cx="23" cy="20" r="12" fill="#f0c9a0" stroke="${INK}" stroke-width="2.5"/><path d="${["M9 17Q12 3 24 5Q36 4 37 17Q24 10 9 17Z","M8 15H38L32 5H14Z","M10 22Q6 4 23 5Q40 4 36 22Q34 12 23 12Q12 12 10 22Z","M12 13Q14 2 23 7Q32 2 34 13Q23 9 12 13Z"][n%4]}" fill="${INK}"/><circle cx="19" cy="21" r="1.7" fill="${INK}"/><circle cx="28" cy="21" r="1.7" fill="${INK}"/><path d="M19 26Q23 29 28 26" fill="none" stroke="${INK}" stroke-width="2"/></svg>`};
const ic=x=>`<svg viewBox="0 0 42 42" aria-hidden="true"><g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" fill="none">${x}</g></svg>`;
const ICON={
 over:ic(`<path d="M5 24L25 15L37 26L17 36Z" fill="#dc9f2e"/><path d="M5 17L25 8L37 19L17 29Z" fill="#fbf4e2"/><path d="M5 17L22 20L25 8"/>`),
 sale:ic(`<path d="M21 6V34M9 12H33M12 36H30"/><path d="M3 24L9 12L15 24Q9 31 3 24Z" fill="#dc9f2e"/><path d="M27 24L33 12L39 24Q33 31 27 24Z" fill="#c4452f"/>`),
 income:ic(`<path d="M5 14H37V37H5Z" fill="#2f6d69"/><path d="M3 14L8 5H34L39 14Z" fill="#c4452f"/><path d="M11 20H31V29H11Z" fill="#fbf4e2"/>`),
 heat:ic(`<path d="M8 25H34L30 38H12Z" fill="#7c2744"/><path d="M21 3Q31 13 28 21Q26 25 21 25Q14 25 14 18Q15 14 18 12Q19 15 21 15Q23 10 21 3Z" fill="#dc9f2e"/>`),
 lv:ic(`<path d="M7 8H35V28H21L13 36V28H7Z" fill="#fbf4e2"/><path d="M21 12L23 16L28 17L24 20L25 25L21 22L17 25L18 20L14 17L19 16Z" fill="#dc9f2e"/>`),
 auto:`<svg viewBox="-2 0 48 38" aria-hidden="true">${BIRD(0,0,"#a9c6d6")}</svg>`,
 count:ic(`<path d="M6 16L21 5L36 16V37H6Z" fill="#c4452f"/><path d="M10 11H32V28H10Z" fill="#fbf4e2"/><path d="M6 17L21 28L36 17V37H6Z" fill="#dc9f2e"/><path d="M15 16H27M21 11V21"/>`),
 sort:ic(`<circle cx="13" cy="13" r="8" fill="#2f6d69"/><circle cx="13" cy="13" r="2.5" fill="#fbf4e2"/><circle cx="29" cy="15" r="6" fill="#dc9f2e"/><path d="M4 28H38V36H4Z" fill="#8c5a2b"/><path d="M12 28V36M21 28V36M30 28V36"/>`),
 foil:ic(`<path d="M9 5H33V37H9Z" fill="#cfe0dc"/><path d="M9 20L24 5M9 31L33 8M15 37L33 19" stroke="#c4452f"/><path d="M9 5H33V37H9Z"/>`),
 luck:ic(`<path d="M21 21Q8 20 11 10Q19 6 21 21Q23 6 31 10Q34 20 21 21Q34 22 31 32Q23 36 21 21Q19 36 11 32Q8 22 21 21Z" fill="#2f6d69"/><path d="M22 23Q25 33 30 38"/>`),
 boost:ic(`<path d="M7 15H29V30Q18 40 7 30Z" fill="#fbf4e2"/><path d="M29 18Q38 17 36 24Q35 29 28 28M13 10Q10 7 13 3M21 10Q18 7 21 3"/><path d="M8 19H28"  stroke="#8c5a2b"/>`),
 inc:ic(`<path d="M8 3V9M34 3V9"/><path d="M4 9H38V28H4Z" fill="#dc9f2e"/><path d="M10 15H32M10 21H25"/>`),
 start:ic(`<path d="M14 13Q4 22 7 32Q21 42 35 32Q38 22 28 13Z" fill="#c4452f"/><path d="M13 5H29L27 13H15Z" fill="#dc9f2e"/><circle cx="21" cy="25" r="5" fill="#f0b742"/>`),
 crew:`<svg viewBox="-2 -4 52 46" aria-hidden="true">${BIRD(6,-3,"#dc9f2e")}${BIRD(-1,6,"#fbf4e2")}</svg>`,
 stack:ic(`<path d="M7 26H35V36H7Z" fill="#c4452f"/><path d="M9 16H33V26H9Z" fill="#fbf4e2"/><path d="M11 6H31V16H11Z" fill="#2f6d69"/>`),
 steady:ic(`<path d="M12 38V24L7 18Q8 13 13 18L15 20V8Q18 4 20 8V17V6Q23 2 25 6V17V9Q28 6 30 9V20Q35 16 35 22L30 38Z" fill="#f0c9a0"/>`),
 knife:ic(`<path d="M22 22L37 5Q38 16 28 27Z" fill="#cfe0dc"/><path d="M22 21L28 27L14 39Q5 36 9 32Z" fill="#8c5a2b"/>`),
 gold:ic(`<path d="M5 12H37V34H5Z" fill="#f2c14b"/><path d="M5 12L21 25L37 12M21 2V6M8 4L10 7M34 4L32 7"/>`),
 tip:ic(`<path d="M8 12H34L31 38H11Z" fill="#a9c6d6"/><path d="M8 12Q21 18 34 12Q21 6 8 12Z" fill="#fbf4e2"/><circle cx="19" cy="29" r="5" fill="#f0b742"/><circle cx="26" cy="26" r="4" fill="#f0b742"/>`),
 train:ic(`<path d="M3 16L21 8L39 16L21 24Z" fill="${INK}"/><path d="M11 20V30Q21 37 31 30V20" fill="#c4452f"/><path d="M36 18V31"/>`),
 book:ic(`<path d="M7 5H31L36 10V37H7Z" fill="#fbf4e2"/><path d="M12 15H29M12 22H29M12 29H22"/><path d="M26 27L29 31L36 22" stroke="#c4452f" stroke-width="3.4"/>`),
 move:ic(`<path d="M3 14H25V31H3Z" fill="#c4452f"/><path d="M25 19H34L39 25V31H25Z" fill="#dc9f2e"/><circle cx="11" cy="32" r="4.5" fill="#fbf4e2"/><circle cx="32" cy="32" r="4.5" fill="#fbf4e2"/>`)};
