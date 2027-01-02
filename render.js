/* Everything you see. Geometry is rebuilt for each hole; materials and the light rig are shared. */
const $=i=>document.getElementById(i),T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z),V2=(x,y)=>new T.Vector2(x,y);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=matchMedia('(pointer:coarse)').matches;
const tex1=()=>{const t=new T.DataTexture(new Uint8Array(4),1,1,T.RGBAFormat);t.needsUpdate=true;return t};
/* light palettes: horizon, horizon at sun, mid sky, mid at sun, zenith, sun glow, cloud, cloud at sun, cloud top, sunlight, sky fill */
const SKY={
 day:[[.48,.68,.93],[1.15,1.0,.80],[.26,.47,.82],[.55,.64,.82],[.06,.20,.55],[1,.80,.50],[1.0,.98,.98],[1.7,1.5,1.25],[.62,.68,.82],[2.7,2.3,1.75],[.36,.48,.72]],
 set:[[.52,.27,.29],[1.35,.55,.17],[.36,.33,.46],[.80,.50,.36],[.075,.15,.33],[1,.40,.11],[.62,.27,.27],[2.1,.85,.28],[.25,.22,.33],[3.4,1.75,.72],[.32,.42,.66]],
 night:[[.20,.06,.19],[.24,.09,.22],[.035,.035,.12],[.05,.045,.15],[.006,.010,.04],[.10,.13,.22],[.09,.05,.14],[.17,.13,.25],[.03,.025,.07],[.34,.42,.72],[.13,.16,.32]]};
const uni={uFes:{value:0},uT:{value:0},uSun:{value:V(0,.5,-1)},uMask:{value:tex1()},uLit:{value:tex1()},uDep:{value:tex1()},uBall:{value:V(0,0,0)},uO:{value:V2(0,0)},uSz:{value:V2(1,1)},uNt:{value:0},uFog:{value:1},uK:{value:SKY.set.map(c=>V(...c))},uFlag:{value:null},uLogo:{value:null},uRo:{value:[V(0,0,0),V(0,0,0)]},uRk:{value:[V(0,0,0),V(0,0,0)]},uSa:{value:V(0,0,0)},uGt:{value:V(1,1,1)},uHill:{value:V2(1,0)},uDes:{value:0},uSign:{value:1},uSM:{value:new T.Matrix4()},uSD:{value:tex1()},uSon:{value:0},uTurf:{value:tex1()},uGrd:{value:tex1()},uPan:{value:tex1()},uPn:{value:new T.Vector4(0,1,1,.6)},uHz:{value:new T.Vector4(0,0,0,0)},uPh:{value:0},uCl:{value:0},uImp:{value:new T.Vector4(0,0,99,0)},uWd:{value:V2(3,2)},uGs:{value:1},uDw:{value:0}};
/* photographs from the real venues: horizon, colours of the air, by hole number */
const PANS={"10":{"n":6,"deg":21.45,"hz":[0.389,0.352,0.307],"lo":[0.898,0.671,0.53],"top":[1.261,0.903,0.715]},"11":{"n":6,"deg":19.86,"hz":[0.484,0.587,0.841],"lo":[0.755,0.905,1.087],"top":[0.515,0.75,1.333]},"12":{"n":6,"deg":24.79,"hz":[0.386,0.324,0.283],"lo":[0.673,0.361,0.261],"top":[2.542,0.583,0.353]},"1":{"n":6,"deg":20.01,"hz":[0.379,0.379,0.272],"lo":[0.248,0.607,2.368],"top":[0.219,0.555,1.768]},"2":{"n":6,"deg":31.2,"hz":[0.164,0.195,0.234],"lo":[0.682,1.061,2.426],"top":[0.399,0.614,1.458]},"3":{"n":8,"deg":24.79,"hz":[0.367,0.604,0.944],"lo":[0.231,0.446,1.264],"top":[0.568,0.792,1.474]},"4":{"n":6,"deg":25.86,"hz":[0.213,0.202,0.16],"lo":[0.265,0.513,2.168],"top":[0.223,0.424,1.675]},"5":{"n":8,"deg":26.12,"hz":[0.55,0.656,0.855],"lo":[0.31,0.664,2.39],"top":[0.179,0.384,1.522]},"6":{"n":6,"deg":25.87,"hz":[0.279,0.227,0.218],"lo":[0.668,0.982,2.421],"top":[0.151,0.239,0.634]},"7":{"n":10,"deg":15.12,"hz":[0.216,0.144,0.088],"lo":[2.434,0.771,0.477],"top":[1.803,0.634,0.513]}};
const LIB=`precision highp float;uniform float uFes,uT,uNt,uFog,uSign;uniform vec3 uSun;uniform sampler2D uMask,uLit;uniform vec3 uBall,uK[11];uniform vec2 uO,uSz,uHill;uniform vec3 uRo[2],uRk[2],uSa,uGt;uniform float uDes,uPh,uCl;uniform sampler2D uPan,uTurf,uGrd;uniform vec4 uPn,uHz,uImp;uniform vec2 uWd;uniform float uGs,uDw;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.03+5.)*.25+ns(p*4.1+9.)*.125+ns(p*8.3)*.0625;}
vec3 sky(vec3 d){float y=max(d.y,0.),s=max(dot(d,uSun),0.);
 vec3 lo=mix(uK[0],uK[1],pow(s,5.));vec3 c=mix(lo,mix(uK[2],uK[3],pow(s,4.)),smoothstep(0.,.2,y));c=mix(c,uK[4],smoothstep(.1,.72,y));
 return c+uK[5]*(pow(s,20.)*.38+pow(s,260.)*1.3);}
vec3 unf(vec3 c){vec3 y=pow(min(c,.95),vec3(2.2)),a=2.51-2.43*y,b=.03-.59*y,x=(-b+sqrt(max(b*b+.56*a*y,0.)))/a;float l=dot(x,vec3(.3,.55,.15));return max(l+(x-l)/1.12,0.);}
vec4 pan(vec3 d){float v=(asin(clamp(d.y,-1.,1.))+.014)*uPn.z;if(uPn.x<.5||v>1.)return vec4(0.);return vec4(texture2D(uPan,vec2(atan(d.x,-d.z)*.159155*uPn.y+.5,max(v,.004))).rgb,smoothstep(1.,uPn.w,v));}
vec3 haze(vec3 c,vec3 w,float k){vec3 d=w-cameraPosition;float l=length(d);d/=l;float s=max(dot(d,uSun),0.);return mix(c,mix(sky(normalize(vec3(d.x,.015,d.z))),uHz.rgb,uHz.a),(1.-exp(-l*k*uFog))*.94)+uK[5]*pow(s,6.)*(1.-exp(-l*.006))*.11*(1.-uNt);}
/* cloud shadows sliding over the land */float cld(vec2 p){float n=ns(p*.0072+uT*vec2(.017,.010))*.64+ns(p*.018+uT*vec2(.023,.013)+7.)*.36;return mix(1.,mix(.52,1.,smoothstep(.36,.58,n)),uCl);}
vec4 mk(vec2 p){vec4 m=texture2D(uMask,(p-uO)/uSz);m.a*=cld(p);return m;}
vec3 lit2(vec2 p){vec2 u=(p-uO)/uSz;vec3 c=texture2D(uLit,u).rgb;vec2 q=p-uBall.xz;return c*c*5.*step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.)+uNt*(vec3(.40,.31,.21)*exp(-dot(q,q)*.012)+vec3(.03,.10,.12)*exp(-dot(q,q)*.0015));}
`,FILM=`uniform mat4 uSM;uniform sampler2D uSD;uniform float uSon;float upk(vec4 c){return dot(c,vec4(1.,1./255.,1./65025.,0.));}
float shm(vec3 w,float bi){if(uSon<.5)return 1.;vec4 q=uSM*vec4(w,1.);vec3 p=q.xyz*.5+.5;if(p.x<.01||p.y<.01||p.x>.99||p.y>.99||p.z>1.)return 1.;float s=0.,a=h1(gl_FragCoord.xy)*6.28;for(int i=0;i<6;i++){float r=(float(i)+.6)/6.*.0022;s+=step(p.z-bi,upk(texture2D(uSD,p.xy+r*vec2(cos(a),sin(a)))));a+=2.4;}return s/6.;}
vec4 film(vec3 c){c*=.50;c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,1.12);c=max(c,0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(.4545));return vec4(c+(h1(gl_FragCoord.xy+fract(uT)*91.)-.5)*.022,1.);}
`;
/* The same random pattern, worked out once and kept in a small picture. Asking for it is far cheaper than doing the sum on every dot of the screen, sixty times a second */
{const f=Math.fround,fr=x=>x-Math.floor(x),N=256,d=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x>127?x-256:x,Y=y>127?y-256:y;let a=f(fr(f(X*f(.1031)))),b=f(fr(f(Y*f(.1030))));const k=f(a*(b+33.33)+b*(a+33.33));a=f(a+k);b=f(b+k);const v=Math.round(fr(f(f(a+b)*a))*255),i=(y*N+x)*4;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}
 const t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;uni.uNoi={value:t}}
const LIBF=LIB.replace(/float ns\(vec2 p\)\{.*\}\n/,'uniform sampler2D uNoi;float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(uNoi,(i+f+.5)*.00390625).r;}\n');
const mat=(v,f,o={})=>new T.ShaderMaterial({uniforms:uni,vertexShader:LIB+v,fragmentShader:LIBF+FILM+f,...o});
let cv=$('c'),gl;
for(const o of[{antialias:true,powerPreference:'high-performance'},{antialias:false},{antialias:false,precision:'mediump'}]){try{gl=new T.WebGLRenderer({canvas:cv,...o});break}catch(e){const n=cv.cloneNode();cv.replaceWith(n);cv=n;gl=null}}
if(!gl)throw Error('no WebGL');
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();err9('graphics',document.hidden?'lost while away':'lost');/* the phone took the picture away while he was somewhere else, or he is only on the front page: start it again by itself. Rounds and scores are saved */const again=()=>{try{sessionStorage.setItem('n9',Date.now())}catch(x){}location.reload()};if(document.hidden)document.addEventListener('visibilitychange',()=>{if(!document.hidden)again()});else if(window.ALL9&&st=='title')again();else fail('The phone ran out of graphics memory.')});
let PR=Math.min(devicePixelRatio||1,phone?1.75:2);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.08,6000);
const add=(g,m,o=0)=>{const x=new T.Mesh(g,m);x.frustumCulled=false;x.renderOrder=o;scene.add(x);return x};
const STD=`gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);`;

