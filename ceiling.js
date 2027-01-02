/* Two games the boys had already maxed out. Now there is somewhere left to go */
/* ---------- Grip It and Rip It: catch one pure and that ball was free, and he swings harder at the next one ---------- */
const ldH=()=>mode=='fun'&&FUN&&FUN.k=='ld';
const fbCE=funBag;funBag=function(){fbCE();if(ldH()&&FUN.ht)bag[0].max*=1+.03*FUN.ht};
const zwCE=zoneW;zoneW=function(){const z=zwCE();return ldH()&&FUN.ht?z*Math.pow(.965,FUN.ht):z};
const spCE=proSpeed;proSpeed=function(h){const v=spCE(h);return ldH()&&FUN.ht?v*Math.max(.62,1-.03*FUN.ht):v};
const stCE=strike;strike=function(){if(!ldH()||st!='meter'||!cl)return stCE();const F=FUN;F.pu=Math.abs(mE())<zoneW()&&carry>=cl.max*.9?1:0;stCE()};
const fdCE=funDone;funDone=function(how){const F=FUN,p=ldH()&&F.pu;fdCE(how);if(!ldH())return;F.pu=0;const y=F.log[F.log.length-1];if(!p||!y)return;F.n--;F.ht=(F.ht||0)+1;note(`${y} yards, and pure. That ball was free.`)};
const fuCE=funUI;funUI=function(){fuCE();if(!ldH()||!FUN.ht)return;$('tip').textContent=`Free ball. ${FUN.ht*3}% more power, smaller sweet spot.`;show('tip',true)};
/* ---------- Knockout: five was never everybody ---------- */
/* who is left, and where you are playing next */
function koMore(X){const l=FIELD.map(f=>f[0]).filter(n=>n in PRO&&n!=FUNW&&!X.out.includes(n)&&!X.al.includes(n)),k=X.out.length<6?3:1,A=shuf(l).slice(0,Math.max(0,Math.min(k,3-X.al.length)));X.al.push(...A);while(X.H.length<=X.i+1){if(!X.hp||!X.hp.length)X.hp=shuf(HOLES.map((h,i)=>i).filter(i=>HOLES[i].par<5&&!KOH.includes(i)));X.H.push(X.hp.pop())}return A}
const krCE=koRoll;koRoll=function(){krCE();const X=RUN7,o=X.out.length-5;if(o<0)return;const h=HOLES[X.H[X.i]],p9=.35+o*.11;for(const n of X.al)if(Math.random()<p9)X.S[n]=Math.max(h.par-(o>7?2:1),X.S[n]-1);X.wst=X.al.reduce((a,n)=>X.S[n]>X.S[a]?n:a,X.al[0])};
