/* ---------- Sound, all synthesised ---------- */
let ac,master,rev,muted=false;
function audio(){
  if(ac){ac.resume();return}
  try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  master=ac.createGain();master.gain.value=.9;const lim=ac.createDynamicsCompressor();window.OUT9=ac.createGain();OUT9.connect(ac.destination);master.connect(lim).connect(OUT9);
  const sr=ac.sampleRate,ir=ac.createBuffer(2,sr*3.6,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.6)}
  rev=ac.createConvolver();rev.buffer=ir;const rg=ac.createGain();rg.gain.value=.5;rev.connect(rg).connect(master);
  const nb=ac.createBuffer(1,sr*6,sr),nd=nb.getChannelData(0);let l=0;for(let i=0;i<nd.length;i++){l=(l+.03*(Math.random()*2-1))/1.03;nd[i]=l*3.2}
  const bed=(f,q,g,rate,dep,pan)=>{const s=ac.createBufferSource();s.buffer=nb;s.loop=true;const b=ac.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=q;const a=ac.createGain();a.gain.value=g;const o=ac.createOscillator(),og=ac.createGain();o.frequency.value=rate;og.gain.value=g*dep;o.connect(og).connect(a.gain);o.start();const p=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();if(p.pan)p.pan.value=pan;s.connect(b).connect(a).connect(p).connect(master);s.start(0,Math.random()*5)};
  bed(320,.4,.5,.085,.75,-.4);bed(700,.5,.34,.061,.85,.3);bed(1500,.8,.10,.13,.7,0);
  const ch=[[38,57,61,64,66],[35,54,57,62,66],[43,55,59,62,66],[33,52,57,59,64]],hz=m=>440*2**((m-69)/12);let n=0;
  const bar=()=>{if(ac.state!='running'||song!='soft'||songV<.05)return;const t=ac.currentTime+.05,c=ch[n++%4];
    for(const m of c){for(const dt of[-5,5]){const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type=m<45?'triangle':'sawtooth';o.frequency.value=hz(m);o.detune.value=dt;f.type='lowpass';f.frequency.setValueAtTime(260,t);f.frequency.linearRampToValueAtTime(820,t+4);f.frequency.linearRampToValueAtTime(260,t+9);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(m<45?.075:.022,t+3);g.gain.linearRampToValueAtTime(0,t+10.5);o.connect(f).connect(g);g.connect(master);g.connect(rev);o.start(t);o.stop(t+10.6)}}
    [0,1.5,2.5,4,5.5,6.5].forEach((b,i)=>{if(i&&Math.random()<.35)return;pluck(hz(c[1+Math.floor(Math.random()*4)]+12),t+b,.075)})};
  bar();setInterval(bar,8000)}
