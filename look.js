/* The camera: glow, focus, motion blur and grade. Then the real swings, cut in like a broadcast. */
const FX={on:0,auto:1,ok:!!(gl.capabilities.isWebGL2),d:{f:6,a:0},m:0,had:0};
{let v=null;try{v=localStorage.getItem('strand-look')}catch(e){}FX.mode=v=='on'||v=='off'?v:'auto'}
const lookSet=()=>{FX.auto=FX.mode=='auto';FX.on=FX.ok&&FX.mode!='off'?1:0;FX.had=0;if(typeof qSet=='function')qSet(FX.auto?Q9.l:0);const b=$('mFx');if(b){b.textContent='Camera look: '+FX.mode;b.hidden=!FX.ok}};lookSet();
if($('mFx'))$('mFx').onclick=()=>{FX.mode={auto:'on',on:'off',off:'auto'}[FX.mode];try{localStorage.setItem('strand-look',FX.mode)}catch(e){}lookSet()};
const fxS=new T.Scene(),fxC=new T.OrthographicCamera(-1,1,1,-1,0,1),fxQ=new T.Mesh(new T.PlaneGeometry(2,2));fxQ.frustumCulled=false;fxS.add(fxQ);
const fxV=`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fxM=(f,un)=>new T.ShaderMaterial({uniforms:un,vertexShader:fxV,fragmentShader:'precision highp float;varying vec2 u;'+f,depthTest:false,depthWrite:false});
const F_bri=fxM(`uniform sampler2D t;uniform vec2 p;uniform float n;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(mod(float(i),2.)-.5,floor(float(i)*.5)-.5)*2.;vec3 s=texture2D(t,u+o*p).rgb;c+=s*smoothstep(mix(.80,.52,n),mix(1.02,.95,n),max(s.r,max(s.g,s.b)));}gl_FragColor=vec4(c*.25,1.);}`,{t:{value:null},p:{value:V2(0,0)},n:{value:0}});
const F_blu=fxM(`uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+p*1.385).rgb+texture2D(t,u-p*1.385).rgb)*.316;c+=(texture2D(t,u+p*3.231).rgb+texture2D(t,u-p*3.231).rgb)*.0705;gl_FragColor=vec4(c,1.);}`,{t:{value:null},p:{value:V2(0,0)}});
const F_out=fxM(`uniform sampler2D t,b,d,o;uniform float ao,tm;uniform vec2 r;uniform vec3 f;uniform mat4 q;uniform float m,gl,nt,pu;uniform vec2 hp;
float z(vec2 p){float x=texture2D(d,p).r;return .08*6000./(6000.-x*(6000.-.08));}
float co(float s){return clamp((abs(s-f.x)-f.z)/max(s,f.x)*f.y,0.,1.)*r.y*.011;}
void main(){vec3 c=texture2D(t,u).rgb;if(ao>.5){vec2 e=1.5/r;float a=(texture2D(o,u+vec2(e.x,e.y)).r+texture2D(o,u+vec2(-e.x,e.y)).r+texture2D(o,u+vec2(e.x,-e.y)).r+texture2D(o,u-e).r)*.25;vec3 n=texture2D(t,u+vec2(1./r.x,0.)).rgb+texture2D(t,u-vec2(1./r.x,0.)).rgb+texture2D(t,u+vec2(0.,1./r.y)).rgb+texture2D(t,u-vec2(0.,1./r.y)).rgb;c=max(vec3(0.),c+(c-n*.25)*.22);c*=mix(vec3(1.),mix(vec3(.30,.33,.42),vec3(1.),a),.85);}
 if(m>0.){float x=texture2D(d,u).r,s=z(u);if(s>9.){vec4 e=q*vec4(u*2.-1.,x*2.-1.,1.);vec2 v=(u-(e.xy/e.w*.5+.5))*m*smoothstep(9.,22.,s);float l=length(v);v*=min(1.,.03/max(l,1e-5));if(l*r.y>1.2){vec3 a=c;for(int i=1;i<7;i++)a+=texture2D(t,u+v*(float(i)/6.-.5)).rgb;c=a/7.;}}}
 else if(f.y>.01){float s=z(u),k=co(s);if(k>.7){vec3 a=c;float w=1.,g=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)*1.2;for(int i=0;i<18;i++){float h=sqrt((float(i)+.7)/18.),y=float(i)*2.39996+g;vec2 p=u+vec2(cos(y),sin(y))*h*k/r;float n=z(p),j=n<s-.4?co(n):k,e=smoothstep(h*k-1.,h*k+1.,j);vec3 q2=texture2D(t,p).rgb;e*=1.+2.*smoothstep(.8,1.,max(q2.r,q2.g));a+=q2*e;w+=e;}c=a/w;}}
 if(pu>.004){vec2 v=(u-hp)*pu;vec3 a=c;for(int i=1;i<6;i++)a+=texture2D(t,u-v*float(i)*.2).rgb;c=mix(c,a/6.,smoothstep(.05,.35,length((u-hp)*vec2(r.x/r.y,1.))));}
 {vec2 ce=(u-.5)*dot(u-.5,u-.5)*.0075;c.r+=texture2D(t,u+ce).r-texture2D(t,u).r;c.b+=texture2D(t,u-ce).b-texture2D(t,u).b;}
 vec3 sk=vec3(0.);for(int i=-5;i<6;i++){float x=float(i);sk+=max(texture2D(b,u+vec2(x*.034*min(1.,r.y/r.x),0.)).rgb-.30,0.)*exp(-abs(x)*.42);}
 vec3 g=texture2D(b,u).rgb*gl+sk*mix(vec3(.075,.06,.045),vec3(.07,.13,.17),nt);c=1.-(1.-c)*(1.-min(g,.9));
 float l=dot(c,vec3(.3,.55,.15));c=mix(vec3(l),c,.95);c=mix(c,c*c*(3.-2.*c),.36);c+=mix(vec3(-.014,.003,.020),vec3(.012,.005,-.010),smoothstep(.12,.8,l));vec2 vq=u-.5;c*=1.-dot(vq,vq)*.34;c+=(fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.99,78.23)))*43758.5)-.5)*.018;gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},d:{value:null},r:{value:V2(1,1)},f:{value:V(6,0,1)},q:{value:new T.Matrix4()},m:{value:0},gl:{value:.5},o:{value:null},ao:{value:0},tm:{value:0},nt:{value:0},pu:{value:0},hp:{value:V2(.5,.5)}});
