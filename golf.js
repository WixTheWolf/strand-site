/* Real Golf: one switch. Your miss, your distances, lies that matter, putts with no grid, nerves, and quiet.
   Off, the game plays exactly as it did. Never on in the contest, the weekly hole or live matches. */
let RGON=mem('strand-rg')=='1',RGP=memJ('strand-rgp')||{},PHS=0,RGN=0,RGNt=0,RGF=0,SNG='',LI=null,LKT=0,CR=0,CRy=0,SGK='chip',RGst='',hbT=0;
function RG(){return(RGON||!!PHS)&&!window.WK&&!window.LVON&&!window.RUN7&&/^(round|cup|practice)$/.test(mode)&&st!='title'&&!skipB&&!botUp()&&!aced}
const MIS={slice:'Slice',hook:'Hook',push:'Push',pull:'Pull',thin:'Thin',fat:'Fat',any:'All of them'};
const prof9=n=>{const y=YDS[n],d=y?{d:y.Driver,i:y['7 iron'],w:y['Pitching wedge']}:{d:230,i:150,w:110};return{m:'slice',...d,...(RGP[n]||{})}};
const whoG=()=>PHS&&rgWho||whoN();
const tri=()=>Math.random()+Math.random()-1,rgL=()=>isL(whoN())?-1:1;
/* his number for any club, read off the three he gave */
function hisY(P,y){const A=[[0,0],[128,P.w],[180,P.i],[250,P.d]];for(let k=1;k<4;k++)if(y<=A[k][0]||k==3)return mix(A[k-1][1],A[k][1],(y-A[k-1][0])/(A[k][0]-A[k-1][0]))}
const bagG=proBag;proBag=function(){if(!RG())return bagG();const P=prof9(whoG()),d=pinDist(),k0=1+(1-AIR)*.55;for(const c of bag)if(c.a&&c.n!='Chip')c.max=Math.min(hisY(P,BAG[c.i].yd)/YD*(LIE[lie]||1)*k0,Math.max(d*1.7,14));
  if(lie!='green'){let k=0;const c0=bag.findIndex(c=>c.n=='Chip');if(d<24&&lie!='sand'&&lie!='beach'&&c0>=0)k=c0;else bag.forEach((c,i)=>{if(c.a&&c.n!='Chip'&&c.max>=d*1.05)k=i});ci=k}else ci=Math.min(ci,bag.length-1)};
/* ---------- The lie ---------- */
const upD=()=>{const[a,c]=grad(pos.x,pos.z);return a*Math.sin(base)-c*Math.cos(base)};
function lieG(){LI=null;if(!cl||lie=='green'||!shots)return;const r=seeded((pos.x*917|0)*31+(pos.z*613|0)+shots);r();const q=r();
  LI=lie=='rough'?q<.34?{t:'Sitting up',s:'You got lucky. Swing away.',d:[.97,1.02],sp:.9,lr:.02,y:0}:q<.68?{t:'Flyer lie',s:'Grass behind the ball. It comes out hot and will not stop. Take less.',d:[1.07,1.17],sp:.35,lr:.05,y:-.006}:{t:'Buried',s:'Way down in it. It comes out short and the grass grabs the club.',d:[.55,.74],sp:.45,lr:.09,y:-.026,cl:1}
   :lie=='sand'?q<.70?{t:'Clean sand',s:'You can get this. Do not hit it fat.',d:[.94,1.02],sp:.9,lr:.05,y:0}:{t:'Fried egg',s:'Plugged. It barely comes out. Just get it out.',d:[.38,.55],sp:.2,lr:.10,y:-.028}
   :lie=='beach'||lie=='rock'?{t:lie=='beach'?'On the beach':'On the rocks',s:'Nothing under the ball but bad news. Easy to thin.',d:[.9,1.02],sp:.7,lr:.08,y:0,th:1}
   :{t:'Good lie',s:'',d:[1,1],sp:1,lr:0,y:0,ok:1};
  const t=tilt(),u=upD(),S=[];if(Math.abs(t)>.07)S.push(`Ball ${t>0==(rgL()>0)?'above':'below'} your feet. It wants to go ${t>0?'left':'right'}.`);if(u>.10)S.push('Uphill. Goes higher, lands shorter.');if(u<-.10)S.push('Downhill. Comes out low and hot.');
  LI.sl=S.length;if(S.length){LI.s=(LI.s?LI.s+' ':'')+S.join(' ');if(LI.ok)LI.t=Math.abs(t)>.07?'Sidehill lie':u>0?'Uphill lie':'Downhill lie'}}
/* ---------- How wide this shot can go and still be a good swing ---------- */
const hard9=()=>cl.a&&cl.max?ss(.90,1.02,carry/cl.max):0;
function disp(){const c=carry,h=hard9(),w=Math.hypot(wind.x,wind.z),b=lie=='rough'?.022:lie=='sand'||lie=='beach'||lie=='rock'?.028:0,sk=whoP()?mix(1.25,.82,ss(40,92,whoR()[1])):1,sg=SGK=='flop'?.05:SGK=='bump'?-.008:0;
  return{la:(.028+.042*ss(60,215,c)+.028*h+b+w*.0022*ss(20,120,c)+RGN*.014+Math.max(0,sg*.4))*sk,lr:(.032+.022*h+(LI?LI.lr:0)+w*.0035*ss(20,120,c)+RGN*.014+Math.max(0,sg))*sk,lean:{slice:.3,push:.3,hook:-.3,pull:-.3}[prof9(whoG()).m]*rgL()||0}}
