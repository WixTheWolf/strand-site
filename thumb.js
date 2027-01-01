/* Your thumb is the club. Pull down and he takes it back, flick up through the ball and he hits it. One move, no meter to tap.
   How straight the flick was is how straight it goes. Letting go without a flick still brings up the old timing bar, so nobody has to relearn anything. */
const TH={b:clamp(+(mem('strand-thb')||0)||0,-.2,.2),n:+(mem('strand-thn')||0)||0,ar:0};
const thOnf9=()=>!(typeof swOK!='undefined'&&swOK())&&!bot&&!botUp();
/* full power is this far down. Less if he started low, so a flick never begins on the home bar */
const thLen=y=>clamp(innerHeight-70-y,130,Math.min(innerHeight*.38,300));
/* 0 to 1: how far back the club should be right now */
function thPull(){const d=dr;if(!d||d.m!='pull'||st!='aim'||!(carry>.2))return 0;const u=clamp(carry/(cl.max||1)/.16,0,1);return d.up?u*mix(1,.35,d.pr||0):u}
function thDown(e){thHand(0);return{x:e.clientX,y:e.clientY,id:e.pointerId,a0:aim,L:thLen(e.clientY),m:'',S:[[e.clientX,e.clientY,e.timeStamp||performance.now()]],up:null,pr:0}}
const thOff=()=>{document.body.classList.remove('pl9');thLine()};
function thSet(d,x,y){const dx=x-d.x,k=Math.min(innerWidth,700),w=d.m=='pull'?Math.sign(dx)*Math.max(0,Math.abs(dx)-8):dx;aim=clamp(d.a0+w/k*(cl.a?.55:.7),-.8,.8);if(d.m=='pull')carry=clamp((y-d.y-10)/d.L,0,1)*cl.max}
function thMove(e){const E=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const q of E.length?E:[e]){if(!dr||st!='aim')return;thPt(q.clientX,q.clientY,q.timeStamp||e.timeStamp||performance.now())}if(dr&&st=='aim'){preview();if(dr.m=='aim')show('carry',false);thLine()}}
function thPt(x,y,t){const d=dr,S=d.S,l=S[S.length-1];if(t<l[2])t=l[2];S.push([x,y,t]);if(S.length>60)S.shift();const dx=x-d.x,dy=y-d.y;
  if(!d.m){if(Math.hypot(dx,dy)<9)return;d.m=Math.abs(dx)>1.4*Math.abs(dy)||dy<0?'aim':'pull';document.body.classList.add('pl9')}
  if(d.m=='aim'){if(dy>34&&dy>Math.abs(dx)*.5){d.m='pull';TH.ar=0}else{thSet(d,x,y);carry=clamp(cl.a?Math.hypot(target.x-pos.x,target.z-pos.z):pinDist(),.4,cl.max);TH.ar=1;return}}
  if(thOnf9()){let j=S.length-1;while(j>0&&t-S[j-1][2]<=60)j--;if(S.length>1&&j==S.length-1)j--;const q=S[j],vy=(y-q[1])/Math.max(6,t-q[2]),V=cl.a?.5:.34;
    if(!d.up&&vy<-V){let m=y;for(let i=S.length-1;i>=0&&t-S[i][2]<280;i--)m=Math.max(m,S[i][1]);/* the last moment he was at the bottom: waiting up there costs nothing */let i=S.length-1;while(i>0&&S[i][1]<m-2)i--;const p=S[i];if(p[1]-d.y>18){d.up={x:p[0],y:p[1],t:p[2]};thSet(d,p[0],p[1])}}
    if(d.up){const h=d.up.y-y,all=d.up.y-d.y;d.pr=clamp(h/all,0,1);/* he changed his mind, or is only easing off the power */if(vy>-.1&&t-d.up.t>150||h<-6){d.up=null;d.pr=0}else{if(h>=Math.max(24,all*.62)&&h/Math.max(12,t-d.up.t)>V*.7)thHit(x,y,t);return}}}
  thSet(d,x,y)}
function thUp(){const d=dr;dr=null;if(!d)return;if(st!='aim')return thOff();
  if(d.up){const q=d.S[d.S.length-1],h=d.up.y-q[1];if(h>=Math.max(16,(d.up.y-d.y)*.25)){dr=d;return thHit(q[0],q[1],q[2])}}
  thOff();if(!d.m)return;if(d.m=='aim'){preview();show('carry',false);return}if(carry>.3)swing();else{carry=0;preview()}}