/* inside an if the graphics chip needs to be told how far apart two dots are */const TG=gl.capabilities.isWebGL2?'#define TG(s,u,x,y) texture2DGradEXT(s,u,x,y)\n':'#define TG(s,u,x,y) texture2D(s,u)\n';
const M_land=mat(`varying vec3 w,n;void main(){w=position;n=normal;${STD}}`,TG+`varying vec3 w,n;void main(){vec3 wx=dFdx(w),wy=dFdy(w);
 vec3 N=normalize(n),v=normalize(cameraPosition-w);float D=length(cameraPosition-w),nr=exp(-D*.025);vec4 m=mk(w.xz);vec3 s=(m.rgb*255.-127.5)/16.;
 float a=fb(w.xz*.09),b=fb(w.xz*.7+3.),f=ns(w.xz*vec2(38.,24.)),e=max(fwidth(s.x),.06);
 vec3 rough=mix(uRo[0],uRo[1],smoothstep(.25,.65,a))*(.72+.6*b)*(1.-.35*nr+.7*nr*f);
 float st=smoothstep(-.12,.12,sin((w.x*.8+w.z*.6)*.95));st=mix(st,clamp(.5+(a-.42)*1.6,0.,1.),uFes);vec3 mown=mix(vec3(.085,.15,.035),vec3(.13,.205,.05),st)*(.88+.25*b)*(1.-.2*nr+.4*nr*f);
 float sg=smoothstep(-.12,.12,sin((w.x*.5-w.z*.86)*2.1));sg=mix(sg,.6,uFes*.8);vec3 grn=mix(vec3(.10,.21,.055),vec3(.135,.255,.07),sg)*(.94+.12*b)*(1.-.1*nr+.2*nr*f);
 vec3 c=mix(mown,rough,smoothstep(-e,e+.25,s.z+(b-.45)*.5));c=mix(grn,c,smoothstep(-e,e,s.x));
 vec2 tp=w.xz,se=normalize(uSun.xz)*.012;vec3 t1=texture2D(uTurf,tp*1.35).rgb*2.,t2=texture2D(uTurf,mat2(.8,.6,-.6,.8)*tp*.31+.3).rgb*2.;float ls=1.-smoothstep(.2,.7,uSun.y)*.5,
  re=(t1.g-texture2D(uTurf,tp*1.35+se).g*2.)*.45*ls;t1=mix(vec3(t1.g),t1,.3);t2=mix(vec3(t2.g),t2,.3);vec3 gx=mix(vec3(1.),pow(t1,vec3(1.05))*mix(vec3(1.),t2,.45)*(1.+re),uPh);
  /* the green's own grain only on greens, dry dirt only in the desert */vec3 gg=vec3(1.);if(s.x<e){float g5=TG(uGrd,tp*.7,wx.xz*.7,wy.xz*.7).b*2.,g6=TG(uGrd,mat2(.6,-.8,.8,.6)*tp*.13,wx.xz*.13,wy.xz*.13).b*2.;gg=vec3(mix(1.,mix(1.,g5,.75)*mix(1.,g6,.5),uPh));}
  float dirt=1.;if(uDes>.01&&s.z>-2.){vec3 k1=TG(uGrd,tp*.33,wx.xz*.33,wy.xz*.33).rgb*2.,k2=TG(uGrd,mat2(.8,-.6,.6,.8)*tp*.075,wx.xz*.075,wy.xz*.075).rgb*2.;dirt=mix(1.,pow(k1.b,1.2)*mix(1.,k2.b,.8)*mix(1.,k2.r,.35),uPh);}
  mown=mix(mown,vec3(dot(mown,vec3(.3,.55,.15)))*vec3(1.06,1.,.80),.26*uPh);grn=mix(grn,vec3(dot(grn,vec3(.3,.55,.15)))*vec3(1.03,1.,.82),.22*uPh);
  /* firm fescue: no stripes, olive going to gold where it is thirsty */if(uFes>.5){float dy=smoothstep(.30,.62,fb(w.xz*.045+7.)*.7+b*.3);mown=mix(mown,mix(vec3(.150,.165,.050),vec3(.285,.235,.090),dy)*(.82+.36*b)*(1.-.2*nr+.4*nr*f),.78);grn=mix(grn,mix(vec3(.135,.185,.058),vec3(.205,.205,.078),dy)*(.92+.16*b),.62);}
  rough=mix(rough,vec3(dot(rough,vec3(.3,.55,.15)))*vec3(1.06,1.,.66),.34*uPh*(1.-uDes));c=mix(mown*gx,rough*mix(gx,vec3(dirt),uDes),smoothstep(-e,e+.25,s.z+(b-.45)*.5));c=mix(grn*gg,c,smoothstep(-e,e,s.x));if(uDw>.01){float dl9=dot(c,vec3(.3,.55,.15)),sp9;{vec2 q9=w.xz*64.,i9=floor(q9),f9=fract(q9)-.5;float h9=h1(i9);sp9=step(.90,h9)*smoothstep(.30,.06,length(f9+(h9-.95)*3.))*(.35+.65*step(.5,fract(h9*57.+dot(v,vec3(9.,7.,5.)))))*smoothstep(.25,.75,nr);}c=mix(c,vec3(.92,1.02,.98)*(dl9*1.15+.035),uDw*.46*(.75+.5*b));c+=vec3(.55,.60,.60)*sp9*uDw;}
 float steep=smoothstep(.80,.62,N.y+(b-.45)*.2);
 vec3 rock=c;if(steep>.002){float str=fb(vec2(w.y*1.1+a*6.,(w.x+w.z)*.07));rock=mix(uRk[0],uRk[1],smoothstep(.2,.7,str))*(.35+1.4*fb(vec2((w.x-w.z)*.55,w.y*.35)))*(.65+.7*smoothstep(.3,.6,fb(vec2(w.x*.9+w.z*.4,w.y*2.2))));
 {float q=w.x*.7+w.z*.7,q2=w.x-w.z*.8;vec2 qx=vec2((wx.x+wx.z)*.07,wx.y*.12),qy=vec2((wy.x+wy.z)*.07,wy.y*.12),px=vec2((wx.x-wx.z*.8)*.031,wx.y*.045),py=vec2((wy.x-wy.z*.8)*.031,wy.y*.045);float r1=TG(uGrd,vec2(q*.10,w.y*.12),qx,qy).r*2.,r2=TG(uGrd,vec2(q2*.031+.4,w.y*.045),px,py).r*2.,r3=TG(uGrd,vec2(q*.10,w.y*.12)+vec2(.006,.008),qx,qy).r*2.;rock*=mix(1.,pow(r1,1.5)*r2*(1.+(r1-r3)*.8)*1.15,uPh);}}
 c=mix(c,rock,steep);
 float shore=smoothstep(2.9,2.2,w.y+(b-.45))*(1.-steep),tr=smoothstep(e,-e,s.y);vec3 sand=uSa;if(tr+shore>.002){sand=uSa*(.88+.2*b+.1*sin(w.z*9.+b*9.)*nr);{float r1=TG(uGrd,tp*.28,wx.xz*.28,wy.xz*.28).g*2.,r2=TG(uGrd,tp*.28+se*.6,wx.xz*.28,wy.xz*.28).g*2.,r3=TG(uGrd,mat2(.8,.6,-.6,.8)*tp*.07,wx.xz*.07,wy.xz*.07).g*2.;sand*=mix(1.,mix(1.,r1,.85)*mix(1.,r3,.5)*(1.+(r1-r2)*1.3*ls),uPh);}}
 vec3 wet=mix(vec3(.15,.11,.085),sand*.85,smoothstep(.15,1.1,w.y+(a-.45)*.8));shore*=1.-uDes*.8;c=mix(c,wet,shore);
 c=mix(c,sand*1.25,tr);float edge=smoothstep(.45,0.,abs(s.y-.1));c*=1.-.4*edge*(1.-tr);
 N=normalize(N+vec3(ns(w.xz*3.)-.5,0.,ns(w.xz*3.+40.)-.5)*.22*(1.-smoothstep(-.3,.3,-s.x)));
 float Lg=max(dot(N,uSun),0.),grass=(1.-steep)*(1.-tr)*(1.-shore),low=1.-smoothstep(.15,.5,uSun.y);
 float sun=mix(Lg*1.5,.30*low+Lg*mix(1.25,1.9,low),grass)+(tr*.25+shore*.2)*low;
 float back=pow(max(dot(-v,uSun),0.),4.)*grass*.6*low;
 float ms=mix(.12,1.,shm(w,.002));vec3 lit=uK[9]*1.10*(sun+back)*m.a*ms+uK[10]*mix(vec3(1.),vec3(1.12,1.0,.80),uPn.x)*(.6+.6*N.y)+mix(uK[0]*.3,uK[10]*.2,uPn.x)*max(N.z,0.);
 vec2 q=w.xz-uBall.xz,sd=-normalize(uSun.xz);float bs=length(q),al=dot(q,sd),ac=length(q-sd*al),hg=uBall.y;
 float sw=smoothstep(.06,.0,ac-.02)*smoothstep(-.03,.03,al)*smoothstep(.55,.05,al)*step(hg,.3);lit*=1.-.75*sw;lit*=1.-.5*smoothstep(.45,.05,bs)*step(.3,hg)*exp(-hg*.08);
 lit+=lit2(w.xz)*(.55+.45*N.y)*2.;
 c*=lit;if(w.y<.6)c=mix(c,c*.4,smoothstep(.6,0.,w.y));gl_FragColor=film(haze(c,w,.0014));}`);
