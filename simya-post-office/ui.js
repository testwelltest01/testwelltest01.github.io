// 화면과 조작
const $=id=>document.getElementById(id),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const UNIT=[["극",1e48],["재",1e44],["정",1e40],["간",1e36],["구",1e32],["양",1e28],["자",1e24],["해",1e20],["경",1e16],["조",1e12],["억",1e8],["만",1e4]];
function fmt(n){n=Math.floor(n);for(const[u,v]of UNIT)if(n>=v){const x=n/v;return(x>=100?Math.floor(x):Math.floor(x*10)/10).toLocaleString("ko-KR")+u}return n.toLocaleString("ko-KR")}
let resetting=false;
const save=()=>{if(resetting)return;s.t=Date.now();try{localStorage.setItem("pack1",JSON.stringify(s))}catch(e){}};
try{const raw=localStorage.getItem("pack1"),old=JSON.parse(raw);if(old){if(!(old.v>=6))localStorage.setItem("pack1_old",raw);s=migrate(old);cache=null}}catch(e){}
if(s.hand)finishHand();
const clock=t=>{const h=Math.floor(t/3600),m=Math.floor(t/60)%60;return(h?h+"시간 ":"")+m+"분"};
function again(e,c){e.classList.remove(c);void e.getBoundingClientRect();e.classList.add(c)}
let notes=[],busyToast=false;
function toast(t,now){if(now){$("toast").textContent=t;again($("toast"),"go");return}notes.push(t);if(!busyToast)next();function next(){const n=notes.shift();busyToast=!!n;if(!n)return;$("toast").textContent=n;again($("toast"),"go");setTimeout(next,1500)}}
// 소리
let ac=null,noise=null,lastRip=0;
function wake(){if(s.mute)return;try{ac??=new AudioContext();ac.resume();if(!noise){noise=ac.createBuffer(1,ac.sampleRate*.12,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)}}catch(e){}}
function rustle(q,f0=1500){const t=performance.now();if(!ac||!noise||s.mute||t-lastRip<45)return;lastRip=t;const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noise;n.playbackRate.value=.8+Math.random()*.5;f.type="bandpass";f.frequency.value=f0;g.gain.value=q;n.connect(f).connect(g).connect(ac.destination);n.start()}
function chime(notes,type="triangle",up=1){if(!ac||s.mute)return;notes.forEach((h,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.08;o.type=type;o.frequency.value=h*up;g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.36)})}
const TUNE=[[330],[392,494],[440,554,659],[392,494,587,784,988]];
function burst(n,cols=["#c4452f","#f0b742","#2f6d69","#fbf4e2"]){if(calm)return;for(let i=0;i<n;i++){const b=document.createElement("i");b.className="bit";const a=Math.random()*6.28,r=90+Math.random()*150;b.style.cssText=`background:${cols[i%cols.length]};--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px;--dr:${Math.random()*720-360}deg`;$("focus").append(b);setTimeout(()=>b.remove(),900)}}

// 엽서 앞면
function face(k,n,f,extra=""){const r=+k[0],i=+k.slice(2),q=ser(r,i),st=starOf(n);return[`pc ${f?"foil":""} ${extra}`,`--r:var(--c${r})`,`<div class="pic">${n?catPic(k):scene(r,i)+drawCat(k)}<i class="shine"></i></div><div class="cap"><span class="gr">${n?catName(k):"?"}</span><span>${n?"★"+st:""}</span></div><small class="gd">${R[r].n}</small>`]}