/* how far off straight counts as all the way off, by how hard he asked it to be */
const thWide=()=>[.62,.52,.43][window.WK?0:liveT()?roomDf():tempo]||.62;
function thHit(x,y,t){const d=dr,p=d.up,h=Math.max(8,p.y-y),dt=Math.max(14,t-p.t),v=h/dt;dr=null;
  /* straight is straight up, or straight back to where he started, or anything in between. And it learns which way your thumb leans */
  const a=Math.atan2(x-p.x,h),r=clamp(Math.atan2(d.x-p.x,Math.max(20,p.y-d.y)),-.3,.3),lo=Math.min(0,r),hi=Math.max(0,r),c=a-TH.b,er=c<lo?c-lo:c>hi?c-hi:0,raw=a<lo?a-lo:a>hi?a-hi:0;
  if(Math.abs(raw)<.36){TH.b=clamp(TH.b*.92+raw*.08,-.2,.2);mem('strand-thb',TH.b.toFixed(3))}TH.n++;mem('strand-thn',String(TH.n));
  const full=cl.a&&cl.n!='Chip',q=full?mix(.86,1,ss(.4,1,v)):1;carry*=q;
  let e=er/thWide()*(cl.a?mix(.85,1.18,clamp(carry/(cl.max||1),0,1)):.85);if(LV.jolt>0)e+=(Math.random()<.5?-1:1)*.3*LV.jolt;
  document.body.classList.remove('pl9');document.body.classList.add('fk9');thLine();const top=topOf();FLK={e:clamp(e,-1,1),v};
  try{swing();if(st=='meter'){/* nerves, drinks and everything else that used to speed up the bar now make a crooked flick worse */
      const b0=(cl.a?mix(1.2,.8,carry/cl.max):1.1)*TEMPO[window.WK?0:liveT()?roomDf():tempo][1]*(calm&&!liveT()?1.4:1);FLK.e=clamp(FLK.e*Math.pow(clamp(b0/mD,.75,2.4),.8),-1,1);
      sw.f=Math.max(sw.f,top*.5);sw.d9=cl.a?.12:.10;const z=zoneW(),e9=Math.abs(mE());strike();if(q<.95&&$('mtL').textContent=='Pure strike')$('mtL').textContent='Straight, but soft';thTrace(d,[x,y],e9<z?0:e9<.34?1:2);thWhoosh(v)}}
  finally{FLK=null;if(st!='swing')sw.d9=0}}
function thWhoosh(v){if(muted||!ac||ac.state!='running'||!cl.a)return;const n=ac.sampleRate*.16|0,B=ac.createBuffer(1,n,ac.sampleRate),D=B.getChannelData(0);for(let i=0;i<n;i++)D[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n)**2;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=B;f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(500,ac.currentTime);f.frequency.exponentialRampToValueAtTime(1500+900*clamp(v,0,3),ac.currentTime+.12);g.gain.value=.22+.1*clamp(v,0,3);s.connect(f);f.connect(g);g.connect(master||ac.destination);s.start()}
/* ---------- What the thumb sees ---------- */
{const s=document.createElement('style');s.textContent=`#thS{position:fixed;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;overflow:visible}#thS[hidden]{display:none}
#thB{fill:#ffffff1f;stroke:#fff;stroke-width:2.5}#thL{stroke:#ffffff9c;stroke-width:3;stroke-linecap:round;stroke-dasharray:1 9}#thP{fill:none;stroke-width:7;stroke-linecap:round;stroke-linejoin:round;opacity:0}#thP.on{animation:thF 1s ease-out both}@keyframes thF{0%,35%{opacity:.95}100%{opacity:0}}
#thH{position:fixed;left:72%;top:42%;z-index:2;width:54px;height:54px;margin:0 0 0 -27px;border-radius:50%;background:#ffffff42;box-shadow:inset 0 0 0 2.5px #fff,0 2px 14px #0008;pointer-events:none;animation:thD 2.6s cubic-bezier(.45,0,.3,1) infinite}#thH[hidden]{display:none}
@keyframes thD{0%{transform:translateY(0);opacity:0}12%{opacity:1}55%{transform:translateY(15vh);opacity:1}64%{transform:translateY(15vh);opacity:1}76%{transform:translateY(-9vh);opacity:.9}84%,100%{transform:translateY(-12vh);opacity:0}}@media(prefers-reduced-motion:reduce){#thH{animation-duration:5s}}
body.fk9 #mtb{display:none}body.fk9 :is(#sg7,#tuB,#map,#spB,#puB,#rdB,#grB,#drB,#moB){opacity:0!important;pointer-events:none!important}body.fk9 #meter b{font-size:22px}
/* hands on the club: everything that is not the shot gets out of the way */
body.pl9 :is(#foot,#say,#map,#tuB,#spB,#puB,#rdB,#grB,#drB,#sg7,#cash,#me,#pop7,#tip,#hr7,#cd7,#lvB,#vcB,#cad,#np,#moB,#ckB,#wBt){opacity:0!important;pointer-events:none!important;transition:opacity .12s}
/* standing over it: hole, wind, distance, club. The rest is behind More */
body.ai9:not(.mo9) :is(#tuB,#spB,#puB,#rdB,#drB,#mood,#cash){opacity:0!important;pointer-events:none!important;visibility:hidden}body.ai9:not(.mo9):not(.mt9) #map{opacity:0!important}body.ai9:not(.mo9) #menuB{display:none}
body.lv7.ai9:not(.mo9) #me{opacity:0!important}body.mo9 #menuB{position:fixed;left:50%;transform:translateX(-50%);bottom:88px;min-height:46px;padding:0 22px;z-index:2}@media(max-height:560px){body.pl9 #pin{opacity:0!important}}#moB{min-width:76px}#moB[hidden]{display:none}@media(max-height:480px){body.mo9 #menuB{bottom:82px}}`;document.head.append(s);
 const w=document.createElement('div');w.innerHTML='<svg id="thS" aria-hidden="true" hidden><line id="thL"/><circle id="thB" r="23"/><polyline id="thP"/></svg><i id="thH" aria-hidden="true" hidden></i>';document.body.append(...w.children);
 const b=document.createElement('button');b.id='moB';b.type='button';b.className='q';b.hidden=true;b.textContent='More';b.setAttribute('aria-expanded','false');$('foot').append(b);b.onclick=()=>thMore(!document.body.classList.contains('mo9'))}