/* shade where things meet: feet in grass, arms on shirts, carts on ground. One over depth is straight across any flat surface, so only real creases show */
const F_ao=fxM(`uniform sampler2D d;uniform vec2 r;uniform float k;float iz(vec2 p){float x=texture2D(d,p).r;return (6000.-x*(6000.-.08))/(.08*6000.);}
void main(){float w=iz(u),s=1./w,o=0.;if(s<60.){float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)*3.1416;for(int i=0;i<7;i++){float a=g+float(i)*2.39996,q=(float(i)+.6)/7.;vec2 v=vec2(cos(a),sin(a))*clamp(k*.34*q/s,1.5/r.y,.06);v.x*=r.y/r.x;float a1=iz(u+v),a2=iz(u-v);float m=.55/(s*s);a1=a1-w>m?w:max(a1,w-m);a2=a2-w>m?w:max(a2,w-m);o+=smoothstep(.006,.10,((a1+a2)*.5-w)*s*s);}o=o/7.*smoothstep(60.,30.,s);}gl_FragColor=vec4(vec3(1.-o),1.);}`,{d:{value:null},r:{value:V2(1,1)},k:{value:1}});
/* light spilling from the sun past hills, palms and hats */
const F_ray=fxM(`uniform sampler2D t;uniform vec2 s;uniform float a;void main(){vec2 v=(s-u)/16.*.75,p=u;vec3 c=vec3(0.);float k=1.;for(int i=0;i<16;i++){p+=v;c+=texture2D(t,clamp(p,0.,1.)).rgb*k;k*=.93;}gl_FragColor=vec4(texture2D(t,u).rgb+c/16.*a,1.);}`,{t:{value:null},s:{value:V2(.5,.5)},a:{value:0}});
let rtM=null,rtA,rtB,rtO;const sunQ=V(0,0,0);const vp0=new T.Matrix4(),vp1=new T.Matrix4();
function lookSize(w,h){if(!FX.ok)return;FX.w=w;FX.h=h;if(rtM){rtM.dispose();rtM.depthTexture.dispose();rtA.dispose();rtB.dispose();rtO.dispose()}
  const dt=new T.DepthTexture(w,h,T.UnsignedIntType);rtM=new T.WebGLRenderTarget(w,h,{samples:4,depthTexture:dt,depthBuffer:true,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});const o={depthBuffer:false,generateMipmaps:false};rtA=new T.WebGLRenderTarget(w>>2,h>>2,o);rtB=new T.WebGLRenderTarget(w>>2,h>>2,o);rtO=new T.WebGLRenderTarget(w>>1,h>>1,o)}
