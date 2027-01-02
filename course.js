/* The course: hole designs, the land they generate, and the ball physics that runs on it. No drawing here. */
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const YD=1.09361;
const hash=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return mix(mix(hash(i,j),hash(i+1,j),a),mix(hash(i,j+1),hash(i+1,j+1),a),b)};
const fbm=(x,y)=>noise(x,y)*.5+noise(x*2.1+7,y*2.1)*.25+noise(x*4.3,y*4.3+3)*.125+noise(x*8.7,y*8.7)*.0625;
const ell=(x,z,cx,cz,rx,rz,w=0)=>{const a=(x-cx)/rx,b=(z-cz)/rz,t=Math.atan2(b,a);return(Math.hypot(a,b)-1-w*Math.sin(t*3+cx)-w*.6*Math.cos(t*2))*Math.min(rx,rz)};
const seeded=s=>()=>(s=Math.imul(s,1664525)+1013904223|0,(s>>>0)/4294967296);

/* pts: tee to green, metres, tee at +z. seaL/seaR: metres from the playing line to the cliff on that side.
   el: height of tee, landing area, green. gb: greenside bunkers by angle. fb: fairway bunkers [fraction, side offset].
   coves: bites out of the land [x,z,rx,rz]. t: 0 afternoon to 1 sunset. sun: [x,y,z]. */
