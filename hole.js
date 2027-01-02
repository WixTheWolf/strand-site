/* The hole. It used to be a circle on the ground with a speed limit: one tick over and the ball rolled straight across it.
   Now it is an edge, a wall, a floor and a stick, and the ball falls because there is nothing under it */
const CUPD=.125,STKR=.022;/* the hole is drawn bigger than life so you can see it on a phone. The ball leans on the edge as if it were too, or everything would drop */let HBR=.048;
/* one tick of a ball that is in the hole, on the edge of it, or hopping out of it */
function cupS(b){
  const sp=Math.hypot(b.vx,b.vy,b.vz),n=clamp(Math.ceil(sp*DT/.004),2,40),h=DT/n;b.cht=(b.cht||0)+DT;
  for(let i=0;i<n;i++){b.vy-=G*h;b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;
    let dx=b.x-PIN.x,dz=b.z-PIN.z,d=Math.hypot(dx,dz)||1e-6,ux=dx/d,uz=dz/d;
    /* the flagstick, when it is in */
    if(!b.nf&&d<STKR+R){b.x=PIN.x+ux*(STKR+R);b.z=PIN.z+uz*(STKR+R);const vn=b.vx*ux+b.vz*uz;if(vn<0){b.vx-=1.2*vn*ux;b.vz-=1.2*vn*uz;if(vn<-.8&&!b.pin){b.pin=1;b.ev='pin'}}d=STKR+R}
    if(d>=CUPR){/* back on the grass */const gy=ht(b.x,b.z)+R;if(b.y<=gy){const[gx,gz]=grad(b.x,b.z),vn=b.vy-gx*b.vx-gz*b.vz;b.y=gy;if(vn<-1.6){b.vy-=1.3*vn;b.air=true}else{b.vy=0;b.air=false}b.ch=0}else if(b.y>gy+.004||d>CUPR+R){b.ch=0;b.air=true}
      if(!b.ch){if(b.rim){b.rim=0;b.lip=1;b.ev='wood'}return}continue}
    const ex=PIN.x+ux*CUPR,ez=PIN.z+uz*CUPR,ey=ht(ex,ez),s=b.y-ey+HBR-R,g=CUPR-d;
    if(s>0){const q=Math.hypot(g,s);if(q<HBR){/* leaning on the edge */const nx=-ux*g/q,nz=-uz*g/q,ny=s/q,vn=b.vx*nx+b.vy*ny+b.vz*nz;b.x+=nx*(HBR-q);b.y+=ny*(HBR-q);b.z+=nz*(HBR-q);if(vn<0){const e=vn<-.7?.28:0;b.vx-=(1+e)*vn*nx;b.vy-=(1+e)*vn*ny;b.vz-=(1+e)*vn*nz;if(vn<-.7){b.vx*=.88;b.vy*=.88;b.vz*=.88}if(vn<-.7&&!b.ev)b.ev='rim'}if(g>.003)b.rim=1}else b.rim=1}
    else{/* below the edge. It is not coming back */if(!b.cp){b.cp=1;b.cpt=0}const fy=ey-CUPD+R;
      if(g<R){b.x=PIN.x+ux*(CUPR-R);b.z=PIN.z+uz*(CUPR-R);const vr=b.vx*ux+b.vz*uz;if(vr>0){b.vx-=1.42*vr*ux;b.vz-=1.42*vr*uz;b.vx*=.9;b.vz*=.9;if(vr>.25&&!b.kn){b.kn=1;b.ev='cup'}}}
      if(b.vy>0&&b.y>ey-R)b.vy*=.5;
      if(b.y<fy){b.y=fy;if(b.vy<0){if(b.vy<-.5&&b.kn!=2){b.kn=2;b.ev='cup'}b.vy*=-.2}b.vx*=.97;b.vz*=.97}}}
  if(b.cp&&(b.cpt+=DT)>.34||b.cht>4){if(!b.cp){b.ch=0;b.air=false;return}if(b.cpt<.9&&Math.hypot(b.vx,b.vy,b.vz)>.45)return;b.done='in'}}