const ZN=(()=>{const S=48,R=[0,.35,.65,.90,.90,1],n=R.length,P=new Float32Array(S*n*3),C=new Float32Array(S*n*3),I=[];for(let r=0;r<n;r++)for(let s=0;s<S;s++){const k=r*S+s,c=r>3?[1,1,1]:[.42,.86,.95];C.set(c.map(v=>v*(r>3?1:.38)),k*3);if(r<n-1&&r!=3){const a=k,b=r*S+(s+1)%S;I.push(a,b,a+S,b,b+S,a+S)}}
  const g=new T.BufferGeometry();g.setIndex(I);g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('color',new T.BufferAttribute(C,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.55,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false}));m.frustumCulled=false;m.renderOrder=7;m.visible=false;scene.add(m);return{m,P,S,R}})();
/* corners of the zone on the ground */
function zonePt(D,a,r){const yaw=base+aim+D.la*(D.lean+Math.cos(a)*r),c=carry*(1+D.lr*Math.sin(a)*r);return[pos.x+Math.sin(yaw)*c,pos.z-Math.cos(yaw)*c]}
function zoneG(){const on=RG()&&st=='aim'&&!bot&&cl&&cl.a&&carry>1.5&&!gv;ZN.m.visible=on;if(!on)return;const D=disp(),{P,S,R}=ZN,lift=clamp(carry*.0016,.04,.35);let k=0;for(const r of R)for(let s=0;s<S;s++){const[x,z]=zonePt(D,s/S*6.2832,r);P[k++]=x;P[k++]=Math.max(ht(x,z),0)+lift;P[k++]=z}ZN.m.geometry.attributes.position.needsUpdate=true;
  const c=$('map');if(mapB&&c.width){const g=c.getContext('2d');g.beginPath();for(let s=0;s<=24;s++){const[x,z]=zonePt(D,s/24*6.2832,1);g[s?'lineTo':'moveTo']((x-mapB.x)*mapB.k,(z-mapB.z)*mapB.k)}g.fillStyle='#eafcff55';g.fill();g.strokeStyle='#eafcff';g.lineWidth=1.5;g.stroke()}}
const preG=preview;preview=function(){preG();if(!RG())return;ARC.m.visible=false;if(cl.a){ring.visible=false;zoneG();return}
  if(!(carry>.2)){line.visible=false;return}/* pick a spot in front of the ball and roll it over that */
  const yaw=base+aim,m=Math.min(carry,clamp(pinDist()*.35,.5,2.2)),x=pos.x+Math.sin(yaw)*m,z=pos.z-Math.cos(yaw)*m,a=line.geometry.attributes.position;ring.position.set(x,ht(x,z)+.015,z);ring.scale.setScalar(.055);for(let i=0;i<64;i++){const px=mix(pos.x,x,i/63),pz=mix(pos.z,z,i/63);a.setXYZ(i,px,ht(px,pz)+.03,pz)}a.needsUpdate=true};
