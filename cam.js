/* The camera as a coach. Same handshake as SwgReader, so the lab and the big screen do not care which one is reading.
   Everything runs on the phone. No picture ever leaves it. */
const CM_N=[0,7,8,11,12,13,14,15,16,23,24,25,26,27,28],CM_B=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28]];
/* travel in torso lengths, by kind of shot: how far counts as leaving, and the least that counts as a swing */
const CM_K={full:{go:.13,min:.4,back:2.6},chip:{go:.1,min:.2,back:2.2},putt:{go:.045,min:.07,back:2}};
const cmMid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2,((a[2]||0)+(b[2]||0))/2],cmD=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),cmMed=a=>{const b=[...a].sort((x,y)=>x-y);return b.length?b[b.length>>1]:0};
/* one frame of body: x and y in heights of the picture, w in meters */
function cmFrame(l,w,asp,t){const p=l.map(q=>[q.x*asp,q.y,q.visibility==null?1:q.visibility]),h=cmMid(p[15],p[16]),s=cmMid(p[11],p[12]),b=cmMid(p[23],p[24]);return{t,p,w:w.map(q=>[q.x,q.y,q.z]),h,T:cmD(s,b),b,s}}
/* turn of a line across the body, seen from above */
const cmYaw=(w,a,b)=>Math.atan2(w[b][2]-w[a][2],w[b][0]-w[a][0])*57.3,cmTurn=(a,b)=>Math.abs(((a-b+540)%360)-180);
const cmAng=(a,b,c)=>{const u=a.map((v,i)=>v-b[i]),v=c.map((q,i)=>q-b[i]);return Math.acos(swgC((u[0]*v[0]+u[1]*v[1]+u[2]*v[2])/((Math.hypot(...u)*Math.hypot(...v))||1),-1,1))*57.3};
/* the numbers from one filmed swing. L: frames, k: {a,g,t,i} are the times of address, go, top and impact. hd: 1 right, -1 left */
function cmRead(L,k,hd){const T=cmMed(L.map(f=>f.T)),near=t=>L.reduce((a,f)=>Math.abs(f.t-t)<Math.abs(a.t-t)?f:a,L[0]),A=L.filter(f=>f.t<=k.g&&f.t>k.g-.4),A0=A.length?A:[near(k.g)],top=L.filter(f=>Math.abs(f.t-k.t)<.09),B=top.length?top:[near(k.t)],m=cmMed(L.map(f=>Math.hypot(...[0,1].map(i=>(f.w[11][i]+f.w[12][i]-f.w[23][i]-f.w[24][i])/2)))),inch=m/T*39.37;
 const yaw=(F,a,b)=>{const v=F.map(f=>[f.w[b][0]-f.w[a][0],f.w[b][2]-f.w[a][2]]);return Math.atan2(v.reduce((s,q)=>s+q[1],0),v.reduce((s,q)=>s+q[0],0))*57.3};
 const wd=F=>cmMed(F.map(f=>cmD(f.p[11],f.p[12]))),face=wd(A0)/T,sh=Math.max(cmTurn(yaw(A0,11,12),yaw(B,11,12)),face>.42?Math.acos(swgC(wd(B)/(wd(A0)||1),0,1))*57.3:0),hp=cmTurn(yaw(A0,23,24),yaw(B,23,24)),hx=f=>cmMid(f.p[7],f.p[8]),h0=[0,1].map(i=>cmMed(A0.map(f=>hx(f)[i])));let mv=0,sd=0,ud=0;
 for(let i=1;i<L.length-1;i++){const f=L[i];if(f.t<k.g||f.t>k.i)continue;const q=[0,1].map(j=>(hx(L[i-1])[j]+hx(f)[j]+hx(L[i+1])[j])/3-h0[j]),d=Math.hypot(...q);if(d>mv){mv=d;sd=q[0];ud=q[1]}}
 const e=hd>0?[11,13,15]:[12,14,16],arm=cmMed(B.map(f=>cmAng(f.w[e[0]],f.w[e[1]],f.w[e[2]])));let v=0;const V=[];
 for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],dt=b.t-a.t;V.push([b.t,dt>.004?cmD(a.h,b.h)/dt*inch/39.37:0])}
 for(let i=1;i<V.length;i++)if(V[i][0]>k.t&&V[i][0]<k.i+.06)v=Math.max(v,(V[i][1]+V[i-1][1])/2);
 const c=[];for(let i=0;i<40;i++){const t=k.g+(k.i-k.g)*i/39,q=V.find(q=>q[0]>=t)||V[V.length-1];c.push(Math.round(q[1]*180))}
 return{bk:Math.max(.05,k.t-k.g),dn:Math.max(.05,k.i-k.t),v,sh:Math.round(sh),hp:Math.round(hp),hd:Math.round(mv*inch*10)/10,sd,ud,arm:Math.round(arm),curve:c,view:face>.42?'front':'side'}}
