/* Real handicaps. Every hole a man finishes goes in his book, good or bad, and after nine of them he has a number.
   That number gives the strokes, and it is also how hard the computer's guys come at him. Nobody gets to pick his own */
const HC=(()=>{const o=memJ('strand-hc');return o&&typeof o=='object'&&!Array.isArray(o)?o:{}})(),HCMIN=9,HCMAX=36;
/* who is really holding the phone. Playing as Drew does not get you Drew's number */
function hcKey(n){const C=mode=='cup'&&CUP?CUP.humans.length:mode=='round'&&RD&&!RD.live?RD.players.filter(p=>!p.bot).length:1;return ME&&C<2?ME.name:n}
/* in tenths, like the real one. Below zero is better than scratch, and that gets written with a plus */
function hcN(k){const l=HC[k];if(!Array.isArray(l)||l.length<HCMIN)return null;const s=l.slice(-HCMAX).map(x=>+x||0).sort((a,b)=>a-b);s.length-=s.length/9|0;return clamp(Math.round(s.reduce((a,x)=>a+x,0)/s.length*180),-360,400)}
const hcTx=t=>t<0?'+'+(-t/10).toFixed(1):(t/10).toFixed(1),hcMe=()=>ME?hcN(ME.name):null,hcLeft=()=>ME?Math.max(0,HCMIN-(HC[ME.name]||[]).length):HCMIN;
function hcAdd(n,d){const k=hcKey(n);if(!k||!Number.isFinite(d)||!hole||hole.wild)return;const l=Array.isArray(HC[k])?HC[k]:HC[k]=[],was=l.length;l.push(clamp(Math.round(d),-4,5));if(l.length>HCMAX)l.splice(0,l.length-HCMAX);const K=Object.keys(HC);if(K.length>40)delete HC[K.find(x=>x!=k)];mem('strand-hc',JSON.stringify(HC));if(was==HCMIN-1&&ME&&k==ME.name)HCNEW=1}
let HCNEW=0;
const hoHC=holeOut;holeOut=function(n,pre=''){const ok=!botUp()&&!aced&&!skipB,w=whoN(),v=Math.max(1,n-(CR7||0)),p=hole.par;hoHC(n,pre);if(ok)hcAdd(w,v-p);hcPop()};
const ceHC=cupEnd;cupEnd=function(){const p=hole.par,L=(U||[]).filter(u=>u.who.length==1&&u.score&&!u.fold&&CUP.humans.includes(u.who[0])).map(u=>[u.who[0],u.score-p]);ceHC();for(const q of L)hcAdd(...q);hcPop()};
/* the day he gets one */
function hcPop(){if(!HCNEW)return;HCNEW=0;setTimeout(()=>{const t=hcMe();if(st=='end'&&t!=null)pop7(`Nine holes in the book. You play to ${hcTx(t)}`,'s',4200)},3400)}
/* ---------- Strokes. Locked on the first tee, like they should be ---------- */
function hcP(n){const C=CUP;if(mode!='cup'||!C||!C.humans.includes(n))return HCP[n];C.hc9=C.hc9||{};if(!(n in C.hc9)){const t=hcN(hcKey(n));C.hc9[n]=t==null?HCP[n]:t/10}return C.hc9[n]}
const hcR=(n,holes)=>{const t=hcN(ME&&chosen.length<2&&n==chosen[0]?ME.name:n);return Math.round((t==null?HCP[n]||0:t/10)*holes/18)};
/* how hard they come at you. Scratch or worse, they are themselves. Better than that and they start hitting it like they mean it */
function hcK(){if(mode!='cup'||!CUP||CUP.humans.length!=1||window.EMUL)return 1;const C=CUP,h=C.humans[0];hcP(h);const t=hcN(hcKey(h));if(t==null)return 1;return HCKF(C.hc9[h])}
let HCKF=h=>h>=0?1:1-clamp(-h,0,18)*.022;
const lvHC=proLv;proLv=function(){const L=lvHC(),k=hcK();if(k!=1)for(let i=2;i<6;i++)L[i]*=k;return L};
/* ---------- Live rooms: the host can turn strokes on ---------- */
window.hcL=()=>{const t=hcN(hcKey(LV.name||''));if(LV.g&&!LV.g.over&&LV.gi==LV.g.i){if(LV.hci!=LV.g.i){LV.hci=LV.g.i;LV.hcv=t}return LV.hcv}return t};
const hcQ=q=>{const v=q.id==LV.me?hcL():q.raw&&q.raw.hc;return Number.isFinite(v)?clamp(v,-360,400):null},hcIn=()=>[...LV.P.values()].filter(q=>q.j>0&&(!LV.g||LV.g.over||q.i==LV.gi||q.id==LV.me)),skOn=()=>{const H=hostL();return LV.g&&!LV.g.over?!!LV.g.sk:!H||H.id==LV.me?!!LV.sk:!!(H.raw&&H.raw.sk)};
/* how many he gets over N holes, off the best man in the room */
function stkN(q,N){const v=hcQ(q);if(v==null)return 0;const lo=Math.min(...hcIn().map(hcQ).filter(x=>x!=null));return clamp(Math.round((v-lo)/10*N/18*.9),0,N)}
const stkR=(k,i)=>{const H=LG9[k],d=x=>HOLES[H[x]].yds/HOLES[H[x]].par;return H.map((h,x)=>x).sort((a,b)=>d(b)-d(a)||a-b).indexOf(i)};
window.stkAt=(q,k,i)=>!!(LV.g&&LV.g.sk&&LG9[k]&&k!='ko'&&i>=0&&i<LG9[k].length&&stkR(k,i)<stkN(q,LG9[k].length));
stkL=(q,k)=>{if(!LV.g||!LV.g.sk||!LG9[k]||k=='ko')return 0;const c=q.id==LV.me?LV.card:q.c||[];let n=0;for(let i=0;i<LG9[k].length;i++)if(c[i]&&stkAt(q,k,i))n++;return n};
window.stkTx=q=>{if(!skOn())return'';const g=LV.g,on=g&&!g.over&&g.sk;if(on&&(!LG9[g.k]||g.k=='ko'))return'';const v=hcQ(q);if(v==null)return'no handicap yet';const n=on?stkN(q,LG9[g.k].length):0;return`plays to ${hcTx(v)}`+(n?`, gets ${n}`:'')};
{const b=document.createElement('button');b.id='lvK';b.type='button';b.className='q';$('lvD').after(b);b.onclick=()=>{if(!amHost()||fairOn())return;LV.sk=LV.sk?0:1;pushL();tellL();uiL()};const s=document.createElement('style');s.textContent='#lvL small::first-letter{text-transform:uppercase}#lvK{width:100%;margin-top:10px;line-height:1.25;min-height:56px}#lvK small{display:block;font-weight:500;font-size:13px;opacity:.9}#lvK:disabled{opacity:1;box-shadow:none;background:#0d2136}';document.head.append(s)}
const uiHC=uiL2;uiL2=function(){uiHC();if(!(LV.net&&LV.j>0))return;const b=$('lvK'),h=amHost(),on=skOn(),t=document.createElement('small');b.disabled=!h||!!fairOn();t.textContent=on?'Off how each man really scores in here. He needs nine holes first.':'Everybody plays even.'+(h&&!fairOn()?' Tap to even it out.':'');b.replaceChildren('Handicap strokes: '+(on?'on':'off'),t)};
/* ---------- Where he can see it ---------- */
function hcCard(){const c=ggE('div','bc'),t=hcMe(),n=ME?(HC[ME.name]||[]).length:0;c.append(ggE('b','',t==null?'No handicap yet':`You play to ${hcTx(t)}`),ggE('p','',t==null?`Finish ${scN(hcLeft(),'more hole')} anywhere in the game and you get a real number.`:`From your last ${n} holes on this phone.${t<0?' That is better than scratch, so the boys get strokes off you, and the computer plays you harder.':' It sets the strokes in The Foursome, Your Move and live rooms.'}`));return c}
const meHC=LBU.me;LBU.me=()=>{const O=meHC();if(ME)O.splice(1,0,hcCard());return O};
/* and on the way to the first tee */
const p4HC=p4UI;p4UI=function(){p4HC();const t=ME?hcMe():null;if(t!=null)$('p4L').textContent+=` You play to ${hcTx(t)}.`+(t<0?' They get strokes, and they come at you harder.':'')};
