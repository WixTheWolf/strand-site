/* The swing, one motion from address to finish. The timing, turns, hand arc, stance and finish are each man's own, measured from his video.
   The arms and club run on a plane as a double pendulum: arm angle, then wrist set, held on the way down and let go through the ball. */
const crv=(X,Y,m0,m1)=>{/* smooth curve through the keys that never overshoots */const n=X.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((Y[i+1]-Y[i])/(X[i+1]-X[i]));m[0]=m0??d[0];m[n-1]=m1??0;for(let i=1;i<n-1;i++){if(d[i-1]*d[i]<=0)m[i]=0;else{const a=X[i]-X[i-1],b=X[i+1]-X[i];m[i]=3*(a+b)/((2*b+a)/d[i-1]+(b+2*a)/d[i])}}
  return x=>{if(x<=X[0])return Y[0];if(x>=X[n-1])return Y[n-1];let i=0;while(x>X[i+1])i++;const h=X[i+1]-X[i],t=(x-X[i])/h,t2=t*t,t3=t2*t;return Y[i]*(2*t3-3*t2+1)+h*m[i]*(t3-2*t2+t)+Y[i+1]*(3*t2-2*t3)+h*m[i+1]*(t3-t2)}};
const RD9=Math.PI/180,SWC=new Map();
function swK(name,P){let K=SWC.get(name);if(K)return K;const s=P.sw,M=MOC&&(MOC.m[name]||MOC.m['']),t=MOC&&MOC.t[name],fin=s[5],pull=(v,c,k)=>c+(v-c)*k;
  const sh=clamp(pull(M?M[17][7]:1.5,1.55,.7),1.25,1.8),hip=clamp(pull(M?M[17][6]:.75,.78,.8),.5,.95),phi=t?t.phi:2.35,A=clamp(131+(phi-2.35)*26+(s[0]-112)*.18,110,146)*RD9,W=clamp(238+(s[0]-112)*.75+(s[3]-88)*.45+(phi-2.35)*18,202,276)*RD9;
  const D=(s[6]||.28)*.86,shI=clamp(pull(M?M[29][7]:-.45,-.42,.6),-.65,-.25),hiI=clamp(pull(M?M[29][6]:-.5,-.62,.5),-.8,-.4),hF=clamp(M?M[50][6]:-1.75,-1.85,-1.35),sF=clamp(M?M[50][7]:-2,-2.25,-1.65);
  const high=fin=='high'||fin=='recoil',Tm=[0,.05,.11,.20,.34,.60,.95];
  K={A,W,sh,hip,D,up:s[8]??.6,be:(s[7]??32)*RD9,sway:s[4],fin,stance:t?t.stance:.68,
    /* down, by share of the downswing: 1 at the top, 0 at the ball */
    aD:crv([0,.28,.55,.78,1],[1,.90,.60,.235,0],0,-.92),wD:crv([0,.22,.45,.62,.78,.90,1],[1,1.005,.90,.70,.43,.21,0],0,-2.25),shD:crv([0,.3,.6,.82,1],[1,.80,.42,.16,0],0,-.72),hiD:crv([0,.25,.5,.75,1],[1,.70,.36,.13,0],-1.0,-.42),
    /* through, by seconds after the ball */
    aT:crv(Tm,[-.03,-.58,-1.34,-2.08,-2.46,-2.60,high?-2.66:-2.62],-10),wT:crv(Tm,[0,-1.56,-2.72,-3.74,-4.52,high?-4.86:-5.02,high?-4.86:-5.06],-36),shT:crv(Tm,[shI,shI-.24,shI-.52,mix(shI,sF,.62),mix(shI,sF,.88),sF,sF],-5.2),hiT:crv(Tm,[hiI,hiI-.13,hiI-.29,mix(hiI,hF,.56),mix(hiI,hF,.85),hF,hF],-2.8),
    rT:crv(Tm,[1,1,.985,.86,high?.76:.66,high?.74:.60,high?.74:.60],0),shI,hiI,sF,hF};SWC.set(name,K);return K}
