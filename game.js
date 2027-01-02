/* The game: rounds, contest, practice, input, cameras, scorecard and leaderboards */
let st='load',mode='round',cur=-1,pos={x:0,y:0,z:0},prev=pos,b=null,shots=0,aim=0,carry=0,cl=null,bag=[],ci=0,base=0,target=null,lie='tee',rec=[],acc=0,acc4=0,tNow=0,slow=1,intro=0,land=-1,rest=0,path=[],aced=false,fly=null,busy=false;
const FOURL=['Sunrise at Gamble Sands. Four friends, one river, no warm up.','It is reachable. That is the trap.','The sun is going down and everything is on this hole.','One green. No land. Good luck.','Go around it like an adult, or go over it like an idiot.','Miss it anywhere. It comes back.','Hit a cart, take a stroke off. The drivers know. They came anyway.'];let hits=0,RD=null,ballN=0,bestB=null,over=null;
/* eng: where the club meets the ball, x draw to fade, y topspin to backspin. mT, mD: strike meter clock. gw: the wind this shot flies in */
/* gv: camera is over at the green, reading it. nearG: close enough to see the grid from the ball */
let mT=0,mD=1,gw=wind,gridOn=true,gv=false,nearG=false;const eng={x:0,y:0},LK={rough:1.5,sand:1.4,beach:1.4,rock:1.6},LN={rough:.05,sand:.06,beach:.06,rock:.06};
const cp=V(0,0,0),ct=V(0,0,0),dcp=V(0,0,0),dct=V(0,0,0);
const film=v=>document.body.classList.toggle('film',v),show=(i,v)=>$(i).hidden=!v,note=t=>{$('tip').textContent=t;show('meter',false);show('tip',true);film(false)};
const mem=(k,v)=>{if(k=='strand-round'&&v!==undefined){if(window.LVON)return;if(RD&&RD.o)k='strand-round-gs'}try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}},memJ=k=>{try{return JSON.parse(mem(k)||'null')}catch(e){return null}};
/* strike timer: how long the marker takes, as a multiple of the quickest */
const TEMPO=[['Relaxed',2.2],['Steady',1.5],['Tour',1]];let tempo=clamp(+(mem('strand-tempo')||0)||0,0,2);
/* green speed, 0 slow to 1 fast: set by the round, quicker as the day dries out, slower again with the night dew on hole 9 */
const greenAt=i=>clamp(greenA0(i)-(rlOn()?rlDew(i)*.4:0),0,1),greenA0=i=>{if(!nine()||!RD)return .5;const r=seeded(RD.seed+71);r();return clamp(r()*.6+(i>15?.22+(i-16)*.012:i>8?(i-8)*.12:i*.06-(i==8?.35:0)),0,1)},greenN=i=>{const f=greenAt(i);return f<.36?'Slow':f>.64?'Fast':'Medium'};
/* punch: a low runner with a mid iron or wedge */
let punch=false;const canP=c=>!!c&&c.i>0&&c.i<9;
/* computer rivals: name, level, then how far they miss: aim and speed on full shots, aim and speed on putts */
const RIV=[['None'],['Sandy','easy',.12,.1,.08,.12],['Marlin','steady',.07,.06,.045,.07],['Captain','tough',.035,.03,.02,.035]];
let rv=clamp(+(mem('strand-rival')||0)||0,0,3),bot=null,skipB=false;
const nine=()=>mode=='round'||mode=='cup',botUp=()=>nine()&&RD&&RD.players[RD.turn]?RD.players[RD.turn].bot||0:0;
/* this hole's stats: putts, green in regulation, fairway hit */
let hs={p:0,g:0,f:0};
/* mull: how things stood before the last shot, for the one mulligan each player gets per round */
let mull=null;
const pinDist=()=>Math.hypot(pos.x-PIN.x,pos.z-PIN.z),fmt=n=>n<=0?'Ace':(n>=12?Math.floor(n/12)+' ft ':'')+(n%12)+' in',far=d=>d<18?Math.max(1,Math.round(d*3.281))+' ft':Math.round(d*YD)+' yd';
const rel=n=>n==0?'even':n>0?'+'+n:'\u2212'+-n,PARS=HOLES.slice(0,9).map(h=>h.par),PAR=PARS.reduce((a,c)=>a+c);
/* The contest winds: direction in radians, metres per second. The same for every player. */
const WINDS=[[.9,3.6],[3.7,4.9],[5.3,5.8]];
function newWind(){let a,s;if(mode=='contest')[a,s]=WINDS[ballN];else{const r=nine()||window.WK?seeded((window.WK||RD).seed+cur*977):Math.random;r();a=r()*6.283;s=(2.5+r()*6)*(rlOn()&&!window.WK?rlWm(cur):1)}wind.x=Math.sin(a)*s;wind.z=-Math.cos(a)*s;flag.rotation.y=Math.atan2(-wind.z,wind.x)}

/* ---------- Real footage ---------- */
const M=f=>'media/'+f.replace(/^y(20\d\d)/,'h$1'),duck=v=>{try{if(master&&!muted)master.gain.setTargetAtTime(v?.12:.9,ac.currentTime,v?.06:.3)}catch(e){}};
/* the year film over the loading slate: resolves when it ends, is tapped away, or cannot play */
let skipFilm=null;
function yearFilm(i){const y=YEARS[i].y,F=$('film'),v=$('fv');skipFilm=null;F.classList.remove('out');if(!REEL.includes(y)){F.hidden=true;return null}
  $('fbg').style.backgroundImage=`url(${M('y'+y+'.jpg')})`;v.poster=M('y'+y+'.jpg');F.hidden=false;
  return new Promise(ok=>{let t;const end=()=>{clearTimeout(t);v.onended=v.onerror=null;if(skipFilm==end)skipFilm=null;ok()};skipFilm=end;const still=()=>{clearTimeout(t);t=setTimeout(end,2600)};
    t=setTimeout(end,11000);if(calm)return still();v.onended=end;v.onerror=still;v.muted=true;v.src=M('y'+y+'.mp4');const p=v.play();if(p)p.catch(still)})}
function filmOff(){const F=$('film'),v=$('fv');if(F.hidden)return;F.classList.add('out');setTimeout(()=>{if(F.classList.contains('out')){F.hidden=true;v.pause();v.removeAttribute('src');v.load()}},950)}
/* short real clips as reactions, with their own sound */
let seen={},primed=0,tvN=0;const tv=$('tvv');
function prime(){if(primed)return;primed=1;fxLoad();/* the booth is seven megabytes: it lets a film go first */{let n9=0;const k9=setInterval(()=>{const v=$('fv'),e=v.buffered&&v.buffered.length?v.buffered.end(v.buffered.length-1):0;if(st=='load'&&!$('film').hidden&&!(v.duration&&e>v.duration-1)&&++n9<25)return;if(++n9<3)return;clearInterval(k9);tkLoad('real');tkLoad('booth')},1000)}cutPrime();tv.src=M('r_bye.mp4');tv.muted=false;const p=tv.play();if(p)p.then(()=>{if(!$('tv').classList.contains('on'))tv.pause()}).catch(()=>{})}
function react(n,once){if(calm||st!='end'&&botUp()||once&&seen[n])return false;seen[n]=1;const id=++tvN,go2=()=>{if(id!=tvN)return;$('tvc').textContent=CLIP[n];$('tv').classList.add('on');if(!tv.muted)duck(1)};
  $('tv').classList.remove('on');tv.onplaying=go2;tv.onended=()=>{if(id==tvN)setTimeout(()=>id==tvN&&tvOff(),500)};tv.onerror=()=>{if(id==tvN)tvOff()};tv.src=M('r_'+n+'.mp4');tv.muted=muted;const p=tv.play();if(p)p.catch(()=>{if(id==tvN){tv.muted=true;tv.play().catch(()=>{})}});return true}
function tvOff(){tvN++;$('tv').classList.remove('on');tv.onplaying=null;if(primed)tv.pause();duck(0)}
/* full screen player */
let yT=0;function watch(f,cap,story){const v=$('sv');tvOff();v.poster=f=='reel'?M('y2018.jpg'):M(f+'.jpg');v.src=M(f+'.mp4');v.muted=false;$('svc').textContent=cap;v.ontimeupdate=story?()=>{let t=v.currentTime,k=0;while(k<REEL.length-1&&t>=REEL_S[k])t-=REEL_S[k++];const y=YEARS.find(y=>y.y==REEL[k]);if(yT!=y.y||!$('svc').textContent.startsWith(y.y)){yT=y.y;$('svc').textContent=y.y+', '+y.at}}:null;v.onerror=()=>{$('svc').textContent='That clip could not play here.'};show('show',true);duck(1);const p=v.play();if(p)p.catch(()=>{})}
$('svx').onclick=()=>{const v=$('sv');v.ontimeupdate=v.onerror=null;v.pause();v.removeAttribute('src');v.load();show('show',false);duck(0)};
const story=()=>{prime();watch('reel','',true)};$('wR').onclick=$('cR').onclick=story;