/* one thing to work on, the biggest one */
function cmTip(r){const L=[[Math.abs(Math.log2(r.tempo/3))*1.2,r.tempo<3?`Too quick from the top. Yours was ${r.tempo.toFixed(1)} to 1. Finish the backswing before you go.`:`Slow going back. Yours was ${r.tempo.toFixed(1)} to 1. Keep it moving.`]];
 if(r.view=='front'){L.push([(r.hd-2.5)/2.5,`Your head moved about ${Math.round(r.hd)} inches${Math.abs(r.ud)>Math.abs(r.sd)?r.ud>0?', mostly down':', mostly up':', mostly sideways'}. Keep it still until the ball is gone.`],[(42-r.sh)/16,'Short turn. Get your back to the target before you start down.'],[(116-r.arm)/18,'Your lead arm folded at the top. Reach for a wider arc.'])}else L.push([(r.hd-3.5)/2.5,`Your head moved about ${Math.round(r.hd)} inches. Stay down through it.`]);
 L.sort((a,b)=>b[0]-a[0]);return L[0][0]>.55?L[0][1]:'Nothing to fix there. Do it again.'}
const cmScore=r=>Math.round(swgC(100-Math.abs(Math.log2(r.tempo/3))*45-Math.max(0,r.hd-1.5)*5-(r.view=='front'?Math.max(0,44-r.sh)*.6+Math.max(0,120-r.arm)*.4:0),0,100));
class CamReader{
 constructor(on,hit){this.on=on;this.hit=hit;this.mode='full';this.name='';this.hand=1;this.s='up';this.L=[];this.pool=[];this.n=0;this.open=0;this.film=null;this.fc='user';this.pic=null}
 face(){return 0}square(){}
 zero(s='still'){this.s=s;this.q=0;this.qa=null;this.k=null}
 go(s,why){this.s=s;this.on(s,why||'')}
 /* the body tracker: loaded once, from our own site */
 async model(say){if(this.pl)return;say&&say('Getting the body tracker. About 23 MB, one time.');const b=new URL('mp/',location.href).href,V=await import(b+'vision_bundle.mjs'),W={wasmLoaderPath:b+'vision_wasm_internal.js',wasmBinaryPath:b+'vision_wasm_internal.wasm'},mk=(m,d)=>V.PoseLandmarker.createFromOptions(W,{baseOptions:{modelAssetPath:b+'pose_'+m+'.task',delegate:d},runningMode:'VIDEO',numPoses:1,/* some iPhones cannot draw to the hidden kind of canvas it picks by itself */canvas:document.createElement('canvas')});this.mk=mk;
  try{if(window.CM_CPU)throw 0;this.pl=await mk('full','GPU')}catch(e){this.cpu=1;this.pl=await mk('lite','CPU')}}
 async cam(ear){this.off();if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw Error('This browser will not open the camera. Use Safari or Chrome.');const v={facingMode:this.fc,width:{ideal:1280},height:{ideal:720},frameRate:{ideal:60}};
  try{this.st=await navigator.mediaDevices.getUserMedia({video:v})}catch(e){throw Error(e.name=='NotAllowedError'?'The camera is blocked. Allow it for this page in your browser settings, then try again.':'The camera would not start. Close other apps that use it and try again.')}
  if(ear)try{this.sa=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch(e){this.sa=null}
  const e=this.vid=this.vid||Object.assign(document.createElement('video'),{muted:true,playsInline:true});e.setAttribute('playsinline','');e.srcObject=this.st;await e.play()}
 off(){for(const s of[this.st,this.sa])if(s)s.getTracks().forEach(t=>t.stop());this.st=this.sa=null;if(this.an){try{this.src.disconnect()}catch(e){}this.an=null}}
 /* everything he has to say yes to, from one tap */
 async ready(say,ac,ear){say('Opening the camera.');await this.cam(ear);if(ear&&this.sa&&ac){this.src=ac.createMediaStreamSource(this.sa);this.an=ac.createAnalyser();this.an.fftSize=2048;this.src.connect(this.an);this.ab=new Float32Array(2048);this.fl=.01;this.E=[]}try{await this.model(say)}catch(e){this.off();throw Error('The body tracker did not load. Check your connection and try again.')}say('')}
 start(){if(this.run)return;this.run=1;this.zero('up');this.L=[];this.cool=0;const v=this.vid,me=++this.n;if(!v)return;let last=-1;const loop=(now,m)=>{if(!this.run||me!=this.n)return;const t=m&&(m.captureTime||m.expectedDisplayTime)||performance.now();if(v.readyState>1&&v.currentTime!=last){last=v.currentTime;try{this.see(v,v.videoWidth,v.videoHeight,t/1000)}catch(e){this.err=e}}next()},next=()=>v.requestVideoFrameCallback?v.requestVideoFrameCallback(loop):requestAnimationFrame(t=>loop(t));next()}
 stop(){this.run=0}
 see(v,w,h,t){if(!w)return;const H=448,W=Math.round(w*H/h/2)*2,W2=Math.min(W,448),H2=W>448?Math.round(448*h/w/2)*2:H,kp=t-(this.kt||0)>.024;let c=!kp?(this.sc=this.sc||document.createElement('canvas')):this.pool.length>84?this.pool.shift():document.createElement('canvas');if(kp){this.kt=t;this.pool.push(c)}c._t=t;if(c.width!=W2||c.height!=H2){c.width=W2;c.height=H2}c.getContext('2d').drawImage(v,0,0,W2,H2);
  const p0=performance.now();this.ts=Math.max((this.ts||0)+1,Math.round(t*1000));const r=this.pl.detectForVideo(c,this.ts),ms=performance.now()-p0;this.ms=this.ms?this.ms*.95+ms*.05:ms;this.fps=this.lt?(this.fps||30)*.95+Math.min(120,1/Math.max(.004,t-this.lt))*.05:30;this.lt=t;
  if(!this.cpu&&!this.sw&&this.ms>30&&(this.nf=(this.nf||0)+1)>60){this.sw=1;this.mk('lite','GPU').then(p=>{const o=this.pl;this.pl=p;o.close();this.ms=0}).catch(()=>{})}
  this.hear(t);const f=r.landmarks&&r.landmarks[0]?cmFrame(r.landmarks[0],r.worldLandmarks[0],W2/H2,t):null;this.pic={c,f};if(f)f.c=kp?c:null;this.feed(f,t);if(this.draw)this.draw(this.pic)}
 hear(t){if(!this.an)return;this.an.getFloatTimeDomainData(this.ab);let p=0;for(const v of this.ab)p=Math.max(p,Math.abs(v));this.E.push([t,p,this.fl]);if(this.E.length>40)this.E.shift();this.fl+=(p-this.fl)*(p>this.fl*3?.01:.08)}
 /* what is wrong with the picture, in words he can act on */
 frame(f){if(!f)return'I cannot see you. Stand in the picture.';const p=f.p,q=i=>p[i][2];if(p[27][1]>.985||p[28][1]>.985||(q(27)+q(28))/2<.35)return'I need to see your feet. Move the phone back.';if(p[0][1]<.03)return'I need room above your head. Move the phone back.';if(f.T<.1)return'You are too far away. Come closer.';return''}
 feed(f,t){const K=CM_K[this.mode];if(this.film&&!this.film.end){if(f)this.film.L.push(f);if(t>this.film.k.i+.75||!f&&t>this.film.k.i+1.2){const F=this.film;F.end=1;this.own(F);if(this.done)this.done(F)}}
  if(this.cool>t)return;const w=this.frame(f);
  if(this.s=='up'||this.s=='still'||this.s=='set'){if(w){this.bad=(this.bad||0)+1;if(this.bad>8||this.s=='up'){this.why=w;if(this.s!='up')this.go('up',w);else if(this.lw!=w){this.lw=w;this.on('up',w)}}this.wave(f,t);return}this.bad=0;this.lw=''}
  if(!f){if((this.s=='back'||this.s=='down')&&t-this.L[this.L.length-1].t>.35){this.zero();this.go('still','lost')}return}
  this.L.push(f);while(this.L.length>200||(this.s=='set'||this.s=='still')&&this.L[0].t<t-.7)this.L.shift();
  const rel=[(f.h[0]-f.b[0])/f.T,(f.h[1]-f.b[1])/f.T],grip=cmD(f.p[15],f.p[16])/f.T,low=rel[1]>-.4&&rel[1]<.75&&grip<.8;this.wave(f,t);
  if(this.s=='up'){if(low){this.q=0;this.go('still')}else if(this.why!='stand'){this.why='stand';this.on('up','')}return}
  if(this.s=='still'){if(!low){this.zero();return this.go('up')}const n=this.L.filter(g=>g.t>t-.45),cx=cmMed(n.map(g=>g.h[0])),cy=cmMed(n.map(g=>g.h[1]));if(n.length>5&&t-n[0].t>.36&&n.every(g=>Math.hypot(g.h[0]-cx,g.h[1]-cy)<f.T*(this.mode=='putt'?.03:.055))){this.A=[cx,cy];this.T=cmMed(n.map(g=>g.T));this.a=t;this.L=n;this.go('set')}return}
  const d=Math.hypot(f.h[0]-this.A[0],f.h[1]-this.A[1])/this.T,up=(this.A[1]-f.h[1])/this.T;
  if(this.s=='set'){if(d<K.go){if(d<K.go*.6){this.A[0]+=(f.h[0]-this.A[0])*.06;this.A[1]+=(f.h[1]-this.A[1])*.06}return}if(this.mode!='putt'&&up<-.2){this.zero();return this.go('still')}
   let i=this.L.length-1;const lim=this.mode=='putt'?.018:.045;while(i>1&&Math.hypot(this.L[i-1].h[0]-this.A[0],this.L[i-1].h[1]-this.A[1])/this.T>lim)i--;this.k={g:this.L[i-1].t,t,i:0};this.U=[f.h[0]-this.A[0],f.h[1]-this.A[1]];this.mx=0;this.s='back';return}
  if(this.mode=='putt')return this.putt(f,t,K);
  /* going back the hands climb. The top is the last moment before they start to fall */
  if(this.s=='back'){if(up>this.mx)this.mx=up;const o=this.mx-up;if(o<Math.max(.03,this.mx*.045))this.k.t=t;if(o>Math.max(.09,this.mx*.16)){if(this.mx<K.min){this.s='set';this.L=this.L.slice(-24);return}this.k.g=this.left();this.s='down';this.lo=9;return}if(t-this.k.g>K.back||d>4){this.zero();this.go('still','lost')}return}
  if(this.s=='down'){if(up<this.lo){this.lo=up;this.li=this.L.length-1;this.lt2=t}
   if(up>this.lo+.07&&this.lo<Math.max(.28,this.mx*.45)){const L=this.L,i=L.findIndex(g=>g.t==this.lt2);let ti=this.lt2;if(i>0&&i<L.length-1){const a=L[i-1],b=L[i],c=L[i+1],y=[a,b,c].map(g=>-g.h[1]),D=y[0]-2*y[1]+y[2];if(D>1e-5)ti+=swgC((y[0]-y[2])/(2*D),-.5,.5)*(c.t-a.t)/2}this.k.i=ti+.04;return this.end(t)}
   if(t-this.k.t>1.2){this.zero();this.go('still',this.mx<.5?'waggle':'lost')}}}
 left(){const L=this.L.filter(g=>g.t<=this.k.t),far=(g,v)=>Math.hypot(g.h[0]-this.A[0],g.h[1]-this.A[1])/this.T>v;let i=L.length-1;while(i>1&&far(L[i-1],.14))i--;const c=L[i].t;while(i>1&&far(L[i-1],.045)&&c-L[i-1].t<.24)i--;return L[Math.max(0,i-1)].t}
 putt(f,t,K){const n=Math.hypot(...this.U)||1,x=((f.h[0]-this.A[0])*this.U[0]+(f.h[1]-this.A[1])*this.U[1])/n/this.T;if(this.s=='back'){if(x>this.mx){this.mx=x;this.k.t=t}if(x<this.mx*.8-.006){if(this.mx<K.min){this.s='set';this.L=this.L.slice(-24);return}this.s='down'}else if(t-this.k.g>K.back){this.zero();this.go('still','')}return}
  if(x<=.01){this.k.i=t;return this.end(t)}if(t-this.k.t>1.4){this.zero();this.go('still','')}}
 end(t){const k=this.k,L=this.L.slice(),x=cmRead(L,k,this.hand),near=this.an?this.E.filter(e=>Math.abs(e[0]-k.i)<.22&&e[1]>Math.max(.03,e[2]*5)):[];
  const r={m:this.mode,cam:1,pk:x.v*180,bk:x.bk,dn:x.dn,tempo:x.bk/x.dn,roll:0,face:0,open:0,arc:this.mx,curve:x.curve,at:Date.now(),...{sh:x.sh,hp:x.hp,hd:x.hd,sd:x.sd,ud:x.ud,arm:x.arm,view:x.view},heard:this.an?near.length>0:null};
  if(this.mode=='putt'){const inch=this.mx*20;r.back=inch;r.pk=swgFeetInv(swgC(10*(inch/5)**1.35,.6,90))}
  if(this.need&&this.an&&!r.heard){this.zero();this.cool=t+.8;return this.go('up','quiet')}
  this.film={L,k:{...k},T:this.T,r,name:this.name};this.zero('up');this.L=[];this.cool=t+1.1;this.hit(r)}
 /* the pictures in this film are his until the next one */
 own(F){F.L=F.L.filter(f=>f.t>F.k.g-.35);F.P=F.L.filter(f=>f.c&&f.c._t==f.t);const S=new Set(F.P.map(f=>f.c));this.pool=this.pool.filter(c=>!S.has(c)).concat((this.old||[]).filter(c=>!S.has(c)));this.old=[...S]}
 /* one hand up over your head for a second: next, without walking to the phone */
 wave(f,t){if(!f||!this.next)return;const hi=[15,16].filter(i=>f.p[i][1]<f.p[0][1]-f.T*.25&&f.p[i][2]>.4).length;if(hi!=1){this.wv=0;return}if(!this.wv)this.wv=t;if(this.wv>0&&t-this.wv>.9){this.wv=-1;this.next()}}}
/* ---------- Drawing ---------- */
/* the best swing kept as bones only, by phase: 0 address, 1 top, 2 impact, 3 finish */
const cmPhase=(k,t)=>t<k.g?0:t<k.t?(t-k.g)/(k.t-k.g):t<k.i?1+(t-k.t)/(k.i-k.t):Math.min(3,2+(t-k.i)/.6);
function cmBones(F){const A=F.L.filter(f=>f.t<=F.k.g+.05),a=A[A.length-1]||F.L[0],o=cmMid(a.p[27],a.p[28]),S=[];for(let i=0;i<=30;i++){const h=i/10,f=F.L.reduce((m,q)=>Math.abs(cmPhase(F.k,q.t)-h)<Math.abs(cmPhase(F.k,m.t)-h)?q:m,F.L[0]);S.push(CM_N.map(n=>[Math.round((f.p[n][0]-o[0])/F.T*100),Math.round((f.p[n][1]-o[1])/F.T*100)]))}return S}
function cmDraw(x,W,H,f,o={}){const s=o.s||[W/f.c.width,0,0],px=q=>[q[0]*f.c.height*s[0]+s[1],q[1]*f.c.height*s[0]+s[2]];x.lineCap='round';x.lineJoin='round';
 if(o.ghost){const g=o.ghost,A=g.org;x.globalAlpha=.75;x.strokeStyle='#ff7a4a';x.lineWidth=Math.max(3,W/130);const at=n=>{const q=g.b[CM_N.indexOf(n)];return px([A[0]+q[0]/100*g.T,A[1]+q[1]/100*g.T])};for(const[a,b]of CM_B){x.beginPath();x.moveTo(...at(a));x.lineTo(...at(b));x.stroke()}x.globalAlpha=1}
 x.strokeStyle='#1fd6b4';x.lineWidth=Math.max(3,W/110);for(const[a,b]of CM_B){if(Math.min(f.p[a][2],f.p[b][2])<.15)continue;x.beginPath();x.moveTo(...px(f.p[a]));x.lineTo(...px(f.p[b]));x.stroke()}
 if(o.trail){x.lineWidth=Math.max(3,W/90);x.strokeStyle='#ffd23f';x.beginPath();o.trail.forEach((q,i)=>x[i?'lineTo':'moveTo'](...px(q)));x.stroke()}
 if(o.head){const h=px(o.head.at),r=o.head.r*f.c.height*s[0];x.strokeStyle='#eafcff';x.lineWidth=Math.max(2,W/200);x.beginPath();x.arc(h[0],h[1],r,0,7);x.stroke()}}
