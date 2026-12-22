// 심야 우체국 규칙. 화면 코드는 index.html에 있고, 여기는 계산만 한다.
const R=[{n:"일반",v:4},{n:"레어",v:12},{n:"에픽",v:45},{n:"레전드",v:200}];
const COUNT=[8,6,4,2],SETS=["안개 항구","눈꽃 산맥","모래 왕국","등불 야시장","구름 정거장","유리 심해","달 뒷마을","별 종착역"];
const STEP=60,NEED=[0,8,10,12,13,14,15,16];
const KINDS=["보통","항공","비단","야광","구름","유리","달빛","별빛"].map((n,i)=>({n,cost:30*STEP**i,m:STEP**i,need:NEED[i],fee:[0,130000,3.8e11,1.6e16,6e20,5e23,1.2e27,1.5e30][i]}));
const OVER=[1,2,3,5,8,12,20,35,60,100,160];
const UPS=[ // at: 몇 번째 목표를 끝내면 열리는지
 {k:"over",n:"겹쳐 뜯기",d:"한 번에 뜯는 봉투 수 증가",base:150,g:16,max:10,at:1},
 {k:"sale",n:"흥정 솜씨",d:"판매가 1.2배씩",base:100,g:2.5,max:300,at:1},
 {k:"income",n:"창구 늘리기",d:"가만히 있어도 들어오는 코인 1.5배씩",base:60,g:3,max:200,at:1},
 {k:"heat",n:"화로",d:"열기 한도 +5, 더 천천히 식어요",base:600,g:14,max:8,at:3},
 {k:"lv",n:"단골 거래처",d:"높은 등급이 더 잘 나와요",base:900,g:16,max:10,at:4},
 {k:"auto",n:"비둘기 채용",d:"봉투를 알아서 뜯는 비둘기 +1",base:1500,g:9,max:12,at:5},
 {k:"count",n:"두툼한 봉투",d:"봉투마다 엽서 +1장",base:6000,g:60,max:5,at:8},
 {k:"sort",n:"분류 기계",d:"비둘기 작업량 1.6배씩",base:12000,g:14,max:12,at:9},
 {k:"foil",n:"은박 인쇄",d:"은박 확률 +2%p, 은박은 4배 값",base:20000,g:30,max:8,at:11}];
const PERM=[
 {k:"inc",n:"오래된 간판",d:"모든 수익 +50%",c:l=>2+2*l,max:20},
 {k:"start",n:"이전 지원금",d:"새 지점 시작 코인 10배씩 증가",c:l=>1+l,max:5},
 {k:"crew",n:"따라온 비둘기",d:"새 지점에 비둘기 +1마리로 시작",c:l=>2+l,max:5},
 {k:"stack",n:"손에 익은 겹치기",d:"새 지점에서 겹쳐 뜯기 +1단계로 시작",c:l=>3+2*l,max:4},
 {k:"steady",n:"익숙한 손",d:"절취선 판정이 너그러워져요",c:l=>2+l,max:3},
 {k:"knife",n:"날 선 칼",d:"봉투를 더 짧게 긁어도 뜯겨요",c:l=>4+4*l,max:2},
 {k:"gold",n:"금빛 인맥",d:"금빛 봉투 확률 +2%p",c:l=>3+2*l,max:5},
 {k:"tip",n:"친절한 창구",d:"손님 보상 +50%",c:l=>2+2*l,max:4},
 {k:"train",n:"비둘기 학교",d:"비둘기도 깔끔하게 뜯어요 (값 2배)",c:()=>8,max:1},
 {k:"book",n:"자동 장부",d:"싼 업그레이드를 알아서 사요",c:()=>5,max:1}];