/* ---------- Getting to a tee ---------- */
let flyQ=0;const sHard=()=>Math.hypot(prev.x-PIN.x,prev.z-PIN.z);
const hideAll=()=>{tvOff();cutOff();for(const i of['title','end','post','hud','foot','tip','pin','carry','setup','pick','cardS','menu','board','wall','bb','spB','grB','rdB','puB','spin','meter','drB','say','squad','cupS'])show(i,false);ring.visible=line.visible=trail.visible=false};
async function goHole(i,skip){
  if(busy)return;busy=true;hideAll();if(!nine()||i==0||i==3&&mode=='cup')seen={};endWho=null;endAt=null;hAt=null;film(true);st='load';const h=HOLES[i],S=$('slate');$('sN').textContent=mode=='contest'?'Closest to the pin':h.name;$('sP').textContent=(mode=='contest'?'Three balls, ':`${h.wild?'Wild hole '+(i-11):'Hole '+(h.no||i+1)}, par ${h.par}, `)+h.yds+' yards'+(mode=='contest'?'':`. ${COND[i][0]} degrees, ${COND[i][3]}`)+(nine()?`, ${greenN(i).toLowerCase()} greens`:'');$('sL').textContent='';show('slate',true);const yr=YEARS[i]||{y:2027,at:h.wild?'The Wild Four':'Gamble Sands',line:h.line||FOURL[i-9]},tale=mode=='contest'||mode=='fun'?'':`${yr.y}, ${yr.at}. `+yr.line,FP=mode=='contest'||mode=='fun'?(show('film',false),null):yearFilm(i);S.classList.toggle('reel',!!FP);if(FP)$('sL').textContent=tale;
  try{if(cur!=i){S.classList.add('dark');await tick();if(FP)await filmUp();await buildHole(i,t=>{if(!FP)$('sL').textContent=t;return tick()});cur=i}await Promise.race([panGet(i),new Promise(r=>setTimeout(r,2500))]);if(mode!='contest')await warmMen();$('sL').textContent=tale;if(FP)await FP;
  tee();aimCam();if(calm||skip){cp.copy(dcp);ct.copy(dct);show('slate',false);begin()}else{flyPath();intro=0;st='intro'}draw(.001);S.classList.remove('dark');filmOff()}catch(e){if(!HOMEW)fail('That hole did not build.',e)}busy=false}
function tee(){pos={x:TEE.x,y:ht(TEE.x,TEE.z)+R,z:TEE.z};prev={...pos};shots=0;hits=0;aced=false;rec=[];hs={p:0,g:0,f:0};mull=null;setReal(mode!='contest');ground(cur);if(real)SURF.green[2]=mix(.082,.062,greenAt(cur));setPin();rlDay();newWind();if(mode=='fun')funTee();pickBag()}
/* Rounds get fresh pins, the same for every player. The contest and practice keep the original spot. */
function setPin(){let x=GX+hole.pin[0],z=GZ+hole.pin[1];if(nine()||window.WK){const r=seeded((window.WK||RD).seed+cur*313+7);for(let k=0;k<5;k++)r();
    for(let k=0;k<80;k++){const a=GX+(r()*2-1)*(hole.gr?hole.gr[0]*.8:11),c=GZ+(r()*2-1)*(hole.gr?hole.gr[1]*.8:10);if(greenD(a,c)>-3)continue;if([[0,0],[1.2,0],[-1.2,0],[0,1.2],[0,-1.2]].some(([i,j])=>Math.hypot(...grad(a+i,c+j))>.045))continue;x=a;z=c;break}}
  PIN.x=x;PIN.z=z;dress()}
function flyPath(){const P=[];if(hole.own)P.push(V(-74,8,-92),V(-40,15,-58),V(-14,19,-30),V(6,24,14),V(7,22.5,58));else{const s=hole.seaL?-1:1;for(const[f,l,y]of[hole.sign?[-52,15,7]:[-24,13,5],[-72,16,14],[-PLEN*.4,12,23],[-PLEN*.68,9,22]]){const[x,z]=at(PLEN+f,s*l);P.push(V(x,Math.max(ht(x,z),2)+y,z))}}P.push(dcp.clone());fly=new T.CatmullRomCurve3(P)}
function pickBag(){setEng(0,0);punch=false;gv=false;lie=shots?surf(pos.x,pos.z):'tee';nearG=real&&lie!='tee'&&pinDist()<45;if(mode=='contest'){bag=[{...BAG[4],max:185}];ci=0}else{[bag,ci]=clubs(pinDist(),lie);proBag();if(mode=='fun')funBag()}setClub(ci)}
function setClub(i){ci=clamp(i,0,bag.length-1);cl=bag[ci];const low=punch&&canP(cl);if(low)cl={...cl,a:Math.max(8,cl.a*.55),spin:cl.spin*.6,max:cl.max*.7};const d=pinDist();target={x:PIN.x,z:PIN.z};if(cl.a&&cl.max<d*.97&&hole.par>3){const[,al]=near(pos.x,pos.z),q=at(Math.min(al+cl.max*.95,PLEN),0);target={x:q[0],z:q[1]}}
  base=Math.atan2(target.x-pos.x,pos.z-target.z);aim=0;carry=0;$('cn').textContent=cl.n;$('cx').textContent={tee:'Tee',green:greenN(cur)+' green'+(TFX.dew>.5?', wet':''),mown:'Fairway',rough:'Rough',sand:'Bunker',beach:'Beach',rock:'Cliff'}[lie]+(cl.a?`, ${low?'punch':'max'} ${Math.round(cl.max*YD)} yd`:'');
  $('cl0').disabled=ci==0;$('cl1').disabled=ci==bag.length-1;$('arr').setAttribute('transform',`rotate(${(Math.atan2(wind.x,-wind.z)-base)*57.3})`)}
function aimCam(){if(gv){/* above the near side of the green, on the line from ball to pin */const l=pinDist()||1,ux=(PIN.x-pos.x)/l,uz=(PIN.z-pos.z)/l,r=clamp(15/(.488*cam.aspect),26,48),x=GX-ux*r*.84,z=GZ-uz*r*.84,y=ht(GX,GZ);dcp.set(x,Math.max(y+r*.55,ht(x,z)+4),z);dct.set(GX,y,GZ);return}
  const d=pinDist(),D=Math.min(d,Math.hypot(target.x-pos.x,target.z-pos.z)),k=cl.a?1:clamp(d/14,.45,1),dx=Math.sin(base),dz=-Math.cos(base),back=cl.a?7:mix(4.3,5.4,k),px=pos.x-dx*back,pz=pos.z-dz*back,sx=(cl.a?-.42:.30)*(isL(whoN())?-1:1);
  dcp.set(px+Math.cos(base)*sx,Math.max(ht(px,pz),pos.y-.6)+(cl.a?2.15:mix(2.3,2.0,k)),pz+Math.sin(base)*sx);const f=Math.min(D,cl.a?70:d*.7);dct.set(pos.x+dx*f,mix(pos.y,ht(target.x,target.z),f/D)-(cl.a?0:.1),pos.z+dz*f);if(!cl.a){const q=isL(whoN())?-.12:.12;dct.x+=Math.cos(base)*q;dct.z+=Math.sin(base)*q}if(d>60)dct.y=dcp.y-(f+back)*.085;safe(dcp)}
const begin=()=>mode=='cup'?cupNext():address();
function address(cut){
  if(!cut||mode!='cup')tvOff();sw.ph='';sw.f=0;  st='aim';b=null;bot=botUp()?{lv:mode=='cup'?proLv():RIV[botUp()],n:0,t:0,best:null}:null;film(false);pickBag();aimCam();for(const i of['hud','foot','pin'])show(i,true);show('slate',false);show('carry',false);show('tip',shots<1&&!(mode=='round'&&cur>1&&cur!=RD.o));$('tip').textContent=real?'Pull down, then flick up through the ball. Slide sideways to aim.':'Pull down for power, sideways to aim. Let go to swing.';
  moodUI();const tl=tilt();if(!cl.a){const s=greenN(cur);$('tip').textContent=s=='Fast'?'Fast green. Hit it softer than the number.':s=='Slow'?'Slow green. Hit it firmer than the number.':'Beads roll downhill. Red is steepest.';show('tip',gridOn||s!='Medium')}else if(real&&Math.abs(tl)>.07){$('tip').textContent=`Ball ${tl>0==!isL(whoN())?'above':'below'} your feet. It will drift ${tl>0?'left':'right'}.`;show('tip',true)}ring.visible=line.visible=trail.visible=false;
  $('lie').textContent=mode=='contest'?'Closest to the pin':`Hole ${hole.no||cur+1}, par ${hole.par}`+(mode=='cup'?', '+(CUP.four?'$'+CUP.pot+' a man':FMT[CUP.day][0].toLowerCase()):'');$('stk').textContent=mode=='contest'?`Ball ${ballN+1} of 3`:'Shot '+(shots+1);
  $('who2').textContent=mode=='contest'?(bestB?'Best '+fmt(bestB.d):''):mode=='round'&&RD?(RD.players.length>1?RD.players[RD.turn].name+', ':'')+scoreNow(RD.players[RD.turn]):mode=='cup'?cupLine():'';
  $('wsp').textContent=Math.round(Math.hypot(wind.x,wind.z)*2.237)+' mph';$('club').classList.toggle('one',bag.length<2);for(const i of['cl0','cl1'])$(i).hidden=bag.length<2;$('pin').textContent=far(pinDist())+plays();kit();mapDraw($('map'),pos);if(bot){show('foot',false);$('tip').textContent=bot.lv[0]+(mode=='cup'?' is up. Tap to skip to your next shot.':' is playing. Tap to skip to the score.');show('tip',true)}
  show('bb',mode=='round'&&cur==(RD.o||0)&&hits==1&&!bot&&!RD.players[RD.turn].bb);
  if(mode=='fun')funUI();if(cut){cp.copy(dcp);ct.copy(dct)}cutLoad()}
