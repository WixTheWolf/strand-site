/* Golf carts, coolers, cups and cans: built from curves, painted per driver, lit by the same sun as everything else */
const cartU=c=>({...uni,uPt:{value:V(...hexC(c))},uGl:{value:0}});
/* col.a: 0 matte, .5 clear coat paint, 1 polished metal. A negative red means "the driver's colour" */
const CRV=`attribute vec4 col;varying vec3 w,n;varying vec4 c;void main(){c=col;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}`,
CRF=`uniform vec3 uPt;uniform float uGl;varying vec3 w,n;varying vec4 c;void main(){vec3 N=normalize(n),v=normalize(w-cameraPosition),b=c.r<-.5?uPt:c.rgb;if(dot(N,v)>0.)N=-N;float L=max(dot(N,uSun),0.),sm=mix(.1,1.,cld(w.xz)*shm(w+N*.02,.0016)),fz=pow(1.-max(dot(-v,N),0.),5.),me=smoothstep(.6,1.,c.a),cc=smoothstep(.2,.5,c.a)*(1.-me);
 vec3 R=reflect(v,N),e=R.y>0.?sky(R):vec3(.10,.15,.05)*(uK[9]*.4+uK[10]);vec4 P=pan(R);if(P.a>0.)e=mix(e,unf(P.rgb),P.a);e=mix(e,vec3(.10,.13,.05)*(uK[9]*.35+uK[10]),smoothstep(.02,-.08,R.y));
 float ao=mix(.55,1.,smoothstep(-.6,.5,N.y));vec3 o=b*(uK[9]*L*sm+uK[10]*ao*(.7+.3*N.y)+lit2(w.xz)*1.4)*(1.-.75*me);o+=e*(mix(b*.9+.05,vec3(1.),fz)*me+cc*(.045+.75*fz))*mix(.45,1.,sm);
 o+=uK[9]*sm*(me*pow(max(dot(normalize(uSun-v),N),0.),140.)*3.+cc*pow(max(dot(normalize(uSun-v),N),0.),420.)*5.);o+=b*uGl*step(1.5,c.a);gl_FragColor=film(haze(o,w,.0012));}`;
const cartM=c=>new T.ShaderMaterial({uniforms:cartU(c),vertexShader:LIB+CRV,fragmentShader:LIBF+FILM+CRF,side:T.DoubleSide});
class Kit{/* gathers parts into one mesh */
  constructor(){this.P=[];this.N=[];this.C=[]}
  add(g,col,a=0,m){g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);if(!g.attributes.normal)g.computeVertexNormals();const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i++){this.P.push(p[i]);this.N.push(n[i])}for(let i=0;i<p.length/3;i++)this.C.push(...col,a);g.dispose();return this}
  at(x,y,z,rx=0,ry=0,rz=0){return new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).setPosition(x,y,z)}
  /* a box with rounded edges */
  box(x,y,z,sx,sy,sz,col,a=0,r=.03,rot=[0,0,0]){const g=new T.BoxGeometry(1,1,1,4,4,4).toNonIndexed(),p=g.attributes.position,n=g.attributes.normal,h=[sx/2,sy/2,sz/2];r=Math.min(r,...h);const t=[0,0,0];const k=v=>Math.sign(v)*(Math.abs(v)>.3?1:0);
    for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)],c=q.map((v,j)=>{const s=Math.abs(v);return s>.49?h[j]:s>.2?h[j]-r*.02:0}),e=q.map((v,j)=>{const s=Math.abs(v);return Math.sign(v)*(s>.49?h[j]:s>.2?h[j]-r:0)}),inn=e.map((v,j)=>clamp(v,-(h[j]-r),h[j]-r));let d=e.map((v,j)=>v-inn[j]);const l=Math.hypot(...d);d=l>1e-6?d.map(v=>v/l):[n.getX(i),n.getY(i),n.getZ(i)];p.setXYZ(i,inn[0]+d[0]*r,inn[1]+d[1]*r,inn[2]+d[2]*r);n.setXYZ(i,...d)}
    return this.add(g,col,a,this.at(x,y,z,...rot))}
  /* a side view, pushed out to a width with soft edges */
  side(pts,w,col,a,z=0,bv=.05,arch){const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const g=new T.ExtrudeGeometry(s,{depth:w-bv*2,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:4,bevelOffset:-bv,curveSegments:8});g.translate(0,0,z-w/2+bv);return this.add(smooth9(g),col,a)}
  tube(pts,r,col,a=0,n=10){return this.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,8),col,a)}
  cyl(x,y,z,r0,r1,h,col,a=0,rot=[0,0,0],s=18){return this.add(new T.CylinderGeometry(r1,r0,h,s),col,a,this.at(x,y,z,...rot))}
  ball(x,y,z,sx,sy,sz,col,a=0){return this.add(new T.SphereGeometry(1,16,12).scale(sx,sy,sz),col,a,this.at(x,y,z))}
  done(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.N,3));g.setAttribute('col',new T.Float32BufferAttribute(this.C,4));return g}}