const swing7=Man.prototype.swing;Man.prototype.swing=function(f,o={}){if(o.putt||!MOC)return swing7.call(this,f,o);
  const K=swK(this.name,this.P),s=this.P.sw,L=o.len||.92,h=this.L.h,wd=this.W||1,gy=this.gy,tp=s[0]*RD9,leg=.84*h,dn=!o.im&&(o.dn||f>0&&(o.rel??1)<1),thr=o.im||f<0,g0=clamp((o.f0||tp)/tp,.12,1.04),short=1-ss(.45,.95,L*0+ (o.wood?1:.86));
  const kA=o.wood?1:.95,kW=o.wood?1:.93;let a,w,sh,hip,g,u=0,t=0,roll,rr=1,tr=0;/* arm, club, shoulders, hips */
  const fA=x=>K.A*kA*x,fH=x=>(K.W*kW-K.A*kA)*Math.pow(ss(0,.92,x),.85),bkS=x=>K.sh*Math.pow(x,.94),bkH=x=>K.hip*ss(-.12,1.02,x)*1.02-K.hip*ss(-.12,1.02,0)*1.02;
  if(thr){t=o.im?0:o.tf||-f*.09;const gl=this.g9??1;if(gl<.88){const m=mix(.10,.60,ss(.30,.88,gl));t=m*(1-Math.exp(-t/m))}const q=clamp(o.amp??1,.2,1);a=K.aT(t)*q;w=K.wT(t)*q;sh=K.shT(t);hip=K.hiT(t);rr=K.rT(t);roll=-1.35*ss(-.02,.16,t)-.0;tr=ss(-.10,.50,t);g=0;u=1}
  else if(dn){this.g9=g0;u=Math.sqrt(clamp(1-f/(o.f0||tp),0,1));g=g0;a=mix(-.03,fA(g0),K.aD(u));w=(fA(g0)+fH(g0))*K.wD(u);sh=mix(K.shI,bkS(g0),K.shD(u));hip=mix(K.hiI,bkH(g0),K.hiD(u));roll=1.45*ss(.05,.55,g0)*(1-ss(.62,1.0,u));tr=ss(-.10,.50,-(1-u)*K.D)}
  else{this.g9=1;g=clamp(f/tp,0,1.04);a=fA(g);w=a+fH(g);sh=bkS(g);hip=bkH(g);roll=1.45*ss(.05,.55,g)}
  const bk=thr?0:dn?g0*(1-ss(0,.75,u)):g,sl=thr?1:dn?ss(.0,1,u):0,T2=thr?ss(0,.42,t):0,rise=thr?ss(0,.30,t):0;
  /* body: pressure into the trail side, a small bump forward to start down, then up and round over the front foot */
  const fx=-(.60+(L-.92)*.95),hw=clamp(K.stance*leg/2,.19,.32)*(o.wood?1.04:.86),be=mix(K.be,mix(K.be*.96,.10,T2),thr?1:0);
  const P=[fx-.09+.045*(thr?T2:0),.925*h-.014-.012*bk-.022*(sl-(thr?1:0))*ss(0,.7,sl)*0-.020*Math.sin(Math.PI*clamp(dn?u:0,0,1))+(thr?mix(.004,.026,rise):.004*ss(.6,1,u)),K.sway*.55*bk-.085*(thr?1:ss(0,.85,u)*(dn?1:0))-(thr?.105*T2:0)];
  const tl=.05+.02*bk+.15*(thr?1-T2*1.05:dn?ss(.1,1,u):0),sv=vnor([Math.sin(be),Math.cos(be),Math.tan(tl)*Math.cos(be)]),S=vadd(P,sv,.50);
  /* lead shoulder, as the body will put it */
  const lf=x=>[Math.sin(x),0,-Math.cos(x)],SH=(x,k)=>{const q=lf(x),v=vnor(vadd(q,sv,-vdot(q,sv)*.85));return vadd(vadd(S,v,k*.170*wd),sv,-.082)};const l0=SH(sh,1),r0=SH(sh,-1);
  /* the plane: arms hang at address and climb toward the shoulder line, the club stays on the shaft plane */
  const Hd=[fx+.17,.80,-.03],bl=[-.040,.034+gy(0,0),.050],cl=vlen(vsub(bl,Hd)),e0=vnor([bl[0]-Hd[0],bl[1]-Hd[1],0]),far1=ss(.15,1.6,Math.abs(a)),ea=vnor(vmix([.10,-1,0],thr?[mix(.50,.62,1-K.up),-.80,0]:[mix(.62,.44,K.up),-.86,0],far1)),ew=vnor(vmix(e0,thr?[.62,-.78,0]:[mix(.62,.50,K.up),-.80,0],ss(.3,2.4,Math.abs(w))));
  const reach=mix(vlen(vsub(Hd,SH(0,1))),.555*mix(1,h,.7),ss(0,.9,Math.abs(a)))*(thr?rr:1),dir=(e,q)=>[e[0]*Math.cos(q),e[1]*Math.cos(q),Math.sin(q)];
  let H=vadd(l0,dir(ea,a),reach);
  /* exact at the ball: set up where he stands, and come back to it with the hands a touch ahead */
  const S0=(()=>{const P0=[fx-.09,.925*h-.014,0],v=vnor([Math.sin(K.be),Math.cos(K.be),Math.tan(.05)*Math.cos(K.be)]),s0=vadd(P0,v,.50),q=[0,0,-1],z=vnor(vadd(q,v,-vdot(q,v)*.85));return vadd(vadd(vadd(s0,z,.170*wd),v,-.082),[0,0,0],1)})();
  const wB=thr||dn?0:1-ss(0,.45,g);if(wB>0)H=vadd(H,vsub(Hd,vadd(S0,dir(vnor([.10,-1,0]),0),vlen(vsub(Hd,S0)))),wB);
  const HI=[fx+.185,.805,o.wood?-.075:-.115],wI=thr?1-ss(0,.13,t):dn?ss(.60,1,u):0;if(wI>0){/* where the hands would be at the ball, against where they should be */if(!K.off||K.offk!=L+hw){K.offk=L+hw;const T9=[fx-.09,.925*h-.014+.004,-.085],tt=.20,v=vnor([Math.sin(K.be*.96),Math.cos(K.be*.96),Math.tan(tt)*Math.cos(K.be*.96)]),s1=vadd(T9,v,.50),q=lf(K.shI),z=vnor(vadd(q,v,-vdot(q,v)*.85)),l1=vadd(vadd(s1,z,.170*wd),v,-.082),r1=vlen(vsub(Hd,vadd(S0,[0,0,0],1)));K.off=vsub(HI,vadd(l1,dir(vnor([.10,-1,0]),-.03),r1))}H=vadd(H,K.off,wI)}
  let cd=dir(ew,w);{const n0=vnor(vsub(bl,H)),wc=thr?1-ss(0,.07,t):dn?ss(.80,1,u):1-ss(0,.30,g);if(wc>0){const ref=dir(e0,w),dl=vsub(n0,dir(e0,0));cd=vnor(vadd(cd,dl,wc*(Math.abs(w)<1.2?1:0)*Math.max(0,1-Math.abs(w)/1.2)));if(Math.abs(w)<.004)cd=n0}}
  if(o.wg)cd=vnor(vadd(cd,[0,0,1],Math.sin(o.wg)));
  /* his own ending */let oneR=0;if(thr){const fn=K.fin;if(fn=='recoil'){const r=ss(.70,1.35,t);if(r>0){H=vmix(H,vadd(S,[.27,-.12,-.30]),r);cd=vnor(vmix(cd,[-.18,.93,.34],r))}}if(fn=='one'||fn=='kick')oneR=ss(.55,1.1,t);if(fn=='high'||fn=='wrap'){const r=.35*ss(1.0,1.9,t);H=vadd(H,[.05,-.10,-.02],r);cd=vnor(vadd(cd,[0,-.25,0],r))}}
  /* arms are only so long */const al=.572*mix(1,h,.7);for(let i=0;i<4;i++){const d1=vsub(H,l0),n1=vlen(d1);if(n1>al)H=vadd(l0,d1,al/n1);if(!oneR){const q=vadd(H,cd,.075),d2=vsub(q,r0),n2=vlen(d2);if(n2>al)H=vadd(H,d2,(al/n2-1)*.9)}}
  let c1=vadd(H,cd,cl);if(o.im||!thr&&!dn&&g==0&&!o.wg)c1=bl.slice();const fl=gy(c1[0],c1[2])+.018;if(c1[1]<fl)c1[1]=fl;
  const cd2=vnor(vsub(c1,H)),No=vnor([-ew[1],ew[0],0]),Tg=vnor([-ew[0]*Math.sin(w),-ew[1]*Math.sin(w),Math.cos(w)]),tn=vadd(Tg.map(v=>v*Math.cos(roll)),No,-Math.sin(roll)*(No[0]<0?-1:1)),hR=oneR?vmix(vadd(H,cd2,.075),[S[0]+.38,1.10,.26],oneR):vadd(H,cd2,.075);
  const face=thr?ss(.10,.42,t):0,look=vnor(vmix(vnor(vsub(bl,vadd(S,sv,.28))),[.10,.10,-1],face)),toe=1.22*tr;
  /* Duke picks up his front foot going back and steps into it, like a hitter */const sL=this.L.step&&!thr?dn?ss(.45,.95,g0)*(1-ss(.05,.62,u)):ss(.45,.95,g):0;
  this.pose({P,S,hipT:hip,shT:sh,fL:[fx+.05*sL,.085+gy(fx,-hw)+.17*sL,-hw+.05*sL],fR:[fx+.10*ss(.35,1,tr),.085+gy(fx,hw)+.105*ss(.12,1,tr),hw-.19*ss(.25,1,tr)],tL:vnor([1,0,-.30-.30*T2]),tpR:toe,tR:vnor([1,0,.12-1.55*ss(.10,1,tr)]),hL:H,hR,c0:vadd(H,cd2,-.10),c1,tn,flat:.9*(thr?1-ss(0,.10,t):dn?ss(.78,1,u):1-ss(0,.28,g)),look,wood:o.wood,
    eL:thr?vnor(vmix([.1,-1,-.25],[.35,-1,-.45],T2)):vnor([.15,-1,-.35]),eR:oneR?null:thr?vnor(vmix([-.35,-1,.25],[.55,-.85,-.10],T2)):vnor([-.35-.15*bk,-1,.30*bk]),tilt:0,arch:-.012})};