$('bb').onclick=()=>{RD.players[RD.turn].bb=1;mem('strand-round',JSON.stringify(RD));tee();address(true);note('Breakfast ball. First hole of the day only.')};
/* slope rangefinder: uphill plays longer, downhill shorter. Wind is left to the player. */
const plays=()=>{const d=pinDist(),a=Math.round(d*YD),w=whoP()&&whoN()=="D'Arcy"?-(wind.x*(PIN.x-pos.x)+wind.z*(PIN.z-pos.z))/(d||1)*d*.012:0,c=Math.round((d+pinY()-pos.y+w)*YD);return real&&d>45&&Math.abs(a-c)>1?', plays '+c+(w?' with wind':''):''};
const scoreNow=p=>{let n=0,k=0;p.card.forEach((s,i)=>{if(s){n+=s-PARS[i];k++}});return k?rel(n):'first tee'};
function preview(){
  const yaw=base+aim,on=carry>.2;ring.visible=on;line.visible=on&&!cl.a;show('carry',on);if(!on){mapDraw($('map'),pos);return}show('tip',false);
  const x=pos.x+Math.sin(yaw)*carry,z=pos.z-Math.cos(yaw)*carry;ring.beam.visible=cl.a>0;ring.position.set(x,Math.max(ht(x,z),0)+(cl.a?.05:.015),z);mapDraw($('map'),pos,cl.a?{x,z}:null);
  const D=Math.hypot(x-cp.x,z-cp.z);ring.scale.setScalar(cl.a?Math.max(.5,D*.017):.13);const g=ht(x,z)>0?grad(x,z):[0,0];ring.quaternion.setFromUnitVectors(V(0,1,0),V(-g[0],1,-g[1]).normalize());
  $('cv').textContent=cl.a?Math.round(carry*YD):Math.round(carry*3.281);$('cu').textContent=cl.a?'yard carry':'foot putt';
  if(!cl.a){/* straight aim line only: the break is yours to read */const a=line.geometry.attributes.position;for(let i=0;i<64;i++){const px=mix(pos.x,x,i/63),pz=mix(pos.z,z,i/63);a.setXYZ(i,px,ht(px,pz)+.03,pz)}a.needsUpdate=true}}
/* how much higher the ground is to the right of the aim line, per metre */
function tilt(){const[a,c]=grad(pos.x,pos.z),y=base+aim;return a*Math.cos(y)+c*Math.sin(y)}
function setEng(x,y){const l=Math.max(1,Math.hypot(x,y));eng.x=x/l;eng.y=y/l;for(const e of document.querySelectorAll('#spB i,#face i')){e.style.left=50+eng.x*36+'%';e.style.top=50+eng.y*36+'%'}
  const lf=isL(whoN()),w=[eng.x<-.15?(lf?'Fade':'Draw'):eng.x>.15?(lf?'Draw':'Fade'):'',eng.y>.15?'Backspin':eng.y<-.15?'Topspin':''].filter(Boolean);$('spL').textContent=w.join(' + ')||'No added spin'}
/* The rival tries shots in the real physics and wind, keeps the best, then hits it with human error */
const puttG=()=>{const d=pinDist();return Math.max(d*.45,d+(pinY()-ht(pos.x,pos.z))/SURF.green[2]*.95)};
function tryShot(B){
  const wide=B.n<24||!B.best,s=wide?1:.25,g=()=>(Math.random()*2-1)*s,putt=!cl.a,chip=cl.n=='Chip',goal=putt?puttG():Math.hypot(target.x-pos.x,target.z-pos.z);B.n++;
  const y=(wide?base:B.best.y)+g()*(putt?.2:.16),c=clamp((wide?goal*(putt?1.05:chip?.7:.9):B.best.c)+g()*goal*(putt||chip?.3:.15),.3,cl.max),v=speedFor(pos,y,c,cl),q=launch(pos,y,v,cl);while(!q.done)step(q);
  const d=Math.hypot(q.x-PIN.x,q.z-PIN.z);let m=d;if(q.done=='in')m=-1;else if(q.done=='water')m=500+d;else{if(d>30){const[l,al]=near(q.x,q.z);m=Math.max(30,PLEN-al+Math.abs(l)*.6)}m+={sand:12,beach:25,rock:25,rough:4}[surf(q.x,q.z)]||0}
  if(!B.best||m<B.best.m)B.best={m,y,c,v}}
function think(dt){
  const B=bot;B.t+=dt;for(let k=skipB?48:2;k>0&&B.n<48;k--)tryShot(B);if(B.n<48||B.t<1.6&&!skipB)return;
  const g=()=>Math.random()+Math.random()-1,o=cl.a?2:4,k=cl.a?LK[lie]||1:1,w=B.best;bot=null;carry=w.c;aim=w.y-base;const oops=mode=='cup'&&cl.a&&Math.random()<(94-whoR()[1])*.0011;if(oops)duffed=1;fire(w.y+g()*B.lv[o]*k,w.v*(1+g()*B.lv[o+1]*k)*(oops?.42:1));kit()}
function kit(){const a=st=='aim'&&!bot;show('puB',a&&real&&!!cl.a&&canP(bag[ci]));$('puB').setAttribute('aria-pressed',punch);show('spB',a&&real&&!!cl.a);show('grB',a&&!cl.a);show('drB',a&&whoP()&&drinksLeft()>0);show('rdB',a&&real&&!!cl.a&&pinDist()<210);$('rdB').textContent=gv?'Back to ball':'Read green';if(!a||!cl.a)show('spin',false)}
/* Strike: how far the marker was from center bends the shot, and a bad lie makes it worse */
function stroke(){const e0=mE(),e=Math.abs(e0)<zoneW()?0:e0,yaw=base+aim;
  $('mtL').textContent=!e?'Pure roll':(Math.abs(e)<.3?'Slight ':'')+(e<0==!isL(whoN())?'pull':'push');if(e&&Math.abs(e)>=.3)$('mtL').textContent=e<0==!isL(whoN())?'Pulled':'Pushed';setTimeout(()=>{if(st!='meter')show('meter',false)},1000);
  const pr=whoP(),q=pr?(100-whoR()[2])*.00022:.003,h=()=>Math.random()+Math.random()-1;fire(yaw+e*.04+h()*q,speedFor(pos,yaw,carry,cl)*(1-.08*Math.abs(e))*(1+(pr?h()*(100-whoR()[2])*.0018:0)))}
function strike(){if(st!='meter')return;if(!cl.a)return stroke();
  const e0=mE(),e=Math.abs(e0)<zoneW()?0:e0,X=proShot(e0),k=(LK[lie]||1)*X.k,g=()=>Math.random()+Math.random()-1,yaw=base+aim,back=eng.y*(lie=='rough'?.35:1),c={...cl,a:clamp(cl.a+back*2,8,50),spin:cl.spin*(1+.2*back)};
  if(X.top)c.a=Math.max(2,c.a*.25);const v=speedFor(pos,yaw,carry,{...c,a:clamp(cl.a+back*2,8,50)})*(1-.1*e*e)*(1+g()*(LN[lie]||.01))*X.v,q=1+g()*.22;
  c.side=clamp(eng.x*.2+e*.16*k-tilt()*.5+X.side,-.45,.45);c.back=back>0?back*clamp(c.a/30,.25,1.1):back*.6;
  const L=e<0==!isL(whoN());$('mtL').textContent=!e?'Pure strike':Math.abs(e)<.3?(L?'Slight pull':'Slight push'):L?'Hook':'Slice';if(X.msg)$('mtL').textContent=X.msg;setTimeout(()=>{if(st!='meter')show('meter',false)},1300);
  fire(yaw+e*.06*k+g()*.008,v,c,{x:wind.x*q,z:wind.z*q})}
function swing(sp){if(st!='aim')return;if(real&&!sp){const left=shots+1-hole.par,hot=!cl.a&&left<=0&&pinDist()<9;st='meter';if(gv){gv=false;aimCam()}mT=0;mD=(cl.a?mix(1.2,.8,carry/cl.max):hot?.85:1.1)*(calm&&!liveT()?1.4:1)*TEMPO[window.WK?0:liveT()?roomDf():tempo][1]*proSpeed(hot);meterUI();sw.ph='';kit();show('foot',false);$('mtL').textContent=(hot?(left<-1?'Eagle':left<0?'Birdie':'Par')+' putt. ':'')+'Tap at the center';if(hot)hitS('beat');$('mtk').style.left='0%';show('tip',false);show('meter',true);return}
  const yaw=base+aim;fire(yaw,sp||speedFor(pos,yaw,carry,cl));kit()}
function fire(yaw,sp,c=cl,w=wind){rlHit();if(skipB)return fire2(yaw,sp,c,w);swN=whoN();swC=cl;const go=()=>fire2(yaw,sp,c,w);if(!cutGo(go))swingGo(go);st='swing';for(const i of['carry','foot','pin','tip'])show(i,false);show('bb',false);ring.visible=line.visible=false}
function fire2(yaw,sp,c,w){swN=whoN();swC=cl;act('');mull={pos:{...pos},shots,hs:{...hs}};prev={...pos};tvOff();gw=rlGust(w);b=launch(pos,yaw,sp,c);shots++;hits++;show('bb',false);if(!cl.a)hs.p++;st='fly';flyQ=0;rec=[{...pos}];path=[];land=-1;acc=0;slow=1;ring.visible=line.visible=false;trail.visible=cl.a>0;for(const i of['carry','tip','foot','pin'])show(i,false);film(cl.a>0);if(!cutHit)hitS(cl.a?'swing':'putt',clamp(sp/45,.35,1));cutHit=0}