const fxP=(m,to)=>{fxQ.material=m;gl.setRenderTarget(to);gl.render(fxS,fxC)};
/* what the lens is focused on: f distance, a strength, r depth that stays sharp */
function lens(dt){let f=6,a=0,r=2,m=0;const far=(x,y,z)=>Math.hypot(cam.position.x-x,cam.position.y-y,cam.position.z-z);
  if(st=='end'&&endAt){f=far(endAt.x,ht(endAt.x,endAt.z)+1,endAt.z);a=1;r=.9}else if(st=='replay'&&swR&&hAt){f=far(hAt.x,hAt.y+1,hAt.z);a=1.1;r=.8}else if(st=='replay'){f=far(pos.x,pos.y,pos.z);a=.55;r=3}
  else if(cl&&!cl.a&&/^(aim|meter|swing|wait|fly)$/.test(st)){f=far(PIN.x,pinY(),PIN.z)*.75;a=.7;r=f*.6+4}else if(st=='fly'){m=.5}else if(st=='intro'){m=.35}else if(st=='race'){m=.42}
  const k=1-Math.exp(-dt*5);FX.d.f+=(f-FX.d.f)*k;FX.d.a+=(a-FX.d.a)*k;F_out.uniforms.f.value.set(FX.d.f,FX.d.a<.02?0:FX.d.a,r);F_out.uniforms.m.value=calm?0:m}
function lookDraw(dt){if(COV)return;if(!FX.on||!rtM){gl.render(scene,cam);return}
  lens(dt);cam.updateMatrixWorld();gl.setRenderTarget(rtM);gl.clear();gl.render(scene,cam);const o=F_out.uniforms;
  vp1.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);if(!FX.had||FX.at&&FX.at.distanceTo(cam.position)>6)vp0.copy(vp1);FX.had=1;(FX.at||(FX.at=V(0,0,0))).copy(cam.position);o.q.value.copy(vp1).invert().premultiply(vp0);vp0.copy(vp1);
  F_bri.uniforms.t.value=rtM.texture;F_bri.uniforms.p.value.set(1/FX.w,1/FX.h);F_bri.uniforms.n.value=uni.uNt.value;fxP(F_bri,rtA);
  for(const s of[1,2.4]){F_blu.uniforms.t.value=rtA.texture;F_blu.uniforms.p.value.set(s*4/FX.w,0);fxP(F_blu,rtB);F_blu.uniforms.t.value=rtB.texture;F_blu.uniforms.p.value.set(0,s*4/FX.h);fxP(F_blu,rtA)}
  const ao=FX.ao!==0;o.ao.value=ao?1:0;o.tm.value=(tNow*60|0)%97;if(ao){const a=F_ao.uniforms;a.d.value=rtM.depthTexture;a.r.value.set(FX.w,FX.h);a.k.value=.5/Math.tan(cam.fov*.00873);fxP(F_ao,rtO);o.o.value=rtO.texture}
  let gb=rtA;sunQ.copy(uni.uSun.value).multiplyScalar(1000).add(cam.position).project(cam);if(!uni.uNt.value&&sunQ.z<1&&Math.abs(sunQ.x)<1.7&&Math.abs(sunQ.y)<1.8){const a=F_ray.uniforms,e=ss(1.7,.7,Math.abs(sunQ.x))*ss(1.8,.9,Math.abs(sunQ.y));a.t.value=rtA.texture;a.s.value.set(sunQ.x*.5+.5,sunQ.y*.5+.5);a.a.value=1.15*e;fxP(F_ray,rtB);gb=rtB}
  o.t.value=rtM.texture;o.b.value=gb.texture;o.d.value=rtM.depthTexture;o.r.value.set(FX.w,FX.h);o.gl.value=uni.uNt.value?.85:.50;o.nt.value=uni.uNt.value;fxP(F_out,null)}