// 좌판
$("cloth").innerHTML=CLOTH;
const table=$("table");let z=1,drag=null;
function packEl(p,fresh,delay=0){const e=document.createElement("button");e.className="pack"+(p.gold?" au":"")+(fresh?" new":"");e.dataset.id=p.id;e.style.cssText=`left:${p.x*100}%;top:${p.y*100}%;--a:${p.a}deg;z-index:${z++};animation-delay:${delay}ms`;e.setAttribute("aria-label",`${KINDS[p.k].n} 봉투 ${p.n}개 묶음`);e.innerHTML=packArt(p.k,p.gold)+(p.n>1?`<i>${p.n}</i>`:"");$("packs").append(e);return e}
function spread(p){p.x=.1+Math.random()*.8;p.y=.14+Math.random()*.62;return p}
function drawTable(){$("packs").innerHTML="";s.table.forEach(p=>packEl(p));hintHud()}
function hintHud(){$("hint").hidden=s.table.length>0;$("tidy").hidden=s.table.length<2;$("hint").textContent=s.tears<3?"아래 꼬리표로 봉투를 사세요":"좌판이 비었어요"}
const inBasket=e=>{if($("basket").hidden)return false;const b=$("basket").getBoundingClientRect();return e.clientX>b.left-14&&e.clientY>b.top-14&&e.clientX<b.right+20&&e.clientY<b.bottom+20};
table.addEventListener("pointerdown",e=>{const el=e.target.closest(".pack");if(!el||drag||!$("focus").hidden)return;wake();const p=s.table.find(q=>q.id===el.dataset.id);if(!p)return;const b=el.getBoundingClientRect();drag={el,p,id:e.pointerId,x:e.clientX,y:e.clientY,ox:e.clientX-(b.left+b.width/2),oy:e.clientY-(b.top+b.height/2),moved:false};el.classList.remove("new");el.style.zIndex=z++;table.setPointerCapture(e.pointerId)});
table.addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.id)return;if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;if(!drag.moved){drag.moved=true;drag.el.classList.add("drag");rustle(.12,900)}
 const b=table.getBoundingClientRect();drag.p.x=Math.max(.05,Math.min(.95,(e.clientX-drag.ox-b.left)/b.width));drag.p.y=Math.max(.05,Math.min(.95,(e.clientY-drag.oy-b.top)/b.height));drag.el.style.left=drag.p.x*100+"%";drag.el.style.top=drag.p.y*100+"%";$("basket").classList.toggle("over",inBasket(e))});
function drop(e){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;d.el.classList.remove("drag");$("basket").classList.remove("over");if(e.type==="pointercancel"){save();return}
 if(!d.moved){d.el.dataset.tap=1;focusPack(d.p.id);return}
 if(inBasket(e)){take(d.p.id);d.el.remove();const r=toss(d.p);cheer();again($("basket"),"peck");chime([660,880],"sine");toast(`비둘기가 뜯었어요 +${fmt(r.money)}`,1);hintHud();hud()}
 else{s.table.push(s.table.splice(s.table.indexOf(d.p),1)[0]);rustle(.2,700)}save()}
table.addEventListener("pointerup",drop);table.addEventListener("pointercancel",drop);
$("packs").addEventListener("click",e=>{const el=e.target.closest(".pack");if(el&&e.detail===0)focusPack(el.dataset.id)});
$("tidy").onclick=()=>{s.table.sort((a,b)=>a.k-b.k||a.gold-b.gold);const c=table.clientWidth>480?9:6,rows=Math.ceil(s.table.length/c);s.table.forEach((p,i)=>{p.x=(i%c+.5)/c*.94+.02;p.y=(s.goal>=7?.27:.14)+Math.floor(i/c)*Math.min(.21,(s.goal>=7?.5:.62)/Math.max(1,rows-1));p.a=Math.round(Math.random()*4-2)});rustle(.3,800);drawTable();save()};
function buyN(n){wake();const out=buyPacks(n);out.forEach((p,i)=>{spread(p);packEl(p,1,i*45);if(i<8)setTimeout(()=>rustle(.22,600+i*60),i*45+200)});if(out.some(p=>p.gold))chime([784,988,1175]);hintHud();save();hud()}