/* ---------- When the ball stops ---------- */
function stat(s){if(s=='green'&&shots<=hole.par-2)hs.g=1;if(shots==1&&(s=='mown'||s=='green'))hs.f=1}
function finish(){
  const how=b.done;pos={x:b.x,y:b.y,z:b.z};skipFast=0;if(how=='water'){if(b.dry){hitS('land',.5);burst(b,70,4,0xc9a878)}else{hitS('water');burst(b,180,9,0xffd9b8)}}
  if(mode=='fun')return funDone(how);if(mode=='contest')return measure(how);if(mode=='cup')return cupFinish(how);
  if(how=='in'){hitS('cup');stat('green');return holeOut(shots)}
  if(how=='water'){shots++;pos=dropSpot(rec,prev);rest=2.4;const ed=Math.min(b.x-X0,X0+W-b.x,b.z-Z0,Z0+L-b.z);note(b.dry?'Down the canyon. One stroke penalty.':ed<(hole.theme?34:4)?'Out of bounds. One stroke penalty.':SAY.water[0]+' One stroke penalty.');if(!b.dry&&midClip(0,'','water'))rest=4.8}
  else{const d=pinDist(),s=surf(pos.x,pos.z);stat(s);if(d<3.5&&s=='green'&&Math.hypot(prev.x-PIN.x,prev.z-PIN.z)>35)clap(.6);if(d<.6&&s=='green'){shots++;hs.p++;holeOut(shots,SAY.gimme+' ');return}
    const w=Math.hypot(pos.x-prev.x,pos.z-prev.z),q=cl.a&&w>45&&land>0?rec[Math.min(land,rec.length-1)]:null;rest=q?1.9:1.1;note((cl.i<3&&w>120?`${Math.round(w*YD)} yard drive. `:'')+({green:'On the green',mown:'Fairway',rough:'In the rough',sand:'In the bunker',beach:'On the beach',rock:'On the rocks'}[s])+`, ${far(d)} to the pin.`+(q?` Carried ${Math.round(Math.hypot(q.x-prev.x,q.z-prev.z)*YD)} yd, ${Math.round((rec.reduce((a,r)=>Math.max(a,r.y),-9)-prev.y)*3.281)} ft high.`:'')+(cl.a&&w>40&&d<2.5&&s=='green'?' '+pickQ(SAY.stuffed):s=='sand'?' '+SAY.sand[0]:''));if(midClip(w,s,''))rest=5}
  call(Math.hypot(pos.x-prev.x,pos.z-prev.z),pinDist(),surf(pos.x,pos.z),how);st='wait';if(shots>=10){rest=0;holeOut(10,'Picked up. ')}}
function holeOut(n,pre=''){
  const skipR=botUp();st='end';rest=0;skipB=false;film(true);show('hud',false);show('tip',false);const d=n-hole.par,w=n==1?'Ace!':pre=='Picked up. '?'Pick it up':d<=-3?'Albatross!':d==-2?'Eagle!':d==-1?'Birdie!':d==0?'Par':d==1?'Bogey':d==2?'Double bogey':d==3?'Triple bogey':'Plus '+d;
  if(d<=0&&pre!='Picked up. ')clap(d<0?1:.45);$('res').textContent=w;act(n==1||d<=-1?PH().joy:d==0?(Math.random()<.5?PH().joy:'chill'):d==1?'shrug':PH().rage);if(RD&&whoP())moodHole(whoN(),d);let t=pre+(aced?`Found after simulating ${sims.toLocaleString('en-US')} shots in this wind.`:`${n} ${n==1?'stroke':'strokes'} on the par ${hole.par}.`);
  if(mode=='round'){const p=RD.players[RD.turn];p.card[cur]=n;(p.st=p.st||[])[cur]=hs;t=(RD.players.length>1?p.name+': ':'')+t+` ${scoreNow(p)[0].toUpperCase()+scoreNow(p).slice(1)} for the round.`;
    if(RD.turn+1<RD.players.length){RD.turn++;over='pass';$('next').textContent=RD.players[RD.turn].name+' is up'}else{RD.turn=0;RD.hole=cur+1;over='card';$('next').textContent='Scorecard'}mem('strand-round',JSON.stringify(RD))}
  else{over='again';$('next').textContent='Play it again'}
  if(!aced)t+=' '+pickQ(n==1?SAY.ace:d<0?SAY.great:d>1?SAY.bad:SAY.par);$('sub').textContent=t;show('post',false);setTimeout(()=>{if(st=='end'){show('end',true);show('rep',rec.length>40);setTimeout(()=>{if(st=='end'&&!$('end').hidden)skipR?0:endClip(d,n)},2600)}},calm?100:1500)}
function measure(how){
  const d=how=='in'?0:how=='water'?null:Math.max(1,Math.round(pinDist()*39.37));st='wait';rest=how=='in'?3:2.4;if(how=='in')hitS('cup');
  if(d!==null&&(!bestB||d<bestB.d))bestB={d,rec,land,c:cl};note(d===null?'Lost ball. No measurement.':d?fmt(d)+' from the pin':'Ace!');ballN++}
function nextBall(){
  if(ballN<3){tee();address();return}
  st='end';rest=0;film(true);for(const i of['tip','hud','pin','foot'])show(i,false);over='again';$('next').textContent='Play again';$('res').textContent=bestB?fmt(bestB.d):'No measure';$('sub').textContent=bestB?'Your best of three.':'All three went missing.';show('post',!!bestB);scCtp();$('who').value=(mine.ctp||mine.nine||{name:''}).name;show('end',true);show('rep',!!bestB);if(bestB){rec=bestB.rec;land=bestB.land;cl=bestB.c}}

/* ---------- Search the real physics for a shot that drops ---------- */
let sims=0,cem;
function aceStart(){aced=true;st='solve';setReal(false);AIR=1;gv=false;aimCam();kit();sims=0;const c=pinDist();cem={y:base,s:speedFor(pos,base,c-6,cl),sy:.035,ss:2.2,pool:[],best:null};show('foot',false);tick2()}
function tick2(){
  const t0=performance.now();while(performance.now()-t0<11&&!cem.win&&sims<30000){
    const g=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.3,y=cem.y+g()*cem.sy,s=cem.s+g()*cem.ss,q=launch(pos,y,s,cl);let m=99;while(!q.done){step(q);if(!q.air){const d=Math.hypot(q.x-PIN.x,q.z-PIN.z);if(d<m)m=d}}
    sims++;if(q.done=='in'){cem.win=[y,s];break}cem.pool.push([Math.hypot(q.x-PIN.x,q.z-PIN.z)*.6+m+(q.done=='water'?60:0),y,s]);
    if(cem.pool.length>=90){cem.pool.sort((a,b)=>a[0]-b[0]);const k=cem.pool.slice(0,14),av=i=>k.reduce((a,x)=>a+x[i],0)/14,sd=(i,m)=>Math.sqrt(k.reduce((a,x)=>a+(x[i]-m)**2,0)/14),my=av(1),ms=av(2);if(!cem.best||k[0][0]<cem.best[0])cem.best=k[0];cem.y=my;cem.s=ms;cem.sy=Math.max(sd(1,my)*1.3,.0025);cem.ss=Math.max(sd(2,ms)*1.3,.18);cem.pool=[]}}
  note(`Simulating shots in this wind: ${sims.toLocaleString('en-US')}`);
  if(cem.win||sims>=30000){const w=cem.win||cem.best.slice(1);if(!cem.win)aced=false;note(cem.win?`Found one on shot ${sims.toLocaleString('en-US')}. Watch.`:'No ace in this wind. Here is the closest.');setTimeout(()=>{if(st=='solve')fire(w[0],w[1])},1100)}else requestAnimationFrame(tick2)}