const STAR=[1,10,60,300,1500,6000,20000,50000,100000,200000];
let FINALFEE=1e33;
// 한 노선에 18분 넘게 머물면 요금이 4분마다 절반으로 내려간다
const mercy=()=>.5**Math.max(0,(s.stuck-1080)/240);
const FINAL=()=>Math.ceil(FINALFEE*mercy());
const fresh=()=>({v:6,coin:60,own:{},foil:{},up:{},item:{},luck:0,boost:0,shelf:[],streak:0,ink:0,perm:{},kind:0,route:0,earn:0,won:[],t:0,goal:0,opened:0,tears:0,clean:0,guests:0,golds:0,moves:0,maxheat:0,play:0,rate:0,guest:null,wait:20,stuck:0,chain:true,table:[],hand:null,best:0,done:0,bookOn:true,runT:0});
let s=fresh(),heat=0,tick=0,hook=()=>{},cache=null;
const U=k=>s.up[k]||0,P=k=>s.perm[k]||0;
const ser=(r,i)=>Math.floor(i/COUNT[r]);
const starOf=n=>STAR.filter(x=>n>=x).length;
function stats(){ // 앨범이 바뀔 때만 다시 센다
 if(cache)return cache;const have=Array(8).fill(0);let stars=0,total=0;
 for(const k in s.own)if(s.own[k]){const[r,i]=k.split("-");have[ser(+r,+i)]++;stars+=starOf(s.own[k]);total++}
 return cache={have,stars,total,foil:Object.keys(s.foil).length,star3:Object.values(s.own).filter(n=>starOf(n)>=3).length};
}
const have=n=>stats().have[n];
const shelfMult=()=>1+s.shelf.reduce((a,k)=>a+.05*(+k[0]+1)*starOf(s.own[k]||0)*(s.foil[k]?2:1),0);
const albumMult=()=>stats().have.reduce((m,h)=>m*(1+.1*Math.floor(h/5))*(h>=20?1.25:1),1)*(1+.01*stats().stars);
const heatCap=()=>10+5*U("heat");
const heatX=()=>1+Math.min(heatCap(),heat)*.1;
const mult=()=>albumMult()*shelfMult()*(1+.5*P("inc"))*(s.boost>0?2:1);
const saleX=()=>1.2**U("sale");
const income=()=>U("income")?(1+2*(1.5**U("income")-1))*mult():1;
const cost=u=>Math.floor(u.base*u.g**(U(u.k)-(u.k==="over"?P("stack"):u.k==="auto"?P("crew"):0)));
const shown=u=>s.goal>=u.at||s.moves>0;
const canOpen=i=>i<=s.route;
const nextRoute=()=>s.route<7?s.route+1:0;
const routeReady=()=>nextRoute()&&have(s.route)>=KINDS[nextRoute()].need;
const over=()=>OVER[U("over")];
const fee=i=>i<=s.best?Math.ceil(KINDS[i].fee/60):Math.ceil(KINDS[i].fee*mercy()); // 한 번 열어 본 노선은 이전 뒤에 싸다
const TABLE=40;
const packCost=()=>over()*KINDS[s.kind].cost;
const canBuy=n=>Math.min(n,TABLE-s.table.length,Math.floor(s.coin/packCost()));
let pid=1;
function put(k,n,gold){const p={id:"p"+Date.now().toString(36)+pid++,k,n,gold:gold?1:0,x:.06+Math.random()*.88,y:.05+Math.random()*.9,a:Math.round(Math.random()*36-18)};s.table.push(p);return p}
function buyPacks(n){const c=canBuy(n),out=[];for(let i=0;i<c;i++){s.coin-=packCost();out.push(put(s.kind,over(),s.goal>=10&&Math.random()<.04+.02*P("gold")))}return out}
const take=id=>{const i=s.table.findIndex(p=>p.id===id);return i<0?null:s.table.splice(i,1)[0]};
const gain=()=>Math.floor(2*(s.earn/2e6)**.11+stats().total/40);
const canMove=()=>s.goal>=14&&s.route>=3&&s.earn>=2e6;
function odds(){const k=U("lv")+(s.luck>0?6:0),a=[Math.max(8,62-4*k),25+k,10+1.8*k,3+.8*k],t=a.reduce((x,y)=>x+y);return a.map(x=>x/t)}
function earn(v){s.coin+=v;s.earn+=v}
// n개를 한꺼번에 굴린다. 많으면 비율로 근사해 느려지지 않는다.
const around=x=>x<30?(()=>{let c=0,b=Math.floor(x*4);for(let i=0;i<b;i++)c+=Math.random()<.25;return c+(Math.random()<(x*4-b)*.25)})():Math.max(0,Math.round(x+Math.sqrt(x)*(Math.random()+Math.random()+Math.random()-1.5)*2));
function openMany(kind,n,g,hold){
 const N=n*(5+U("count")),o=odds(),f=.03+.02*U("foil"),got={},foils={};let money=0,fresh=[],top=0;
 const add=(r,j,c,fc)=>{const k=r+"-"+(kind*COUNT[r]+j);got[k]=(got[k]||0)+c;if(fc)foils[k]=(foils[k]||0)+fc;top=Math.max(top,r)};
 if(N<=80)for(let c=0;c<N;c++){let x=Math.random(),r=0;while(r<3&&x>=o[r])x-=o[r++];if(!c&&s.item.rare){r=Math.max(r,2);delete s.item.rare}add(r,Math.floor(Math.random()*COUNT[r]),1,Math.random()<f?1:0)}
 else for(let r=0;r<4;r++){const e=N*o[r]/COUNT[r];for(let j=0;j<COUNT[r];j++){const c=around(e);if(c)add(r,j,c,Math.min(c,around(c*f)))}}
 const unit=KINDS[kind].m*g*saleX()*mult()*heatX();
 for(const k in got){const r=+k[0],c=got[k],fc=foils[k]||0,neu=!s.own[k];if(neu)fresh.push(k);
  money+=R[r].v*unit*(c-(neu?1:0)+3*fc);s.own[k]=(s.own[k]||0)+c;if(fc)s.foil[k]=1}
 money=Math.floor(money);cache=null;
 const q=kind;if(!s.won.includes(q)&&have(q)>=20){s.won.push(q);const b=KINDS[q].cost*150;earn(b);hook("set",{q,b})}
 s.opened+=n;if(!hold)earn(money);return{got,foils,money,fresh,top};
}
// 손으로 뜯기. q: 2 깔끔, 1 보통, .5 구김
function tearOnce(pack,q,sc=q===2?95:60){
 s.tears++;s.streak=q===2?s.streak+1:0;if(q===2)s.clean++;
 heat=Math.min(heatCap(),heat+(q===2?3:q===1?1.5:0));if(heat>=10)s.maxheat=1;if(pack.gold)s.golds++;
 const res=openMany(pack.k,pack.n,q*(pack.gold?10:1)*(1+Math.min(20,s.streak)*.02),true);
 // 화면에 넘겨 볼 엽서: 새것과 높은 등급 위주로 최대 7장, 제일 좋은 것이 마지막
 const list=Object.keys(res.got).map(k=>({k,f:res.foils[k]?1:0,w:res.fresh.includes(k)?1:0,c:res.got[k]})).sort((a,b)=>(b.k[0]*3+b.w*2+b.f*2)-(a.k[0]*3+a.w*2+a.f*2)).slice(0,Math.min(7,pack.n*(5+U("count")))).reverse();
 s.hand={cards:list,money:res.money,fresh:res.fresh.length,q,gold:pack.gold,n:pack.n};
 const g=s.guest;if(g&&!g.ok){if(g.t==="any")g.c++;if(g.t==="clean"&&q===2)g.c++;if(g.t==="row")g.c=q===2?g.c+1:0;if(g.t==="score"&&sc>=90)g.c++;if(g.c>=g.need){g.ok=1;s.guests++;hook("guest",g)}}
 return s.hand;
}
function finishHand(){const h=s.hand;if(h){s.hand=null;earn(h.money)}return h}
// 비둘기 바구니에 던지면 보통 품질로 바로 처리
function toss(pack){return openMany(pack.k,pack.n,(P("train")?2:1)*(pack.gold?10:1))}
const ORDERS=[{t:"any",need:6,left:70,d:"봉투 6번 뜯어 주세요"},{t:"clean",need:4,left:75,d:"깔끔하게 4번 뜯어 주세요"},{t:"row",need:3,left:75,d:"연속으로 3번 깔끔하게!"},{t:"score",need:3,left:75,d:"90점 넘게 3번 부탁해요"}];
const tipX=()=>1+.5*P("tip");
const tipCoin=()=>Math.floor(Math.max(KINDS[s.route].cost*12,s.rate*45)*tipX());
function reward(w){if(!s.guest?.ok)return;if(w===0)earn(tipCoin());if(w===1)s.boost+=Math.round(40*tipX());if(w===2)for(let i=0;i<Math.round(2*tipX());i++)put(s.route,over(),1);s.guest=null;s.wait=35}
function buy(u){const c=cost(u);if(U(u.k)>=u.max||s.coin<c||!shown(u))return false;s.coin-=c;s.up[u.k]=U(u.k)+1;return true}
function openRoute(){const i=nextRoute();if(!routeReady()||s.coin<fee(i))return false;s.coin-=fee(i);s.route=i;if(i>s.best)s.stuck=0;s.best=Math.max(s.best,i);s.kind=i;return true}
function buyPerm(p){const c=p.c(P(p.k));if(P(p.k)>=p.max||s.ink<c)return false;s.ink-=c;s.perm[p.k]=P(p.k)+1;s.permN=(s.permN||0)+1;if(p.k==="crew")s.up.auto=U("auto")+1;if(p.k==="stack")s.up.over=Math.min(10,U("over")+1);return true}
function move(){
 if(!canMove())return 0;const g=gain(),o=s;s=fresh();
 for(const k of["cats","own","foil","shelf","perm","permN","won","mute","goal","opened","tears","clean","guests","golds","stuck","chain","maxheat","play","done","bookOn","best"])if(o[k]!==undefined)s[k]=o[k];
 s.moves=o.moves+1;s.ink=o.ink+g;s.coin=60*10**P("start");s.up={auto:P("crew"),over:P("stack")};heat=0;cache=null;return g;
}
const birdN=()=>U("auto")*1.6**U("sort");
function birds(n){const kd=[7,6,5,4,3,2,1,0].find(i=>canOpen(i)&&KINDS[i].cost*n*5<=s.coin)??0;n=Math.min(n,Math.floor(s.coin/KINDS[kd].cost));if(n<1)return;s.coin-=n*KINDS[kd].cost;hook("bird",openMany(kd,n,P("train")?2:1))}
const GOALS=[
 {n:"첫 봉투 뜯기",c:()=>[s.tears,1],x:5,o:""},
 {n:"봉투 5번 뜯기",c:()=>[s.tears,5],x:8,o:"사무실: 업그레이드"},
 {n:"업그레이드 3개 사기",c:()=>[Object.values(s.up).reduce((a,b)=>a+b,0),3],x:10,o:""},
 {n:"항구 엽서 8종 모으기",c:()=>[have(0),8],x:15,o:"화로"},
 {n:"눈꽃 산맥 노선 열기",c:()=>[s.route,1],x:10,o:"단골 거래처"},
 {n:"깔끔하게 15번 뜯기",c:()=>[s.clean,15],x:15,o:"비둘기 채용"},
 {n:"비둘기 1마리 채용",c:()=>[U("auto"),1],x:15,o:"손님 부탁"},
 {n:"손님 부탁 1번 들어주기",c:()=>[s.guests,1],x:15,o:""},
 {n:"산맥 엽서 12종",c:()=>[have(1),12],x:20,o:"두툼한 봉투"},
 {n:"모래 왕국 노선 열기",c:()=>[s.route,2],x:10,o:"분류 기계, 금빛 봉투"},
 {n:"열기 ×2.0까지 올리기",c:()=>[s.maxheat,1],x:15,o:""},
 {n:"금빛 봉투 1개 뜯기",c:()=>[s.golds,1],x:20,o:"은박 인쇄"},
 {n:"엽서 45종 모으기",c:()=>[stats().total,45],x:20,o:"소모품"},
 {n:"등불 야시장 노선 열기",c:()=>[s.route,3],x:15,o:"지점 이전"},
 {n:"지점 이전 1번",c:()=>[s.moves,1],i:3,o:"영구 강화"},
 {n:"영구 강화 3개 배우기",c:()=>[s.permN||0,3],i:2,o:""},
 {n:"봉투 30만 개 뜯기",c:()=>[s.opened,3e5],i:2,o:""},
 {n:"손님 부탁 15번",c:()=>[s.guests,15],i:3,o:""},
 {n:"구름 정거장 노선 열기",c:()=>[s.route,4],i:3,o:""},
 {n:"금빛 봉투 10개 뜯기",c:()=>[s.golds,10],i:3,o:""},
 {n:"봉투 80만 개 뜯기",c:()=>[s.opened,8e5],i:3,o:""},
 {n:"엽서 별 모두 합쳐 750개",c:()=>[stats().stars,750],i:4,o:""},
 {n:"유리 심해 노선 열기",c:()=>[s.route,5],i:4,o:""},
 {n:"지점 이전 2번",c:()=>[s.moves,2],i:4,o:""},
 {n:"봉투 130만 개 뜯기",c:()=>[s.opened,1.3e6],i:4,o:""},
 {n:"금빛 봉투 25개 뜯기",c:()=>[s.golds,25],i:4,o:""},
 {n:"달 뒷마을 노선 열기",c:()=>[s.route,6],i:6,o:""},
 {n:"손님 부탁 40번",c:()=>[s.guests,40],i:5,o:""},
 {n:"엽서 별 모두 합쳐 1,000개",c:()=>[stats().stars,1000],i:6,o:""},
 {n:"깔끔하게 400번 뜯기",c:()=>[s.clean,400],i:6,o:""},
 {n:"별 종착역 노선 열기",c:()=>[s.route,7],i:8,o:""},
 {n:"엽서 별 모두 합쳐 1,220개",c:()=>[stats().stars,1220],i:6,o:""},
 {n:"종착역 엽서 20종 완성",c:()=>[have(7),20],i:8,o:"마지막 편지"},
 {n:"마지막 편지 배달하기",c:()=>[s.done?1:0,1],i:0,o:"",last:1}];