/* ---------- Nerves ---------- */
function nerv(){if(!cl||PHS)return 0;const d=pinDist(),l=shots+1-hole.par,last=mode=='round'?cur==8:mode=='cup'&&cur%9>7;let n;if(!cl.a)n=d<6?l<=-2?1:l==-1?.85:l==0?.62:l==1?.34:.2:l<=-1?.4:.14;else n=!shots&&mode=='round'&&cur==0?.5:(hole.seaL||0)+(hole.seaR||0)>0&&!shots?.22:.08;return clamp(n+(last?.18:0),0,1)}
const spG=proSpeed;proSpeed=function(h){return spG(h)*(RG()?1-.2*RGN:1)};
const znG=zoneW;zoneW=function(){if(!RG()||!cl)return znG();return .105*mix(1,.62,RGN)*mix(1,.72,hard9())*(cl.a?SGK=='flop'?.55:SGK=='bump'?1.45:LI&&LI.th?.75:1:mix(1.1,.9,ss(2,9,pinDist())))*(whoP()?mix(.8,1.2,ss(40,92,whoR()[cl.a?1:2])):1)};
/* ---------- The swing ---------- */
const tl9=(t,ms=1400)=>{$('mtL').textContent=t;setTimeout(()=>{if(st!='meter')show('meter',false)},ms)};
function strikeR(){const e0=mE(),z=zoneW(),a=Math.abs(e0),q=a<z?0:(a-z)/(1-z),P=prof9(whoG()),lf=rgL(),D=disp(),h=hard9(),sh=carry<38;let m=P.m;const K=Object.keys(MIS);if(m=='any'||Math.random()<.2)m=K[Math.random()*4|0];
  if(sh&&!/thin|fat/.test(m))m=q>.3?e0<0?'fat':'thin':e0<0==lf>0?'pull':'push';else if(q>.78)m=e0<0?'fat':'thin';
  let yaw=base+aim+D.la*(D.lean+tri()),k=1+tri()*D.lr,sd=0,msg=a<z*.55?'Flushed it':'Good strike',v=1;SNG=a<z*.55?'flush':'ok';const back=eng.y*(LI?LI.sp:1),up=clamp(Math.atan(upD())*34,-6,6),c={...cl,a:clamp(cl.a+back*2+(shots?up:0),4,62),spin:cl.spin*(1+.2*back)*(LI?LI.sp:1)},w=q*(1+.4*RGN+.35*h),R=LI&&!LI.ok?LI.d:[1,1];k*=mix(R[0],R[1],Math.random());
  if(m=='slice'||m=='hook'){const s=(m=='slice'?1:-1)*lf;sd+=s*.022;if(q){sd+=s*(.07+.40*w);yaw+=s*(.075*w-.012);k*=1-.12*w;msg=(q<.25?'Little ':'')+(m=='slice'?q<.25?'fade':'Slice':q<.25?'draw':'Hook')}}
  else if(q&&(m=='push'||m=='pull')){yaw+=(m=='push'?1:-1)*lf*(.03+.17*w);k*=1-.06*w;msg=q<.25?'A touch '+(m=='push'?'right':'left'):m=='push'?'Pushed it':'Pulled it';if(q<.25&&lf<0)msg='A touch '+(m=='push'?'left':'right')}
  else if(q&&m=='fat'){SNG='fat';k*=q<.3?.82:mix(.62,.16,q);msg=q<.3?'A little heavy':sh?'Chubbed it':'Chunked it'}
  else if(q&&m=='thin'){SNG='thin';c.a=Math.max(3,c.a*mix(.7,.18,q));c.spin*=.6;v=sh?mix(1.1,1.7,q):mix(1,.9,q);msg=q<.3?'A little thin':q>.7&&!sh?'Topped it':sh?'Bladed it':'Thin. That stung'}
  if(q&&SGK=='flop'){if(q>.12){if(e0<0){SNG='fat';k=.12;v=1;c.a=60;msg='Went right under it'}else{SNG='thin';c.a=7;v=1.35;k=1;msg='Bladed it across the green'}}}
  if(q>.45&&SGK=='bump'){SNG='thin';k*=1.5;v=1.15;msg='Way too hot'}
  if(q>.35&&/fat|thin/.test(SNG))duffed=1;sd-=tilt()*.8;if(LI&&LI.cl)sd-=.10*lf;yaw+=q*tri()*.03;
  /* the speed that sends a clean one that far, then what he did to it */
  const sv=speedFor(pos,yaw,Math.max(.6,carry*k),{...cl,a:clamp(cl.a+back*2,4,62)})*v;c.side=clamp(eng.x*.2+sd,-.45,.45);c.back=back>0?back*clamp(c.a/30,.25,1.1):back*.6;if(SGK=='flop'&&!q)c.back=.8;
  const g=1+tri()*.2;tl9(msg);if(RD)RD.rg=1;fire(yaw,sv,c,{x:wind.x*g,z:wind.z*g})}
function strokeR(){const e0=mE(),z=zoneW(),a=Math.abs(e0),q=a<z?0:(a-z)/(1-z),s=Math.sign(e0),lf=rgL(),d=pinDist(),yaw=base+aim+s*Math.pow(q,.8)*mix(.17,.055,ss(1,5,d))+tri()*(.003+.011*RGN*ss(8,2,d)),n=lie!='green';
  tl9(!q?'Pure roll':(q<.25?'Slight ':'')+(e0<0==lf>0?'pull':'push'),1000);if(RD)RD.rg=1;fire(yaw,speedFor(pos,yaw,carry,cl)*(1-.10*q*(e0<0?1:-.6))*(1+tri()*(.02+.035*RGN))*(n?1+tri()*.04:1))}