/* ---------- Buttons ---------- */
const open=i=>{show(i,true);const f=$(i).querySelector('button,input');if(f&&!phone)f.focus()};
for(const e of document.querySelectorAll('[data-x]'))e.onclick=()=>show(e.dataset.x,false);
let HOMEW=0;function home(){/* he left while the hole was still going up: let it finish, then go. Walking out halfway broke it */if(busy&&st=='load'&&window.SET9){HOMEW=1;hideAll();show('slate',true);return}HOMEW=0;hideAll();show('slate',false);st='title';b=null;film(true);RD=null;CUP=null;ballN=0;bestB=null;const s=memJ('strand-round');const live=s&&s.players&&s.hole<9;$('go').disabled=false;$('go').textContent=live?`Resume nine, hole ${s.hole+1}`:'Play nine holes';const cs=memJ('strand-cup');$('tS').textContent=cs&&cs.v==1&&!cs.over?`Resume the Strand Cup, hole ${cs.hole+1}`:'Play the Strand Cup';show('tS',true);for(const i of['tC','tP','tL','tW','tF'])show(i,true);show('tN',!!live);show('title',true)}
const snd=()=>{try{audio()}catch(e){}prime()};
let chosen=[];$('field').innerHTML=FIELD.map(([n],i)=>`<button type="button" data-p="${i}" aria-pressed="false">${n}</button>`).join('');
const handsUI=()=>{const x=$('other').value.replace(/[\[\],:]/g,' ').trim(),l=[...chosen,...(x?[x]:[])].slice(0,4).filter(hnMy);$('hands').replaceChildren(...l.map(n=>{const e=document.createElement('button');e.type='button';e.className='q hand';e.textContent=n+': '+handTx(n).toLowerCase();e.onclick=()=>{setHand(n,!isL(n));handsUI()};return e}))};$('other').oninput=()=>handsUI();
const paint=()=>{handsUI();for(const b of $('field').children)b.setAttribute('aria-pressed',chosen.includes(FIELD[b.dataset.p][0]));$('pickN').textContent=chosen.length?chosen.join(', ')+'. Each player finishes the hole, then passes the phone.':'Tap up to four. Each player finishes the hole, then passes the phone.'};
$('field').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const n=FIELD[b.dataset.p][0];chosen=chosen.includes(n)?chosen.filter(x=>x!=n):chosen.length<4?[...chosen,n]:chosen;paint()};
const setup=()=>{let l=memJ('strand-names')||[];if(!l.length){const m=window.ONLME&&ONLME();if(m)l=[m]}chosen=l.filter(n=>n in HCP).slice(0,4);$('other').value=l.find(n=>!(n in HCP))||'';paint();rivL();open('setup')};
const rivL=()=>{$('rvB').textContent='Computer rival: '+(rv?RIV[rv][0]+', '+RIV[rv][1]:'None')};$('rvB').onclick=()=>{rv=(rv+1)%4;mem('strand-rival',String(rv));rivL()};
const go=()=>{snd();const s=memJ('strand-round');if(s&&s.players&&s.hole<9){RD=s;mode='round';goHole(RD.hole)}else setup()};
$('tN').onclick=()=>{snd();setup()};$('tL').onclick=()=>board();$('tP').onclick=()=>{snd();open('pick')};$('tC').onclick=()=>{snd();mode='contest';ballN=0;bestB=null;goHole(7)};
$('setf').onsubmit=e=>{e.preventDefault();const x=$('other').value.replace(/[\[\],:]/g,' ').trim(),n=[...chosen,...(x?[x]:[])].slice(0,4);if(!n.length){$('pickN').textContent='Tap who is playing first. Then Start.';$('pickN').classList.add('hey');$('setup').scrollTo({top:0,behavior:'smooth'});setTimeout(()=>$('pickN').classList.remove('hey'),2600);return}mem('strand-names',JSON.stringify(n));mode='round';RD={net:$('net').checked,pro:$('proC').checked,players:[...n.map(name=>({name,card:[],h:hcR(name,9)})),...(rv?[{name:RIV[rv][0],bot:rv,card:[],h:0}]:[])],hole:0,turn:0,seed:Math.random()*1e6|0};mem('strand-round',JSON.stringify(RD));goHole(0)};
$('holes').innerHTML=HOLES.slice(0,9).map((h,i)=>`<button class="q" data-h="${i}"><i>${i+1}</i>${h.name}<span>${YEARS[i].y}, par ${h.par}</span></button>`).join('');$('holes').onclick=e=>{const t=e.target.closest('[data-h]');if(t){mode='practice';goHole(+t.dataset.h)}};
$('next').onclick=()=>{tvOff();show('end',false);if(over=='pass'){tee();address(true)}else if(over=='card')card(true);else if(over=='cup'){show('end',false);cupBoard()}else if(mode=='contest'){ballN=0;bestB=null;tee();address(true)}else{tee();address(true)}};
$('endM').onclick=()=>open('menu');
$('menuB').onclick=()=>open('menu');$('mR').onclick=()=>show('menu',false);$('mC').onclick=()=>card(false);$('mL').onclick=()=>board();$('mQ').onclick=()=>home();$('mS').onclick=()=>{muted=!muted;tv.muted=muted;if(master)master.gain.value=muted?0:.9;$('mS').textContent=muted?'Turn sound on':'Turn sound off'};$('mM').onclick=()=>{if(!canMull())return;show('menu',false);pos=mull.pos;shots=mull.shots;hs=mull.hs;mull=null;RD.players[RD.turn].mul=1;mem('strand-round',JSON.stringify(RD));address(true);note('Mulligan used. Hit it again.')};$('mA').onclick=()=>{show('menu',false);if(st=='aim'&&!shots)aceStart()};
const canMull=()=>mode=='round'&&RD&&st=='aim'&&!!mull&&!RD.players[RD.turn].mul;
new MutationObserver(()=>{if($('menu').hidden)return;show('mM',canMull());show('mC',mode=='round');show('mCu',mode=='cup');show('mA',!window.WK&&mode=='practice'&&hole.par==3&&st=='aim'&&!shots);$('mR').textContent=st=='end'?'Back':'Back to the hole'}).observe($('menu'),{attributes:true});
$('cl0').onclick=()=>chg(-1);$('cl1').onclick=()=>chg(1);const chg=d=>{if(st!='aim')return;const y9=base+aim,a9=aim;setClub(ci+d);if(a9)aim=clamp(y9-base,-.8,.8);aimCam();kit();preview()};
$('puB').onclick=()=>{if(st!='aim'||bot)return;punch=!punch;setClub(ci);aimCam();kit();preview();$('tip').textContent='A punch stays low, under wind and branches, then runs.';show('tip',punch)};
$('spB').onclick=()=>show('spin',$('spin').hidden);$('rdB').onclick=()=>{if(st!='aim')return;gv=!gv;aimCam();if(calm){cp.copy(dcp);ct.copy(dct)}kit();$('tip').textContent='Beads roll downhill. Red is steepest.';show('tip',gv)};$('grB').onclick=()=>{gridOn=!gridOn;$('grB').textContent=gridOn?'Grid on':'Grid off';$('grB').setAttribute('aria-pressed',gridOn)};
{const f=$('face'),mv=e=>{const r=f.getBoundingClientRect();setEng((e.clientX-r.left-r.width/2)/(r.width*.36),(e.clientY-r.top-r.height/2)/(r.height*.36))};let on=false;
  f.onpointerdown=e=>{on=true;try{f.setPointerCapture(e.pointerId)}catch(x){}mv(e)};f.onpointermove=e=>{if(on)mv(e)};f.onpointerup=f.onpointercancel=()=>{on=false};
  f.onkeydown=e=>{const d={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key];if(d){e.preventDefault();e.stopPropagation();setEng(eng.x+d[0],eng.y+d[1])}};$('spC').onclick=()=>setEng(0,0)}
let rp=0,cut=false;$('rep').onclick=()=>{tvOff();show('end',false);st='replay';swR=hAt&&swN&&mode!='contest'&&!calm?1:0;swT=0;swF=0;rp=Math.max(0,(cl.a&&land>0?land:0)-150);film(true);cut=true};
const matchLine=P=>{if(P.length!=2)return'';let d=0,k=0;for(let i=RD.o||0;i<endR();i++){const a=P[0].card[i],b=P[1].card[i];if(a&&b){k++;d+=Math.sign(b-a)}}return k?(d?`${P[d>0?0:1].name} is ${Math.abs(d)} up through ${k}.`:`All square through ${k}.`):''};
/* champions wall */
$('yrs').replaceChildren(...YEARS.map((y,i)=>{const s=document.createElement('section'),D=document.createElement('div'),mk2=(t,x)=>{const e=document.createElement(t);e.textContent=x;D.append(e);return e},bt=(x,f,c)=>{const e=mk2('button',x);e.className='q';e.onclick=()=>watch(f,c)};if(REEL.includes(y.y)){const p=document.createElement('button');p.className='pl';p.setAttribute('aria-label','Watch '+y.y);p.style.backgroundImage=`url(${M('y'+y.y+'.jpg')})`;p.onclick=()=>watch('y'+y.y,`${y.y}, ${y.at}`);s.append(p)}else s.className='nof';s.append(D);mk2('i',`${y.y}, ${y.at}`);mk2('b',y.team||'J-Bone against Wix');mk2('p',y.line);if(y.team)mk2('small',(y.score?y.score+(y.beat&&y.y>2018?' over '+y.beat:'')+'. ':y.beat?'Beat '+y.beat+'. ':'')+(y.won.length?y.won.join(', ').replace(/\.$/,'')+'.':''));else mk2('small','Final score not added yet.');if(SONG[y.y])bt("Drew's song",'tune'+y.y,`${SONG[y.y]}, by Drew`);if(y.y==2023)bt('Award speech','award5','Most Improved, 2023');return s}));
{const n={};for(const y of YEARS)for(const w of y.won)n[w]=(n[w]||0)+1;$('patch').innerHTML=Object.entries(n).filter(([p])=>p in HCP||p=='Lowell').sort((a,b)=>b[1]-a[1]).map(([p,k])=>`<li>${p}<span><u style="width:${k/8*100}%"></u></span><em>${k}</em></li>`).join('')}
$('tW').onclick=()=>{open('wall');$('wall').scrollTop=0};
$('mTm').onclick=()=>{tempo=(tempo+1)%3;mem('strand-tempo',String(tempo));tempoL()};const tempoL=()=>{$('mTm').textContent='Strike timer: '+TEMPO[tempo][0]};tempoL();
/* skins: lowest score alone takes the hole, ties carry over */
const endR=()=>RD&&RD.o?RD.o+RD.n:9;
function skins(P){const won=P.map(()=>0);let pot=1,msg='';const o9=RD.o||0,N9=i=>HOLES[i].no||i+1;for(let i=o9;i<endR();i++){const s=P.map(p=>p.card[i]);if(s.some(x=>!x))break;const m=Math.min(...s),n=pot+(pot>1?' skins':' skin');
    if(s.filter(x=>x==m).length==1){const k=s.indexOf(m);won[k]+=pot;msg=`${P[k].name} takes ${n} on hole ${N9(i)}.`;pot=1}else if(i==endR()-1)msg=`Hole ${N9(i)} tied, so ${n} ${pot>1?'go':'goes'} unclaimed.`;else{pot++;msg=`Hole ${N9(i)} tied. Hole ${N9(i+1)} is worth ${pot} skins.`}}return{won,msg}}