// 봉투 뜯기
const env=$("env"),seam=$("seam");let cur=null,pts=[],at=0,err=[],down=false,trail=null,busy=false;
function focusPack(id){const p=s.table.find(q=>q.id===id);if(!p)return;cur=p;$("focus").hidden=false;$("pile").hidden=$("all").hidden=true;env.style.display="";$("chain").hidden=false;rustle(.3,800);
 const g=p.gold;$("body").innerHTML=bodyArt(p.k,g);$("lid").innerHTML=lidArt(p.k,g);
 $("inside").innerHTML=[-5,3,-1].map((r,i)=>`<rect x="${34+i*5}" y="${34+i*5}" width="190" height="250" fill="${["#cdb98f","#e6d6b0","#fbf4e2"][i]}" stroke="${INK}" stroke-width="3" transform="rotate(${r} 135 160)"/>`).join("");
 seam.setAttribute("d",seamPath(p.k));seam.setAttribute("stroke",[3,5,7].includes(p.k)&&!g?"#f3e7cd":INK);const L=seam.getTotalLength();pts=Array.from({length:61},(_,i)=>seam.getPointAtLength(L*i/60));
 env.classList.remove("torn");seam.style.opacity=$("trail").style.opacity=$("dot").style.opacity="";resetTear();again(env,"lift");
 $("ftip").textContent=g?"금빛 봉투! 값이 10배예요":p.n>1?`${p.n}개를 한 번에 뜯어요`:"빨간 점부터 점선을 따라 쭉 긁으세요";chainHud()}
function closeFocus(){if(busy)return;if(s.hand){finishHand();cheer()}cur=null;$("focus").hidden=true;drawTable();save();hud()}
function chainHud(){$("chain").textContent=s.chain?"이어 뜯기: 켜짐":"이어 뜯기: 꺼짐"}
$("chain").onclick=()=>{s.chain=!s.chain;chainHud();save()};$("back").onclick=closeFocus;
$("focus").addEventListener("click",e=>{if(e.target===$("focus")&&!s.hand&&!down)closeFocus()});
function resetTear(){at=0;err=[];trail=null;down=false;$("trail").innerHTML="";$("acc").textContent="";place()}
const score=()=>Math.max(0,Math.round(100-Math.max(0,err.reduce((a,b)=>a+b,0)/(err.length||1)-2)*2.4));
function place(){$("dot").setAttribute("cx",pts[at].x);$("dot").setAttribute("cy",pts[at].y);const x=at?pts[at].x:-10,w=9+at*.45,y=pts[at].y,f=cur?.gold?"#f2c14b":LOOK[cur.k].f;$("clr").setAttribute("x",x);$("clr").setAttribute("width",300);
 $("roll").innerHTML=at?`<g transform="rotate(${at*.25} ${x} ${y})"><rect x="${x-w*.4}" y="2" width="${w}" height="${y}" fill="${f}" stroke="${INK}" stroke-width="3.5"/><path d="M${x+w*.2} 6V${y-4}" stroke="#fff" stroke-width="${w*.16}" opacity=".5"/></g>`:""}
const spot=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(env.getScreenCTM().inverse()),dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
const endAt=()=>[53,41,30][P("knife")];
env.onpointerdown=e=>{if(busy||!cur)return;const p=spot(e);if(dist(p,pts[0])>60){$("ftip").textContent="왼쪽 빨간 점에서 시작하세요";return}resetTear();wake();down=true;trail=p;env.setPointerCapture(e.pointerId)};
env.onpointermove=e=>{if(!down)return;const l=e.getCoalescedEvents?.()||[];for(const v of l.length?l:[e])step(spot(v))};
function step(p){if(!down)return;let b=at,bd=1e9;for(let j=at;j<=Math.min(60,at+14);j++){const d=dist(p,pts[j]);if(d<bd){bd=d;b=j}}
 $("trail").insertAdjacentHTML("beforeend",`<line x1="${trail.x}" y1="${trail.y}" x2="${p.x}" y2="${p.y}" stroke="${bd<8?"#7fd0a8":bd<20?"#f0b742":"#e8563c"}"/>`);trail=p;if(bd>60)return;
 if(b>at){rustle(.22,1200+at*50);navigator.vibrate?.(4)}err.push(bd);at=b;place();$("acc").textContent=score()+"점";if(at>=endAt())tear()}