const stkG=strike;strike=function(){if(st!='meter'||!RG())return stkG();cl.a?strikeR():strokeR()};
/* no TV cutaway: you hear your own strike */
const cutG=cutGo;cutGo=function(f){return RG()?false:cutG(f)};
/* ---------- Around the green, pick your own way to be embarrassed ---------- */
const SGT={chip:['Chip','A little air, a little roll.'],bump:['Bump, run','Low and safe. Lands early and chases. Hit it hot and it is gone.'],flop:['Flop','Straight up, stops dead. Miss and it goes nowhere, or everywhere.'],putt:['Putt it','Ugly and smart. The long grass eats speed, so give it more.']};
const sgOn=()=>RG()&&st=='aim'&&!bot&&cl&&shots>0&&(lie=='mown'||lie=='rough')&&pinDist()<38&&!PHS;
let sgI=-1;const setG=setClub;setClub=function(i){if(sgI>=0&&i!=sgI){SGK='chip';sgI=-1}setG(i);if(RG()&&sgI>=0&&(SGK=='bump'||SGK=='flop')){cl=SGK=='bump'?{...cl,n:'Bump and run',a:11,spin:.25,max:Math.min(30,Math.max(pinDist()*1.1,6))}:{...cl,n:'Flop',a:58,spin:.95,max:Math.min(hisY(prof9(whoG()),60)/YD,Math.max(pinDist()*1.7,10))};$('cn').textContent=cl.n;$('cx').textContent={mown:'Fringe',rough:'Rough'}[lie]||''}if(RG()&&LI&&!LI.ok&&SGK=='chip'&&st=='aim')$('cx').textContent=LI.t+(cl.a?', '+Math.round(cl.max*YD)+' yd':'')};
function sgPick(k){if(!sgOn())return;const f=n=>bag.findIndex(c=>c.n==n),i=k=='putt'?bag.findIndex(c=>!c.a):f('Chip')>=0?f('Chip'):bag.length-1;if(i<0)return;SGK=k;sgI=i;punch=false;setClub(i);RGN=RGNt=nerv();aimCam();kit();preview();$('tip').textContent=SGT[k][1];show('tip',true)}
/* ---------- Reading a putt from your haunches ---------- */
const amG=aimCam;aimCam=function(){amG();if(!CR||gv||!RG()||cl.a)return;const l=pinDist()||1,ux=(PIN.x-pos.x)/l,uz=(PIN.z-pos.z)/l,s=CR==1?-1:1,o=CR==1?pos:PIN,e=CR==1?PIN:pos,b9=2.7,x=o.x+ux*s*b9-uz*.25,z=o.z+uz*s*b9+ux*.25;dcp.set(x,ht(x,z)+.72,z);dct.set(mix(o.x,e.x,.55),mix(ht(o.x,o.z),ht(e.x,e.z),.55)+.04,mix(o.z,e.z,.55))};
function feetT(){const l=pinDist(),ux=(PIN.x-pos.x)/l,uz=(PIN.z-pos.z)/l;let s=0;for(let i=1;i<9;i++){const k=i/9,[a,c]=grad(mix(pos.x,PIN.x,k),mix(pos.z,PIN.z,k));s+=(a*-uz+c*ux)/8*(.6+.8*k)}const u=(ht(PIN.x,PIN.z)-ht(pos.x,pos.z))/l,A=Math.abs(s),d=s>0?'left':'right';
  return(u>.03?'Uphill. ':u<-.03?'Downhill, careful. ':'')+(A<.008?'Looks straight. Nobody believes that.':A<.022?`Your feet say a little ${d}.`:A<.045?`Your feet say it goes ${d}.`:`Your feet say it goes a lot ${d}.`)}