const HOLES=[
{name:'The Original Eight',theme:'desert',par:4,box:[-105,-225,285,430],pts:[[0,150],[8,20],[-6,-80],[4,-165]],seaL:40,back:42,el:[15,9,11],roll:6,dune:13,gb:[2.6,.5],fb:[[.62,19],[.7,-17]],pin:[-4,2],beach:0,palms:1,t:0,sun:[-.5,.55,-.7]},
{name:'Putt Pirates',theme:'desert',par:3,box:[-130,-160,270,300],pts:[[0,58],[3,-59]],seaL:27,seaR:95,back:26,el:[14,9,8],roll:5,dune:9,coves:[[-6,6,62,27]],gb:[2.2,.2,4.6],fb:[],pin:[3,-3],beach:0,palms:0,t:.12,sun:[-.6,.45,-.7]},
{name:'Firecliff',theme:'desert',par:5,box:[-145,-270,325,525],pts:[[30,215],[40,90],[10,-40],[-45,-130],[-50,-205]],seaL:35,back:38,el:[17,10,12],roll:7,dune:15,gb:[.9,3.4,5],fb:[[.44,20],[.63,-18],[.7,18]],pin:[-3,-4],beach:0,palms:1,t:.28,sun:[-.7,.38,-.6]},
{name:"Gord's Fairway",theme:'desert',par:4,box:[-155,-245,290,475],pts:[[0,185],[-14,60],[16,-60],[6,-180]],seaR:75,back:50,el:[19,10,14],roll:9,dune:20,gb:[2.9,.1,4.2],fb:[[.55,-19],[.6,20],[.72,-15]],pin:[5,-3],beach:0,palms:0,t:.4,sun:[-.55,.33,-.75]},
{name:'Mini Strand',theme:'desert',par:3,box:[-140,-160,280,310],pts:[[0,68],[0,-69]],seaL:29,seaR:29,back:24,el:[13,8,7],roll:3,dune:0,coves:[[0,4,95,41]],gb:[1.3,3.6],fb:[],pin:[-5,1],beach:0,palms:2,t:.55,sun:[-.4,.27,-.8]},
{name:'Cart Path Only',theme:'red',cart:1,par:4,box:[-160,-190,300,370],pts:[[-15,110],[-28,10],[14,-60],[36,-100]],seaR:31,back:36,el:[15,11,10],roll:6,dune:14,coves:[[18,18,34,48]],gb:[2.4,5.6,4],fb:[[.62,-24]],pin:[2,3],beach:0,palms:1,t:.68,sun:[-.3,.22,-.9]},
{name:'Two Points',par:5,box:[-165,-290,320,560],pts:[[0,225],[-20,90],[25,-50],[5,-150],[-10,-225]],seaR:37,back:34,el:[16,9,13],roll:7,dune:15,gb:[.3,2.7,4.9],fb:[[.42,-19],[.6,19],[.72,-18]],pin:[4,4],beach:1,palms:1,t:.83,sun:[-.35,.18,-.92],pier:1},
{name:'By the Bay',par:3,box:[-140,-165,320,320],pts:[[0,75],[2,-75]],own:1,pin:[1,-2],palms:0,t:1,sun:[-.115,.135,-1]},
{name:'Rambling Man',par:4,box:[-145,-265,290,475],pts:[[0,170],[14,50],[-4,-70],[0,-176]],seaL:42,back:48,el:[16,10,12],roll:4,dune:10,gb:[2.7,.4],fb:[[.6,-19],[.68,20]],pin:[-2,3],beach:1,palms:3,t:2,sun:[-.5,.5,-.7],sign:1},
{name:'Good Morning, Gentlemen',theme:'sands',wide:1,no:1,par:4,box:[-135,-235,310,455],pts:[[0,165],[12,40],[-12,-70],[4,-160]],seaR:86,back:52,el:[21,11,14],roll:10,dune:17,gb:[2.7,.3,4.4],fb:[[.55,-27],[.62,30]],pin:[-3,2],beach:0,palms:0,t:.86,sun:[.42,.20,-.9]},
{name:'Drivable, Allegedly',theme:'sands',wide:1,no:9,par:4,box:[-135,-180,300,360],pts:[[0,125],[10,30],[-8,-110]],seaL:82,back:50,el:[24,11,15],roll:9,dune:16,gb:[1.6,3.0,.2,4.7],fb:[[.72,-22],[.80,20]],pin:[4,-2],beach:0,palms:0,t:.10,sun:[-.55,.62,-.6]},
{name:'Eighteen',theme:'sands',wide:1,no:18,par:4,box:[-150,-265,310,520],pts:[[10,195],[-18,60],[16,-60],[0,-180]],seaL:88,back:54,el:[22,11,16],roll:10,dune:18,gb:[2.5,.6,4.2],fb:[[.5,28],[.63,-28]],pin:[2,1],beach:0,palms:0,t:.95,sun:[-.16,.15,-.97]},
/* The Wild Four. moat: sea all round the green. bowl: everything rolls to the middle. x7: where carts cross the fairway */
{name:'Island Time',theme:'desert',wild:1,par:3,box:[-150,-170,300,320],pts:[[0,68],[0,-66]],back:40,el:[13,8,5],roll:2,dune:0,coves:[[0,-58,135,96]],gb:[],fb:[],pin:[2,1],beach:0,palms:2,t:.5,sun:[-.45,.3,-.75]},
{name:'Jump the Canyon',theme:'red',wild:1,par:4,box:[-150,-180,300,380],pts:[[0,128],[50,22],[4,-112]],back:44,el:[23,13,13],roll:5,dune:12,coves:[[-14,8,40,64]],gb:[2.6,.3],fb:[],pin:[1,1],beach:0,palms:0,t:.66,sun:[-.35,.24,-.85]},
{name:'The Funnel',theme:'desert',wild:1,bowl:1,par:3,box:[-140,-170,280,320],pts:[[0,66],[0,-68]],seaR:62,back:52,el:[17,9,7],roll:4,dune:9,gb:[],fb:[],pin:[0,0],beach:0,palms:1,t:.2,sun:[-.6,.5,-.65]},
{name:'Cart Crossing',theme:'desert',wild:1,wide:1,par:4,box:[-150,-215,300,445],pts:[[0,150],[-10,30],[6,-140]],seaL:66,back:50,el:[19,10,11],roll:5,dune:12,gb:[2.7,.3],fb:[[.42,25]],x7:[118,176,232],pin:[-2,2],beach:0,palms:1,t:.35,sun:[-.6,.42,-.7]}];
for(const h of HOLES){let l=0;for(let i=1;i<h.pts.length;i++)l+=Math.hypot(h.pts[i][0]-h.pts[i-1][0],h.pts[i][1]-h.pts[i-1][1]);h.yds=Math.round(l*YD)}
HOLES[7].yds=166;