function pluck(f,t,v){for(const[k,a]of[[1,1],[2,.32],[3.01,.1]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+2.6/k);o.connect(g);g.connect(master);g.connect(rev);o.start(t);o.stop(t+2.7)}}
/* gallery applause: a couple of seconds of scattered hand claps */
function clap(v=1){if(!ac||ac.state!='running')return;if(v>=.6)fxPlay('cheer',.75*v);const sr=ac.sampleRate,dur=1.4+v*1.4,n=Math.round(sr*dur),b=ac.createBuffer(1,n,sr),d=b.getChannelData(0),len=Math.round(sr*.016);
  for(let k=0;k<60+v*200;k++){const at=Math.floor(Math.pow(Math.random(),1.5)*(n-len)),a=.25+Math.random()*.6;for(let i=0;i<len;i++)d[at+i]+=(Math.random()*2-1)*a*Math.pow(1-i/len,3)}
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime+.25;s.buffer=b;f.type='bandpass';f.frequency.value=1500;f.Q.value=.7;g.gain.setValueAtTime(.32*v,t);g.gain.linearRampToValueAtTime(0,t+dur);s.connect(f).connect(g);g.connect(master);g.connect(rev);s.start(t)}
function hitS(type,v=1){if(!ac||ac.state!='running')return;const t=ac.currentTime,no=(f,q,g,d)=>{const s=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,4);s.buffer=b;const l=ac.createBiquadFilter();l.type='bandpass';l.frequency.value=f;l.Q.value=q;const a=ac.createGain();a.gain.value=g;s.connect(l).connect(a);a.connect(master);a.connect(rev);s.start(t)},to=(f,g,d,at=0)=>{const o=ac.createOscillator(),a=ac.createGain();o.frequency.setValueAtTime(f,t+at);o.frequency.exponentialRampToValueAtTime(f*.6,t+at+d);a.gain.setValueAtTime(g,t+at);a.gain.exponentialRampToValueAtTime(.0001,t+at+d);o.connect(a);a.connect(master);a.connect(rev);o.start(t+at);o.stop(t+at+d)};
  /* the recorded sound when it has loaded, the synthesised one until then */
  if(type=='swing'&&fxPlay(cl&&cl.i<3?'drive':'iron',.55+.6*v,.97+Math.random()*.06,.03))return;if(type=='putt'&&fxPlay('putt',.5+v*.6,.96+Math.random()*.08))return;if(type=='water'&&fxPlay('splash',1))return;if(type=='cup'&&fxPlay('cup',1,1,.35)){[74,78,81,86].forEach((m,i)=>pluck(440*2**((m-69)/12),t+.6+i*.13,.07));return}
  if(type=='swing'){no(3200,1.2,1.5*v,.07);no(700,.8,.9*v,.12);to(1900,.22*v,.06);to(170,.4*v,.12)}
  if(type=='beat'){to(120,.7,.14);to(100,.5,.16,.22)}
  if(type=='putt'){to(1250,.3,.05);no(1800,2,.4,.04)}
  if(type=='land'){no(240,.8,.9*v,.14);to(95,.4*v,.12)}
  if(type=='wood'){to(210,.6,.09);no(500,2,.8,.08)}if(type=='leaf')no(2600,.6,.5,.25);
  if(type=='pin'){to(2300,.4,.5);to(3410,.2,.4)}
  if(type=='cup'){[0,.07,.13,.18].forEach((a,i)=>to(620-i*60,.38/(i+1),.09,a));[74,78,81,86].forEach((m,i)=>pluck(440*2**((m-69)/12),t+.35+i*.13,.16))}
  if(type=='water'){no(900,.5,1.6,.7);to(320,.3,.35)}}


/* ---------- Recorded sounds ---------- */
const fxB={};let fxOn=0,birdG=null;
function fxLoad(){if(fxOn||!ac)return;fxOn=1;tkLoad('fx').then(d=>{if(!d)return;for(const f of FXS){const p=ac.decodeAudioData(d.slice(f.o,f.o+f.n),b=>{fxB[f.k]=b;if(f.k=='birds'){birdG=ac.createGain();birdG.gain.value=0;birdG.connect(master);const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.06;s.loopEnd=b.duration-.06;s.connect(birdG);s.start(0,Math.random()*9)}},()=>{});if(p&&p.catch)p.catch(()=>{})}})}
/* lead: start this many seconds before the hit in the recording, so the sound lands with the picture */
function fxPlay(k,v=1,rate=1,lead){const b=fxB[k];if(!b||!ac||ac.state!='running')return null;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g);g.connect(master);if(k!='cheer'&&k!='motor'){const w=ac.createGain();w.gain.value=.12;g.connect(w).connect(rev)}const f=FXS.find(x=>x.k==k);s.start(0,lead==null?0:Math.max(0,f.at+.025-lead));s.g=g;return s}
/* a loop that can be bent: the cart motor */
function fxLoop(k){const s=fxPlay(k,0);if(!s)return null;s.loop=true;s.loopStart=.06;s.loopEnd=s.buffer.duration-.06;return s}
const birdsV=v=>{if(birdG)birdG.gain.setTargetAtTime(v,ac.currentTime,1.5)};