/* ---------- What is on the screen ---------- */
{const s=document.createElement('style');s.textContent=`#rgS{position:fixed;left:12px;right:80px;bottom:84px;max-width:380px;height:56px;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;background:#081424d9;border-radius:16px;box-shadow:inset 0 0 0 1.5px var(--cy);overflow:hidden}#rgS[hidden]{display:none}#rgS button{background:none;box-shadow:none;border-radius:0;min-width:0;min-height:0;height:56px;padding:0 4px;font-size:14px;line-height:1.1;font-weight:600;color:#d5eaf0}#rgS button[aria-pressed=true]{background:var(--teal);color:#04121a}
#rgC{position:fixed;right:12px;bottom:84px;padding:0 16px}#rgL{position:fixed;left:16px;right:16px;top:20vh;margin:auto;max-width:360px;text-align:center;pointer-events:none;text-shadow:0 2px 14px #000,0 0 3px #000;opacity:0}#rgL.on{opacity:1;transition:opacity .3s}#rgL b{display:block;font:400 46px/1.05 Yellowtail,"Brush Script MT",cursive;color:#bdf4ff}#rgL span{display:block;margin-top:6px;font-size:16px;line-height:1.35}
body.rgl .rt,body.rgl #pin,body.rgl #bb,body.rgl #tip,body.rgl #carry,body.rgl #drB{opacity:0!important}
body.rgq #np,body.rgc #carry{display:none!important}
#rgV{position:fixed;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,transparent 52%,#2a0206d9)}
#rgW{width:100%;height:50px;border-radius:12px;border:0;padding:0 14px;font:inherit;font-weight:600;color:var(--ink);background:#0d2136;box-shadow:inset 0 0 0 1.5px var(--cy)}#rgM{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}#rgM button{padding:0 4px;border-radius:10px;background:none;box-shadow:inset 0 0 0 1.5px #35d8f566;color:var(--ink);font-size:14px}#rgM button[aria-pressed=true]{background:var(--red);box-shadow:none;color:#fff}
.rgd{display:grid;grid-template-columns:1fr auto;align-items:baseline;margin-top:10px;font-weight:600}.rgd b{font-variant-numeric:tabular-nums}.rgd input{grid-column:1/-1;width:100%;height:36px;margin:0;accent-color:var(--teal)}#rgT{width:100%;min-height:58px;line-height:1.2}#rgT[aria-pressed=true]{background:var(--teal);color:#04121a}
#phB{position:fixed;left:12px;right:80px;bottom:84px;max-width:380px;height:56px}#phO{position:fixed;inset:0;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:24px;background:#060a14e0;touch-action:none}#phO[hidden]{display:none}#phO h2{margin:0;font:400 62px/1 Yellowtail,"Brush Script MT",cursive;color:#bdf4ff}#phO p{margin:0;max-width:30ch;font-size:18px;line-height:1.4}#phO.go{background:#0a5a4ae8}#phO button{margin-top:26px}
@media(max-height:480px){#rgS,#phB{right:auto;width:330px;bottom:18px}body:has(#rgS:not([hidden])) #foot,body:has(#phB:not([hidden])) #foot{left:352px}#rgL{top:10vh}#rgL b{font-size:34px}body.rgq #tip{bottom:84px}body.rgq #carry{top:5%;font-size:42px}}`;document.head.append(s);
 const h=document.createElement('div');h.innerHTML=`<div id="rgV" aria-hidden="true"></div><div id="rgL" aria-live="polite"><b></b><span></span></div><div id="rgS" role="group" aria-label="Short game shot" hidden></div><button class="q" id="rgC" hidden>Crouch</button><button id="phB" hidden>Swing with the phone</button>
<div id="phO" hidden><h2 id="phH"></h2><p id="phP" aria-live="assertive"></p><button class="q" id="phX">Stop</button></div>
<div class="sheet" id="rg" hidden><div><h2>Real Golf</h2><p>Your miss. Your distances. Real lies, no putting grid, and nerves. Nobody talks until the ball stops.</p><button id="rgT"></button><h3><label for="rgW">Whose swing is this?</label></h3><select id="rgW"></select><h3>The miss you know is coming</h3><div id="rgM"></div><h3>How far you really hit it</h3><label class="rgd">Driver <b id="rgdB"></b><input type="range" id="rgd" min="150" max="330" step="1"></label><label class="rgd">7 iron <b id="rgiB"></b><input type="range" id="rgi" min="90" max="215" step="1"></label><label class="rgd">Pitching wedge <b id="rgwB"></b><input type="range" id="rgw" min="60" max="165" step="1"></label><p>The rest of the bag is worked out from these three. Stays off the leaderboard. The weekly hole and closest to the pin play the same for everybody.</p><button class="q" id="rgP" style="width:100%">Driving range: swing your phone</button><div class="row"><button id="rgX">Done</button></div></div></div>`;
 while(h.firstChild)document.body.insertBefore(h.firstChild,$('setup'));
 cv.after($('rgV'));
 const b=document.createElement('button');b.id='tG';b.className='q';b.onclick=()=>{snd();rgOpen()};$('tC').before(b);const m=document.createElement('button');m.className='q';m.id='mRg';m.onclick=()=>{show('menu',false);rgOpen()};$('mTm').before(m)}
const vaG=l=>{for(const i of['tG','mRg'])$(i).textContent='Real Golf: '+(RGON?'on':'off')};vaG();
let rgWho='';function rgUI(){const P=prof9(rgWho);$('rgT').setAttribute('aria-pressed',RGON);$('rgT').textContent=RGON?'Real Golf is on':'Turn on Real Golf';for(const k of['d','i','w']){$('rg'+k).value=P[k];$('rg'+k+'B').textContent=P[k]+' yd'}
  $('rgM').replaceChildren(...Object.keys(MIS).map(k=>{const e=document.createElement('button');e.type='button';e.textContent=MIS[k];e.setAttribute('aria-pressed',P.m==k);e.onclick=()=>{rgSet({m:k});rgUI()};return e}));vaG()}
function rgSet(o){RGP[rgWho]={...prof9(rgWho),...o};mem('strand-rgp',JSON.stringify(RGP))}
function rgOpen(){const l=memJ('strand-names')||[],n=st!='title'&&RD&&!botUp()?whoN():ME?ME.name:l[0]||lastName(),N=[...new Set([n,...l,...FIELD.map(f=>f[0])])].filter(Boolean);rgWho=n||N[0];$('rgW').replaceChildren(...N.map(x=>{const o=document.createElement('option');o.value=o.textContent=x;o.selected=x==rgWho;return o}));show('rgP',st=='title');rgUI();show('rg',true);$('rg').scrollTop=0}
$('rgW').onchange=()=>{rgWho=$('rgW').value;rgUI()};for(const k of['d','i','w'])$('rg'+k).oninput=()=>{const v=+$('rg'+k).value;rgSet({[k]:v});$('rg'+k+'B').textContent=v+' yd'};
$('rgT').onclick=()=>{RGON=!RGON;mem('strand-rg',RGON?'1':'0');rgUI()};
$('rgX').onclick=()=>{show('rg',false);if(st=='aim'&&!bot&&/^(round|cup|practice)$/.test(mode)){gridOn=!RGON;address(true)}};
$('rgC').onclick=()=>{if(st!='aim'||cl.a)return;CR=(CR+1)%3;aimCam();if(calm){cp.copy(dcp);ct.copy(dct)}kit();$('tip').textContent=feetT();show('tip',!!CR)};
const kitG=kit;kit=function(){kitG();const r=RG(),a=st=='aim'&&!bot&&r,s=sgOn();show('rgS',s);show('rgC',a&&cl&&!cl.a);if(r)show('grB',false);show('phB',a&&!!PHS);if(a&&PHS)show('puB',false);if(!s){if(a&&cl&&cl.a&&LI&&$('rdB'))0;return}show('puB',false);if(!cl.a)show('rgC',true);
  const has=['chip','bump','flop',...(bag.some(c=>!c.a)?['putt']:[])];$('rgS').replaceChildren(...has.map(k=>{const e=document.createElement('button');e.type='button';e.textContent=SGT[k][0];e.setAttribute('aria-pressed',(cl.a?SGK:'putt')==k&&(k!='chip'||cl.n=='Chip'));e.onclick=()=>sgPick(k);return e}))};