/* scorecard */
function card(next){
  const P=RD.players,done=RD.hole>=endR(),o9=RD.o||0,PAR=PARS.slice(o9,endR()).reduce((a,c)=>a+c),T0=$('card'),el=(t,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;return e},tr=(p,l)=>{const r=el('tr');r.append(...l);p.append(r)};T0.replaceChildren();
  const th=el('thead'),tb=el('tbody'),tf=el('tfoot');tr(th,[el('th','Hole'),el('th','Par'),...P.map(p=>el('th',p.name))]);
  HOLES.slice(o9,endR()).forEach((h,j)=>{const i=j+o9,n=el('td',`${h.no||i+1}. ${h.name}`);tr(tb,[n,el('td',h.par),...P.map(p=>{const s=p.card[i],d=s-h.par,c=el('td');c.append(el('em',s||'',!s?'':d<=-2?'uu':d<0?'u':d>0?'o':''));return c})])});
  tr(tf,[el('td','Total'),el('td',PAR),...P.map(p=>{const c=el('td',p.card.reduce((a,x)=>a+(x||0),0)||'');c.append(el('small',p.card.length?scoreNow(p):''));if(RD.net&&done)c.append(el('small',`net ${p.card.reduce((a,x)=>a+x,0)-p.h}`));return c})]);const sk=P.length>1?skins(P):null;if(sk)tr(tf,[el('td','Skins'),el('td',''),...sk.won.map(n=>el('td',n))]);
  if(P.some(p=>p.st)){const S=P.map(p=>(p.st||[]).map((s,i)=>s&&{...s,par:PARS[i]}).filter(Boolean)),out=(l,k)=>l.length?l.filter(s=>s[k]).length+'/'+l.length:'';
    tr(tf,[el('td','Fairways hit'),el('td',''),...S.map(l=>el('td',out(l.filter(s=>s.par>3),'f')))]);tr(tf,[el('td','Greens in regulation'),el('td',''),...S.map(l=>el('td',out(l,'g')))]);tr(tf,[el('td','Putts'),el('td',''),...S.map(l=>el('td',l.length?l.reduce((a,s)=>a+s.p,0):''))])}
  if(P.some(p=>p.mul))tr(tf,[el('td','Mulligan'),el('td',''),...P.map(p=>el('td',p.mul?'Used':''))]);
  T0.append(th,tb,tf);
  const tot=P.map(p=>p.card.reduce((a,x)=>a+(x||0),0)-(RD.net?p.h:0)),m=Math.min(...tot),w=P.filter((p,i)=>tot[i]==m).map(p=>p.name);
  $('cH').textContent=done?'Final card':'Scorecard';$('cMsg').textContent=done?(P.length>1?(w.length>1?w.join(' and ')+` tie at ${RD.net?'net ':''}${m}.`:`${w[0]} wins with ${RD.net?'net ':''}${m}. Put on the patch.`):`${m} ${RD.net?'net':'strokes'}, ${rel(m-PAR)}. You guys know this is our favorite time of year.`):matchLine(P);
  if(sk&&sk.msg)$('cMsg').textContent=($('cMsg').textContent+' '+sk.msg).trim();$('cGo').textContent=!next?'Back':done?'Back to the title':`Play hole ${HOLES[RD.hole].no||RD.hole+1}`;$('cGo').onclick=()=>{show('cardS',false);if(!next)return;if(done){mem('strand-round',null);home()}else goHole(RD.hole)};show('cPost',done&&next&&!RD.pro&&!RD.o);show('cR',done&&next);open('cardS')}

/* ---------- Leaderboards ---------- */
let db=null,uid=null,live=false,tab='nine';const DATA={ctp:[],nine:[]},mine={ctp:memJ('strand-mine'),nine:memJ('strand-mine9')},KEY={ctp:'strand-mine',nine:'strand-mine9'},COL={ctp:'scores',nine:'rounds'};
const seal=(n,d)=>{let h=2027;for(const c of n.trim().toLowerCase()+'|'+d+'|strand10')h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(36).slice(-5)},say9=n=>`${n} (${rel(n-PAR)})`,shown=(t,d)=>t=='ctp'?fmt(d):say9(d);
const tid=n=>'t-'+Array.from(n.trim().toLowerCase()).map(c=>c.charCodeAt(0).toString(36)).join('').slice(0,60);
function rows(){const l=DATA[tab].slice(),m=mine[tab];if(m&&!l.some(r=>r.id==uid||r.name.toLowerCase()==m.name.toLowerCase()&&r.d<=m.d))l.push({...m,local:1});l.sort((a,b)=>a.d-b.d);
  $('rows').replaceChildren(...l.slice(0,60).map((r,i)=>{const e=document.createElement('li'),a=document.createElement('i'),n=document.createElement('span'),b=document.createElement('b');a.textContent=i+1;n.textContent=r.name+(r.local?' (this phone only)':'');b.textContent=shown(tab,r.d);e.append(a,n,b);return e}));
  $('bmsg').textContent=live?(l.length?(tab=='ctp'?'Best of three balls on hole 8. Lowest distance wins.':`Best nine hole round. Par is ${PAR}.`):'No scores yet. Go first.'):'The shared board is not available here. Text your score to the organizer to get on it.';show('cpy',!!m);$('b9').setAttribute('aria-pressed',tab=='nine');$('bC').setAttribute('aria-pressed',tab=='ctp')}
const board=t=>{if(t)tab=t;rows();open('board')};$('b9').onclick=()=>{tab='nine';rows()};$('bC').onclick=()=>{tab='ctp';rows()};$('bx').onclick=()=>show('board',false);
(async()=>{try{if(!window.claude||!claude.use)return;const[a,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!a)return;if(u)uid=await u.id();db=a;
  for(const t of['ctp','nine'])db.collection(COL[t]).onSnapshot(q=>{live=true;DATA[t]=q.docs.map(x=>({id:x.id,...x.data()})).filter(x=>typeof x.name=='string'&&Number.isFinite(x.d)&&x.d>=0);rows()},()=>{live=false;rows()})}catch(e){live=false}})();