let X0,Z0,W,L,NX,NZ,CX,CZ,H,DG,LAT,PATH,PLEN,hole,traps,trees,occT,lamps;
const PIN={x:0,z:0},TEE={x:0,z:0};let GX=0,GZ=0;
const bil=(A,x,z)=>{const u=clamp((x-X0)/CX,0,NX-.001),v=clamp((z-Z0)/CZ,0,NZ-.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*(NX+1)+i,q=k+NX+1;return(A[k]*(1-a)+A[k+1]*a)*(1-b)+(A[q]*(1-a)+A[q+1]*a)*b};
const ht=(x,z)=>bil(H,x,z),coast=(x,z)=>bil(DG,x,z),latAt=(x,z)=>bil(LAT,x,z);
const grad=(x,z)=>[ht(x+.5,z)-ht(x-.5,z),ht(x,z+.5)-ht(x,z-.5)];
const greenD=(x,z)=>hole.gd?hole.gd(x,z):hole.gr?ell(x,z,GX,GZ,hole.gr[0],hole.gr[1],.07):ell(x,z,GX,GZ,14,12.5,.09);
const trapD=(x,z)=>{let d=99;for(const b of traps)d=Math.min(d,ell(x,z,...b,.13));return hole.gs&&d<4?d+rag(x,z):d};/* blown out by the wind, not cut with a spade */const rag=(x,z)=>(fbm(x*.42+3,z*.42)-.47)*2.6;
const teeD=(x,z)=>{const a=Math.abs(x-TEE.x)-4.5,b=Math.abs(z-TEE.z-1)-6.5;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-1};
/* nearest point on the playing line: signed offset (left negative), distance along, distance past either end */
function near(x,z){let b=1e9,lat=0,al=0,ov=0,s=0;const n=PATH.length-1;
  for(let i=0;i<n;i++){const p=PATH[i],q=PATH[i+1],dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz),t=((x-p[0])*dx+(z-p[1])*dz)/l/l,c=clamp(t,0,1),d=Math.hypot(x-p[0]-dx*c,z-p[1]-dz*c);
    if(d<b-1e-9){b=d;const cr=(dx*(z-p[1])-dz*(x-p[0]))/l,end=(i==0&&t<0)||(i==n-1&&t>1);lat=end?cr:(cr<0?-d:d);al=s+c*l;ov=end?(t<0?-t:t-1)*l:0}s+=l}
  return[lat,al,ov]}
const at=(al,lat=0)=>{let i=0;while(i<PATH.length-2&&PATH[i+1][2]<al)i++;const p=PATH[i],q=PATH[i+1],l=q[2]-p[2],t=(al-p[2])/l,dx=(q[0]-p[0])/l,dz=(q[1]-p[1])/l;return[p[0]+dx*t*l-dz*lat,p[1]+dz*t*l+dx*lat]};
const fairW=al=>(hole.fw||(hole.wide?25:14.5))+3*Math.sin(al*.03+hole.pts[0][0]);
const mowD=(x,z)=>{let d=Math.min(hole.gm?hole.gm(x,z):hole.own?ell(x,z,4,-71,23,22,.08):hole.bowl?ell(x,z,GX,GZ,25,25,.04):hole.gr?ell(x,z,GX+2,GZ+4,hole.gr[0]+11,hole.gr[1]+11,.07):ell(x,z,GX+2,GZ+4,23,21,.08),teeD(x,z));if(hole.ma)for(const m of hole.ma)d=Math.min(d,ell(x,z,...m,.06));
  if(hole.par>3){const[l,a,o]=near(x,z);if(!o)d=Math.min(d,Math.max(Math.abs(l)-fairW(a)-(fbm(x*.04,z*.04)-.47)*7,(58-a)*.7))}if(hole.ms)for(const m of hole.ms)d=Math.max(d,Math.min(-ell(x,z,...m,.10),greenD(x,z)-6,teeD(x,z)-4));return d};

/* Hole 8 is the original contest hole. Its shape must not change: posted distances depend on it. */
const coast8=(x,z)=>{const c=ss(67,45,z)*ss(-50,-22,z),n=(fbm(x*.05+20,z*.05)-.47)*26,a=(x+27-66*c+n)/(1+1.1*Math.sin(c*Math.PI)),b=z+113+n*.7,k=clamp(.5+.5*(b-a)/14,0,1);return mix(b,a,k)-14*k*(1-k)};
function raw8(x,z){const d=coast8(x,z),n=fbm(x*.03,z*.03);let top=mix(9.5,14.5,ss(-30,60,z))+(n-.45)*7+ss(34,95,x)*(9+13*fbm(x*.022+5,z*.022));
  const g=greenD(x,z),gy=10.2+(z+75)*-.021+(x-2)*.012+Math.sin(x*.24)*.05+Math.cos(z*.3+1)*.045;top=mix(gy,top,ss(.5,15,g));top=mix(16,top,ss(0,12,teeD(x,z)));top-=1.5*ss(.3,-2.6,trapD(x,z));
  const cove=ss(62,46,z)*ss(-52,-30,z),rock=(fbm(x*.16,z*.16)-.47)*6*ss(9,3,d);let h=mix(-7,top,ss(-1,7+3*n,d+rock*.45));const beach=clamp(1.2+(d+2)*.16,-7,2.2);h=Math.max(h,mix(-7,beach,cove));
  return[stack(h,x,z,[[-58,-62,8,17],[-73,-44,5,10],[-46,-108,6,12],[-92,-118,9,20],[-30,2,4,6]]),d]}