env.onpointerup=env.onpointercancel=()=>{if(down){resetTear();$("ftip").textContent="끝까지 한 번에 뜯어 보세요"}};
env.onkeydown=e=>{if((e.key==="Enter"||e.key===" ")&&!e.repeat&&cur&&!busy&&!s.hand){e.preventDefault();wake();err=[12];tear()}};
function tear(){
 const m=err.reduce((a,b)=>a+b,0)/err.length,ease=1+.2*P("steady"),q=m<7*ease?2:m<18*ease?1:.5,sc=score(),p=cur;down=false;busy=true;take(p.id);tearOnce(p,q,sc);
 preload(s.hand.cards.map(c=>c.k));rustle(.6);if(q===2)chime([523,659,784],"triangle",1+heat*.01);burst(q===2?18:8,[LOOK[p.k].f,LOOK[p.k].b,"#fbf4e2"]);at=60;place();
 $("dot").style.opacity=seam.style.opacity=$("trail").style.opacity=0;env.classList.add("torn");$("ftip").textContent=q===2?`깔끔해요! 값 2배${s.streak>1?` · 연속 ${s.streak}`:""}`:q===1?"무난하게 뜯었어요":"구겨졌어요. 값이 절반이에요";save();
 setTimeout(()=>{busy=false;env.style.display="none";pile()},calm?50:360)}

// 뒤집힌 묶음을 한 장씩 넘기기
let left=[],open=null,flying=false;
function pile(){left=[...s.hand.cards];open=null;$("pile").hidden=false;$("all").hidden=false;$("chain").hidden=true;$("acc").textContent="";drawPile();$("ftip").textContent+=" · 엽서를 눌러 뒤집으세요"}
function drawPile(){const n=left.length;$("pile").innerHTML=Array.from({length:Math.min(4,n)},(_,i)=>`<div class="lay" style="--a:${[(0),3,-4,6][Math.min(4,n)-1-i]}deg"><div class="back">${BACK}</div></div>`).join("")+(open?`<div class="lay cur" style="--a:0deg">${open}</div>`:"")}
function flip(){
 if(flying||!s.hand)return;wake();
 const go=()=>{flying=false;const c=left.shift();if(!c)return finish();const r=+c.k[0],big=r===3||c.w&&r===2;const f=face(c.k,s.own[c.k],c.f,big?"grand":"flip");open=`<div class="${f[0]}" style="${f[1]};position:relative">${c.w?'<span class="newb">새것</span>':""}${f[2]}</div>`;cur=c;drawPile();
  chime(TUNE[r]);rustle(.15,900);if(big)burst(r===3?34:16);const i=+c.k.slice(2);$("ftip").textContent=`${catName(c.k)} · ${SETS[ser(r,i)]} ${R[r].n}${c.f?" 은박":""}${c.c>1?` · ${fmt(c.c)}장`:""}`};
 if(open){flying=true;$("pile").querySelector(".cur").classList.add(cur.w?"toA":"toC");chime(cur.w?[587]:[1175],"sine");open=null;setTimeout(go,calm?0:left.length?130:200)}else go()}
function finish(){
 const h=finishHand();open=null;left=[];if(!h)return;cheer();chime([880,1175],"sine",1+heat*.01);toast(`+${fmt(h.money)}${h.fresh?` · 새 엽서 ${h.fresh}`:""}`,1);flushNotes();save();hud();
 const nx=s.chain&&s.table[s.table.length-1];cur=null;if(nx)focusPack(nx.id);else closeFocus()}
$("pile").onclick=flip;$("all").onclick=()=>{if(!flying)finish()};
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("focus").hidden)closeFocus();else if((e.key==="Enter"||e.key===" ")&&s.hand&&!busy&&!$("pile").hidden&&!e.repeat&&e.target.tagName!=="BUTTON"){e.preventDefault();flip()}});
let later=[];function flushNotes(){later.forEach(t=>toast(t));later=[]}
hook=(t,d)=>{if(t==="set"){const m=`${SETS[d.q]} 엽서 완성! 축하금 ${fmt(d.b)}`;s.hand||busy?later.push(m):toast(m)}if(t==="guest"){chime([659,784,988]);toast("부탁을 들어줬어요!",1)}if(t==="gone")toast("손님이 돌아갔어요",1);if(t==="bird"&&!$("v0").hidden)again($("basket"),"peck")};
function cheer(){again($("purse"),"up")}