const crT=()=>{$('rgC').textContent=['Crouch','Other side','Stand up'][CR]};
/* ---------- Walking up to it ---------- */
let gridWas=null;const adrG=address;address=function(...a){if(PHS&&shots>0){tee();a=[true]}CR=0;SGK='chip';sgI=-1;LI=null;LKT=0;RGJ=0;$('rgL').classList.remove('on');document.body.classList.remove('rgl');adrG(...a);if(!RG()||st!='aim'||bot){if(gridWas!==null&&!RGON){gridOn=gridWas;gridWas=null}kit();return}
  if(gridWas===null)gridWas=gridOn;gridOn=false;golfFx();show('say',false);lieG();setClub(ci);RGN=RGNt=nerv();hbT=0;kit();const T9=$('tip');
  if(!cl.a){T9.textContent=RGN>.55?['This one matters. Take your time.','Three feet of grass, a lifetime of doubt.'][pinDist()<1.6?1:0]:'No grid out here. Crouch down and read it.';show('tip',true)}
  else if(LI&&(!LI.ok||LI.sl)){T9.textContent=LI.s;show('tip',true);if(!PHS){$('rgL').firstChild.textContent=LI.t;$('rgL').lastChild.textContent=LI.s;$('rgL').classList.add('on');document.body.classList.add('rgl');LKT=calm?1.6:2.6}}
  else if(LI)show('tip',false);if(PHS){T9.textContent='Pick a club, then swing for real. Or drag like always.';show('tip',true)}};
const lkEnd=()=>{LKT=0;$('rgL').classList.remove('on');document.body.classList.remove('rgl')};
cv.addEventListener('pointerdown',()=>{if(LKT>0)lkEnd();if(CR&&st=='aim'){CR=0;crT();aimCam();$('tip').textContent='';show('tip',false)}},true);
const mdG=menDraw;menDraw=function(dt){mdG(dt);if(LI&&LI.y&&st=='aim'&&RG())ball.position.y+=LI.y};
const updG=update;update=function(dt){updG(dt);if(st!=RGst){RGst=st;musLevel();document.body.classList.remove('rgc');if(st!='aim'){lkEnd();CR=0;for(const i of['rgS','rgC','phB'])show(i,false)}if(RG()&&cl)birdsV(HOLES[cur].t>1||!cl.a&&/aim|meter|swing/.test(st)?0:st=='aim'?.7:.45)}
  const r=RG();document.body.classList.toggle('rgq',r);if(!r){ZN.m.visible=false;RGJ=0;if(+$('rgV').style.opacity)$('rgV').style.opacity=0;return}ARC.m.visible=false;if(ZN.m.visible&&st!='aim')ZN.m.visible=false;
  if(/^(aim|meter|swing)$/.test(st)){crT();document.body.classList.toggle('rgc',!!CR);RGNt=Math.max(nerv()*.6,RGNt-dt*.045);RGN=st=='aim'?RGNt:RGN;
    /* hands and heart */hbT-=dt;const o=+$('rgV').style.opacity;if(RGN>.3&&LKT<=0){if(hbT<=0){hbT=60/mix(66,148,RGN);hitS('beat',1);$('rgV').style.opacity=mix(.25,.85,RGN);if(RGN>.55)buzz7([18,90,12])}else if(o)$('rgV').style.opacity=Math.max(0,o-dt*1.6)}else if(o)$('rgV').style.opacity=Math.max(0,o-dt*1.6);
    RGJ=st=='meter'&&RGN>.3?(Math.sin(tNow*31)+Math.sin(tNow*47+1))*.013*RGN:0;
    if(LKT>0&&st=='aim'){LKT-=dt;if(LKT<=0)lkEnd();else if(!calm){const dx=Math.sin(base),dz=-Math.cos(base),s=rgL(),k=ss(0,2.6,LKT),q=mix(.62,.95,k),x=pos.x+dx*q-dz*.42*s,z=pos.z+dz*q+dx*.42*s,g=ht(pos.x,pos.z);cp.set(x,Math.max(ht(x,z)+.14,g+mix(.30,.44,k)),z);ct.set(pos.x,g+.03,pos.z);cam.fov=cam.aspect<1?40:30;cam.updateProjectionMatrix();cam.position.copy(cp);cam.lookAt(ct)}}
    CRy+=((CR&&st=='aim'?.40:0)-CRy)*(1-Math.exp(-dt*3));if(CRy>.01&&!cl.a&&LKT<=0){cam.position.y=Math.max(ht(cam.position.x,cam.position.z)+.24,cam.position.y-CRy);cam.lookAt(ct)}}else if(+$('rgV').style.opacity)$('rgV').style.opacity=0};