const goalOk=()=>{const g=GOALS[s.goal];if(!g)return false;const[a,b]=g.c();return a>=b};
const goalPay=g=>g.x?g.x*KINDS[s.route].cost:0;
function claim(){const g=GOALS[s.goal];if(!goalOk())return null;if(g.x)earn(goalPay(g));if(g.i)s.ink+=g.i;s.goal++;return g}
function deliver(){if(s.goal!==GOALS.length-1||s.done||s.coin<FINAL())return false;s.coin-=FINAL();s.done=Math.max(1,Math.round(s.play));return true}
const ITEMS=[{k:"luck",n:"네잎클로버",d:"60초 동안 높은 등급 확률 상승",m:40},{k:"boost",n:"야근 커피",d:"60초 동안 수익 2배",m:60}];
const itemCost=t=>Math.floor(Math.max(t.m*KINDS[s.route].cost,s.rate*30));
function second(){
 const e0=s.earn-(s._e||0);s.rate=s.rate*.95+Math.max(0,e0)*.05;s._e=s.earn;
 s.play++;s.stuck++;s.runT++;earn(income());if(s.boost>0)s.boost--;if(s.luck>0)s.luck--;
 tick+=birdN()/6;if(tick>=1){const n=Math.floor(tick);tick-=n;birds(n)}
 if(s.goal>=7){const g=s.guest;if(!g){if(--s.wait<=0)s.guest={...ORDERS[Math.floor(Math.random()*4)],c:0}}else if(!g.ok&&--g.left<=0){s.guest=null;s.wait=25;hook("gone")}}
 if(P("book")&&s.bookOn)for(const u of UPS)for(let i=0;i<3&&cost(u)<s.coin*.1;i++)if(!buy(u))break;
}
const cool=dt=>{heat=Math.max(0,heat-dt*.45/(1+.3*U("heat")))};
function migrate(o){ // v6 이전 기록: 앨범과 소인만 이어받고 운영은 새로 시작
 if(o.v>=6)return Object.assign(fresh(),o);
 const n=fresh();for(const k of["own","foil","won","mute","ink","perm"])if(o[k])n[k]=o[k];n.shelf=(o.shelf||[]).slice(0,3);for(const p of PERM)if(n.perm[p.k]>p.max)n.perm[p.k]=p.max;return n}
if(typeof module!=="undefined")module.exports={GN:()=>GOALS.length-1,fee,buyPacks,finishHand,setFinal(x){FINALFEE=x},get s(){return s},set s(v){s=v;cache=null},UPS,PERM,KINDS,GOALS,over,cost,shown,buy,tearOnce,second,cool,openRoute,routeReady,nextRoute,claim,goalOk,move,canMove,gain,buyPerm,P,U,reward,deliver,FINAL,stats,birdN,income,mult,reset(){s=fresh();heat=0;tick=0;cache=null}};