const stack=(h,x,z,l)=>{for(const[a,b,r,t]of l){if(Math.abs(x-a)>r*2||Math.abs(z-b)>r*2)continue;const q=Math.hypot(x-a,z-b)/r+(fbm(x*.25,z*.25)-.47)*.9;h=Math.max(h,mix(t+(fbm(x*.4,z*.4)-.5)*5,-7,ss(.62,1.15,q)))}return h};
let rocks=[];
function raw(x,z,lat,al,ov){const o=hole,n=fbm(x*.03+o.par,z*.03),e=(fbm(x*.05+20,z*.05)-.47)*24;
  let d=99;const cut=v=>{const k=clamp(.5+.5*(v-d)/12,0,1);d=mix(v,d,k)-12*k*(1-k)};
  if(o.seaL)cut(o.seaL+lat+e);if(o.seaR)cut(o.seaR-lat+e);cut((al>PLEN/2?o.back:60)-ov+e*.6);
  for(const c of o.coves||[])cut(ell(x,z,...c)+e*.45);
  const g=greenD(x,z),tD=teeD(x,z),tr=trapD(x,z);d=Math.max(d,11-g*.9,9-tD*.9);
  cut(Math.min(x-X0,X0+W-x,z-Z0,Z0+L-z)-12+e*.4);
  const u=al/PLEN,al2=Math.abs(lat),fw=ss(12,34,al2);
  let top=u<.5?mix(o.el[0],o.el[1],ss(0,.5,u)):mix(o.el[1],o.el[2],ss(.5,1,u));if(o.cm)top+=clamp(lat,-34,34)*o.cm*ss(20,60,al)*ss(0,40,PLEN-al);if(o.hl)for(const[a,c,r,s,q]of o.hl){const e=((x-a)/r)**2+((z-c)/s)**2;if(e<9)top+=q*Math.exp(-e*1.4)}if(o.rv)for(const[a,c,r,s,q]of o.rv)top-=q*ss(2,-9,ell(x,z,a,c,r,s,.16));
  top+=(n-.45)*o.roll*(.45+.75*fw)*(o.gr?ss(6,40,g+3)*.6+.4:1);const inl=(o.seaL&&lat<0)||(o.seaR&&lat>0)?0:1;
  top+=o.dune*(ss(o.fw?o.fw+6:26,o.fw?o.fw+66:85,al2)*inl+ss(20,70,ov)*(o.seaL||o.seaR?0:.6))*(.35+1.3*fbm(x*.022+5,z*.022));
  const gy=o.gy?o.el[2]+o.gy(x-GX,z-GZ):o.el[2]+(z-GZ)*-.025+(x-GX)*.015*(o.par==4?-1:1)+Math.sin((x-GX)*.24)*.075+Math.cos((z-GZ)*.3+1)*.06;
  if(o.bowl){const q=Math.min(26,Math.hypot(x-GX,z-GZ));top=mix(o.el[2]+.0085*q*q,top,ss(9,24,g))}else top=mix(gy,top,ss(.5,o.gb9||17,o.gm?o.gm(x,z):g));top=mix(o.el[0],top,ss(0,13,tD));top-=(o.cart&&Math.hypot(x-traps[3][0],z-traps[3][1])<16?3.3:1.4)*ss(.3,o.cart?-3.4:-2.6,tr);
  const rk=(fbm(x*.16,z*.16)-.47)*6*ss(9,3,d);let h=mix(-7,top,ss(-1,7+3*n,d+rk*.45));
  if(o.beach){const m=ss(.36,.5,noise(x*.013+4,z*.013)+(o.par==3?.2:.08));h=Math.max(h,mix(-7,clamp(1.2+(d+2)*.16,-7,2.2),m))}
  return[stack(h,x,z,rocks),d]}