function thMore(v){document.body.classList.toggle('mo9',!!v);$('moB').textContent=v?'Less':'More';$('moB').setAttribute('aria-expanded',!!v)}
/* the ball you are pulling back from, and the string to your thumb */
function thLine(){const d=dr,on=!!d&&d.m=='pull'&&st=='aim',S=$('thS');if(!on){$('thL').style.display=$('thB').style.display='none';return}S.toggleAttribute('hidden',false);const q=d.S[d.S.length-1],L=$('thL');L.style.display=$('thB').style.display='';$('thP').classList.remove('on');$('thB').setAttribute('cx',d.x);$('thB').setAttribute('cy',d.y);const l=Math.hypot(q[0]-d.x,q[1]-d.y)||1,k=Math.min(1,24/l);L.setAttribute('x1',d.x+(q[0]-d.x)*k);L.setAttribute('y1',d.y+(q[1]-d.y)*k);L.setAttribute('x2',q[0]);L.setAttribute('y2',q[1])}
/* then the line you actually swung on, in the color of how good it was */
function thTrace(d,e,g){const P=$('thP'),p=d.up,L=d.S.filter(s=>s[2]>=p.t).map(s=>[s[0],s[1]]);L.push(e);const u=[e[0]-p.x,e[1]-p.y],l=Math.hypot(...u)||1;L.push([e[0]+u[0]/l*120,e[1]+u[1]/l*120]);$('thS').toggleAttribute('hidden',false);P.setAttribute('points',L.map(q=>q.map(v=>v.toFixed(1)).join()).join(' '));P.style.stroke=['#39f0cd','#ffffff','#ff7a3c'][g];P.classList.remove('on');P.getBoundingClientRect();P.classList.add('on')}
/* the first few times, a ghost thumb shows him how */
function thHand(v){$('thH').hidden=!v}
const thCan=()=>st=='aim'&&!bot&&!botUp();
const kitT=kit;kit=function(){kitT();const a=thCan(),r=a&&!(window.RG&&RG())&&/^(round|cup|practice)$/.test(mode)&&thOnf9();document.body.classList.toggle('ai9',r);document.body.classList.toggle('mt9',!shots&&!!hole&&hole.par>3);$('moB').hidden=!r;if(!r)thMore(0)};
const adrT=address;address=function(...a){document.body.classList.remove('fk9','pl9');TH.ar=0;thMore(0);const r=adrT(...a);kit();thHand(thCan()&&thOnf9()&&real&&mode!='contest'&&TH.n<3);return r};
const firT=fire;fire=function(...a){thHand(0);document.body.classList.remove('pl9','ai9');return firT(...a)};
const homT=home;home=function(...a){dr=null;thHand(0);document.body.classList.remove('fk9','pl9','ai9','mo9');return homT(...a)};
