/* The ball on the ground, the way a ball behaves. On the course only: the side games keep the ball they always had, so nobody's number there means something new.
   Landings: what it does depends on how steep it comes down, how much spin is left and how hard the ground is. A wedge checks or zips back, a long iron lets go.
   Putts skid, then roll, and hang on the slope longer as they die. The wind comes and goes. Early holes are wet and slow, late ones dry and quick. Sand is hit behind the ball. */
const RLV=[74,67,60,56,52,48,44,40,36,32,27,21],RLR=[2600,3500,4300,5200,6800,7700,8400,9000,9300,9400,9200,6300],
 TFQ={green:{mu:.792,c0:1.29,c1:.935,e0:.8,e1:1.15,cap:34.7,mk:.3},mown:{mu:.627,c0:1.25,c1:.90,e0:.89,e1:1.28,cap:34.7,mk:.35},rough:{mu:.7,c0:1.7,c1:1.4,e0:.5,e1:.6,cap:36,mk:.55}};
const TFX={g:0,ph:[0,0,0],cur:-1,dew:0,F:.5,w:1,txt:'',n:0};
/* The weekly hole that is already being played, and the first two Dailies, finish with the ball they started with */
const rlWk=()=>!window.WK||!!WK.mv||(WK.day?WK.day>2:(WK.n||0)>1);
const rlOn=()=>real&&!aced&&(mode=='round'||mode=='cup'||mode=='practice')&&!window.RUN7&&st!='title'&&rlWk();
/* ---------- Leaving the club: how much it is spinning, as the speed of the cover at the bottom of the ball ---------- */
function rlLaunch(b,c,sp){b.sx=b.sz=0;if(!rlOn())return;b.rl=1;if(!c.a)return;const i=c.i??7,B=BAG[i]||BAG[7];let s=RLR[i]*.97*.002236*Math.pow(clamp(sp/(RLV[i]||40),.1,1.25),.6)*clamp(c.spin/(B.spin||1),.1,1.5);if(c.rs!=null)s=c.rs;else if(c.n=='Bump and run')s=10;else if(c.back)s*=1+c.back*(c.back>0?.30:.5);b.sx=-s*b.fx;b.sz=-s*b.fz;b.s0=s}
/* ---------- Coming down. n is the slope, vn how fast it goes into it ---------- */
function rlLand(b,nx,ny,nz,vn){const k=surf(b.x,b.z),q=TFQ[k];if(!q){b.sx=b.sz=0;return false}let ux=b.vx-vn*nx,uy=b.vy-vn*ny,uz=b.vz-vn*nz,A=Math.hypot(ux,uy,uz);if(A<1e-5){ux=b.fx||0;uy=0;uz=b.fz||1;A=0}else{ux/=A;uy/=A;uz/=A}
  if(!b.hit){const f=Math.exp(-b.t/24);b.sx*=f;b.sz*=f}const F=k=='rough'?.5:TFX.F,N0=-vn,S=-(b.sx*ux+b.sz*uz),phi=Math.atan2(A,N0)*57.3,th=Math.min(mix(q.c0,q.c1,F)*15.4*Math.hypot(A,N0)/18.6*phi/44.4,phi*.9,q.cap)/57.3,c=Math.cos(th),s=Math.sin(th);
  /* the ball makes its own little backstop when it lands */const N=N0*c+A*s,Tn=A*c-N0*s,e=(N<20?.510-.0375*N+.000903*N*N:.12)*mix(q.e0,q.e1,F),sl=Tn+S;let T2,S2;
  if(q.mu<2*Math.abs(sl)/(7*(1+e)*N)){const j=Math.sign(sl)*q.mu*N*(1+e);T2=Tn-j;S2=S-2.5*j}else{T2=(5*Tn-2*S)/7;S2=-T2}const N2=e*N,X=T2*c-N2*s,Y=T2*s+N2*c;
  b.hit++;b.ev='land';b.vol=-vn;b.spin*=.25;b.side&&(b.side*=.2);b.sx=-S2*ux;b.sz=-S2*uz;if(Y<.45){b.air=false;b.vx=ux*X;b.vy=uy*X;b.vz=uz*X}else{b.vx=ux*X+nx*Y;b.vy=uy*X+ny*Y;b.vz=uz*X+nz*Y}
  if(b.hit==1&&S2>1&&X<.6&&k=='green')b.bite=1;return true}
/* ---------- On the ground: sliding until the spin and the speed agree, then rolling. Returns how fast it is going ---------- */
function rlRoll(b,gx,gz,k){const q=TFQ[k],m0=(k=='mown'?SURF.mown[2]*.69:SURF[k][2]),ex=b.vx-b.sx,ez=b.vz-b.sz,u=Math.hypot(ex,ez);b.vx-=G*gx*DT;b.vz-=G*gz*DT;
  if(u>.06&&q){const j=q.mk*G*DT;if(u<3.5*j){b.vx=b.sx=(5*b.vx+2*b.sx)/7;b.vz=b.sz=(5*b.vz+2*b.sz)/7}else{b.vx-=ex/u*j;b.vz-=ez/u*j;b.sx+=ex/u*2.5*j;b.sz+=ez/u*2.5*j}b.skd=1;const s=Math.hypot(b.vx,b.vz);return Math.max(s,.05)}
  b.skd=0;const s=Math.hypot(b.vx,b.vz),n=Math.max(0,s-m0*(k=='green'?.86+.10*s:1)*G*DT);if(s>0){b.vx*=n/s;b.vz*=n/s}b.sx=b.vx;b.sz=b.vz;return n}
/* how hard to hit a putt so it goes this far on a medium green: a seventh of it is skid */
function rlPutt(d){const mu=.072,a=.86,k=.10;let lo=0,hi=20;for(let i=0;i<26;i++){const v=(lo+hi)/2,w=v*5/7,x=v*v*(24/49)/(2*.3*G)+(w-a/k*Math.log(1+k*w/a))/(mu*G*k);x<d?lo=v:hi=v}return lo}
/* ---------- What time it is out there ---------- */
const rlDew=i=>{const t=(COND[i]||[])[3]||'';return/first light/.test(t)?1:/dew/.test(t)?.85:i==GS0+1?.65:i==GS0+2?.35:/sea air|evening/.test(t)?.2:0},rlWm=i=>{const k=i-GS0;if(k>=0&&k<18)return k>15?.85:mix(.62,1.3,ss(0,11,k));const d=rlDew(i);return d>.5?.62:i==6?.8:1.1};
function rlDay(){const i=cur,on=rlOn(),c=COND[i]||[0,1,1,''];TFX.cur=i;TFX.dew=on?rlDew(i):0;TFX.F=clamp(.45+(c[2]-1)*.75-.45*TFX.dew,.08,.92);uni.uDw.value=TFX.dew;const r=seeded(i*131+17);TFX.ph=[r()*6.283,r()*6.283,r()*6.283];rlTrl(1)}
/* ---------- The wind breathes. 1 is the number it blows on average ---------- */
const tfG=()=>{const t=tNow,p=TFX.ph,v=.58*Math.sin(t*.80+p[0])+.30*Math.sin(t*1.63+p[1])+.12*Math.sin(t*3.1+p[2]);return 1+.42*v},rlHit=()=>{TFX.g=skipB?1+tri()*.2:tfG()};
const rlGust=w=>{if(!rlOn()||!cl||!cl.a||!w||Math.hypot(w.x,w.z)<1e-6)return w;const g=TFX.g||tfG();TFX.g=0;return{x:wind.x*g,z:wind.z*g}};