function layHole(i){
  hole=HOLES[i];const rnd=seeded(101+i*37);[X0,Z0,W,L]=hole.box;
  if(hole.own)NX=NZ=384;else{const c=hole.nx||Math.max(.82,Math.sqrt(W*L/138000));NX=Math.round(W/c);NZ=Math.round(L/c)}CX=W/NX;CZ=L/NZ;
  const c=new Array(0),p=hole.pts,n=p.length;/* smooth the line */
  for(let k=0;k<n-1;k++)for(let s=0;s<(n>2?8:1);s++){const t=s/8,a=p[Math.max(0,k-1)],b=p[k],d=p[k+1],e=p[Math.min(n-1,k+2)],f=q=>.5*(2*b[q]+(d[q]-a[q])*t+(2*a[q]-5*b[q]+4*d[q]-e[q])*t*t+(3*b[q]-a[q]-3*d[q]+e[q])*t*t*t);c.push([f(0),f(1)])}
  c.push([...p[n-1]]);let l=0;c.forEach((q,k)=>{if(k)l+=Math.hypot(q[0]-c[k-1][0],q[1]-c[k-1][1]);q[2]=l});PATH=c;PLEN=l;
  [TEE.x,TEE.z]=p[0];[GX,GZ]=p[n-1];PIN.x=GX+hole.pin[0];PIN.z=GZ+hole.pin[1];
  if(hole.lay)hole.lay();
  traps=hole.bk?hole.bk:hole.own?[[-13,-60,6,4],[10,-56,6.5,3.6],[22,-74,4,6.5],[-4,-93,7,3.2]]:[...hole.gb.map((a,k)=>[GX+Math.cos(a)*22,GZ+Math.sin(a)*19.5,5+k%2*1.5,3.8+(k+1)%2*1.2]),...hole.fb.map(([f,s],k)=>{const q=at(f*PLEN,s);return hole.cart?[q[0],q[1],9,8.5]:[q[0],q[1],4.6,6.5+k%2]})];
  rocks=[];if(!hole.own&&!hole.theme)for(let k=0;k<9;k++){const s=hole.seaL&&(!hole.seaR||rnd()<.5)?-1:1,m=(s<0?hole.seaL:hole.seaR)||60,q=at(rnd()*PLEN*1.05,s*(m+22+rnd()*48)),r=3.5+rnd()*5.5;if(teeD(...q)>40&&greenD(...q)>32&&near(...q)[0]*s>m+12)rocks.push([q[0],q[1],r,4+r*1.6*(.5+rnd())])}
  const T=(NX+1)*(NZ+1);H=new Float32Array(T);DG=new Float32Array(T);LAT=new Float32Array(T);
  for(let j=0,k=0;j<=NZ;j++)for(let a=0;a<=NX;a++,k++){const x=X0+a*CX,z=Z0+j*CZ,q=near(x,z),r=hole.own?raw8(x,z):raw(x,z,...q);H[k]=r[0];DG[k]=r[1];LAT[k]=q[0]}
  /* trees: [x, z, scale, height of ground, kind] kind 0 cypress, 1 palm, 2 neon palm */
  trees=[];if(hole.own){for(const[x,z,s]of[[18,-101,1.25],[26,-95,1],[33,-103,1.4],[41,-88,1.1],[47,-70,1.3],[52,-52,1],[60,-35,1.35],[66,-12,1.2],[58,-82,1.2],[72,-60,1.5],[12,54,.9],[24,66,1.25],[31,84,1.2],[62,20,1.3],[78,4,1.4],[50,48,1.1]])if(coast(x,z)>=5)trees.push([x,z,s,ht(x,z),0])}
  else{const put=(x,z,s,k,g=9)=>{if(coast(x,z)<6||greenD(x,z)<9||teeD(x,z)<9||trapD(x,z)<3||mowD(x,z)<3)return;for(const t of trees)if(Math.hypot(t[0]-x,t[1]-z)<g)return;const[a,b]=grad(x,z);if(a*a+b*b>.5)return;trees.push([x,z,s,ht(x,z),k])};
    if(hole.palms==3)for(let a=26;a<PLEN+14;a+=27)for(const s of[-1,1])put(...at(a,s*(23+rnd()*3)),1+rnd()*.25,2);
    for(let k=0;k<(hole.theme=='sands'?0:340)&&trees.length<(hole.palms==3?38:30);k++){const q=at(rnd()*(PLEN+40)-6,(rnd()<.5?-1:1)*(24+rnd()*58)),pk=hole.palms==1?rnd()<.6:hole.palms>=2,cac=hole.theme&&(hole.theme=='red'?rnd()<.0:rnd()<.45);put(q[0],q[1],(cac?.7:.85)+rnd()*.5,cac?3:pk||hole.theme=='desert'?1:0,pk||cac?6:10)}
    if(hole.palms==2)for(const[a,b]of[[17,-13],[-18,-10],[20,2],[-12,-19]])trees.push([GX+a,GZ+b,.95+rnd()*.3,ht(GX+a,GZ+b),1])}
  /* neon markers down both edges of the last fairway */
  lamps=[];if(hole.sign){for(let a=34;a<PLEN-16;a+=15)for(const s of[-1,1]){const q=at(a,s*(fairW(a)+3.2));if(coast(...q)>4&&trapD(...q)>1)lamps.push([q[0],q[1],s<0?0:1,ht(...q)+.55,1])}
    for(let k=0;k<16;k++){const a=k/16*6.283,x=GX+Math.cos(a)*18.5,z=GZ+Math.sin(a)*17;if(trapD(x,z)>1.2)lamps.push([x,z,k%2,ht(x,z)+.55,1])}}
  occT=trees;
}
const surf=(x,z)=>{if(greenD(x,z)<0)return'green';if(trapD(x,z)<-.3)return'sand';if(mowD(x,z)<0)return'mown';const d=coast(x,z);return d<5?(ht(x,z)<2.6?'beach':'rock'):'rough'};