/* ---------- Sound. You know before you look up ---------- */
const GXS=[["flush",0,19061],["thin",19061,12113],["fat",31174,26010],["sandy",57184,24913]];let gfx=0;function golfFx(){if(gfx||!ac)return;gfx=1;tkLoad('golf').then(d=>{if(!d){gfx=0;return}for(const[k,o,n]of GXS){const p=ac.decodeAudioData(d.slice(o,o+n),b=>{fxB[k]=b},()=>{});if(p&&p.catch)p.catch(()=>{})}})}
const hitG=hitS;hitS=function(t,v=1){if(t=='swing'&&SNG){const s=SNG,w=cl&&cl.i<3,sd=lie=='sand'||lie=='beach';SNG='';if(s=='thin'&&fxPlay('thin',.9,w?.82:1))return;if(s=='fat'&&fxPlay('fat',1,w?.9:1))return;if(sd&&fxPlay('sandy',.9))return;if(s=='flush'&&!w&&fxPlay('flush',.55+.5*v,.98+Math.random()*.04))return;if(s=='ok')v*=.72}return hitG(t,v)};
const hush=()=>RG()&&!RGF&&/^(meter|swing|fly)$/.test(st),finG=finish;finish=function(...a){RGF=1;try{return finG(...a)}finally{RGF=0}};
const sayG=say;say=function(n,...a){if(hush()||RG()&&!RGF&&st=='aim'&&(!n||cl&&!cl.a))return;return sayG(n,...a)};const rlG=real9;real9=function(...a){return hush()||RG()&&!RGF&&st=='aim'&&cl&&!cl.a?false:rlG(...a)};
const mlG=musLevel;musLevel=function(){if(RG()&&musG&&ac&&/^(aim|meter|swing|fly|wait)$/.test(st)){musG.gain.setTargetAtTime(0,ac.currentTime,.5);return}mlG()};
const cardG=card;card=function(...a){cardG(...a);if(RD&&RD.rg)show('cPost',false)};
const homG=home;home=function(){PHS=0;phStop();lkEnd();show('rgS',false);show('rgC',false);show('phB',false);if(gridWas!==null){gridOn=gridWas;gridWas=null}homG();show('tG',true);const T9=$('tM9');if(T9)T9.before($('tG'))};
/* ---------- The phone is the club ----------
   Gyro only. Still, then back, then through. The strike is the moment the swing comes back to where it started.
   Browsers disagree on which number is which axis, so the pull of gravity during the swing settles it. */
let PM=null,phRef=+(mem('strand-phr')||0),phR=null;const phUI=(h,p,g)=>{$('phH').textContent=h;$('phP').textContent=p;$('phO').classList.toggle('go',!!g)};
function phStop(){removeEventListener('devicemotion',phEv);PM=null;show('phO',false)}
function phEv(e){const M=PM,r=e.rotationRate,G9=e.accelerationIncludingGravity;if(!M||!r||r.alpha==null)return;const l=e.acceleration,t=(e.timeStamp||performance.now())/1000,A=[r.alpha,r.beta,r.gamma],g=G9&&G9.x!=null?[G9.x-(l&&l.x||0),G9.y-(l&&l.y||0),G9.z-(l&&l.z||0)]:null,dt=clamp(t-(M.t||t),0,.1),w=Math.hypot(...A);M.t=t;M.seen=1;M.L.push({t,A,g,w,dt});if(M.L.length>600)M.L.shift();
  if(M.s=='still'){M.q=w<38?M.q+dt:0;if(M.q>.45){M.s='set';hitS('putt',.6);buzz7(30);phUI('Swing','Full swing. Hold on tight.',1);M.L=[]}return}
  if(M.s=='set'){if(w<70)return void(M.L.length>12&&M.L.shift());M.s='back';M.t0=t;M.U=[0,0,0];M.th=M.mx=0;M.i0=0;for(const q of M.L)for(let k=0;k<3;k++)M.U[k]+=q.A[k]*q.dt;return}
  const n=Math.hypot(...M.U)||1,d=(A[0]*M.U[0]+A[1]*M.U[1]+A[2]*M.U[2])/n;M.th+=d*dt;
  if(M.s=='back'){if(d>0)for(let k=0;k<3;k++)M.U[k]+=A[k]*dt;M.mx=Math.max(M.mx,M.th);if(d<-60){if(M.mx<50){M.s='still';M.q=0;M.L=[];phUI('Waggle','That was a waggle. Settle, then a full turn.');return}M.s='down';M.t1=t;M.pk=0}else if(t-M.t0>3.5){M.s='still';M.q=0;M.L=[];phUI('Hold still','Lost you. Start again from still.')}return}
  if(M.s=='down'){M.pk=Math.max(M.pk*(1-dt*4),w);if(M.th<=M.mx*.06||t-M.t1>1.1){M.s='hit';phHit(M,t)}}}
