/* Five seconds of film between the holes of a trip match, and one to open every round. Cut from the real Strand footage. */
/* who is in it, so his film comes up when he is in the match, and the ones that stay in the can when Duke is playing */
const TFL={kane:['Kane'],gord:['Gord'],cart:['Wix'],pga:['Wix'],rules:[],apples:[],shoey:['Kerns'],nico:[],sandal:[],prov:[],time:[],dudes:[],rams:[],bye:['Kerns']},TFno=['kane','rules','apples','shoey','nico','dudes','best'];
let tfPf9=null,tfSeen=memJ('strand-tfl')||[];
const tfKid=C=>{const m=C&&C.m&&C.m.find(q=>q.me);return!m||[...m.a,...m.b].includes('Duke')},tfU=k=>M('t_'+k+(wideF()?'w':'')+'.mp4');
function tfPick(C,h){const kid=tfKid(C);if(h==0){const k=C.f;return kid&&TFno.includes(k)?'pga':k}const m=C.m.find(q=>q.me),men=[...m.a,...m.b],ok=Object.keys(TFL).filter(k=>!(kid&&TFno.includes(k)));let l=ok.filter(k=>!tfSeen.includes(k));if(!l.length){tfSeen=tfSeen.slice(-3);l=ok.filter(k=>!tfSeen.includes(k))}const his=l.filter(k=>TFL[k].some(n=>men.includes(n)));return pickQ(his.length?his:l)}
/* the next one is fetched while he plays, so it starts the moment he walks off the green */
function tfPre(k){if(!films||calm||window.LVON||!k)return;const u=tfU(k);if(tfPf9&&tfPf9.u==u)return;if(tfPf9&&tfPf9.b)URL.revokeObjectURL(tfPf9.b);const q=tfPf9={k,u};fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(tfPf9==q)q.b=URL.createObjectURL(b.type?b:new Blob([b],{type:'video/mp4'}))}).catch(()=>{if(tfPf9==q)tfPf9=null})}
function tfShow(k){const F=$('film'),v=$('fv'),S=$('slate'),u=tfU(k);skipFilm=null;F.classList.remove('out','fly');F.classList.add('snd');S.classList.remove('snd');S.classList.add('tfl');$('fbg').style.backgroundImage='none';F.hidden=false;v.removeAttribute('poster');cineF=1;if(k in TFL){tfSeen.push(k);mem('strand-tfl',JSON.stringify(tfSeen))}
  return new Promise(ok=>{let gone=0,off=()=>{};const done=()=>{if(gone)return;gone=1;off();v.onended=v.onerror=v.onplaying=null;if(skipFilm==done)skipFilm=null;v.pause();F.classList.add('out');S.classList.remove('tfl');theater();ok()};
    skipFilm=done;v.onended=v.onerror=done;off=flWait(v,done,5000,9000);v.muted=muted;v.src=tfPf9&&tfPf9.u==u&&tfPf9.b?tfPf9.b:u;FPRE='';theater();const p=v.play();if(p)p.catch(()=>{if(gone)return;v.muted=true;const q=v.play();if(q)q.catch(done)})})}
const yfT9=yearFilm;yearFilm=function(i){$('slate').classList.remove('tfl');if(!tpOn()||RM||window.LVON)return yfT9(i);if(!films||calm){$('film').hidden=true;return null}const C=CUP,k=(tfPf9&&tfPf9.h==C.hole&&tfPf9.ri==C.ri&&tfPf9.k)||tfPick(C,C.hole);return tfShow(k)};
/* the round is loaded: go and get the film for the next hole */
const cnF9=cupNext;cupNext=function(...a){if(tpOn()&&CUP.hole<2&&!(RM&&RM.on)){const C=CUP;if(!tfPf9||tfPf9.h!=C.hole+1||tfPf9.ri!=C.ri){tfPre(tfPick(C,C.hole+1));if(tfPf9){tfPf9.h=C.hole+1;tfPf9.ri=C.ri}}}return cnF9(...a)};
/* the last putt of the last round gets a film of its own, then the count */
const fnF9=tpFin;tpFin=function(){const P=tpPlan(),was=tpNow(P);fnF9();if(films&&!calm&&was<P.r.length&&tpNow(P)>=P.r.length){show('tp',false);document.body.classList.remove('ggb');for(const i of['sN','sP','sL'])$(i).textContent='';st='load';show('slate',true);tfShow('final').then(()=>{cineF=0;st='title';show('slate',false);filmOff();tpOpen('done')})}};
/* the round opener comes in while he reads who he is playing */
const uiF9=tpUI;tpUI=function(...a){uiF9(...a);if(tpV!='home')return;const P=tpPlan(),r=P.r[tpNow(P)],m=r&&tpMy(r);if(m){const kid=[...m.a,...m.b].includes('Duke');tfPre(kid&&TFno.includes(r.f)?'pga':r.f);if(tfPf9&&tfPf9.h==null)tfPf9.h=-1}};
/* and the year films start coming in on the card before the tee */
{const a=cupBoard;cupBoard=function(live){a(live);if(!live&&CUP&&!CUP.trip&&!CUP.four&&!CUP.over)filmPre(CUP.hole)};const d=dayCard;dayCard=function(...q){d(...q);if(CUP&&!CUP.trip&&!CUP.four)filmPre(CUP.hole)}}
{const s=document.createElement('style');s.textContent=`body:has(#carry:not([hidden])) #drB{opacity:0!important;pointer-events:none}body:has(#film:not([hidden]):not(.out)) :is(#pop7,#swTo,#tour){visibility:hidden}#slate.tfl :is(h2,#sP,#sL){visibility:hidden}#slate.tfl::after{content:'Tap to skip';position:absolute;top:max(12px,env(safe-area-inset-top));right:12px;font-size:13px;padding:7px 14px;border-radius:18px;background:#081424b3}`;document.head.append(s)}
/* everything is in: a link that opens a ghost can open it now, and nothing after this closes it */
window.ALL9=1;if(st=='title'&&!$('title').hidden&&!SO)home();