/* ---------- The real swings: his own footage, then the ball ---------- */
/* seconds into each clip when the club meets the ball */
const SWT={wix:[1.45,1.45],nick:[1.45,0.67],tonyschroe:[1.45,1.45],fred:[1.45],kev:[1.45,1.45],rhett:[1.45,1.21],jbone:[1.08],pmo:[1.45],gord:[1.45],darcy:[1.3],hummel:[0.74],blonski:[1.45],drew:[1.45,1.4],kane:[1.45,1.45],mattyo:[1.45,1.45,1.45],brett:[1.45,1.45],duke:[1.6]};
/* the blue bucket hat is Matty O., the grey cap in the desert and the one with no shirt are Kane. P-Mo is the white shirt and olive shorts, Drew the light blue hat */
const swFile=(k,n)=>'sw_'+({pmo0:'pmo5',drew1:'drew5',kane0:'kane5'}[k+n]||k+n)+'.mp4';
let swMode=0,cutHit=0,cutF=null,cutK=0,cutOkd=0;try{swMode=clamp(+(localStorage.getItem('strand-real')||0)||0,0,2)}catch(e){}
const cutv=$('cutv'),swKey=n=>n.toLowerCase().replace(/[^a-z]/g,''),cutTurn={},SWM=['tee shots','every full shot','off'];
const swL=()=>{$('mRl').textContent='Real swings: '+SWM[swMode]};swL();$('mRl').onclick=()=>{swMode=(swMode+1)%3;try{localStorage.setItem('strand-real',String(swMode))}catch(e){}swL()};
const cutWant=()=>{if(mode=='fun'&&(!FUN||FUN.t!='drive'||FUN.n))return null;if(swMode==2||calm||mode=='contest'||!cl||!cl.a||cl.n=='Chip'||window.__hold&&!window.__cut)return null;if(swMode==0&&shots>0)return null;if(swMode==1&&shots>0&&carry<45)return null;const k=swKey(whoN());return SWT[k]?k:null};
/* have the next man's clip downloaded before he swings */
function cutLoad(){const k=cutWant();if(!k||cutF)return;const n=(cutTurn[k]||0)%SWT[k].length,u='media/'+swFile(k,n);if(cutv.dataset.u!=u){cutv.dataset.u=u;cutv.preload='auto';cutv.src=u;cutv.load()}}
function cutPrime(){cutv.muted=true;cutv.src='media/sw_hummel0.mp4';cutv.dataset.u='';const p=cutv.play();if(p)p.then(()=>{if(!cutF)cutv.pause()}).catch(()=>{});cutv.muted=false}
/* returns true if the real swing is on screen; go() launches the ball */
function cutGo(go){const k=cutWant();if(!k)return false;cutLoad();const n=(cutTurn[k]||0)%SWT[k].length,hit=SWT[k][n],id=++cutK,nm=whoN(),t0=performance.now();let shown=0;cutTurn[k]=(cutTurn[k]||0)+1;cutF=go;sw.fn=null;sw.ph='hold';
  $('cutN').textContent=nm;$('cutT').textContent=cl.n+', '+Math.round(pinDist()*YD)+' yards to the pin';$('cut').classList.toggle('fl',isL(nm)!=LEFTY.includes(nm));
  cutv.muted=!!muted;try{cutv.currentTime=0}catch(e){}const p=cutv.play();if(p)p.catch(()=>{if(id==cutK){cutv.muted=true;cutv.play().catch(()=>{})}});
  const w=()=>{if(id!=cutK||!cutF)return;const t=cutv.currentTime,el=(performance.now()-t0)/1000;if(!shown&&!cutv.paused&&t>.02&&cutv.videoWidth){shown=1;$('cut').classList.add('on');duck(1)}
    if(skipB||t>=hit+.62||cutv.ended&&shown||el>4.5)return cutEnd(shown&&!cutv.muted);if(!shown&&el>.9||cutv.error)return cutBack();requestAnimationFrame(w)};requestAnimationFrame(w);return true}
function cutOff(){cutK++;cutF=null;$('cut').classList.remove('on');cutv.pause()}
/* the clip could not start: swing in 3D instead */
function cutBack(){const f=cutF;cutOff();duck(0);if(f&&st=='swing')swingGo(f)}
function cutEnd(heard){const f=cutF;cutOff();duck(0);if(!f||st!='swing')return;cutHit=heard?1:0;sw.ph='thru';sw.t=.3;f();cutHit=0}
$('cut').addEventListener('pointerdown',()=>{if(cutF)cutEnd($('cut').classList.contains('on')&&!cutv.muted)});
addEventListener('keydown',e=>{if(e.key==' '&&cutF){e.preventDefault();e.stopImmediatePropagation();cutEnd(1)}},true);