// 우표, 꼬리표
$("stamps").innerHTML=KINDS.map((k,i)=>`<button class="st" id="k${i}"><span></span><em></em></button>`).join("");
function stampCats(){KINDS.forEach((_,i)=>$("k"+i).firstChild.innerHTML=catPic("3-"+i*2))}
KINDS.forEach((_,i)=>$("k"+i).onclick=()=>{wake();if(canOpen(i)){s.kind=i;rustle(.2)}else if(i===nextRoute()){if(openRoute()){chime(TUNE[3]);toast(`${SETS[i]} 노선 개통!`)}else toast(routeReady()?`요금 ${fmt(fee(i))} 코인이 필요해요`:`${SETS[i-1]} 엽서 ${KINDS[i].need}종을 모으면 열 수 있어요`,1)}else toast("앞 노선부터 열어야 해요",1);save();hud()});
$("buy").innerHTML=[1,5,40].map(n=>`<button class="tag" id="b${n}"><b></b><small></small></button>`).join("");[1,5,40].forEach(n=>$("b"+n).onclick=()=>buyN(n));
$("claim").onclick=()=>{wake();if(GOALS[s.goal]?.last&&!s.done){if(deliver())ending();else toast(`배달비 ${fmt(FINAL())} 코인이 필요해요`,1);claim();save();hud();return}const g=claim();if(!g){toast("아직 못 끝낸 목표예요",1);return}chime([523,659,784,1046]);cheer();toast(g.o?`열렸어요: ${g.o}`:"보상을 받았어요");save();hud()};