const M_sea=mat(`varying vec3 w;void main(){w=position;${STD}}`,`uniform sampler2D uDep;varying vec3 w;
 vec2 wv(vec2 p,vec2 k,float a,float s){return k*a*cos(dot(p,k)+uT*s);}
 void main(){vec3 d=w-cameraPosition;float D=length(d);vec3 v=d/D;vec2 p=w.xz;float far=smoothstep(60.,900.,D);
 vec2 u=(p-uO)/uSz;float in1=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);float dep=mix(7.,7.-texture2D(uDep,u).r*255./22.,in1);
 float q=fb(p*.05+uT*.03);vec2 g=wv(p,vec2(.10,.23),.55,.9)+wv(p,vec2(-.21,.33),.28,1.2)+wv(p+q*6.,vec2(.62,.5),.13,1.7)+wv(p+q*9.,vec2(-.9,1.1),.07,2.3);
 float e=.35;vec2 r=p*.9+vec2(uT*.35,uT*.5);float n0=fb(r);g+=vec2(fb(r+vec2(e,0.))-n0,fb(r+vec2(0.,e))-n0)*1.25*(1.-far*.6);
 {vec2 q=p-uImp.xy;float l=length(q),e=l-uImp.z*2.6;g+=q/(l+.05)*sin(l*5.5-uImp.z*15.)*exp(-e*e*.22-uImp.z*.55)*uImp.w*1.5;}
 r=p*3.1-vec2(uT*.6,-uT*.8);n0=ns(r);g+=vec2(ns(r+vec2(.3,0.))-n0,ns(r+vec2(0.,.3))-n0)*.42*exp(-D*.008);
 vec3 N=normalize(vec3(-g.x*.75,1.,-g.y*.75)),Rf=reflect(v,N);Rf.y=abs(Rf.y)+.05;Rf=normalize(Rf);float F=.03+.97*pow(1.-max(dot(-v,N),0.),5.);F=min(F,.82);
 float dl=dot(uK[9]*.25+uK[10]*.6,vec3(.4));
 vec3 deep=mix(vec3(.05,.24,.24),vec3(.014,.07,.11),smoothstep(.2,5.,dep))*clamp(dl*1.5,.12,1.3);vec3 rf=sky(Rf);vec4 P=(pan(normalize(Rf*vec3(1.,.8,1.)))+pan(normalize(Rf*vec3(1.,.8,1.)+vec3(.02,.035,0.)))+pan(normalize(Rf*vec3(1.,.8,1.)+vec3(-.02,.07,0.))))/3.;rf=mix(rf,unf(P.rgb),P.a*.62);vec3 c=mix(deep,rf*.85,F);
 float sp=pow(max(dot(Rf,uSun),0.),mix(420.,70.,far));c+=uK[9]*1.6*sp*mix(1.4,.5,far);{vec2 gp=p*mix(5.,1.2,far),gi=floor(gp);float gh=h1(gi),gl2=step(.93,gh)*pow(.5+.5*sin(uT*(3.+gh*7.)+gh*90.),12.)*smoothstep(.45,.05,length(fract(gp)-.5));c+=uK[9]*gl2*pow(max(dot(normalize(vec3(Rf.x,.12,Rf.z)),normalize(vec3(uSun.x,.12,uSun.z))),0.),18.)*2.2*(1.-smoothstep(300.,700.,D));}c+=lit2(p)*(.25+1.6*F);
 float sw=sin(dep*2.6+uT*.9+q*7.),lace=fb(p*.9+vec2(q*3.,uT*.12));
 float fo=smoothstep(1.7,.1,dep)*smoothstep(.36,.62,lace+.18*sw)+smoothstep(.5,.05,dep+.18*sin(uT*.9+q*9.));
 fo+=smoothstep(.80,.92,fb(p*.13+vec2(0.,uT*.05))+.32*cos(dot(p,vec2(.10,.23))+uT*.9))*smoothstep(.45,.6,lace)*.6*(1.-far);
 c=mix(c,uK[9]*.22+uK[10]*.75,clamp(fo,0.,1.)*.8);if(uDes>.5){vec2 z=min(p-uO,uO+uSz-p);float ed=min(z.x,z.y)+(fb(p*.06)-.45)*22.,f=smoothstep(30.,24.,ed),a=fb(p*.03),b=fb(p*.4);vec3 g2=mix(uRo[0],uRo[1],smoothstep(.2,.7,a))*(.7+.6*b);g2*=mix(1.,texture2D(uGrd,p*.03).r*2.*texture2D(uGrd,p*.0061).r*2.,uPh*.8);float sb=smoothstep(.52,.62,ns(p*.33)*.6+ns(p*.05)*.4);g2=mix(g2,vec3(.075,.085,.035),sb*.75*(1.-far));g2=mix(g2,vec3(.10,.105,.05),smoothstep(.40,.62,fb(p*vec2(.006,.012)))*.7*far);g2*=uK[9]*(.18+uSun.y*1.2)+uK[10]*1.1;c=mix(c,g2,f);}
 gl_FragColor=film(haze(c,w,mix(.0005,.0011,uDes)));}`);