/* average normals across soft corners, keep hard ones */
function smooth9(g){g=g.index?g.toNonIndexed():g;g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,M=new Map(),key=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*2000)).join();for(let i=0;i<p.count;i++){const k=key(i);(M.get(k)||M.set(k,[]).get(k)).push(i)}const N=n.array.slice();for(const l of M.values())for(const i of l){const a=[N[i*3],N[i*3+1],N[i*3+2]],s=[0,0,0];for(const j of l){const b=[N[j*3],N[j*3+1],N[j*3+2]];if(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]>.55)for(let q=0;q<3;q++)s[q]+=b[q]}const L=Math.hypot(...s)||1;n.setXYZ(i,s[0]/L,s[1]/L,s[2]/L)}return g}
const arc9=(cx,cy,r,a0,a1,n=9)=>Array.from({length:n},(_,i)=>{const a=(a0+(a1-a0)*i/(n-1))*Math.PI/180;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
const CG={};
function cartGeo(){if(CG.body)return CG;const K=new Kit(),PT=[-1,0,0],BK=[.018,.018,.02],GR=[.10,.10,.105],CR=[.62,.55,.43],WH=[.82,.81,.78],SV=[.62,.63,.65];
  /* front cowl with wheel arch, dash, floor, rear body with wheel arch. x is forward */
  K.side([[.52,.29],...arc9(.82,.27,.275,176,4),[1.17,.30],[1.27,.40],[1.265,.52],[1.20,.63],[1.05,.73],[.84,.82],[.66,.90],[.57,.92],[.53,.86],[.50,.60]],1.16,PT,.5,0,.07);
  K.side([[-.36,.27],[.56,.27],[.56,.325],[-.36,.325]],1.10,GR,0,0,.012);
  K.side([[-.28,.30],[-.27,.60],[-.34,.655],[-1.10,.685],[-1.27,.64],[-1.30,.52],[-1.26,.36],...arc9(-.83,.27,.275,4,176).map(p=>p).reverse().reverse().sort((a,b)=>a[0]-b[0]),[-.52,.30]],1.18,PT,.5,0,.06);
  K.box(1.275,.345,0,.07,.11,1.02,BK,.1,.03);K.box(-1.315,.36,0,.06,.10,1.04,BK,.1,.03);K.box(0,.245,0,1.7,.06,.5,BK,0,.02);
  K.box(.565,.90,0,.10,.10,1.06,BK,.15,.04);K.box(.53,.80,.22,.06,.10,.34,BK,0,.02);K.box(.10,.325,0,.86,.02,1.0,BK,0,.008);
  /* seats with a centre seam and piping */
  for(const z of[-.275,.275]){K.box(-.50,.735,z,.56,.13,.535,CR,.12,.055);K.box(-.835,1.035,z,.12,.46,.535,CR,.12,.055,[0,0,.17]);K.box(-.50,.735,z,.40,.137,.34,[.50,.43,.32],.12,.05);K.box(-.829,1.035,z,.122,.33,.34,[.50,.43,.32],.12,.05,[0,0,.17])}
  K.tube([[-.30,.70,-.58],[-.32,.90,-.60],[-.55,.94,-.60],[-.78,.92,-.58]],.018,BK,.2);K.tube([[-.30,.70,.58],[-.32,.90,.60],[-.55,.94,.60],[-.78,.92,.58]],.018,BK,.2);
  /* roof and its posts */
  K.side([[-1.12,1.885],[.62,1.885],[.70,1.90],[.66,1.925],[.40,1.950],[-.90,1.955],[-1.14,1.925]],1.26,PT,.5,0,.022);K.box(-.24,1.872,0,1.60,.02,1.14,[.55,.55,.53],0,.008);
  for(const s of[-1,1]){K.tube([[.70,.84,s*.52],[.60,1.30,s*.535],[.50,1.88,s*.54]],.021,BK,.35);K.tube([[-1.05,.67,s*.50],[-1.04,1.20,s*.53],[-.98,1.88,s*.54]],.021,BK,.35)}
  K.tube([[-1.04,1.34,-.53],[-1.05,1.34,0],[-1.04,1.34,.53]],.016,BK,.35);
  /* lamps */
  for(const s of[-1,1]){K.ball(1.205,.60,s*.40,.055,.055,.115,[.9,.9,.86],1);K.ball(1.225,.60,s*.40,.045,.04,.09,[1.6,1.5,1.25],1.6);K.box(-1.300,.585,s*.46,.03,.07,.13,[.75,.03,.02],1.6,.015)}
  /* wheel, column, pedal */
  K.add(new T.TorusGeometry(.175,.0155,10,30),BK,.2,new T.Matrix4().makeRotationY(Math.PI/2).premultiply(new T.Matrix4().makeRotationZ(.55)).setPosition(.20,1.055,-.275));K.cyl(.205,1.052,-.275,.045,.04,.03,GR,.2,[0,0,-1.02]);K.tube([[.21,1.05,-.275],[.40,.92,-.275],[.56,.82,-.275]],.022,BK,.2);for(const a of[.4,2.5,4.7]){const y=Math.cos(a)*.17,z=Math.sin(a)*.17;K.tube([[.205,1.055,-.275],[.205-Math.sin(.55)*y,1.055+Math.cos(.55)*y,-.275+z]],.009,SV,1,2)}
  K.box(.46,.36,-.20,.12,.015,.10,BK,.2,.005,[0,0,.5]);
  /* bags on the back, clubs in them */
  K.box(-1.36,.52,0,.22,.03,.86,BK,.2,.01);[[-.22,[.05,.06,.09],[.60,.04,.03]],[.22,[.72,.70,.64],[.03,.30,.36]]].forEach(([z,c,d],q)=>{const rt=[0,0,.13];K.cyl(-1.42,.94,z,.125,.145,.82,c,.12,rt);K.cyl(-1.475,1.355,z,.15,.15,.05,d,.15,rt);K.cyl(-1.37,.56,z,.132,.132,.06,d,.15,rt);K.box(-1.565,.86,z,.10,.36,.19,d,.12,.04,rt);K.box(-1.585,1.13,z,.08,.14,.17,c,.12,.03,rt);
    for(let i=0;i<9;i++){const a=i*2.4+q,r=.025+.085*((i%3)/2),x=-1.48+Math.cos(a)*r,zz=z+Math.sin(a)*r,h=1.36+.16+(i%4)*.055,dx=-.03+Math.cos(a)*.03,dz=Math.sin(a)*.05;K.tube([[x,1.34,zz],[x+dx,h,zz+dz]],.0045,SV,1,2);if(i<3)K.ball(x+dx-.02,h+.02,zz+dz,.055,.035,.045,[[.03,.03,.035],[.5,.02,.02],[.03,.2,.3]][i],.5);else K.box(x+dx-.02,h+.01,zz+dz,.055,.045,.014,SV,1,.006,[0,a,.3])}});
  CG.body=K.done();
  /* a wheel: tyre, rim, five spokes, nuts */
  {const W=new Kit(),prof=[[.115,-.10],[.20,-.105],[.232,-.09],[.245,-.05],[.248,0],[.245,.05],[.232,.09],[.20,.105],[.115,.10]].map(([r,y])=>V2(r,y));W.add(new T.LatheGeometry(prof,30).rotateX(Math.PI/2),[.020,.020,.021],.05);for(let i=0;i<30;i++){const a=i/30*6.283;W.box(Math.cos(a)*.246,Math.sin(a)*.246,(i%2?.045:-.045),.012,.03,.07,[.016,.016,.017],0,.004,[0,0,a])}
    W.add(new T.CylinderGeometry(.125,.125,.17,28,1,true).rotateX(Math.PI/2),SV,1);W.add(new T.CylinderGeometry(.03,.036,.20,16).rotateX(Math.PI/2),SV,1);for(let i=0;i<5;i++){const a=i/5*6.283;for(const s of[-1,1])W.box(Math.cos(a)*.075,Math.sin(a)*.075,s*.072,.10,.032,.016,SV,1,.007,[0,0,a])}CG.wheel=W.done()}
  /* cooler with its lid open, ice and cans */
  const can=(k,x,y,z,c,rot)=>{k.cyl(x,y,z,.033,.033,.115,c,1,rot,16)};
  {const C=new Kit(),A=[.03,.16,.42],Wt=[.80,.80,.78];C.box(0,.16,0,.60,.30,.38,A,.45,.035);C.box(0,.315,0,.62,.03,.40,Wt,.3,.012);C.box(0,.318,0,.53,.028,.31,[.10,.13,.16],0,.01);C.box(0,.50,-.215,.62,.05,.40,Wt,.3,.02,[-1.35,0,0]);for(const s of[-1,1])C.tube([[s*.31,.22,-.09],[s*.345,.20,-.06],[s*.345,.20,.06],[s*.31,.22,.09]],.012,Wt,.2);const r=seeded(5);r();for(let i=0;i<46;i++)C.box((r()-.5)*.48,.325+r()*.02,(r()-.5)*.27,.045,.04,.045,[.75,.85,.92],.5,.008,[r()*3,r()*3,r()*3]);[[.5,.03,.03],[.75,.74,.7],[.04,.3,.12],[.62,.42,.05]].forEach((c,i)=>can(C,-.17+i*.115,.355,(i%2-.5)*.13,c,[.5-i*.3,0,.35*(i-1.5)]));CG.cooler=C.done()}
  {const C=new Kit();C.box(0,.13,0,.46,.25,.32,[.55,.03,.025],.45,.03);C.box(0,.27,0,.47,.05,.33,[.82,.82,.80],.3,.02);C.tube([[0,.20,-.17],[0,.36,-.13],[0,.36,.13],[0,.20,.17]],.010,[.8,.8,.78],.2);CG.box=C.done()}
  {const C=new Kit();can(C,0,0,0,[.66,.67,.69]);C.cyl(0,0,0,.0335,.0335,.075,[.52,.03,.03],.6);CG.can=C.done()}
  /* a transfusion: grape, ginger ale, vodka, and a lime */
  {const C=new Kit();C.cyl(0,.16,0,.095,.135,.32,[.30,.035,.22],.5);C.cyl(0,.335,0,.138,.142,.03,[.85,.85,.85],.5);C.cyl(0,.335,0,.128,.128,.012,[.42,.06,.30],.5);C.tube([[.03,.10,0],[.07,.38,.02],[.13,.52,.03]],.011,[.9,.1,.08],.3);C.cyl(-.10,.38,.05,.06,.06,.014,[.25,.55,.06],.4,[1.2,.4,0]);CG.cup=C.done()}
  {const C=new Kit();C.cyl(0,.24,0,.13,.028,.46,[1.0,.20,.02],.12);C.cyl(0,.27,0,.090,.068,.10,[.85,.85,.83],.3);C.box(0,.015,0,.32,.03,.32,[1.0,.20,.02],.12,.012);CG.cone=C.done()}
  return CG}
const glassM=new T.ShaderMaterial({uniforms:uni,vertexShader:LIB+`varying vec3 w,n;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:LIB+FILM+`varying vec3 w,n;void main(){vec3 N=normalize(n),v=normalize(w-cameraPosition);if(dot(N,v)>0.)N=-N;vec3 R=reflect(v,N),e=sky(vec3(R.x,abs(R.y),R.z));float f=.05+.6*pow(1.-max(dot(-v,N),0.),4.);gl_FragColor=vec4(film(e).rgb,f+.04);}`,transparent:true,depthWrite:false,side:T.DoubleSide});
const blobM=new T.ShaderMaterial({uniforms:uni,vertexShader:LIB+`varying vec2 u;varying vec3 w;void main(){u=uv*2.-1.;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`precision highp float;uniform float uNt;varying vec2 u;varying vec3 w;void main(){vec2 q=max(abs(u)-vec2(.62,.42),0.);float a=smoothstep(.42,.0,length(q));gl_FragColor=vec4(.01,.012,.015,a*a*mix(.72,.5,uNt));}`,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6});
/* headlights on the ground, after dark only */
const beamM=new T.ShaderMaterial({uniforms:uni,vertexShader:LIB+`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;uniform float uNt;varying vec2 u;void main(){float x=u.x,y=(u.y-.5)*2.,w=mix(.22,.95,x),a=smoothstep(w,w*.25,abs(y-.18*(1.-x)))+smoothstep(w,w*.25,abs(y+.18*(1.-x)));gl_FragColor=vec4(vec3(1.,.93,.76),a*.17*uNt*smoothstep(0.,.06,x)*pow(1.-x,1.3));}`,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending});
const cartP=n=>window.GOLDC===n?'ffc21a':PAINT[n]||'c9cbcc',PAINT={Wix:'0f6f78','J-Bone':'b3200f',Nick:'101317','Tony Schroe':'1c3f8f',Rhett:'d9dadb',Kev:'c9a21c',Fred:'5c6670',Drew:'5b1f7a',Hummel:'2f5a2b',Gord:'d8d2c4','Matty O.':'d2560c',"D'Arcy":'0b2c56',Kane:'c4551b',Brett:'7b8b96',Blonski:'8f1430','P-Mo':'1f7a4d',Jack:'d1c7ae',Jason:'2b2f38',Shaun:'2374b8',Kerns:'e0b400',Lowell:'08080a',Duke:'ff7a1a',Craig:'eceae4',Jeff:'8a8f7c'};
/* one cart: body, four wheels that turn and steer, windscreen, soft shadow, a cooler riding along */
class Cart{
  constructor(name){const G=cartGeo();this.name=name;this.m=cartM(cartP(name));this.g=new T.Group();scene.add(this.g);const mk=(g,m=this.m,p=this.g)=>{const x=new T.Mesh(g,m);x.frustumCulled=true;p.add(x);return x};this.body=new T.Group();this.g.add(this.body);this.sh=mk(G.body,this.m,this.body);
    this.wh=[[.82,-.50],[.82,.50],[-.83,-.50],[-.83,.50]].map(([x,z],i)=>{const h=new T.Group();h.position.set(x,.248,z);h.rotation.order='YZX';this.g.add(h);const w=mk(G.wheel,this.m,h);w.rotation.y=z>0?0:Math.PI;h.w=w;h.fr=i<2;return h});
    const gg=new T.PlaneGeometry(1.02,1.0);gg.rotateY(Math.PI/2);gg.rotateZ(.185);gg.translate(.60,1.38,0);this.gl=mk(gg,glassM,this.body);this.gl.renderOrder=3;const cb=mk(G.box,this.m,this.body);cb.position.set(-.50,.80,.30);cb.rotation.y=.12;
    this.bl=mk(new T.PlaneGeometry(3.5,2.1).rotateX(-Math.PI/2),blobM);this.bl.renderOrder=1;this.hl=mk(new T.PlaneGeometry(13,6).rotateX(-Math.PI/2).translate(7.9,.10,0),beamM);this.hl.renderOrder=2;this.sun=[this.sh,cb,...this.wh.map(h=>h.w)].map(x=>{const s=new T.Mesh(x.geometry,M_dep);s.matrixAutoUpdate=false;s.frustumCulled=false;sunS.add(s);s.src=x;return s});this.spin=0;this.st=0;this.q=new T.Quaternion();this.lean=[0,0];this.vis(true)}
  vis(v){this.g.visible=v;for(const s of this.sun)s.visible=v}
  /* stand on the ground at x,z facing yaw, or fly at height y */
  set(x,z,yaw,y=null,o={}){const c=Math.sin(yaw),s=-Math.cos(yaw),hh=(a,b)=>ht(x+c*a-s*b,z+s*a+c*b),f=(hh(.82,-.5)+hh(.82,.5))/2,r=(hh(-.83,-.5)+hh(-.83,.5))/2,l=(hh(.82,-.5)+hh(-.83,-.5))/2,q=(hh(.82,.5)+hh(-.83,.5))/2,gy=(f+r)/2;let up=null;if(y==null||y<=gy+.02){y=gy;const fx=V(c*1.65,f-r,s*1.65).normalize(),rt=V(-s,q-l,c).normalize();up=V(0,0,0).crossVectors(rt,fx).normalize();if(up.y<0)up.negate()}
    const F=V(c,0,s);if(up){this.up=(this.up||up.clone()).lerp(up,o.snap?1:.25).normalize()}const U=this.up||V(0,1,0);F.addScaledVector(U,-F.dot(U)).normalize();const Z=V(0,0,0).crossVectors(F,U),M=new T.Matrix4().makeBasis(F,U,Z);this.g.position.set(x,y,z);this.g.quaternion.setFromRotationMatrix(M);if(o.flip)this.g.rotateY(o.flip);
    this.body.rotation.set(o.roll||0,0,o.pitch||0);for(const h of this.wh){h.rotation.y=h.fr?-(o.steer||0)*.5:0;h.w.rotation.z=(h.w.rotation.y?1:-1)*this.spin}this.bl.position.set(0,.02+(gy-y),0);this.bl.visible=y-gy<2.5;this.hl.visible=uni.uNt.value>0;this.y=y;this.gy=gy}
  sync(){this.g.updateMatrixWorld(true);for(const s of this.sun)s.matrix.copy(s.src.matrixWorld)}
  /* sit a man in it. arms: 0 driving, 1 both hands up, 2 one hand up */
  seat(m,o={}){const h=m.L.h,k=o.steer||0,a=o.arms||0,t=o.t||0,wy=Math.sin(t*9)*.05,b=.02*Math.sin(t*2.1);const c=[.20,1.055,-.275],r=.17,ang=k*1.1,wh=q=>[c[0]-Math.sin(.55)*Math.cos(q)*r,c[1]+Math.cos(.55)*Math.cos(q)*r,c[2]+Math.sin(q)*r];
    let hL=wh(-1.15+ang),hR=wh(1.15+ang);if(a>0)hR=vmix(hR,[-.42,2.02+wy,.02],clamp(a,0,1)),hR=a>=2?[-.25,1.75+wy,.18]:hR;if(a==1)hL=[-.42,2.0-wy,-.62];
    m.pose({P:[-.50,.835+.012*(h-1)*10+b*.15,-.275],S:[-.585+(a?.05:0),1.325+.36*(h-1),-.275+k*.045],hipT:0,shT:-k*.12,fL:[.40,.415,-.38],fR:[.44,.43,-.20],hL,hR,eL:[-.3,-1,-.5],eR:[-.3,-1,.5],look:vnor(o.look||[1,-.05,k*.45]),c1:[.3,.04,-.3],noClub:1,free:1,fist:1,arch:-.03,tL:vnor([1,.0,-.12]),tR:vnor([1,0,.10])});m.isIn=this}
  carry(m){m.g.visible=this.g.visible;const k9=m.L.sc||1;m.g.scale.setScalar(k9);m.g.position.copy(this.g.position);m.g.quaternion.copy(this.g.quaternion).multiply(this.body.quaternion);if(k9<1)m.g.position.add(new T.Vector3(-.50*(1-k9)+.24,.80*(1-k9)+.05,-.275*(1-k9)).applyQuaternion(m.g.quaternion));m.sync()}
  drop(){scene.remove(this.g);for(const s of this.sun)sunS.remove(s);this.m.dispose()}}
/* small things that sit on the course */
function prop(k,x,z,s=1,ry=0,c){const G=cartGeo(),m=new T.Mesh(G[k],prop.m||(prop.m=cartM(c||'c9cbcc')));m.scale.setScalar(s);m.position.set(x,ht(x,z),z);m.rotation.y=ry;scene.add(m);const b=new T.Mesh(new T.PlaneGeometry(1.25,1.0).rotateX(-Math.PI/2),blobM);b.position.y=.012;b.renderOrder=1;if(k!='cup'&&k!='can')m.add(b);return m}
/* a name floating over a man */
function tag(n,col='#35d8f5'){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='600 34px Montserrat,system-ui,sans-serif';const w=Math.min(250,x.measureText(n).width+36);x.fillStyle='rgba(6,10,20,.5)';x.beginPath();x.roundRect?x.roundRect(128-w/2,6,w,50,25):x.rect(128-w/2,6,w,50);x.fill();x.lineWidth=3;x.strokeStyle=col;x.stroke();x.fillStyle='#eafcff';x.textAlign='center';x.fillText(n,128,43,236);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(1.9,.475,1);s.renderOrder=5;return s}