/* ---------- Ball flight ---------- */
const DT=1/240,G=9.81,R=.03,wind={x:0,z:0};
const SURF={green:[.34,.62,.085],mown:[.36,.6,.16],rough:[.22,.45,.42],sand:[.04,.18,1.2],beach:[.06,.25,.9],rock:[.55,.7,.5]};
/* real: faster greens, firmer cup. Off in the contest, whose posted distances depend on the original physics. */
/* AIR: thin hot air carries further. Always 1 in the contest */
/* how wide the hole is. Three Jack City needs a bigger one */let CUPR=.13;let AIR=1;/* a raised target, as in the cooler challenge */let TYO=0;let real=true;const setReal=v=>{real=v;SURF.green[2]=v?.072:.085};
const pinY=()=>ht(PIN.x,PIN.z);
const mk=(p,v,spin)=>({x:p.x,y:p.y,z:p.z,vx:v.x,vy:v.y,vz:v.z,spin,air:true,done:'',t:0,hit:0,ev:''});
/* dry canyons: nobody plays out of one. Down there is a penalty, the same as the river */
const inCan=(x,z)=>!!hole.rv&&hole.rv.some(r=>ell(x,z,r[0],r[1],r[2],r[3],.16)<-3.5);
function step(b,w=wind){
  b.t+=DT;b.ev='';if(b.ch){cupS(b);return b}const dx=b.x-PIN.x,dz=b.z-PIN.z,dp=Math.hypot(dx,dz);
  if(b.air){
    const g0=ht(b.x,b.z),k=clamp((b.y-g0)/9,0,1),rx=b.vx-w.x*k,ry=b.vy,rz=b.vz-w.z*k,s=Math.hypot(rx,ry,rz)||1,Lf=.0034*b.spin*s*s*AIR,D=.0046*s*AIR;
    const uy=1-ry*ry/s/s,ux=-ry*rx/s/s,uz=-ry*rz/s/s,ul=Math.hypot(ux,uy,uz)||1;
    b.vx+=(-D*rx+Lf*ux/ul)*DT;b.vy+=(-G-D*ry+Lf*uy/ul)*DT;b.vz+=(-D*rz+Lf*uz/ul)*DT;
    if(b.side){const h=Math.hypot(rx,rz)||1,q=.0034*b.side*s*s*DT;b.vx-=rz/h*q;b.vz+=rx/h*q}
    if(b.y-g0<13)for(const t of trees){const ax=b.x-t[0],az=b.z-t[1],r=Math.hypot(ax,az),q=t[2];if(r>3.8*q)continue;const y=b.y-t[3];
      if(r<.38*q&&y<(t[4]==3?4.2:5.5)*q&&!b.wood){const nx=ax/(r||1),nz=az/(r||1),vn=b.vx*nx+b.vz*nz;if(vn<0){b.vx-=1.5*vn*nx;b.vz-=1.5*vn*nz}b.vx*=.5;b.vz*=.5;b.vy*=.5;b.wood=1;b.ev='wood'}
      else if(t[4]==3?0:t[4]?(r<2.3*q&&y>6.6*q&&y<9*q):(r<3.3*q&&y>4.7*q&&y<7.9*q)){const f=1-DT*7;b.vx*=f;b.vy*=f;b.vz*=f;if(!b.leaf){b.leaf=1;b.ev='leaf'}}}
    b.x+=b.vx*DT;b.y+=b.vy*DT;b.z+=b.vz*DT;
    if(!b.nf&&dp<1)stickS(b);const g=ht(b.x,b.z);
    if(g<0&&b.y<=0){b.y=0;b.done='water';return b}
    if(b.y<=g+R){/* straight in the hole, on the fly or on a hop */if(dp<1&&b.vy<0){const f=clamp((g+R-b.y)/(-b.vy*DT),0,1),x=b.x-b.vx*DT*f,z=b.z-b.vz*DT*f;if(Math.hypot(x-PIN.x,z-PIN.z)<CUPR){b.x=x;b.z=z;b.y=ht(x,z)+R;b.ch=1;b.cht=0;b.air=false;b.hit++;return b}}
      if(hole.rv&&inCan(b.x,b.z)){b.done='water';b.dry=1;return b}
      b.y=g+R;const[gx,gz]=grad(b.x,b.z),nl=Math.hypot(gx,1,gz),nx=-gx/nl,ny=1/nl,nz=-gz/nl,vn=b.vx*nx+b.vy*ny+b.vz*nz;
      if(vn<0){if(b.rl&&rlLand(b,nx,ny,nz,vn));else{const S=SURF[surf(b.x,b.z)],f=b.hit?S[1]:S[1]*(1-.38*Math.min(b.spin,1.4));let e=S[0];
        const tx=b.vx-vn*nx,ty=b.vy-vn*ny,tz=b.vz-vn*nz;b.hit++;b.ev='land';b.vol=-vn;b.spin*=.4;
        if(-vn*e<.7){b.air=false;e=0}
        b.vx=tx*f-vn*e*nx;b.vy=ty*f-vn*e*ny;b.vz=tz*f-vn*e*nz;
        if(b.back){const sf=surf(b.x,b.z),q=3.4*b.back*(sf=='green'?1:sf=='mown'?.7:.15);b.vx-=b.fx*q;b.vz-=b.fz*q;b.back*=.45}if(b.side)b.side*=.2}}}
  }else{
    const[gx,gz]=grad(b.x,b.z),sk=surf(b.x,b.z),mu=SURF[sk][2]*G;let s;
    let n;if(b.rl)n=rlRoll(b,gx,gz,sk);else{b.vx-=G*gx*DT;b.vz-=G*gz*DT;s=Math.hypot(b.vx,b.vz);n=Math.max(0,s-mu*DT);if(s>0){b.vx*=n/s;b.vz*=n/s}}
    /* the grass leans in a little right at the edge, so the last roll can still drop */if(dp<CUPR+.012&&dp>CUPR){const q=1.3*(1-(dp-CUPR)/.012)*DT/dp;b.vx-=dx*q;b.vz-=dz*q}
    if(n<.02&&Math.hypot(gx,gz)*G<=mu*1.02&&dp>CUPR+.005){b.done='rest';return b}
    b.x+=b.vx*DT;b.z+=b.vz*DT;const g=ht(b.x,b.z);if(Math.hypot(b.x-PIN.x,b.z-PIN.z)<CUPR){b.ch=1;b.cht=0;b.rim=0;b.lip=0;b.vy=gx*b.vx+gz*b.vz;return b}
    if(g<b.y-R-.12){b.air=true;b.vy=0}else b.y=g+R;
    if(g<0){b.done='water';b.y=0}else if(hole.rv&&inCan(b.x,b.z)){b.done='water';b.dry=1}
  }
  if(b.t>45)b.done='rest';
  if(b.x<X0+3||b.x>X0+W-3||b.z<Z0+3||b.z>Z0+L-3)b.done='water';
  return b}