const M_sky=mat(`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,`varying vec3 d;void main(){vec3 v=normalize(d),c=sky(v);float s=max(dot(v,uSun),0.),y=max(v.y,.001);
 vec2 p=v.xz/(y+.09);float a=fb(p*vec2(.55,1.5)+uT*.006),b=fb(p*vec2(1.7,4.2)+a*3.+uT*.01);
 if(uNt>.5){vec2 g=vec2(atan(v.x,-v.z)*90.,v.y*110.),i=floor(g),f=fract(g)-.5;float r=h1(i);c+=vec3(.9,.95,1.2)*step(.955,r)*smoothstep(.16,.0,length(f-(vec2(h1(i+3.),h1(i+7.))-.5)*.6))*(.5+.5*sin(uT*2.+r*900.))*smoothstep(.02,.2,v.y)*1.6;}
 float k=smoothstep(.40,.72,a*.68+b*.42)*smoothstep(.015,.12,y)*smoothstep(1.,.35,y);
 vec3 under=mix(uK[6],uK[7],pow(s,3.));c=mix(c,mix(under,uK[8],smoothstep(.42,.8,a+b*.35)),k*.82);
 c+=uK[9]*2.8*smoothstep(.99962,.99978,s)*(1.-k*.55);
 float az=atan(v.x,-v.z),am=abs(atan(v.z,v.x)),hl=(.016+.03*fb(vec2(am*7.,1.))+.012*fb(vec2(am*30.,4.)))*uHill.x*mix(smoothstep(.10,.5,az)*smoothstep(2.6,1.2,az),1.,uHill.y);
 float mt=smoothstep(.0012,-.0012,v.y-hl)*step(.0001,hl);if(mt*uHill.y>0.){vec2 rg=vec2(am*30.+v.y*22.,v.y*46.);float dq=fb(rg*2.1)*.55,r0=1.-abs(fb(rg+dq)*2.-.95),r1=1.-abs(fb(rg+vec2(.16,.05)+dq)*2.-.95);vec3 rock=mix(uRk[1],vec3(.42,.36,.36),.55)*(uK[9]*clamp(.20+(r0-r1)*1.9,.04,.55)+uK[10]*.62);c=mix(c,mix(rock,sky(vec3(v.x,.02,v.z)),.62-.25*clamp(v.y/max(hl,.001),0.,1.)),mt);mt=0.;}c=mix(c,mix(uK[8]*mix(.9,.6,uHill.y),sky(vec3(v.x,.01,v.z)),mix(.45,.2,uHill.y)),mt);
 vec4 P=pan(v);if(P.a>0.){vec3 q=unf(P.rgb);float so=smoothstep(.02,.14,P.b-P.r)*smoothstep(.35,.6,P.b);q=mix(uHz.rgb,q,smoothstep(.004,.026,asin(v.y)+.012+.006*ns(vec2(v.x,v.z)*60.)));q+=(uK[9]*2.8*smoothstep(.99962,.99978,s)+uK[5]*(pow(s,20.)*.3+pow(s,260.)*1.1))*so;c=mix(c,q,P.a);}
 vec2 cg=vec2(az*260.,v.y*340.),ci=floor(cg);c+=mix(vec3(1.4,.8,.35),vec3(.3,1.1,1.3),step(.6,h1(ci+5.)))*uNt*mt*step(.8,h1(ci))*smoothstep(.45,.1,length(fract(cg)-.5))*smoothstep(.02,.0,v.y);
 gl_FragColor=film(c);}`,{side:T.BackSide,depthWrite:false});
const M_grass=mat(`attribute vec4 o;varying vec3 w,lt;varying float y,sh,r,gu;void main(){r=h1(o.xz);float a=r*6.3,c=cos(a),s=sin(a);vec3 p=position;p.xz=mat2(c,s,-s,c)*p.xz;y=position.y;
 float k=o.w*mix(.22,1.,smoothstep(.5,2.6,min(distance(o.xz,uBall.xz),distance(o.xz,cameraPosition.xz)-.6)));p*=vec3(1.2,k,1.2);
 float wl=clamp(length(uWd)*.15,.30,1.35);vec2 wd=normalize(uWd+vec2(.001));float g=ns(o.xz*.09-wd*uT*.62*wl);gu=smoothstep(.42,.80,ns(o.xz*.042-wd*uT*.30*wl)*.7+g*.3)*wl;p.xz+=wd*y*y*k*min(.98,(.10+.34*g*wl+.72*gu)*uGs+.07*sin(uT*4.+a*3.));p.y*=1.-.22*gu*y;{vec2 q=o.xz-uImp.xy;float l=length(q),e=l-uImp.z*8.;p.xz+=q/(l+.1)*y*k*uImp.w*exp(-e*e*.5-uImp.z*1.3);}w=o.xyz+p;sh=mk(o.xz).a;lt=lit2(o.xz);${STD}}`,`varying vec3 w,lt;varying float y,sh,r,gu;void main(){vec3 v=normalize(w-cameraPosition);
 vec3 c=(1.+.42*gu*y)*uGt*mix(vec3(.12,.11,.03),mix(vec3(.46,.33,.12),vec3(.36,.33,.11),r),smoothstep(0.,.8,y));float bk=pow(max(dot(v,uSun),0.),6.);
 c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.05,1.,.72),.38*uPh);c*=uK[9]*(.42+1.15*bk*y)*sh+uK[10]*(.35+.6*y)+lt*(1.+y);gl_FragColor=film(haze(c,w,.0014));}`,{side:T.DoubleSide});
/* k = normal + kind: 0 bark, 1 cypress leaf, 2 palm leaf, 3 teal paint, 4 white paint, 5 red paint */
const M_tree=mat(`attribute vec4 k;varying vec4 q;varying vec3 w,lt;void main(){q=k;float lf=step(.5,k.w)*step(k.w,2.5);w=position+vec3(.05,0.,.03)*lf*(k.w>1.5?2.6:1.)*sin(uT*1.7+position.x*.8+position.y)*(.5+.5*uGs)+vec3(uWd.x,0.,uWd.y)*lf*.016*uGs*uGs*(.7+.3*sin(uT*2.3+position.x*.3+position.z*.2));lt=lit2(position.xz);${STD}}`,`varying vec4 q;varying vec3 w,lt;void main(){vec3 n=normalize(q.xyz),v=normalize(w-cameraPosition);float kd=floor(q.w+.5),lf=step(.5,kd)*step(kd,2.5),Lg=max(dot(n,uSun),0.),rim=pow(max(dot(v,uSun),0.),8.);
 vec3 c=vec3(.25,.185,.135)*(.6+.8*ns(vec2(w.y*7.,w.x+w.z)));if(kd==1.)c=mix(vec3(.028,.05,.02),vec3(.075,.10,.03),ns(w.xz*2.+w.y));if(kd==2.)c=mix(vec3(.05,.085,.025),vec3(.13,.17,.05),ns(w.xz*3.+w.y));
 if(kd==3.)c=vec3(.05,.42,.44);if(kd==4.)c=vec3(.75,.72,.66);if(kd==5.)c=vec3(.62,.05,.03);
 if(lf>.5)Lg=max(Lg,.55*max(dot(-n,uSun),0.));
 c*=uK[9]*(Lg*1.1+rim*.35*lf)+uK[10]*(.75+.5*n.y)+lt*1.3;gl_FragColor=film(haze(c,w,.0014));}`,{side:T.DoubleSide});
/* real trees, cut out of the trip photos: a Coachella Valley palm and two Monterey cypresses */
const PIC={},h01=(x,z)=>{const s=Math.sin(x*12.9898+z*78.233)*43758.5453;return s-Math.floor(s)};uni.uI0={value:tex1()};uni.uI1={value:tex1()};uni.uI2={value:tex1()};
const M_imp=mat(`attribute vec4 o;attribute float t;varying vec2 q;varying vec3 w,lt;varying float k,sd,sh;void main(){float h=abs(o.w),as=t<.5?.412:t<1.5?.96:.735,b=t<.5?.61:t<1.5?.415:.52;vec2 e=normalize(cameraPosition.xz-o.xz);vec3 rt=vec3(e.y,0.,-e.x);
 float x=position.x+.5;q=vec2(o.w<0.?1.-x:x,position.y);float bx=o.w<0.?1.-b:b,y=position.y;w=o.xyz+rt*(x-bx)*as*h+vec3(0.,y*h,0.);w.xz+=vec2(.06,.035)*y*y*(t<.5?3.4:1.4)*sin(uT*1.1+o.x+o.z*.7);k=t;sd=(x-.5)*2.*dot(rt.xz,normalize(uSun.xz));sh=mk(o.xz+normalize(uSun.xz)*4.).a;lt=lit2(o.xz);${STD}}`,
`uniform sampler2D uI0,uI1,uI2;varying vec2 q;varying vec3 w,lt;varying float k,sd,sh;void main(){vec4 t=k<.5?texture2D(uI0,q):k<1.5?texture2D(uI1,q):texture2D(uI2,q);vec4 u=k<.5?texture2D(uI0,q,3.):k<1.5?texture2D(uI1,q,3.):texture2D(uI2,q,3.);
 float a=clamp((t.a-.36)/max(fwidth(t.a),.02)+.5,0.,1.);if(a<.04)discard;vec3 v=normalize(w-cameraPosition),c=k<.5?pow(t.rgb,vec3(2.0))*1.5:pow(t.rgb,vec3(1.55))*1.25+vec3(.010,.016,.006);float bk=pow(max(dot(v,uSun),0.),3.),fr=.5-.5*dot(normalize(v.xz),normalize(uSun.xz));
 c*=uK[9]*(.16+.62*fr*(1.+.5*sd)+.22*max(sd,0.)+bk*(1.-u.a)*2.2)*mix(.45,1.,sh)+uK[10]*(.55+.55*q.y)+lt*1.3;gl_FragColor=vec4(film(haze(c,w,.0014)).rgb,a);}`,{side:T.DoubleSide,alphaToCoverage:true});
/* The real turf, trees and horizons. The ones he needs first come first, the rest follow quietly, and one that is late drops in when it gets here */
const PANW={},panN=i=>HOLES[i]&&(HOLES[i].pan||i+1);let VNW=-1,VNON=-1;
const picG=(n,use)=>new Promise(ok=>{picG.L=picG.L||new T.TextureLoader();picG.L.load('env/'+n+'.webp',t=>{use(t);t.needsUpdate=true;PIC[n]=t;ok()},undefined,()=>ok())});
const panGet=i=>{const n=panN(i);if(!PANS[n])return Promise.resolve();return PANW[n]=PANW[n]||picG('pan'+n,t=>{t.wrapS=T.MirroredRepeatWrapping;t.generateMipmaps=false;t.minFilter=T.LinearFilter}).then(()=>{if(!PIC['pan'+n])setTimeout(()=>{PANW[n]=0},8000);else if(VNW>=0&&panN(VNW)==n&&VNON!=VNW)venue(VNW)})};
const pics=h=>{const mx=Math.min(8,gl.capabilities.getMaxAnisotropy()),rep=u=>t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=mx;uni[u].value=t},one=u=>t=>{t.anisotropy=2;uni[u].value=t},bar=p=>p.then(()=>{bar.n=(bar.n||0)+1;const L9=document.querySelector('#ld9 i');if(L9&&window.ALL9)L9.style.width=Math.min(100,84+bar.n*2.7)+'%'});
  return Promise.all([picG('turf',rep('uTurf')),picG('ground',rep('uGrd')),picG('tr_palm',one('uI0')),picG('tr_cy1',one('uI1')),picG('tr_cy2',one('uI2')),panGet(h)].map(bar)).then(()=>{uni.uPh.value=PIC.turf&&PIC.ground?1:0;(async()=>{for(const i in HOLES)if(PANS[panN(+i)])await panGet(+i)})()})};
const M_tube=mat(`attribute vec3 col;varying vec3 c,w;void main(){c=col;w=position;${STD}}`,`varying vec3 c,w;void main(){float fl=.94+.06*sin(uT*37.+w.x);gl_FragColor=film(haze(c*3.2*fl+.35,w,.0004));}`);
const M_halo=new T.ShaderMaterial({uniforms:uni,vertexShader:LIB+`attribute vec4 col;varying vec3 c;void main(){c=col.rgb;vec4 p=viewMatrix*vec4(position,1.);gl_PointSize=min(col.a*projectionMatrix[1][1]*uFlagH/-p.z,420.);gl_Position=projectionMatrix*p;}`.replace('attribute vec4 col;','attribute vec4 col;uniform float uFlagH;'),fragmentShader:`precision highp float;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-d);gl_FragColor=vec4(c*(a*a*.55+pow(a,9.)*1.2),1.);}`,transparent:true,depthWrite:false,blending:T.AdditiveBlending});uni.uFlagH={value:400};

/* ---------- Building a hole ---------- */
let held=[];const keep=m=>{held.push(m);return m};
const tex=(d,w,h)=>{const t=new T.DataTexture(d,w,h,T.RGBAFormat);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;held.push({tex:t});return t};
const tick=()=>new Promise(r=>setTimeout(r,16));
let rnd;
function light(h){const k=clamp(h.t,0,1),n=h.t>1;SKY.set.forEach((c,i)=>{const a=SKY.day[i],e=k*k*(1.6-.6*k);n?uni.uK.value[i].set(...SKY.night[i]):uni.uK.value[i].set(mix(a[0],c[0],e),mix(a[1],c[1],e),mix(a[2],c[2],e))});
  const TH={coast:[[.17,.155,.045],[.34,.25,.09],[.07,.055,.055],[.46,.33,.23],[.60,.46,.31],[1,1,1],[1,0]],desert:[[.30,.225,.13],[.55,.43,.27],[.14,.09,.07],[.55,.39,.27],[.70,.58,.42],[1.05,1.12,.9],[2.7,1]],sands:[[.40,.29,.13],[.66,.49,.24],[.13,.10,.08],[.47,.37,.25],[.64,.54,.40],[1.0,1.1,.82],[2.7,1]],red:[[.30,.13,.065],[.56,.27,.14],[.20,.06,.035],[.74,.30,.15],[.74,.37,.20],[.95,1.0,.75],[2.1,1]]}[h.theme||'coast'];
  uni.uRo.value[0].set(...TH[0]);uni.uRo.value[1].set(...TH[1]);uni.uRk.value[0].set(...TH[2]);uni.uRk.value[1].set(...TH[3]);uni.uSa.value.set(...TH[4]);uni.uGt.value.set(...TH[5]);uni.uHill.value.set(...TH[6]);uni.uDes.value=h.theme?1:0;uni.uFes.value=h.gs?1:0;
  uni.uSun.value.set(...h.sun).normalize();uni.uNt.value=n?1:0;uni.uCl.value=n?0:mix(.85,.45,k);uni.uFog.value=n?.75:mix(.55,1,k);glow.material.color.setRGB(...(n?[.10,.12,.2]:[mix(.55,1,k),mix(.62,1,k),mix(.8,1,k)]))}
/* put the real place on the horizon */
function venue(i){VNW=i;VNON=-1;const p9=panN(i),J=PANS[p9],t=J&&PIC['pan'+p9];uni.uPn.value.set(t?1:0,1,1,.6);uni.uHz.value.w=0;if(!t)return;VNON=i;uni.uPan.value=t;uni.uPn.value.set(1,J.n,57.2958/J.deg,.62);uni.uHill.value.set(0,0);
  const k=uni.uK.value,m=(a,b,f)=>{a.x=mix(a.x,b[0],f);a.y=mix(a.y,b[1],f);a.z=mix(a.z,Math.min(b[2],1.7),f)};m(k[0],J.lo,.75);m(k[1],J.lo,.35);m(k[2],J.top,.8);m(k[3],J.top,.5);m(k[4],[J.top[0]*.45,J.top[1]*.55,J.top[2]*.72],.75);
  uni.uHz.value.set(...[0,1,2].map(c=>mix(J.hz[c],[.62,.66,.72][c]*(i==6?[1.5,.75,.45][c]:1),.42)),.9)}
async function buildHole(i,say=()=>{}){
  for(const m of held){if(m.tex)m.tex.dispose();else{scene.remove(m);m.geometry.dispose()}}held=[];rnd=seeded(11+i);
  await say('Shaping the coastline');layHole(i);await say('Setting the light');light(hole);venue(i);uni.uO.value.set(X0,Z0);uni.uSz.value.set(W,L);masks();await say('Growing the dune grass');terrain();grass();await say('Planting the palms');flora();dress();mapArt();slopeGrid()}
/* putting grid: lines draped on the green, beads that run downhill, colour by steepness */
const RAMP=`varying float q;vec3 ramp(float s){return mix(mix(vec3(.21,.85,.96),vec3(.92,.99,1.),smoothstep(.006,.02,s)),vec3(1.,.33,.21),smoothstep(.02,.04,s));}`;
const M_grid=mat(`attribute float sl;varying float q;void main(){q=sl;vec3 w=position;${STD}}`,RAMP+`void main(){gl_FragColor=vec4(ramp(q),.42);}`,{transparent:true,depthWrite:false});
const M_bead=mat(`uniform float uFlagH;attribute vec3 dv;attribute float sl;varying float q;void main(){q=sl;vec4 p=viewMatrix*vec4(position+dv*fract(uT*sl*22.),1.);gl_PointSize=clamp(.09*projectionMatrix[1][1]*uFlagH/-p.z,2.5,9.);gl_Position=projectionMatrix*p;}`,RAMP+`void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(ramp(q),.95);}`,{transparent:true,depthWrite:false});
let gridM=[],GRB=null;/* GRB: one green out of many */const gridV=v=>{for(const m of gridM)m.visible=!!v};
function slopeGrid(){
  const P=[],S=[],B=[],D=[],E=[];
  const ga=hole.gr?Math.ceil(hole.gr[0]*1.15)+2:18,gc=hole.gr?Math.ceil(hole.gr[1]*1.15)+2:16;const gq=GRB&&hole.putt?GRB:[GX,GZ,ga,gc];for(let j=-gq[3];j<=gq[3];j++)for(let i=-gq[2];i<=gq[2];i++){const x=gq[0]+i,z=gq[1]+j;if(greenD(x,z)>.2)continue;const y=ht(x,z);
    for(const[a,b]of[[1,0],[0,1]]){if(greenD(x+a,z+b)>.2)continue;const y2=ht(x+a,z+b),s=Math.abs(y2-y)*(GRB&&hole.putt?.55:1),up=y2>y;P.push(x,y+.02,z,x+a,y2+.02,z+b);S.push(s,s);
      if(up){B.push(x+a,y2+.035,z+b);D.push(-a,y-y2,-b)}else{B.push(x,y+.035,z);D.push(a,y2-y,b)}E.push(s)}}
  const f=(o)=>{const g=new T.BufferGeometry();for(const k in o)g.setAttribute(k,new T.Float32BufferAttribute(o[k],k=='sl'?1:3));return g};
  gridM=[new T.LineSegments(f({position:P,sl:S}),M_grid),new T.Points(f({position:B,dv:D,sl:E}),M_bead)];
  for(const m of gridM){m.frustumCulled=false;m.renderOrder=3;m.visible=false;scene.add(m);keep(m)}}
function masks(){
  const SUN=uni.uSun.value,occ=H.slice(),row=NX+1;
  for(const[x,z,s,y,k]of trees)for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const rr=(k?2.4:3.6)*s,px=x+i*rr/9,pz=z+j*rr/9,r=Math.hypot(i,j)/9;if(r<1&&noise(px*1.7,pz*1.7)>(k?.4:.22)){const a=clamp(Math.round((px-X0)/CX),0,NX),b=clamp(Math.round((pz-Z0)/CZ),0,NZ),q=b*row+a;occ[q]=Math.max(occ[q],y+s*(k?7.6:5.2+2.2*Math.sqrt(1-r*r)))}}
  const sh=new Float32Array(row*(NZ+1)),sl=Math.hypot(SUN.x,SUN.z)||1,sx=SUN.x/sl,sz=SUN.z/sl,sy=SUN.y/sl*CX,top=46;
  for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const y0=H[j*row+i];let m=9;if(y0>-1)for(let k=2;k<150;k++){const a=Math.round(i+sx*k),b=Math.round(j+sz*k);if(b<0||a<0||a>NX||b>NZ||y0+sy*k>top)break;m=Math.min(m,(y0+.15+sy*k-occ[b*row+a])/(k*.02+.25))}sh[j*row+i]=clamp(m*.5+.5,0,1)}
  const Mx=768,My=Math.min(1280,Math.round(768*L/W)),d=new Uint8Array(Mx*My*4),q=v=>clamp(127.5+v*16,0,255);
  /* fairway edge is sampled on the coarse grid, then smoothed, to keep this fast */
  const mw=new Float32Array(row*(NZ+1));for(let j=0,k=0;j<=NZ;j++)for(let i=0;i<=NX;i++,k++)mw[k]=mowD(X0+i*CX,Z0+j*CZ);
  for(let j=0;j<My;j++)for(let i=0;i<Mx;i++){const x=X0+(i+.5)*W/Mx,z=Z0+(j+.5)*L/My,k=(j*Mx+i)*4,ng=Math.abs(x-GX)<(hole.gr?hole.gr[0]*1.15+12:26)&&Math.abs(z-GZ)<(hole.gr?hole.gr[1]*1.15+12:26);
    d[k]=ng?q(greenD(x,z)):255;let t=99;for(const b of traps)if(Math.abs(x-b[0])<Math.max(17,b[2]+6)&&Math.abs(z-b[1])<Math.max(17,b[3]+6))t=Math.min(t,ell(x,z,...b,.13));if(hole.gs&&t<4)t+=rag(x,z);d[k+1]=q(t);d[k+2]=q(hole.own&&ng?mowD(x,z):bil(mw,x,z));d[k+3]=255*bil(sh,x,z)}
  uni.uMask.value=tex(d,Mx,My);
  const hd=new Uint8Array(256*384*4);for(let j=0;j<384;j++)for(let i=0;i<256;i++)hd[(j*256+i)*4]=clamp((ht(X0+(i+.5)*W/256,Z0+(j+.5)*L/384)+7)*22,0,255);uni.uDep.value=tex(hd,256,384);
  if(lamps.length){const lw=192,lh=320,a=new Float32Array(lw*lh*3),o=new Uint8Array(lw*lh*4),src=lamps.map(([x,z,c])=>[x,z,...(c?[1,.10,.05]:[.05,.75,1]),1,2.2]);
    for(const t of trees)if(t[4]==2)src.push([t[0],t[1],.05,.9,.75,.8,4]);if(hole.sign)src.push([GX-9,GZ-23,.08,.7,1,2.6,13],[GX+9,GZ-23,1,.14,.06,2.4,13]);
    for(const[x,z,r,g,b,p,rad]of src){const ix=(x-X0)/W*lw,iz=(z-Z0)/L*lh,e=Math.ceil(rad*5/W*lw);for(let j=Math.max(0,iz-e|0);j<Math.min(lh,iz+e);j++)for(let i=Math.max(0,ix-e|0);i<Math.min(lw,ix+e);i++){const d2=((i+.5-ix)*W/lw)**2+((j+.5-iz)*L/lh)**2,f=p/(1+d2/rad/rad)*ss(5,3,Math.sqrt(d2)/rad),k=(j*lw+i)*3;a[k]+=r*f;a[k+1]+=g*f;a[k+2]+=b*f}}
    for(let i=0;i<lw*lh;i++){for(let c=0;c<3;c++)o[i*4+c]=255*Math.sqrt(clamp(a[i*3+c]/5,0,1));o[i*4+3]=255}uni.uLit.value=tex(o,lw,lh)}else uni.uLit.value=tex(new Uint8Array(4),1,1);
}
function terrain(){
  const row=NX+1,P=new Float32Array(row*(NZ+1)*3),Q=new Float32Array(row*(NZ+1)*3),I=new Uint32Array(NX*NZ*6);let q=0;
  for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const k=j*row+i;P[k*3]=X0+i*CX;P[k*3+1]=H[k];P[k*3+2]=Z0+j*CZ;
    const a=(H[k-(i?1:0)]-H[k+(i<NX?1:0)])/CX,b=(H[k-(j?row:0)]-H[k+(j<NZ?row:0)])/CZ,l=Math.hypot(a,2,b);Q[k*3]=a/l;Q[k*3+1]=2/l;Q[k*3+2]=b/l;
    if(i<NX&&j<NZ&&(H[k]>-3||H[k+row+1]>-3)){I[q++]=k;I[q++]=k+row;I[q++]=k+1;I[q++]=k+1;I[q++]=k+row;I[q++]=k+row+1}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Q,3));g.setIndex(new T.BufferAttribute(I.slice(0,q),1));keep(add(g,M_land))}
function grass(){
  const B=[];for(let i=0;i<6;i++){const t=rnd()*6.3,r=rnd()*.3,x=Math.cos(t)*r,z=Math.sin(t)*r,h=.65+rnd()*.5,l=rnd()*6.3,c=Math.cos(l)*.014,s=Math.sin(l)*.014,bx=Math.cos(l+1.5)*.2*rnd(),bz=Math.sin(l+1.5)*.2*rnd();
    const q=[[x-c,0,z-s],[x+c,0,z+s],[x-c*.8+bx*.3,h*.55,z-s*.8+bz*.3],[x+c*.8+bx*.3,h*.55,z+s*.8+bz*.3],[x+bx,h,z+bz]];for(const k of[0,1,2,2,1,3,2,3,4])B.push(...q[k])}
  const O=[],max=4*(phone?8000:12500)*(hole.theme=='sands'?1.25:hole.theme?.45:1);let n=0;while(O.length<max&&n++<120000){const u=rnd();let x,z;if(u<.34){x=TEE.x-28+rnd()*56;z=TEE.z-28+rnd()*42}else if(u<.66){x=GX-36+rnd()*72;z=GZ-36+rnd()*68}else[x,z]=at(rnd()*(PLEN+30)-8,(rnd()<.5?-1:1)*(15+Math.pow(rnd(),1.6)*60));
    if(coast(x,z)<6||trapD(x,z)<.25)continue;const m=mowD(x,z);if(m<.7)continue;const[a,b]=grad(x,z);if(a*a+b*b>.7)continue;const c=noise(x*.16+9,z*.16);if(c<.3+rnd()*.35)continue;
    O.push(x,ht(x,z)-.03,z,(.45+c*.75)*(Math.abs(x-TEE.x)<9&&z<TEE.z+1&&z>TEE.z-35?.38:teeD(x,z)<16?.7:1))}
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(B,3));g.setAttribute('o',new T.InstancedBufferAttribute(new Float32Array(O),4));g.instanceCount=O.length/4;keep(add(g,M_grass))}
function flora(){
  const P=[],C=[],tri=(a,b,c,k)=>{P.push(...a,...b,...c);C.push(...k,...k,...k)},NP=[],NC=[],HP=[],HC=[];
  const limb=(f,r0,r1,seg=6,sd=6,kd=0)=>{for(let i=0;i<seg;i++){const a=f(i/seg),b=f((i+1)/seg),ra=mix(r0,r1,i/seg),rb=mix(r0,r1,(i+1)/seg);for(let k=0;k<sd;k++){const t=k/sd*6.283,u=(k+1)/sd*6.283,q=(p,r,o)=>[p[0]+Math.cos(o)*r,p[1],p[2]+Math.sin(o)*r],n=[Math.cos(t),0,Math.sin(t),kd];tri(q(a,ra,t),q(b,rb,t),q(a,ra,u),n);tri(q(a,ra,u),q(b,rb,t),q(b,rb,u),n)}}};
  const box=(x,y,z,w,h,d,k,rot=0)=>{const c=Math.cos(rot),s=Math.sin(rot),v=(a,b,e)=>[x+a*w/2*c-e*d/2*s,y+b*h/2,z+a*w/2*s+e*d/2*c],f=(a,b,e,g,n)=>{const m=[n[0]*c-n[2]*s,n[1],n[0]*s+n[2]*c,k];tri(a,b,e,m);tri(a,e,g,m)};
    f(v(-1,-1,1),v(1,-1,1),v(1,1,1),v(-1,1,1),[0,0,1]);f(v(1,-1,-1),v(-1,-1,-1),v(-1,1,-1),v(1,1,-1),[0,0,-1]);f(v(-1,-1,-1),v(-1,-1,1),v(-1,1,1),v(-1,1,-1),[-1,0,0]);f(v(1,-1,1),v(1,-1,-1),v(1,1,-1),v(1,1,1),[1,0,0]);f(v(-1,1,1),v(1,1,1),v(1,1,-1),v(-1,1,-1),[0,1,0]);f(v(-1,-1,-1),v(1,-1,-1),v(1,-1,1),v(-1,-1,1),[0,-1,0])};
  const tube=(pts,r,c)=>{for(let i=0;i<pts.length-1;i++){const a=V(...pts[i]),b=V(...pts[i+1]),d=b.clone().sub(a).normalize(),u=Math.abs(d.y)>.9?V(1,0,0):V(0,1,0),s=d.clone().cross(u).normalize().multiplyScalar(r),t=d.clone().cross(s);
    for(let k=0;k<4;k++){const f=o=>s.clone().multiplyScalar(Math.cos(o)).addScaledVector(t,Math.sin(o)),m=f(k*1.5708),n=f(k*1.5708+1.5708);for(const v of[a.clone().add(m),b.clone().add(m),a.clone().add(n),a.clone().add(n),b.clone().add(m),b.clone().add(n)]){NP.push(v.x,v.y,v.z);NC.push(...c)}}}};
  const halo=(x,y,z,c,s)=>{HP.push(x,y,z);HC.push(...c,s)},CY=[.05,.8,1],TL=[.05,.95,.75],RD=[1,.08,.03];
  const IM=[];
  for(const[x,z,s,y0,kd]of trees){const y=y0-.3;
    if(kd<2&&PIC.tr_palm&&PIC.tr_cy1&&PIC.tr_cy2){const h=h01(x,z),t=kd?0:h<.55?1:2;IM.push(x,y,z,(kd?9.7+h*1.6:8.6)*s*(h*97%1<.5?-1:1),t);continue}
    if(kd==3){/* cactus */const rb=(f,a,b,g=8)=>limb(f,a,b,g,7,1),h=4.4*s;rb(t=>[x,y+t*h,z],.30*s,.24*s);tri([x-.2*s,y+h,z],[x+.2*s,y+h,z],[x,y+h+.2*s,z],[0,1,0,1]);const an=rnd()*6.3;for(let i=0;i<2;i++){const c=Math.cos(an+i*3),q=Math.sin(an+i*3),b=(1.5+rnd()*.7)*s,u=(1.1+rnd()*.8)*s;rb(t=>{const a=Math.min(1,t*2.2),v=Math.max(0,t-.45)/.55;return[x+c*a*.95*s,y+b+v*u+a*a*.12,z+q*a*.95*s]},.19*s,.15*s)}continue}
    if(!kd){const lean=1.7*s,pt=t=>[x+lean*t*t,y+t*5.6*s,z+.8*lean*t*t*Math.sin(x)];limb(pt,.36*s,.16*s);const top=pt(.8);
      for(let b=0;b<7;b++){const an=b*2.4+x,rr=b?1.2+rnd()*1.9:0,c=[top[0]+Math.cos(an)*rr*s+.5*s,top[1]+(rnd()*1.7+.3)*s,top[2]+Math.sin(an)*rr*s],q=[(1.5+rnd()*.9)*s,(.55+rnd()*.35)*s,(1.4+rnd()*.8)*s],st=pt(.6);limb(t=>[mix(st[0],c[0],t),mix(st[1],c[1],t),mix(st[2],c[2],t)],.11*s,.04*s,4,5);
        for(let i=0;i<(phone?200:300);i++){const u=rnd()*2-1,t=rnd()*6.283,h=Math.sqrt(1-u*u),n=[h*Math.cos(t),u,h*Math.sin(t)],r=.62+.45*Math.cbrt(rnd()),o=[c[0]+n[0]*q[0]*r,c[1]+n[1]*q[1]*r,c[2]+n[2]*q[2]*r],e=()=>(rnd()-.5)*(phone?.76:.62)*s;tri([o[0]+e(),o[1]+e()*.6,o[2]+e()],[o[0]+e(),o[1]+e()*.6,o[2]+e()],[o[0]+e(),o[1]+e()*.6,o[2]+e()],[...n,1])}}
      continue}
    const la=rnd()*6.283,lean=(.5+rnd()*1.1)*s,hh=8*s,pt=t=>[x+Math.cos(la)*lean*t*t,y+t*hh,z+Math.sin(la)*lean*t*t],c=pt(1),nf=kd==2?9:13;
    if(kd==2){for(const o of[-1,1])tube([0,.25,.5,.75,1].map(t=>{const p=pt(t);return[p[0]+o*mix(.2,.1,t)*s,p[1],p[2]]}),.045,TL);halo(c[0],c[1],c[2],[.02,.36,.30],6.5*s)}else limb(pt,.23*s,.13*s,7,6);
    for(let f=0;f<nf;f++){const an=f/nf*6.283+rnd()*.3,up=kd==2?.45+(f%2)*.35:.15+rnd()*.95,ln=(2.5+rnd()*.6)*s,ca=Math.cos(an),sa=Math.sin(an),fr=t=>[c[0]+ca*ln*t*(1-.12*t),c[1]+(up*1.5*t-2.5*t*t*(1-.25*up))*s,c[2]+sa*ln*t*(1-.12*t)];
      if(kd==2){tube([0,.2,.4,.6,.8,1].map(fr),.04,f%2?CY:TL);tube([.2,.45,.7,1].map(t=>{const p=fr(t),q=Math.sin(t*3.14)*.42*s;return[p[0]-sa*q,p[1]-q*.6,p[2]+ca*q]}).concat([]),.028,f%2?CY:TL);continue}
      const m=11;for(let i=1;i<=m;i++){const t=i/m,p=fr(t-.06),e=fr(Math.min(1,t+.05)),wd=(.62*Math.sin(Math.min(1,t*1.15+.12)*2.9)+.08)*s;for(const o of[-1,1]){const tip=[p[0]-sa*o*wd+ca*.3*s,p[1]-wd*.62,p[2]+ca*o*wd+sa*.3*s];tri(p,e,tip,[-sa*o*.35+ca*.2,.9,ca*o*.35+sa*.2,2])}}}}
  if(IM.length){const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,0,0,.5,1,0,-.5,1,0],3));const b=new T.InstancedInterleavedBuffer(new Float32Array(IM),5);g.setAttribute('o',new T.InterleavedBufferAttribute(b,4,0));g.setAttribute('t',new T.InterleavedBufferAttribute(b,1,4));g.instanceCount=IM.length/5;keep(add(g,M_imp))}
  for(const[x,z,c,y]of lamps){const k=c?RD:CY;tube([[x,y-.5,z],[x,y+.12,z]],.05,k);halo(x,y,z,[k[0]*.6,k[1]*.6,k[2]*.6],1.5)}
  if(hole.cart){const[bx,bz]=traps[3],n0=P.length,m0=C.length,by=ht(bx,bz);
    box(0,.62,0,1.25,.34,2.5,4);box(0,.95,-.95,1.2,.55,.55,4);box(0,.98,.35,1.15,.16,.6,3);box(0,1.32,.68,1.15,.6,.12,3);box(0,2.15,0,1.35,.07,2,5);for(const a of[-.58,.58])for(const c of[-.85,.85]){box(a,1.55,c*.95,.05,1.2,.05,4);box(a*1.05,.28,c,.2,.52,.52,0)}box(.3,1.15,1.12,.26,1,.26,5);box(-.3,1.15,1.12,.26,1,.26,3);
    const M=new T.Matrix4().makeRotationFromEuler(new T.Euler(.62,.7,.42)).setPosition(bx-2.6,by+.75,bz-1.2),v=V(0,0,0);for(let i=n0;i<P.length;i+=3){v.set(P[i],P[i+1],P[i+2]).applyMatrix4(M);P[i]=v.x;P[i+1]=v.y;P[i+2]=v.z}for(let i=m0;i<C.length;i+=4){v.set(C[i],C[i+1],C[i+2]).transformDirection(M);C[i]=v.x;C[i+1]=v.y;C[i+2]=v.z}}
  const tower=(x,z,rot)=>{const y=Math.max(ht(x,z),.4)+2.1,c=Math.cos(rot),s=Math.sin(rot),p=(a,b)=>[x+a*c-b*s,z+a*s+b*c];for(const[a,b]of[[-1.3,-1.1],[1.3,-1.1],[-1.3,1.1],[1.3,1.1]]){const q=p(a,b);box(q[0],y-1.4,q[1],.16,3.2,.16,4,rot)}box(x,y+.1,z,3.4,.18,3.6,4,rot);const h=p(0,-.35);box(h[0],y+1.2,h[1],2.5,2.1,2.2,3,rot);box(h[0],y+2.38,h[1],3.3,.16,3.1,5,rot);const g=p(0,.8);box(g[0],y+1.45,g[1],1.6,.8,.06,4,rot);for(let i=0;i<9;i++){const r=p(0,2+i*.42);box(r[0],y-i*.27,r[1],1,.1,.46,4,rot)}};
  if(hole.tower){const s=hole.seaL?-1:1,m=(hole.seaL||hole.seaR);if(hole.tower==2)tower(GX-20,GZ+4,.5);else{let best=0;for(let k=-30;k<30&&!best;k++)for(let e=m-6;e<m+26;e+=2){const q=at(hole.tower*PLEN+k*3,s*e),y=ht(...q);if(y>1&&y<2.15&&Math.hypot(...grad(...q))<.35){best=q;break}}if(!best)best=at(hole.tower*PLEN,s*(m-12));tower(best[0],best[1],s*-1.57+.3)}}
  if(hole.pier){const q=at(PLEN*.56,24),x0=q[0],z0=q[1],y=Math.max(ht(x0,z0)+.2,5.4);for(let i=0;i<30;i++){const x=x0+i*4.4;box(x+2.2,y,z0,4.4,.3,5,0);for(const o of[-1,1]){if(i>1)box(x,y-5.5,z0+o*2,.42,11,.42,0);box(x+2.2,y+1,z0+o*2.4,4.4,.12,.12,4);box(x,y+.6,z0+o*2.4,.14,1.1,.14,4)}if(i%4==1){for(const o of[-1,1]){box(x,y+2.2,z0+o*2.4,.12,4,.12,4);tube([[x-.2,y+4.3,z0+o*2.4],[x+.2,y+4.3,z0+o*2.4]],.14,[1,.6,.25]);halo(x,y+4.3,z0+o*2.4,[.5,.26,.1],2.4)}}}box(x0+128,y+2,z0,9,3.6,8,3);box(x0+128,y+4.1,z0,10.4,.5,9.4,5)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('k',new T.Float32BufferAttribute(C,4));keep(add(g,M_tree));
  if(NP.length){const n=new T.BufferGeometry();n.setAttribute('position',new T.Float32BufferAttribute(NP,3));n.setAttribute('col',new T.Float32BufferAttribute(NC,3));keep(add(n,M_tube))}
  if(hole.sign){const y=ht(GX,GZ-25);halo(GX-8,y+18,GZ-27.5,[.0,.10,.14],70);halo(GX+5,y+27,GZ-27.5,[.15,.02,.01],54);halo(GX,y+10,GZ-27.5,[.0,.07,.11],74)}
  if(HP.length){const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(HP,3));h.setAttribute('col',new T.Float32BufferAttribute(HC,4));const m=new T.Points(h,M_halo);m.frustumCulled=false;m.renderOrder=5;scene.add(m);keep(m)}
}

/* ---------- Things that stay: sky, sea, ball, flag, sign ---------- */
let pole,cup,lip,ball,ring,trail,line,flag,birds,glow,splash,sign,marks=[];const TR=90;
function rig(logo){
  add(new T.PlaneGeometry(9000,9000,1,1).rotateX(-Math.PI/2),M_sea);add(new T.SphereGeometry(4500,48,24),M_sky,-5);
  const flat=c=>mat(`varying vec3 w,n;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}`,`varying vec3 w,n;void main(){float Lg=max(dot(normalize(n),uSun),0.);vec3 c=vec3(${c})*(uK[9]*(.12+Lg)+uK[10]*1.2+lit2(w.xz));gl_FragColor=film(haze(c,w,.0008));}`);
  pole=add(new T.CylinderGeometry(.022,.022,3,8),flat('.9,.86,.78'));
  cup=add(new T.CircleGeometry(.13,28).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x050505,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));
  lip=add(new T.RingGeometry(.125,.145,28).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xf1e2cf,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));
  const fc=document.createElement('canvas');fc.width=512;fc.height=340;const x=fc.getContext('2d');x.fillStyle='#070b16';x.fillRect(0,0,512,340);x.strokeStyle='#ff3a1c';x.lineWidth=16;x.strokeRect(8,8,496,324);if(logo)x.drawImage(logo,90,22,332,298);
  const ft=new T.CanvasTexture(fc);ft.anisotropy=4;uni.uFlag.value=ft;
  flag=add(new T.PlaneGeometry(1.32,.88,14,5).translate(.66,0,0),mat(`varying vec2 u;varying vec3 w;varying float f;void main(){u=uv;vec3 p=position;float a=p.x;float fk=clamp(length(uWd)*uGs*.19,.12,1.7);p.z+=sin(p.x*5.-uT*8.+p.y)*.13*a*(.35+.65*fk);p.y+=(sin(p.x*3.-uT*6.)*.05)*a*fk-a*a*.62*pow(1.-min(fk,1.),1.5)-.04*a;p.x-=a*.34*pow(1.-min(fk,1.),1.5);f=cos(p.x*5.-uT*8.+p.y);w=(modelMatrix*vec4(p,1.)).xyz;${STD}}`,`uniform sampler2D uFlag;varying vec2 u;varying vec3 w;varying float f;void main(){vec3 t=pow(texture2D(uFlag,vec2(gl_FrontFacing?u.x:1.-u.x,u.y)).rgb,vec3(2.2));vec3 c=t*(uK[9]*(.3+.15*f)+uK[10]*.5+1.);gl_FragColor=film(haze(c,w,.0005));}`,{side:T.DoubleSide}));
  if(logo){const lt=new T.Texture(logo);lt.needsUpdate=true;lt.anisotropy=4;uni.uLogo.value=lt;
    sign=add(new T.PlaneGeometry(40,35.9),mat(`varying vec2 u;varying vec3 w;void main(){u=uv;w=(modelMatrix*vec4(position,1.)).xyz;${STD}}`,`uniform sampler2D uLogo;varying vec2 u;varying vec3 w;void main(){vec4 t=texture2D(uLogo,u);float fl=.93+.07*sin(uT*31.)*step(.97,ns(vec2(uT*1.3,2.)));gl_FragColor=vec4(film(pow(t.rgb,vec3(2.2))*4.2*fl).rgb,t.a);}`,{transparent:true,depthWrite:false,side:T.DoubleSide}),4)}
  ball=add(new T.SphereGeometry(1,20,14),mat(`varying vec3 n;void main(){n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`varying vec3 n;
/* dimples in rows round the ball, faded out when they get too small to see */
void main(){vec3 N=normalize(n);float S=.186,la=asin(clamp(N.y,-1.,1.))/S,ri=floor(la+.5),m=max(1.,floor(6.2832*cos(ri*S)/S)),lo=atan(N.z,N.x)/6.2832*m+mod(ri,2.)*.5,fx=fract(lo)-.5;vec2 q=vec2(fx*6.2832*cos(ri*S)/m/S,la-ri);float r=length(q),k=(1.-smoothstep(.10,.32,fwidth(la)))*smoothstep(.47,.38,r)*r*1.5;vec3 e=normalize(vec3(-N.z,0.,N.x)+1e-4),u=cross(N,e);N=normalize(N+(e*q.x-u*q.y)/max(r,.02)*k*.55);
 float Lg=dot(N,uSun);vec3 c=vec3(.95)*(uK[9]*.76*smoothstep(-.35,1.,Lg)+uK[10]*1.1*(.7+.5*n.y))+uNt*vec3(.35,.95,1.1);gl_FragColor=film(c);}`),2);
  for(const s of[-1,1]){const m=add(new T.SphereGeometry(.09,12,8),flat('.85,.1,.06'));m.userData.s=s;marks.push(m)}
  const M=new T.MeshBasicMaterial({color:0xeafcff,transparent:true,opacity:.95,depthTest:false,side:T.DoubleSide});
  ring=add(new T.RingGeometry(.70,1,56).rotateX(-Math.PI/2),M,8);ring.visible=false;const dot=new T.Mesh(new T.CircleGeometry(.16,20).rotateX(-Math.PI/2),M);dot.renderOrder=8;ring.add(dot);
  const beam=new T.Mesh(new T.CylinderGeometry(.035,.035,5,6).translate(0,2.5,0),new T.MeshBasicMaterial({color:0xeafcff,transparent:true,opacity:.75,depthTest:false}));beam.renderOrder=8;ring.add(beam);ring.beam=beam;
  const lg=new T.BufferGeometry();lg.setAttribute('position',new T.BufferAttribute(new Float32Array(64*3),3));line=new T.Points(lg,new T.PointsMaterial({color:0xeafcff,size:5,sizeAttenuation:false,transparent:true,opacity:.9,depthTest:false}));line.frustumCulled=false;line.renderOrder=8;line.visible=false;scene.add(line);
  const tg=new T.BufferGeometry(),ti=[];tg.setAttribute('position',new T.BufferAttribute(new Float32Array(TR*6),3));tg.setAttribute('a',new T.BufferAttribute(Float32Array.from({length:TR*2},(_,i)=>1-(i>>1)/(TR-1)),1));for(let i=0;i<TR-1;i++){const k=i*2;ti.push(k,k+1,k+2,k+1,k+3,k+2)}tg.setIndex(ti);
  trail=add(tg,mat(`attribute float a;varying float f;void main(){f=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,`varying float f;void main(){gl_FragColor=vec4(mix(vec3(1.,.95,.86),vec3(.25,.9,1.),uNt),f*f*.6);}`,{transparent:true,depthWrite:false,side:T.DoubleSide}),6);trail.visible=false;
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),q=g.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,'rgba(255,180,100,.6)');q.addColorStop(.12,'rgba(255,140,60,.26)');q.addColorStop(.4,'rgba(255,110,50,.07)');q.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=q;g.fillRect(0,0,256,256);
  glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),blending:T.AdditiveBlending,depthTest:false,depthWrite:false,transparent:true}));glow.scale.setScalar(2300);glow.renderOrder=7;scene.add(glow);
  const bp=[],bo=[];for(let i=0;i<9;i++)for(const s of[-1,1])for(const p of[[0,0,-.18],[0,0,.18],[s*.55,.1,.02],[s*.55,.1,.02],[0,0,.18],[s*1.15,0,.22]]){bp.push(...p);bo.push(i)}
  const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(bp,3));bg.setAttribute('i',new T.Float32BufferAttribute(bo,1));
  birds=add(bg,mat(`attribute float i;varying vec3 w;void main(){float t=uT*(.09+.012*i)+i*1.9;vec3 c=vec3(cos(t)*(24.+i*3.),24.+i*1.8+sin(uT*.5+i)*1.5,sin(t)*(26.+i*3.));vec3 p=position;float fl=sin(uT*(6.+i*.4)+i*2.)*smoothstep(-.3,.5,sin(uT*.6+i*3.));p.y+=abs(p.x)*fl*.5;float a=-t;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;w=(modelMatrix*vec4(c+p,1.)).xyz;${STD}}`,`varying vec3 w;void main(){gl_FragColor=film(haze(uK[10]*.35,w,.002));}`,{side:T.DoubleSide}));
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array(180*3),3));splash=new T.Points(sg,new T.PointsMaterial({color:0xffd9b8,size:.16,transparent:true,opacity:.9}));splash.frustumCulled=false;splash.visible=false;scene.add(splash)}
function dress(){const y=pinY();pole.position.set(PIN.x,y+1.5,PIN.z);cup.position.set(PIN.x,y+.012,PIN.z);lip.position.copy(cup.position);flag.position.set(PIN.x,y+2.55,PIN.z);
  for(const m of marks){const s=m.userData.s*3.4;m.position.set(TEE.x+s,ht(TEE.x+s,TEE.z-2.6)+.07,TEE.z-2.6)}
  if(sign){sign.visible=!!hole.sign;sign.position.set(GX,ht(GX,GZ-27)+20.5,GZ-27)}birds.visible=hole.t<=1;const q=at(PLEN*.7,hole.seaR?55:-60);birds.position.set(hole.own?-62:q[0],0,hole.own?-50:q[1])}
let sp=[];let burst=(p,n,v,col)=>{splash.material.color.set(col);splash.material.size=v>5?.2:.05;sp=Array.from({length:180},(_,i)=>{const a=Math.random()*6.3,r=Math.random()*v*.3;return i<n?[p.x,p.y,p.z,Math.cos(a)*r,v*(.4+Math.random()*.7),Math.sin(a)*r]:[0,-99,0,0,0,0]});splash.visible=true};

/* ---------- Overhead map ---------- */
const mapC=document.createElement('canvas');let mapB=null;
function mapArt(){let x0=1e9,x1=-1e9;for(const p of PATH){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0])}const z0=GZ-34,z1=TEE.z+18,k=230/(z1-z0),cx=(x0+x1)/2,w=Math.max(x1-x0+84,(z1-z0)*.36);mapB={x:cx-w/2,z:z0,k,w:Math.round(w*k),h:230};mapC.width=mapB.w;mapC.height=230;
  const g=mapC.getContext('2d'),d=g.createImageData(mapB.w,230);for(let j=0;j<230;j++)for(let i=0;i<mapB.w;i++){const x=mapB.x+i/k,z=z0+j/k,h=ht(x,z);let c;if(h<0)c=[10,44,66];else{const s=surf(x,z);c={green:[120,232,130],mown:[52,140,74],sand:[240,222,170],beach:[186,160,118],rock:[96,82,76],rough:hole.theme=='red'?[150,84,54]:hole.theme?[158,132,92]:[96,92,50]}[s]}const q=(j*mapB.w+i)*4;d.data[q]=c[0];d.data[q+1]=c[1];d.data[q+2]=c[2];d.data[q+3]=235}g.putImageData(d,0,0)}
function mapDraw(c,p,t){if(!mapB)return;if(c.width!=mapB.w||c.height!=230){c.width=mapB.w;c.height=230}const g=c.getContext('2d'),X=x=>(x-mapB.x)*mapB.k,Z=z=>(z-mapB.z)*mapB.k,dot=(x,z,r,f)=>{g.beginPath();g.arc(X(x),Z(z),r,0,7);g.fillStyle=f;g.fill()};g.clearRect(0,0,c.width,230);g.drawImage(mapC,0,0);
  if(t){g.strokeStyle='#eafcff';g.lineWidth=2.5;g.beginPath();g.moveTo(X(p.x),Z(p.z));g.lineTo(X(t.x),Z(t.z));g.stroke();dot(t.x,t.z,5,'#eafcff')}dot(PIN.x,PIN.z,5,'#ff3a1c');dot(p.x,p.z,6,'#050814');dot(p.x,p.z,4.5,'#fff')}

/* ---------- Turf at your feet: real blades on the short grass round the ball ---------- */
const M_turf=mat(`attribute vec4 o;varying vec3 w,lt;varying float y,r,sh;void main(){r=h1(o.xz*7.);float a=r*6.3,c=cos(a),s=sin(a);vec3 p=position;p.xz=mat2(c,s,-s,c)*p.xz;y=position.y;p*=vec3(1.,o.w,1.);p.xz+=vec2(.35,.2)*y*y*o.w*(ns(o.xz*2.-uT*.8)+r*.8);{vec2 q=o.xz-uImp.xy;float l=length(q),e=l-uImp.z*7.;p.xz+=q/(l+.1)*y*o.w*1.5*uImp.w*exp(-e*e*1.2-uImp.z*1.6);}w=o.xyz+p;sh=mk(o.xz).a;lt=lit2(o.xz);${STD}}`,`varying vec3 w,lt;varying float y,r,sh;void main(){vec3 v=normalize(w-cameraPosition);
 float st=smoothstep(-.12,.12,sin((w.x*.8+w.z*.6)*.95));vec3 c=mix(vec3(.085,.15,.035),vec3(.13,.205,.05),st);c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.06,1.,.80),.26*uPh)*mix(.45,1.55,y)*(.75+.5*r);c=mix(c,c*vec3(1.35,1.15,.7),step(.88,r));float bk=pow(max(dot(v,uSun),0.),5.);
 vec3 l=uK[9]*(.55+.75*uSun.y+bk*y)*sh*mix(.12,1.,shm(w,.003))+uK[10]*(.5+.6*y)+lt*1.4;gl_FragColor=film(haze(c*l,w,.0014));}`,{side:T.DoubleSide});
let turf=null;function turfAt(x,z){if(!turf){const B=[];for(let i=0;i<3;i++){const t=i*2.1,q=.05*(i>0),bx=Math.cos(t)*q,bz=Math.sin(t)*q,lx=Math.cos(t+1)*.35,lz=Math.sin(t+1)*.35,w=.0042;for(const k of[[-w,0,0],[w,0,0],[-w*.7,.55,.35],[w,0,0],[w*.7,.55,.35],[-w*.7,.55,.35],[-w*.7,.55,.35],[w*.7,.55,.35],[0,1,1]])B.push(bx+k[0]*Math.cos(t)+lx*.03*k[2],k[1],bz+k[0]*Math.sin(t)+lz*.03*k[2])}
    const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(B,3));turf=add(g,M_turf);turf.n=phone?9000:15000;turf.o=new T.InstancedBufferAttribute(new Float32Array(turf.n*4),4);g.setAttribute('o',turf.o)}
  const a=turf.o.array;let n=0;const r=seeded((x*91+z*37|0)+5);r();for(let i=0;i<turf.n;i++){const d=Math.pow(r(),.62)*7.2,t=r()*6.283,X=x+Math.cos(t)*d,Z=z+Math.sin(t)*d;if(mowD(X,Z)>.3||greenD(X,Z)<.15||trapD(X,Z)<.1)continue;const k=n*4;a[k]=X;a[k+1]=ht(X,Z)-.004;a[k+2]=Z;a[k+3]=(.030+r()*.022)*ss(7.2,4.4,d)*(Math.hypot(X-x,Z-z)<.09?.45:1);n++}
  turf.geometry.instanceCount=n;turf.o.needsUpdate=true;turf.visible=n>0}
/* golfers seen from the sun, for their shadows */
const sunS=new T.Scene(),sunC=new T.OrthographicCamera(-5,5,5,-5,1,60),sunRT=new T.WebGLRenderTarget(1024,1024,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
const M_dep=new T.ShaderMaterial({vertexShader:`void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;void main(){vec4 e=fract(gl_FragCoord.z*vec4(1.,255.,65025.,1.));e.xyz-=e.yzz*vec3(1./255.,1./255.,0.);gl_FragColor=vec4(e.xyz,1.);}`,side:T.DoubleSide});
function sunPass(at){if(typeof COV!='undefined'&&COV)return;uni.uSon.value=at?1:0;if(!at)return;const s=uni.uSun.value,d=V(s.x,Math.max(s.y,.24),s.z).normalize(),c=V(at.x,at.y+.8,at.z);sunC.position.copy(c).addScaledVector(d,30);sunC.up.set(0,1,0);sunC.lookAt(c);sunC.updateMatrixWorld();sunC.updateProjectionMatrix();uni.uSM.value.multiplyMatrices(sunC.projectionMatrix,sunC.matrixWorldInverse);uni.uSD.value=sunRT.texture;gl.setRenderTarget(sunRT);gl.setClearColor(0xffffff,1);gl.clear();gl.render(sunS,sunC);gl.setRenderTarget(null);gl.setClearColor(0,1)}