function phHit(M,t){const L=M.L;let e1=0,e2=0;/* which number is the turn about the shaft */const f=(a,g)=>[a[1]*g[2]-a[2]*g[1],a[2]*g[0]-a[0]*g[2],a[0]*g[1]-a[1]*g[0]];for(let i=2;i<L.length-2;i++){const p=L[i-2],q=L[i+2],c=L[i],T9=q.t-p.t;if(!p.g||!q.g||!c.g||T9<=0||c.t>M.t1)continue;const D=[0,1,2].map(k=>(q.g[k]-p.g[k])/T9),R9=.01745,x=c.A.map(v=>v*R9),y=[x[1],x[2],x[0]],a=f(x,c.g),b9=f(y,c.g);for(let k=0;k<3;k++){e1+=(D[k]+a[k])**2;e2+=(D[k]+b9[k])**2}}
  const s=e2<e1*.9?2:1;let roll=0;for(const q of L)roll+=q.A[s]*q.dt;const bk=Math.max(.05,M.t1-M.t0),dn=Math.max(.04,t-M.t1),fst=!phRef;if(M.pk>phRef)phRef=phRef?mix(phRef,M.pk,.6):M.pk;else phRef=Math.max(M.pk,phRef*.995);mem('strand-phr',String(Math.round(phRef)));
  phFire({p:clamp(M.pk/phRef,.3,1.04),tempo:bk/dn,face:clamp(roll*.35,-26,26),fst})}
function phFire(R9){removeEventListener('devicemotion',phEv);PM=null;show('phO',false);if(st!='aim'||!cl)return;phR=R9;carry=cl.max*Math.min(1,R9.p);const T9=Math.abs(Math.log2(R9.tempo/3)),q=clamp((T9-.45)/1.2,0,1),D=disp();let yaw=base+aim+R9.face*.0095+tri()*D.la*.5,k=1+tri()*D.lr,c={...cl};SNG=q<.12&&Math.abs(R9.face)<4?'flush':'ok';let m=SNG=='flush'?'Flushed it':'Good strike';
  if(q>.35){if(R9.tempo<3){SNG='thin';c.a=Math.max(4,c.a*mix(.7,.3,q));m='Rushed it. Thin'}else{SNG='fat';k*=mix(.8,.45,q);m='Slowed down. Fat'}}else if(Math.abs(R9.face)>=5)m=R9.face>0==rgL()>0?'Left it open':'Shut the face';
  c.side=clamp(R9.face*.016,-.42,.42);R9.m=m;const v=speedFor(pos,yaw,Math.max(1,carry*k),cl);st='swing';sw.ph='thru';sw.t=.3;for(const i of['carry','foot','pin','tip'])show(i,false);fire2(yaw,v,c,wind);kit();phSay()}
/* face in degrees is an estimate from the twist of the phone */
function phSay(){const R9=phR,f=Math.round(Math.abs(R9.face));pop7(R9.m,'s',2200);clearTimeout(phSay.t);phSay.t=setTimeout(()=>{if(PHS&&phR==R9)note(`Tempo ${R9.tempo.toFixed(1)} to 1. Face ${f<3?'square':f+' degrees '+(R9.face>0==rgL()>0?'open':'closed')}. Speed ${Math.round(R9.p*100)} percent${R9.fst?', and that is now your full swing':''}.`)},2300)}
$('phB').onclick=async()=>{if(st!='aim'||!PHS)return;snd();golfFx();$('phB').disabled=true;const ok=await tiltOn(true);$('phB').disabled=false;if(!ok){$('tip').textContent=/Claude app/.test(TLT.st)?'The Claude app keeps the motion sensors to itself. Open the friends link in Safari or Chrome to swing. Dragging still works here.':phone?'No motion from this phone. Allow motion when it asks, or drag to swing.':'This needs a phone. Drag to swing here.';show('tip',true);return}
  if(st!='aim')return;PM={s:'still',q:0,L:[],t:0};phUI('Hold still','Both hands, tight. Top of the phone at the ball. Look around you first.');show('phO',true);addEventListener('devicemotion',phEv);const M=PM;setTimeout(()=>{if(PM==M&&!M.seen){phStop();$('tip').textContent='No motion from this phone. Drag to swing.';show('tip',true)}},3000)};
$('phX').onclick=phStop;
$('rgP').onclick=()=>{snd();if(!(rgWho in RGP))rgSet({});mem('strand-names',JSON.stringify([rgWho,...(memJ('strand-names')||[]).filter(x=>x!=rgWho)].slice(0,4)));show('rg',false);mode='practice';RD=null;PHS=1;goHole(0)};
{const T9=$('tM9');if(T9&&st=='title')T9.before($('tG'));show('tG',st=='title')}