/* The bag: name, longest carry in yards, launch angle, spin */
const BAG=[['Driver',250,11.5,.86],['3 wood',228,13,.9],['Hybrid',208,16,.98],['5 iron',194,17,1.02],['7 iron',180,19,1.05],['8 iron',160,22,1.05],['9 iron',144,25.5,1.05],['Pitching wedge',128,29,1.02],['Gap wedge',108,33,1],['Sand wedge',90,39,.95],['Lob wedge',68,46,.9],['Chip',38,26,.5],['Putter',0,0,0]].map((a,i)=>({i,n:a[0],yd:a[1],a:a[2],spin:a[3]}));
const LIE={green:1,mown:1,tee:1,rough:.9,sand:.74,beach:.74,rock:.85};
function clubs(d,s){/* playable clubs from this lie, and the one a caddie would hand you */
  const f=LIE[s],l=BAG.filter(c=>s=='green'?!c.a:c.a?(s=='tee'||c.i>0)&&!((s=='sand'||s=='beach')&&c.i<5):s=='mown'&&d<25).map(c=>({...c,max:c.a?c.yd*f/YD:d*1.55+1.5}));
  let k;if(s=='green')k=0;else if(d<24&&s!='sand'&&s!='beach')k=l.findIndex(c=>c.n=='Chip');else{k=0;l.forEach((c,i)=>{if(c.a&&c.n!='Chip'&&c.max>=d*1.05)k=i})}
  for(const c of l)if(c.a)c.max=Math.min(c.max,Math.max(d*1.7,14));return[l,k]}
