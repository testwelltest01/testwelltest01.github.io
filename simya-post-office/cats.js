// 고양이 정하기. 게임을 시작할 때 이 기기만의 씨앗(seed)으로 160마리가 정해지고 저장된다.
// 외부 접속이 되는 곳(직접 올린 웹사이트)에서는 무료 API인 CATAAS(cataas.com)의 사진을 쓰고,
// 막혀 있거나 사진이 안 뜨면 아래에서 그린 고양이가 그대로 보인다.
const CATAPI="https://cataas.com";
const KEYS=[];for(let r=0;r<4;r++)for(let i=0;i<COUNT[r]*8;i++)KEYS.push(r+"-"+i);
const KEYNO=Object.fromEntries(KEYS.map((k,i)=>[k,i]));
function dice(seed,n){let x=(seed^Math.imul(n+1,0x9E3779B1))>>>0;return()=>{x=(x+0x6D2B79F5)>>>0;let t=Math.imul(x^x>>>15,1|x);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffled(list,rnd){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const FUR=[["#e0913f","#b9641f"],["#8b8f98","#5d626e"],["#f6eddc","#d8c4a0"],["#3b3a45","#23222c"],["#c9a27a","#8c6543"],["#a9b4c2","#7a8798"],["#7a4e35","#52301e"],["#eac58f","#c08f4e"]];
const EYES=["#7fb069","#e0a526","#5b9fc9","#c9743c"],CLOTHES=["#c4452f","#2f6d69","#dc9f2e","#3f5680","#7c2744"];
const N1=["구름","보리","단추","호두","달","솜","감자","나비","콩","모카","별","깨","두부","연탄","살구","버찌","밤","우유","참","귤"],N2=["이","냥","돌이","순이","덩이","님","콩이","복이"];
let names=null;
function catName(k){if(!names||names.seed!==s.cats?.seed){const all=N1.flatMap(a=>N2.map(b=>a+b));names={seed:s.cats?.seed,list:shuffled(all,dice(s.cats?.seed||1,999))}}return names.list[KEYNO[k]]}
function drawCat(k){
 const r=+k[0],d=dice(s.cats?.seed||1,KEYNO[k]),p=a=>a[Math.floor(d()*a.length)],[c,dk]=p(FUR),eye=p(EYES),cl=p(CLOTHES),pat=Math.floor(d()*6),mood=Math.floor(d()*4),wide=30+d()*5,ear=8+d()*6,w=(q,f,e="")=>`<path d="${q}" fill="${f}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
 const L=50-wide,Rr=50+wide,top=60;let h="";
 h+=w(`M${26-d()*3} 132Q26 100 50 98Q74 100 ${74+d()*3} 132Z`,c);if(pat===2||pat===4)h+=`<path d="M40 131Q38 108 50 104Q62 108 60 131Z" fill="#fbf4e2"/>`;
 h+=w(`M${L+2} 74L${L+3} ${54-ear}L${L+22} 60Z`,pat===5?dk:c)+w(`M${Rr-2} 74L${Rr-3} ${54-ear}L${Rr-22} 60Z`,pat===5||pat===3?dk:c)+`<path d="M${L+7} 64L${L+7} ${60-ear}L${L+15} 61ZM${Rr-7} 64L${Rr-7} ${60-ear}L${Rr-15} 61Z" fill="#e79a8d"/>`;
 h+=w(`M${L} 82Q${L-1} ${top} 50 ${top-3}Q${Rr+1} ${top} ${Rr} 82Q${Rr-3} 106 50 107Q${L+3} 106 ${L} 82Z`,c);
 if(pat===1)h+=`<path d="M50 59V69M43 60L44 68M57 60L56 68M${L+2} 80L${L+10} 82M${L+3} 88L${L+10} 88M${Rr-2} 80L${Rr-10} 82M${Rr-3} 88L${Rr-10} 88" stroke="${dk}" stroke-width="3.2" stroke-linecap="round"/>`;
 if(pat===2)h+=`<path d="M50 60Q44 82 32 95Q42 106 50 106Q58 106 68 95Q56 82 50 60Z" fill="#fbf4e2"/>`;
 if(pat===3)h+=`<path d="M52 58Q${Rr} 60 ${Rr-1} 82Q${Rr-14} 90 56 78Z" fill="${dk}"/><path d="M${L+1} 78Q${L+12} 82 ${L+14} 96Q${L+4} 96 ${L+1} 84Z" fill="#e0913f"/>`;
 if(pat===5)h+=`<ellipse cx="50" cy="90" rx="17" ry="14" fill="${dk}" opacity=".8"/>`;
 h+=`<ellipse cx="44" cy="95" rx="8" ry="6.5" fill="#fbf4e2"/><ellipse cx="56" cy="95" rx="8" ry="6.5" fill="#fbf4e2"/>`;
 const e=x=>mood===0?`<path d="M${x-6} 84Q${x} 77 ${x+6} 84" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`:mood===1?`<ellipse cx="${x}" cy="82" rx="6.4" ry="7" fill="${eye}" stroke="${INK}" stroke-width="1.6"/><ellipse cx="${x}" cy="82" rx="4" ry="5.4" fill="${INK}"/><circle cx="${x+1.8}" cy="79.5" r="1.7" fill="#fff"/>`:`<ellipse cx="${x}" cy="82" rx="6.2" ry="${mood===2?4.4:6.4}" fill="${eye}" stroke="${INK}" stroke-width="1.6"/><ellipse cx="${x}" cy="82" rx="1.7" ry="${mood===2?4:5.6}" fill="${INK}"/><circle cx="${x+1.6}" cy="80" r="1.2" fill="#fff"/>`;
 h+=e(36)+e(64)+`<path d="M46.5 90H53.5L50 94Z" fill="#d9705f" stroke="${INK}" stroke-width="1.2"/><path d="M50 94V97M50 97Q46 101 42.5 98M50 97Q54 101 57.5 98M${L+9} 92L${L-6} 89M${L+9} 96L${L-5} 98M${Rr-9} 92L${Rr+6} 89M${Rr-9} 96L${Rr+5} 98" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round"/>`;
 if(r===0&&d()<.5)h+=`<path d="M33 107Q50 114 67 107" fill="none" stroke="${cl}" stroke-width="4"/><circle cx="50" cy="113" r="4" fill="#f0b742" stroke="${INK}" stroke-width="1.4"/>`;
 if(r===1)h+=w("M30 104Q50 114 70 104L72 112Q50 122 28 112Z",cl)+w("M60 113L72 114L69 130L58 128Z",cl);
 if(r===2)h+=w("M28 57Q30 37 50 36Q70 37 72 57Q50 50 28 57Z",cl)+w("M24 58Q50 48 76 58Q50 64 24 58Z",INK)+`<path d="M44 42H56V50H44ZL50 46.5L56 42" fill="#f0b742" stroke="${INK}" stroke-width="1.3"/>`+w("M50 110L38 105V116ZM50 110L62 105V116Z",cl);
 if(r===3)h=`<g fill="#ffe066" opacity=".75">${Array.from({length:12},(_,i)=>`<path d="M50 76L46 -12L54 -12Z" transform="rotate(${i*30} 50 76)"/>`).join("")}</g>`+w("M16 132Q22 104 38 102H62Q78 104 84 132Z",cl)+h+w("M31 56L27 34L40 44L50 28L60 44L73 34L69 56Q50 50 31 56Z","#f0b742")+`<circle cx="50" cy="46" r="3.4" fill="#c4452f" stroke="${INK}" stroke-width="1.2"/>`;
 return`<svg viewBox="0 0 100 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="z-index:1">${h}</svg>`;
}
const photo=k=>{const id=s.cats?.ids?.[KEYNO[k]];return IMAGES[k]||(!id?"":id.startsWith("https://")?id:`${CATAPI}/cat/${id}?width=360&height=470`)};
const catPic=k=>{const u=photo(k);return scene(+k[0],+k.slice(2))+drawCat(k)+(u?`<img src="${u}" alt="" draggable="false" loading="lazy" style="z-index:2" onerror="this.remove()">`:"")};
function preload(ks){for(const k of ks){const u=photo(k);if(u)new Image().src=u}}
// 사진 목록을 받아 160장을 고른다. 실패하면 null
async function fetchCats(seed){return await fromCataas(seed)||await fromCatApi()}
// 예비: The Cat API(thecatapi.com). 키 없이는 한 번에 10장이라 16번 나눠 받고, 모자라면 돌려 쓴다
async function fromCatApi(){
 const ask=async()=>{try{const c=new AbortController(),t=setTimeout(()=>c.abort(),7000),r=await fetch("https://api.thecatapi.com/v1/images/search?limit=10&mime_types=jpg,png",{signal:c.signal});clearTimeout(t);return r.ok?(await r.json()).map(x=>x.url):[]}catch(e){return[]}};
 const first=await ask();if(!first.length)return null;
 const all=[...new Set([first,...await Promise.all(Array.from({length:15},ask))].flat())].filter(u=>/^https:\/\/cdn2\.thecatapi\.com\/images\/[\w.-]+$/.test(u));
 return all.length>=8?Array.from({length:160},(_,i)=>all[i%all.length]):null}
async function fromCataas(seed){
 try{const c=new AbortController(),t=setTimeout(()=>c.abort(),7000),r=await fetch(CATAPI+"/api/cats?limit=1000",{signal:c.signal});clearTimeout(t);if(!r.ok)return null;
  const ids=(await r.json()).filter(x=>/jpe?g|png|webp/.test(x.mimetype||"")).map(x=>x.id||x._id).filter(x=>/^[\w-]+$/.test(x||""));return ids.length>=160?shuffled(ids,dice(seed,7)).slice(0,160):null}catch(e){return null}
}
async function drawLots(){const seed=crypto.getRandomValues(new Uint32Array(1))[0]||1;s.cats={seed};const ids=await fetchCats(seed);if(ids&&s.cats.seed===seed)s.cats.ids=ids}