async function save(t,id,name,d){if(!db||!id)throw Error('offline');const old=DATA[t].find(r=>r.id==id);if(old&&old.d<=d&&old.name==name)return;await db.doc(COL[t]+'/'+id).set({name,d:old?Math.min(old.d,d):d,at:Date.now()})}
const setMine=(t,name,d)=>{const m=mine[t];mine[t]={name,d:m&&m.name==name?Math.min(m.d,d):d};mem(KEY[t],JSON.stringify(mine[t]));return mine[t].d};
$('post').onsubmit=async e=>{e.preventDefault();const n=$('who').value.replace(/[\[\],:]/g,' ').trim().slice(0,24);if(!n){$('who').focus();return}if(!bestB)return;const d=setMine('ctp',n,bestB.d);$('send').disabled=true;let bad=0;try{await save('ctp',uid,n,d)}catch(x){bad=1}show('post',!!bad);board('ctp');if(bad)$('bmsg').textContent='This account cannot post to the shared board. Copy your score and text it to the organizer.';$('send').disabled=false};
$('cPost').onclick=async()=>{$('cPost').disabled=true;let bad=0;for(const[i,p]of RD.players.entries()){if(p.bot)continue;const n=p.card.reduce((a,x)=>a+(x||0),0);if(!i)setMine('nine',p.name,n);try{await save('nine',i?tid(p.name):uid,p.name,n)}catch(x){bad++}}$('cPost').disabled=false;if(!bad)show('cPost',false);board('nine');if(bad)$('bmsg').textContent=bad==RD.players.filter(p=>!p.bot).length?'This account cannot post to the shared board. Copy your score and text it to the organizer.':'Player 1 is posted. Only the organizer can post for the others.'};
$('cpy').onclick=async()=>{const m=mine[tab],t=tab=='ctp'?`Strand closest to the pin: ${m.name}, ${fmt(m.d)} [${m.d}-${seal(m.name,m.d)}]`:`Strand nine holes: ${m.name}, ${m.d} [r${m.d}-${seal(m.name,'r'+m.d)}]`;try{await navigator.clipboard.writeText(t);$('cpy').textContent='Copied'}catch(e){$('bmsg').textContent=t}setTimeout(()=>{$('cpy').textContent='Copy my score to text'},2000)};
$('addf').onsubmit=async e=>{e.preventDefault();const m=$('code').value.match(/:\s*([^,]{1,24}),[^\[]*\[(r?)(\d+)-(\w+)\]/);if(!m||seal(m[1],m[2]+m[3])!=m[4]){$('bmsg').textContent='That score did not check out. Paste the full text, brackets included.';return}
  const t=m[2]?'nine':'ctp';try{await save(t,tid(m[1]),m[1].trim(),+m[3]);$('code').value='';tab=t;rows();$('bmsg').textContent=m[1].trim()+' is on the board.'}catch(x){$('bmsg').textContent='Only the organizer can add texted scores.'}};

/* ---------- Input ---------- */
let dr=null;
cv.addEventListener('pointerdown',e=>{if(botUp()&&/^(aim|swing|fly|wait)$/.test(st)){skipB=true;if(mode=='cup')skipAll=true;return}if(st=='load'){if(skipFilm)skipFilm();return}if(st=='intro'){tourEnd();return}if(st=='meter'){strike();return}if(st=='replay'){rp=1e6;return}if(st=='wait'&&rest>.2){rest=.2;return}if(st!='aim')return;show('spin',false);dr=thDown(e);try{cv.setPointerCapture(e.pointerId)}catch(x){}});
cv.addEventListener('pointermove',e=>{if(dr&&st=='aim'&&(dr.id==null||e.pointerId==dr.id))thMove(e)});
cv.addEventListener('pointerup',e=>{if(dr&&(dr.id==null||e.pointerId==dr.id))thUp()});cv.addEventListener('pointercancel',()=>{dr=null;thOff();carry=0;if(st=='aim')preview()});
addEventListener('keydown',e=>{if(botUp()&&/^(aim|swing|fly|wait)$/.test(st)){if(e.key==' '){e.preventDefault();skipB=true;if(mode=='cup')skipAll=true}return}if(st=='meter'){if(e.key==' '){e.preventDefault();if(!e.repeat)strike()}return}if(e.key=='Escape'){if(!$('show').hidden){$('svx').click();return}for(const i of['spin','menu','board','pick','setup','wall','squad'])show(i,false);return}if(st!='aim'||/BUTTON|INPUT/.test(e.target.tagName)||document.querySelector('.sheet:not([hidden])'))return;const k=e.key;if(k=='['||k==']'){chg(k==']'?1:-1);return}if(!/^Arrow| /.test(k))return;e.preventDefault();if(k==' '){if(carry>.3)swing();return}
  if(!carry)carry=Math.min(cl.max,pinDist()*.95);if(k=='ArrowUp')carry=Math.min(cl.max,carry+cl.max*.006);if(k=='ArrowDown')carry=Math.max(.5,carry-cl.max*.006);if(k=='ArrowLeft')aim-=.004;if(k=='ArrowRight')aim+=.004;preview()});

/* ---------- Cameras and loop ---------- */
function size(){if(window.KLZ)return;const w=cv.clientWidth||innerWidth,h=cv.clientHeight||innerHeight;if(!w||!h)return;gl.setPixelRatio(PR);gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();uni.uFlagH.value=h*PR/2;lookSize(Math.floor(w*PR),Math.floor(h*PR))}
addEventListener('resize',size);if(window.ResizeObserver){const ro=new ResizeObserver(()=>size());ro.observe(cv)}
function fov(f){const a=cam.aspect,v=a<1?f:Math.min(f,2*Math.atan(Math.tan(f*.0087)*1.35/Math.sqrt(a))*57.3);if(Math.abs(cam.fov-v)>.01){cam.fov+=(v-cam.fov)*.06;cam.updateProjectionMatrix()}}
function safe(v){const g=Math.max(ht(v.x,v.z),0)+.7;if(v.y<g)v.y=g}
const pv=V(0,0,0),sd=V(0,0,0);
function update(dt){
  const k=1-Math.exp(-dt*3),kt=1-Math.exp(-dt*5);
  if(st=='title'){const f=.40+.05*Math.sin(tNow*.045),[x,z]=at(PLEN*f,-8+5*Math.sin(tNow*.07)),q=at(PLEN*(f+.24),2);cp.set(x,ht(x,z)+5.2,z);ct.set(q[0],ht(...q)+7.5,q[1]);fov(50)}
  else if(st=='intro')tourCam(dt);
  else if(st=='aim'&&bot&&skipB)think(dt);
  else if(st=='aim'||st=='solve'||st=='meter'||st=='swing'){if(bot&&st=='aim')think(dt);if(st=='swing'&&skipB&&sw.fn){const f=sw.fn;sw.fn=null;f();return}if(st=='meter'){mT+=dt;const p=mT/mD;if(p>=2)strike();else $('mtk').style.left=(mE()+1)*50+'%'}cp.lerp(dcp,k);ct.lerp(dct,kt);fov(gv?52:mode=='fun'&&FUN&&FUN.t=='hunt'?56:cl.a?40:44)}
  else if(st=='fly'){
    /* somebody behind the camera talks to the ball */if(!flyQ&&!skipB&&b&&(cl.a?b.t>1.1&&b.t<1.5&&sHard()>70:b.t>.7&&b.t<1.2&&Math.hypot(prev.x-PIN.x,prev.z-PIN.z)>4)){flyQ=1;real9(cl.a?'fly':'putt',whoN(),.33,2600)}
    const d0=Math.hypot(b.x-PIN.x,b.z-PIN.z),v9=b.air?99:Math.hypot(b.vx,b.vz),/* slow it down for the good part, never for a ball that is only finding somewhere to stop */want=b.ch||!cl.a&&d0<.42&&v9>.12?.5:v9<.55&&d0>.6?1.9:cl.a&&b.hit&&d0<1.6&&v9>.55?.4:1;slow+=(want-slow)*.08;acc+=dt*slow*(cl.a&&!b.air&&d0>30?1.8:1)*(mode=='cup'&&botUp()?1.7:1);
    if(skipB)acc=60;while(acc>=DT&&!b.done){step(b,gw);acc-=DT;if(mode=='fun')funBall(b);if(b.ev=='land'&&b.vol>1){hitS('land',clamp(b.vol/18,.1,1));if(land<0)land=rec.length;if(b.vol>5){const s=surf(b.x,b.z),w=s=='sand'||s=='beach';burst(b,w?160:36,w?3.2:1.6,w?0xe8c196:0x6f7a34)}}if(b.ev=='pin'||b.ev=='wood'||b.ev=='leaf')hitS(b.ev);if(b.ev=='cup'||b.ev=='rim'||b.ev=='wood')holeEv(b);if(++acc4%4==0)rec.push({x:b.x,y:b.y,z:b.z})}
    pos={x:b.x,y:b.y,z:b.z};
    if(cl.a){const near1=ss(70,10,d0),bx=Math.sin(base),bz=-Math.cos(base),px=(PIN.x-b.x)/(d0||1),pz=(PIN.z-b.z)/(d0||1),f=d0>5?Math.max(near1,b.hit?.35:0):0;let dx=mix(bx,px,f),dz=mix(bz,pz,f);const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const n8=ss(45,8,d0),n9=b.hit?ss(5,1.2,d0):0,bk=mix(mix(8.5,4.4,n8),2.5,n9);
      dcp.set(b.x-dx*bk,b.y+mix(mix(2.3,1.7,n8),1.05,n9),b.z-dz*bk);cp.lerp(dcp,1-Math.exp(-dt*(b.t<.5?.25:b.t<1.2?1.8:3.8)));const g=Math.max(ht(b.x,b.z),0),dn=clamp((b.y-g)*.35,1,11);sd.set(b.x+dx*24,b.y-dn,b.z+dz*24);dct.set(mix(b.x,PIN.x,.3),mix(b.y,pinY()+1,.3),mix(b.z,PIN.z,.3));dct.lerp(sd,1-ss(110,60,d0));ct.lerp(dct,1-Math.exp(-dt*6));fov(mix(48,40,n8))}
    else holeCam(dt,kt,d0)
    if(b.done)finish()}
  else if(st=='wait'){rest-=skipB?9:dt;if(rest<0){if(mode=='contest')nextBall();else if(mode=='fun')funNext();else if(mode=='cup')cupNext();else address(skipB||Math.hypot(pos.x-cp.x,pos.z-cp.z)>40)}}
  else if(st=='end'){rest+=dt;const mn=mode!='contest',a=(mn?0:base)+rest*(mn?.05:.08)+.35,r=(mn?5:9)+Math.min(rest,20)*(mn?.12:.2),x=PIN.x-Math.sin(a)*r,z=PIN.z+Math.cos(a)*r;dcp.set(x,ht(x,z)+1.3+Math.min(rest,20)*.05,z);cp.lerp(dcp,1-Math.exp(-dt*1.1));dct.set(PIN.x,pinY()+(mn?1.25:2.3),PIN.z);if(mn&&endAt){dct.x=mix(PIN.x,endAt.x,.62);dct.z=mix(PIN.z,endAt.z,.62)}if(mn&&Math.hypot(cp.x-dcp.x,cp.z-dcp.z)>14){cp.copy(dcp);ct.copy(dct)}ct.lerp(dct,1-Math.exp(-dt*1.5));fov(46)}
  else if(st=='replay'&&swR)swingCam(dt);
  else if(st=='replay'){const i=Math.min(rec.length-1,rp|0),r=rec[i],e=rec[rec.length-1],q=Math.hypot(e.x-PIN.x,e.z-PIN.z)<40?PIN:e,d=Math.hypot(r.x-q.x,r.z-q.z);rp+=dt*60*(cl.a?(d<1.2?.45:.75):.6);pos={...r};
    const s=cl.a?[-7.5,-8.5]:[-3.2,2.6];dcp.set(q.x+s[0],Math.max(ht(q.x+s[0],q.z+s[1]),0)+(cl.a?.75:.4),q.z+s[1]);if(cut){ct.set(r.x,r.y,r.z);cut=false}else{sd.set(r.x,r.y+.1,r.z);ct.lerp(sd,1-Math.exp(-dt*9))}cp.copy(dcp);fov(clamp(1500/(cp.distanceTo(ct)+18),20,46));trail.visible=cl.a>0;if(rp>rec.length+30){st='end';rest=0;act(actK);show('end',true)}}
  if(st!='replay')safe(cp);cam.position.copy(cp);cam.lookAt(ct)}
let mapN=0;
function draw(dt){
  if(st=='load'&&cur<0)return;tNow+=dt;uni.uT.value=tNow;if(st!='load')update(dt);
  const inHole=((st=='end'&&mode!='contest')||(st=='replay'&&rp>rec.length-2&&mode!='contest'))&&!inCup(),D=cam.position.distanceTo(pv.set(pos.x,pos.y,pos.z)),r=clamp(D*(window.KLZ?.0066:.0042)*(cam.fov/42),.036,.8);
  ball.scale.setScalar(r);ball.position.set(pos.x,pos.y-R+r-(inHole?.35:0),pos.z);ball.visible=!(st=='replay'&&swR==2)&&st!='title'&&st!='intro'&&!inHole&&!(st=='wait'&&rest>.4&&b&&b.done=='water');
  uni.uBall.value.set(pos.x,Math.max(0,pos.y-R-ht(pos.x,pos.z)),pos.z);if(!ball.visible)uni.uBall.value.set(999,0,999);
  if(st=='fly'||st=='replay'){path.unshift([pos.x,ball.position.y,pos.z]);if(path.length>TR)path.pop();const a=trail.geometry.attributes.position;
    for(let i=0;i<TR;i++){const p=path[Math.min(i,path.length-1)],q=path[Math.min(i+1,path.length-1)];sd.set(p[0]-q[0],p[1]-q[1],p[2]-q[2]).cross(pv.set(p[0]-cam.position.x,p[1]-cam.position.y,p[2]-cam.position.z));const l=sd.length()||1,h=pv.length()*.0022*(1-i/TR)/l;a.setXYZ(i*2,p[0]+sd.x*h,p[1]+sd.y*h,p[2]+sd.z*h);a.setXYZ(i*2+1,p[0]-sd.x*h,p[1]-sd.y*h,p[2]-sd.z*h)}a.needsUpdate=true;if(++mapN%6==0)mapDraw($('map'),pos)}else if(path.length){path=[];trail.visible=false}
  if(splash.visible){const a=splash.geometry.attributes.position;let lv=0;sp.forEach((p,i)=>{p[4]-=9.8*dt;p[0]+=p[3]*dt;p[1]+=p[4]*dt;p[2]+=p[5]*dt;if(p[1]>-1)lv=1;a.setXYZ(i,p[0],p[1],p[2])});a.needsUpdate=true;if(!lv)splash.visible=false}
  gridV(cl&&!(st=='fly'&&HCM.w>.3)&&(gv&&st=='aim'||gridOn&&(cl.a?real&&nearG&&(st=='aim'||st=='meter'||st=='fly'):st=='aim'||st=='meter'||st=='fly')));pole.visible=flag.visible=!cl||!!cl.a||st=='title'||st=='intro'||st=='end';if(st=='end'&&mode!='contest')flag.visible=false;if(sign)sign.visible=!!hole.sign&&st!='title';glow.position.copy(cam.position).addScaledVector(uni.uSun.value,3000);menDraw(dt);lookDraw(dt);
  if(!$('pin').hidden){pv.set(PIN.x,pinY()+(pole.visible?3.3:mode=='fun'&&FUN&&FUN.t=='hunt'?2.5:.22),PIN.z).project(cam);const e=$('pin'),on=pv.z<1;e.style.opacity=on?1:0;e.style.transform=`translate(${clamp((pv.x*.5+.5)*innerWidth,84,innerWidth-84)}px,${clamp((-pv.y*.5+.5)*innerHeight-6,86,innerHeight-120)}px) translate(-50%,-100%)`}}
let last=0,fr=0,dead=0;
/* ---------- Keeping it smooth ----------
   Nothing is drawn that nobody can see: under a film, a dark loading card or a full page the course waits.
   And the picture eases off before he feels it, one small step at a time, and remembers what this phone can do. */
let COV=0,cvN=0;const QL=[[1,1,9],[0,1,9],[0,1,1.5],[0,1,1.25],[0,0,1.25],[0,0,1]],PR0=PR;
const covNow=()=>{const F=$('film');if(st=='load'&&!$('slate').hidden&&$('slate').classList.contains('dark'))return 1;if(!$('slate').hidden&&!F.hidden&&!F.classList.contains('out')&&(F.classList.contains('fly')?$('ff').currentTime>.1:$('fv').currentTime>.1))return 1;for(const e of document.querySelectorAll('.sheet:not([hidden])')){if(e.op9==null){const c=getComputedStyle(e).backgroundColor.match(/[\d.]+/g);e.op9=c&&(c.length<4||+c[3]>.96)?1:0}if(e.op9&&e.offsetWidth>=innerWidth-2&&e.offsetHeight>=innerHeight-2)return 1}return 0};
const Q9={l:0,n:0,cap:0,was:[],b:new Float32Array(90)};{const q=memJ('strand-q');if(q&&q.l>0)Q9.l=clamp(q.d==new Date().toDateString()?q.l:q.l-1,0,QL.length-1)}
function qSet(l,keep){Q9.l=clamp(l,0,QL.length-1);const[ao,look,pr]=QL[Q9.l];if(FX.auto){FX.ao=ao?undefined:0;FX.on=FX.ok&&look?1:0}const p=Math.min(PR0,pr);if(p!=PR){PR=p;size()}Q9.n=0;if(keep)mem('strand-q',JSON.stringify({l:Q9.l,d:new Date().toDateString()}))}
function qTick(raw){if(st=='load'||COV||raw>.25||document.hidden){Q9.n=0;return}if(++fr<50)return;/* the usual frame, not the average: one hiccup is not a slow phone */Q9.b[Q9.n]=raw;if(++Q9.n<90)return;Q9.n=0;const m=Q9.m=Q9.b.slice().sort()[56],lim=Q9.cap?.040:.0212;if(m<lim){Q9.was.length=0;return}
  /* a phone saving its battery draws exactly thirty a second whatever we do: give the picture back and leave it alone */Q9.was.push([Q9.l,m]);const w=Q9.was;if(!Q9.cap&&w.length>2&&w.slice(-3).every(q=>q[1]>.0318&&q[1]<.0350)){Q9.cap=1;const b=w[w.length-3][0];w.length=0;return qSet(b,1)}
  if(Q9.l<QL.length-1)qSet(Q9.l+1,1)}
let bad9=0;function loop(t){if(dead)return;requestAnimationFrame(loop);if(!window.ALL9)return;if(HOMEW&&!busy)home();const raw=(t-last)/1000;/* the title drifts along nicely at half the work */if(st=='title'&&raw<.026&&raw>0)return;last=t;if(++cvN%6==0||COV)COV=covNow();try{draw(clamp(raw,.001,.1));bad9=0}catch(e){/* one bad frame is a hiccup. Forty in a row is broken */err9('draw '+st+' '+mode,e);if(++bad9>40){dead=1;fail('Drawing stopped.',e);return}}
  if(st!='title')qTick(raw)}
(async()=>{try{
  const img=$('logo');await Promise.race([img.decode?img.decode().catch(()=>{}):0,new Promise(r=>setTimeout(r,6000))]);
  rig(img.naturalWidth?img:null);size();if(Q9.l)qSet(Q9.l);const W8=memJ('strand-sow'),o8=W8&&W8.d&&W8.day!=new Date().toDateString()&&!location.search;await Promise.race([pics(o8&&HOLES[W8.h]?W8.h:8),new Promise(r=>setTimeout(r,6000))]);if(o8)for(const t9=performance.now();!window.soOpen&&performance.now()-t9<15e3;)await tick();const h8=o8&&HOLES[W8.h]?W8.h:8;await buildHole(h8,t=>{$('go').textContent=t;return tick()});cur=h8;while(!window.ALL9)await tick();newWindSafe();if(st=='load'&&!busy)home();window.SET9=1;up9();if(o8&&window.soOpen)(window.N9?N9.wait():Promise.resolve()).then(()=>{if(st=='title')soOpen(W8)});draw(.016);$('go').onclick=go;
  if(!window.__hold)requestAnimationFrame(loop)}catch(e){fail('Setup stopped partway.',e)}})();
function newWindSafe(){flag.rotation.y=.4}
window.LL={draw,get s(){return{st,mode,cur,shots,ballN,lie,club:cl&&cl.n,d:+pinDist().toFixed(1),card:RD&&RD.players.map(p=>p.card)}},hit:(c,a=0)=>{carry=c;aim=a;preview()},swing,setClub:i=>{setClub(i);aimCam()},info:()=>({pin:PIN,pos,bag,ci,target,max:cl.max}),look:(p,t)=>{st='x';cp.set(...p);ct.set(...t)}};