/* did it run into the stick on the way by? Checked along the whole tick, because a good iron covers a foot of it */
function stickS(b){const vx=b.vx*DT,vz=b.vz*DT,ax=b.x-vx-PIN.x,az=b.z-vz-PIN.z,a=vx*vx+vz*vz,rr=STKR+.008+R,q=ax*vx+az*vz,c=ax*ax+az*az-rr*rr;if(q>=0||a<1e-9||c<=0)return;const k=q*q-a*c;if(k<=0)return;const t=(-q-Math.sqrt(k))/a;if(t>1)return;const y=b.y-b.vy*DT*(1-t)-pinY();if(y<0||y>3+R)return;
  const x=ax+vx*t,z=az+vz*t,nx=x/rr,nz=z/rr,vn=b.vx*nx+b.vz*nz;b.x=PIN.x+x;b.z=PIN.z+z;b.y=y+pinY();b.vx=(b.vx-1.28*vn*nx)*.82;b.vz=(b.vz-1.28*vn*nz)*.82;b.vy*=.7;b.pin=(b.pin||0)+1;b.ev='pin'}
/* ---------- What it sounds like ---------- */
const hsHo=hitS;hitS=function(t,v=1){/* it already rattled on the way down */if(t=='cup'&&b&&b.done=='in'&&b.cs)return;if(t=='rim'){if(ac&&!muted){tone(300,.13*v,.045,0,'triangle',.7);tone(760,.05*v,.03,.004,'triangle',.8)}return}return hsHo(t,v)};
/* called for every tick the ball is near the hole */
function holeEv(b){if(b.ev=='cup'){if(!b.cs){hitS('cup',1);b.cs=1}else if(ac&&!muted)tone(240,.10,.05,0,'triangle',.7)}else if(b.ev=='rim')hitS('rim',1);else if(b.ev=='wood'&&b.lip&&!skipB&&mode!='contest')pop7('Lipped out','lp9',1300)}
{const s=document.createElement('style');s.textContent='#pop7.lp9{top:13%!important;font-size:clamp(26px,7.5vw,40px)!important}';document.head.append(s)}
/* ---------- What it looks like: a real cup, with a liner, a floor, the stick and the ball down in it. Drawn by following each ray into the hole ---------- */
Object.assign(uni,{uCc:{value:new T.Vector4(0,0,0,.13)},uCb:{value:new T.Vector4(0,0,0,0)},uCs:{value:0}});
const M_cup=mat(`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;${STD}}`,`uniform vec4 uCc,uCb;uniform float uCs;varying vec3 w;
void main(){vec3 o=w-uCc.xyz,v=normalize(w-cameraPosition),p,n,col;float bl=0.;float R=uCc.w,D=.125,a=max(dot(v.xz,v.xz),1e-5),q=dot(o.xz,v.xz),t=(-q+sqrt(max(q*q-a*(dot(o.xz,o.xz)-R*R),0.)))/a,tf=(-D-o.y)/min(v.y,-1e-3);float sh=1.;
 if(tf<t){t=tf;p=o+v*t;n=vec3(0.,1.,0.);col=vec3(.20,.17,.13);if(uCb.w>0.)sh=smoothstep(0.,uCb.w*1.5,length(p.xz-(uCb.xz-uCc.xz)))*.7+.3;}
 else{p=o+v*t;n=vec3(-p.x,0.,-p.z)/R;float y=p.y+.0012*sin(atan(p.z,p.x)*31.)+.0010*sin(atan(p.z,p.x)*67.);col=y>-.026?mix(vec3(.17,.115,.06),vec3(.13,.21,.05),smoothstep(-.016,-.004,y)):vec3(.84,.83,.80)*(.93+.07*smoothstep(-.034,-.028,p.y));}
 if(uCs>.5){float r=.022,h=q*q-a*(dot(o.xz,o.xz)-r*r);if(h>0.){float ts=max((-q-sqrt(h))/a,0.);if((-q+sqrt(h))>0.&&ts<t){t=ts;p=o+v*t;n=normalize(vec3(p.x,0.,p.z));col=vec3(.86,.83,.76);sh=1.;}}}
 if(uCb.w>0.){vec3 k=o-(uCb.xyz-uCc.xyz);float e=dot(k,v),h=e*e-dot(k,k)+uCb.w*uCb.w;if(h>0.&&-e+sqrt(h)>0.){float tb=max(-e-sqrt(h),0.);if(tb<t){t=tb;p=o+v*t;n=(k+v*t)/uCb.w;col=vec3(.95);sh=1.;bl=1.;}}}
 vec2 e=p.xz+uSun.xz*(-min(p.y,0.)/max(uSun.y,.06));float s=smoothstep(R*1.04,R*.94,length(e)),ao=mix(1.,mix(.30,.72,bl),smoothstep(0.,D,-p.y));
 vec3 c=bl>.5?col*(uK[9]*.76*smoothstep(-.35,1.,dot(n,uSun))*s+uK[10]*1.1*(.7+.5*n.y)*ao+(uK[9]+uK[10])*.07*(1.-s))+uNt*vec3(.35,.95,1.1)*ao:col*(uK[9]*max(dot(n,uSun),0.)*s*.85+uK[10]*1.15*ao*(.72+.28*n.y)+uNt*vec3(.05,.10,.12)*ao)*sh;gl_FragColor=film(haze(c,w,.0008));}`,{polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
const inCup=()=>!!b&&!!b.cp&&Math.hypot(pos.x-PIN.x,pos.z-PIN.z)<CUPR+.01;
const mdHo=menDraw;menDraw=function(dt){mdHo(dt);if(!cup)return;if(cup.material!=M_cup)cup.material=M_cup;uni.uCc.value.set(cup.position.x,cup.position.y,cup.position.z,.13*cup.scale.x);uni.uCs.value=pole.visible?1:0;
  const near9=ball.visible&&pos&&Math.hypot(pos.x-PIN.x,pos.z-PIN.z)<CUPR+.01&&pos.y-R<cup.position.y+.02;if(near9){uni.uCb.value.set(pos.x,pos.y-R+.036,pos.z,.036);ball.scale.setScalar(.036);ball.position.set(pos.x,pos.y-R+.036,pos.z);if(pos.y-R<cup.position.y-.02&&uni.uNt.value<.5)uni.uBall.value.set(999,0,999)}else uni.uCb.value.w=0};
/* and it lies the way the green lies */
const drHo=dress;dress=function(){drHo();if(!cup)return;const[gx,gz]=grad(PIN.x,PIN.z),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(-gx,1,-gz).normalize());cup.quaternion.copy(q);lip.quaternion.copy(q)};
/* ---------- Get down there and watch it: on a putt the camera goes to the hole with the ball ---------- */
const HCM={w:0,b:null,p:new T.Vector3()};
function holeCam(dt,kt,d0){if(HCM.b!==b){HCM.b=b;HCM.w=0;HCM.p.copy(cp);HCM.mn=9}
  HCM.mn=Math.min(HCM.mn,d0);const gone=HCM.mn<d0-.5&&!b.ch,L=Math.hypot(PIN.x-prev.x,PIN.z-prev.z)||1,ux=(PIN.x-prev.x)/L,uz=(PIN.z-prev.z)/L,v=Math.hypot(b.vx,b.vz),w=calm||skipB?0:gone?ss(3,.9,d0)*.7:ss(1.1+v*1.25,.55,d0);
  HCM.w+=(w-HCM.w)*(1-Math.exp(-dt*(gone?1.6:4.6)));const k=HCM.w*HCM.w*(3-2*HCM.w),s=isL(whoN())?-1:1,r=Math.min(1.75,Math.max(1.35,HCM.p.distanceTo(sd.set(PIN.x,pinY(),PIN.z))-.4)),x=PIN.x-ux*r-uz*.62*s,z=PIN.z-uz*r+ux*.62*s;
  cp.set(mix(HCM.p.x,x,k),mix(HCM.p.y,Math.max(ht(x,z),pinY())+.86,k),mix(HCM.p.z,z,k));dct.set(mix(b.x,PIN.x,mix(.5,.8,k)),mix(b.y,pinY()+.02,k),mix(b.z,PIN.z,mix(.5,.8,k)));ct.lerp(dct,1-Math.exp(-dt*mix(5,11,k)));cam.fov+=(mix(44,36,k)-cam.fov)*Math.min(1,dt*6);cam.updateProjectionMatrix()}