const launch=(p,yaw,sp,c)=>{const a=c.a*Math.PI/180,b=mk(p,{x:Math.sin(yaw)*Math.cos(a)*sp,y:Math.sin(a)*sp,z:-Math.cos(yaw)*Math.cos(a)*sp},c.spin);b.side=c.side||0;b.back=c.back||0;b.fx=Math.sin(yaw);b.fz=-Math.cos(yaw);if(!c.a){b.air=false;b.nf=1}rlLaunch(b,c,sp);return b};
function speedFor(p,yaw,carry,c){
  if(!c.a)return rlOn()?rlPutt(Math.max(carry,.05)):Math.sqrt(2*(real?.072:.085)*G*Math.max(carry,.05));/* judged for a medium green: fast ones run past, slow ones die short */
  const tx=p.x+Math.sin(yaw)*carry,tz=p.z-Math.cos(yaw)*carry,ty=Math.max(ht(tx,tz),0)+TYO;let lo=1,hi=110;
  for(let i=0;i<20;i++){const m=(lo+hi)/2,b=launch(p,yaw,m,c);let r=0;
    for(let k=0;k<3000;k++){const s=Math.hypot(b.vx,b.vy,b.vz),Lf=.0034*b.spin*s*s*AIR,D=.0046*s*AIR,h=Math.hypot(b.vx,b.vz)||1,uy=h/s,uh=-b.vy/s;
      b.vx+=(-D*b.vx+Lf*uh*b.vx/h)*DT;b.vz+=(-D*b.vz+Lf*uh*b.vz/h)*DT;b.vy+=(-G-D*b.vy+Lf*uy)*DT;
      b.x+=b.vx*DT;b.y+=b.vy*DT;b.z+=b.vz*DT;r=Math.hypot(b.x-p.x,b.z-p.z);if(b.vy<0&&b.y<=ty||b.y<-9)break}
    r<carry?lo=m:hi=m}
  return(lo+hi)/2}
/* where to drop after the sea takes one: the last dry spot, brought back toward the fairway */
function dropSpot(rec,prev){
  if(hole.own||hole.par==3)return prev;for(let i=rec.length-1;i>0;i-=4){const r=rec[i];if(ht(r.x,r.z)<2||coast(r.x,r.z)<1)continue;
    let[la,al]=near(r.x,r.z);for(let k=0;k<14;k++){const[x,z]=at(al,la),g=grad(x,z);if(!inCan(x,z)&&coast(x,z)>9&&trapD(x,z)>1&&Math.hypot(...g)<.3&&greenD(x,z)>3&&!trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<4))return{x,y:ht(x,z)+R,z};la*=.82}}
  return prev}