// 장부
let many=false;$("mode").onclick=()=>{many=!many;hud()};
const row=(id,x,k)=>`<button class="it" id="${id}">${ICON[k]}<span><b></b><small>${x.d}</small></span><span class="pr"></span></button>`;
$("ups").innerHTML=UPS.map(u=>row("u-"+u.k,u,u.k)).join("");$("items").innerHTML=ITEMS.map(u=>row("i-"+u.k,u,u.k)).join("");$("perms").innerHTML=PERM.map(u=>row("p-"+u.k,u,u.k)).join("");$("move").innerHTML=ICON.move+"<span><b>새 지점으로 이전</b><small></small></span><span class='pr'>이전</span>";
UPS.forEach(u=>$("u-"+u.k).onclick=()=>{wake();let n=0;while(buy(u)&&++n<(many?100:1));if(n){chime([523,784]);rustle(.25,500);save();hud()}});
ITEMS.forEach(t=>$("i-"+t.k).onclick=()=>{const c=itemCost(t);if(s.coin<c)return;s.coin-=c;s[t.k]+=60;chime([440,660]);save();hud()});
PERM.forEach(p=>$("p-"+p.k).onclick=()=>{if(p.k==="book"&&P("book"))s.bookOn=!s.bookOn;else if(buyPerm(p))chime([523,784,1046]);save();hud()});
const arm={};function twice(id,fn){$(id).onclick=()=>{const pr=$(id).querySelector(".pr");if(arm[id]){clearTimeout(arm[id]);arm[id]=0;fn()}else{pr.textContent="한 번 더";arm[id]=setTimeout(()=>{arm[id]=0;pr.textContent=id==="move"?"이전":"지우기";hud()},4000)}}}
twice("move",()=>{const g=move();if(!g)return;chime(TUNE[3]);toast(`새 지점 개업! 소인 ${g}개`);drawTable();save();hud()});
twice("reset",()=>{reset()});function reset(){const m=s.mute;s=fresh();s.mute=m;heat=0;cache=null;tab(0);drawTable();save();hud();lots()}
$("mute").onclick=()=>{s.mute=!s.mute;save();hud();wake()};
const text=(e,t)=>{if(e.textContent!==t)e.textContent=t};
function hud(){
 text($("coin"),fmt(s.coin));text($("rate"),"초당 "+fmt(Math.max(income(),s.rate))+(s.boost>0?` · 커피 ${s.boost}초`:"")+(s.luck>0?` · 행운 ${s.luck}초`:""));
 $("mute").innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 9H8L14 4V20L8 15H3Z"/>${s.mute?'<path d="M17 9L23 15M23 9L17 15"/>':'<path d="M18 8Q21 12 18 16"/>'}</svg>`;
 const g=GOALS[s.goal];if(g){const[a,b]=g.c(),ok=goalOk();text($("gt"),`${s.goal+1}. ${g.n}`);text($("gs"),g.last?`배달비 ${fmt(FINAL())} 코인`:`${fmt(Math.min(a,b))}/${fmt(b)} · 보상 ${g.x?fmt(goalPay(g))+" 코인":"소인 "+g.i+"개"}${g.o?" · 열림: "+g.o:""}`);$("claim").hidden=!(ok||g.last);$("claim").classList.toggle("on",ok||g.last&&s.coin>=FINAL());text($("claim"),g.last?"배달":"받기")}else{text($("gt"),"마지막 편지까지 배달했어요");text($("gs"),`${clock(s.done)} 만에 엔딩 · 우체국은 계속 열려 있어요`);$("claim").hidden=true}
 KINDS.forEach((k,i)=>{const b=$("k"+i),o=canOpen(i),nx=i===nextRoute(),rd=nx&&routeReady();b.className="st"+(o?"":" lock")+(rd&&s.coin>=fee(i)?" ready":"");b.hidden=!o&&!nx;b.setAttribute("aria-pressed",o&&i===s.kind);b.setAttribute("aria-label",`${SETS[i]} ${k.n} 봉투`);text(b.querySelector("em"),o?k.n:rd?fmt(fee(i)):`${have(i-1)}/${k.need}종`)});
 const c=packCost(),room=TABLE-s.table.length;[1,5,40].forEach(n=>{const b=$("b"+n),q=n===40?Math.max(1,canBuy(40)):n;text(b.firstChild,n===40?`가득 (${canBuy(40)})`:n===1?(over()>1?`${over()}개 묶음`:"봉투 하나"):`${n}${over()>1?"묶음":"개"}`);text(b.lastChild,room<1?"좌판이 꽉 찼어요":fmt(c*q)+" 코인");b.disabled=canBuy(n)<(n===5?5:1)});
 const nb=U("auto");$("basket").hidden=!nb;if(nb&&$("flock").childElementCount!==Math.min(4,nb))$("flock").innerHTML=Array.from({length:Math.min(4,nb)},(_,i)=>BIRD(4+i*21,14-(i%2)*7,["#a9c6d6","#fbf4e2","#dc9f2e","#cfc4da"][i])).join("");if(nb)text($("birdt"),`10초 ${fmt(birdN()*10/6)}개`);
 const G=s.guest,sig=G?G.t+G.ok+(G.ok?fmt(tipCoin()):""):"";$("guest").hidden=!G;if(G){if($("guest").dataset.s!==sig){$("guest").dataset.s=sig;$("guest").innerHTML=FACE(s.guests)+(G.ok?`<div><b>고마워요! 하나 고르세요</b><div id="gifts"><button data-g="0">코인<br>${fmt(tipCoin())}</button><button data-g="1">수익 2배<br>${Math.round(40*tipX())}초</button><button data-g="2">금빛 봉투<br>${Math.round(2*tipX())}개</button></div></div>`:`<div><b id="gq"></b><div id="gleft"></div></div>`)}if(!G.ok){text($("gq"),`${G.d} (${G.c}/${G.need})`);$("gleft").style.transform=`scaleX(${G.left/75})`}}else $("guest").dataset.s="";
 heatHud();hintHud();$("can").hidden=!UPS.some(u=>shown(u)&&U(u.k)<u.max&&s.coin>=cost(u));
 if(!$("v2").hidden){text($("mode"),many?"살 수 있는 만큼":"한 번씩");
 UPS.forEach(u=>{const b=$("u-"+u.k),f=U(u.k)>=u.max;b.hidden=!shown(u);text(b.querySelector("b"),`${u.n} ${U(u.k)||""}`);text(b.querySelector("small"),u.k==="over"&&!f?`한 묶음 ${over()}개 → ${OVER[U("over")+1]}개`:u.d);text(b.querySelector(".pr"),f?"완료":fmt(cost(u)));b.disabled=f||s.coin<cost(u)});
 const iv=s.goal>=13;$("ih").hidden=$("items").hidden=!iv;ITEMS.forEach(t=>{const b=$("i-"+t.k);text(b.querySelector("b"),t.n);text(b.querySelector(".pr"),fmt(itemCost(t)));b.disabled=s.coin<itemCost(t)});
 const mv=s.goal>=14;$("mh").hidden=$("mt").hidden=$("move").hidden=$("perms").hidden=!mv;text($("mt"),`소인 ${s.ink}개 · 코인과 업그레이드를 비우고 새로 시작해요. 앨범과 영구 강화는 남아요.`);text($("move").querySelector("small"),canMove()?`지금 이전하면 소인 ${gain()}개`:"네 번째 노선을 열고 더 벌면 이전할 수 있어요");$("move").disabled=!canMove();
 PERM.forEach(p=>{const b=$("p-"+p.k),f=P(p.k)>=p.max;text(b.querySelector("b"),`${p.n} ${P(p.k)}/${p.max}`);text(b.querySelector(".pr"),p.k==="book"&&f?(s.bookOn?"켜짐":"꺼짐"):f?"완료":`소인 ${p.c(P(p.k))}`);b.disabled=p.k==="book"&&f?false:f||s.ink<p.c(P(p.k))})}
}
function heatHud(){text($("heatt"),"열기 ×"+heatX().toFixed(1));$("flame").setAttribute("fill",heat>=20?"#ff5a36":heat>=10?"#f08a2a":heat>0?"#dc9f2e":"#7f9d97")}
let view=0;$("tabs").innerHTML=SETS.map((n,i)=>`<button id="s${i}">${n.split(" ")[1]}<small></small></button>`).join("");SETS.forEach((_,i)=>$("s"+i).onclick=()=>{view=i;album()});
function album(){SETS.forEach((_,i)=>{$("s"+i).setAttribute("aria-pressed",i===view);text($("s"+i).lastChild,have(i)+"/20")});
 $("album").innerHTML=COUNT.map((c,r)=>Array.from({length:c},(_,j)=>{const k=r+"-"+(view*c+j),n=s.own[k]||0,f=face(k,n,s.foil[k],(n?"":"none")+(s.shelf.includes(k)?" hang":""));return`<button class="${f[0]}" style="${f[1]}" data-k="${k}" ${n?"":"disabled"} aria-pressed="${s.shelf.includes(k)}">${f[2]}</button>`}).join("")).join("");
 text($("prog"),`${SETS[view]} ${have(view)}/20 · 전체 ${stats().total}/160 · 별 ${stats().stars} · 앨범 수익 ×${(albumMult()*shelfMult()).toFixed(1)}`)}
$("album").onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;const k=b.dataset.k,i=s.shelf.indexOf(k);if(i>=0)s.shelf.splice(i,1);else{if(s.shelf.length>2)s.shelf.shift();s.shelf.push(k)}rustle(.2);save();album();hud()};
addEventListener("claude:export",e=>e.detail.setRows("#album",SETS.flatMap((n,q)=>COUNT.flatMap((c,r)=>Array.from({length:c},(_,j)=>{const k=r+"-"+(q*c+j);return{도시:n,등급:R[r].n,번호:j+1,장수:s.own[k]||0,별:starOf(s.own[k]||0),은박:s.foil[k]?"있음":"",진열:s.shelf.includes(k)?"예":""}})))));
function tab(t){if(!$("focus").hidden)closeFocus();[0,1,2].forEach(i=>{$("v"+i).hidden=i!==t;$("t"+i).setAttribute("aria-pressed",i===t)});if(t===1){view=s.kind;album()}hud()}
[0,1,2].forEach(i=>$("t"+i).onclick=()=>tab(i));
$("guest").addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(!b)return;reward(+b.dataset.g);chime([784,988,1175]);cheer();drawTable();save();hud()});
function ending(){chime(TUNE[3]);$("letter").hidden=false;$("letter").innerHTML=`<div><h2>마지막 편지가 도착했어요</h2><p>주인을 찾지 못한 편지들이 여덟 도시를 돌아 모두 제자리로 갔습니다. 심야 우체국의 불은 오늘도 켜져 있어요.</p><p>걸린 시간 ${clock(s.done)}<br>뜯은 봉투 ${fmt(s.opened)}개 · 깔끔하게 ${fmt(s.clean)}번<br>엽서 ${stats().total}종 · 별 ${stats().stars}개<br>들어준 부탁 ${s.guests}번 · 이전 ${s.moves}번</p><button class="seal" id="ok" style="width:auto;border-radius:0;height:auto;padding:9px 18px">계속 열어 두기</button></div>`;$("ok").onclick=()=>$("letter").hidden=true}
let last=performance.now();
setInterval(()=>{if(document.hidden)return;second();if(!$("v1").hidden&&s.play%5===0)album();save();hud()},1000);
setInterval(()=>{const n=performance.now(),d=Math.min(1,(n-last)/1000);last=n;if(!document.hidden&&!s.hand&&!down){cool(d);heatHud()}},200);
if(s.t){const away=(Date.now()-s.t)/1000;if(away>120){const v=Math.floor(Math.min(3600,away)*Math.max(income(),s.rate)*.25);if(v>0){earn(v);s._e=s.earn;setTimeout(()=>toast(`자리 비운 동안 +${fmt(v)}`),500)}}}
// 시작할 때 고양이 정하기
function lots(){
 const box=$("letter");let done=false;box.hidden=false;
 box.innerHTML=`<div id="lots"><h2>우표 고양이를 정해요</h2><p id="lt">이 우체국에만 사는 160마리를 모으는 중</p><div id="lg"></div><div class="two"><button class="seal wide" id="re" disabled>다시 뽑기</button><button class="seal wide" id="go" disabled>이 고양이로 시작</button></div></div>`;
 const paint=()=>{$("lg").innerHTML=shuffled(KEYS,Math.random).slice(0,5).concat(["2-"+Math.floor(Math.random()*32),"3-"+Math.floor(Math.random()*16),"3-"+Math.floor(Math.random()*16)]).map(k=>`<div class="mini"><span>${catPic(k)}</span></div>`).join("")};
 async function draw(){done=false;$("re").disabled=$("go").disabled=true;text($("lt"),"이 우체국에만 사는 160마리를 모으는 중");const real=drawLots();const spin=setInterval(()=>{if(!calm){const keep=s.cats;s.cats={seed:Math.random()*2**32>>>0};paint();s.cats=keep;rustle(.1,900)}},110);await Promise.all([real,new Promise(r=>setTimeout(r,calm?0:1100))]);clearInterval(spin);names=null;paint();save();chime(TUNE[2]);text($("lt"),`${catName("3-0")}, ${catName("3-1")} 등 160마리가 정해졌어요. ${s.cats.ids?"무료 고양이 사진으로 채웠어요.":"다른 기기에서는 다른 고양이가 나와요."}`);$("re").disabled=$("go").disabled=false}
 $("re").onclick=()=>{wake();draw()};$("go").onclick=()=>{wake();box.hidden=true;stampCats();save();hud()};draw();
}
drawTable();tab(0);if(s.cats)stampCats();else lots();
