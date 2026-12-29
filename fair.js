/* Live rooms: one difficulty, and it is the host's. Everybody's phone obeys it, whatever its own menu says */
const fairN=v=>TEMPO[v]?v:0,roomDf=()=>{const H=hostL();return fairN(!H||H.id==LV.me?numL(LV.df):numL(H.raw&&H.raw.df))};
/* any live game: the holes, and Speed Golf, which runs on the race engine */
function liveT(){return !!(LV.net&&(window.LVON||raceLive||mode=='fun'&&FUN&&FUN.live))}
{const s=document.createElement('style');s.textContent=`
body:has(#lvE:not([hidden])) :is(#say,#pin,#sg7,#cd7,#tuB,#tip,#lvT,#fl7t,#pop7,#carry,#cel,#np){opacity:0!important;pointer-events:none}
/* you can always see the golf through the words. Panels you have to read and tap stay a little more solid */
#say,#cel,#np,#recD,#tour b,#lvT li,#cash li{background:#08142494;text-shadow:0 1px 3px #000,0 0 6px #000a}
#bet,#hk4,#plan,#ivw,#hr7,#spin,#lvE{background:#081424b3;text-shadow:0 1px 3px #000}
#lvB,#vcB:not([aria-pressed=true]),#sg7:not([aria-pressed=true]),#menuB,#club,#grB,#rdB,#puB:not([aria-pressed=true]),#drB,#rgC,#tuB{background:#0814249e;text-shadow:0 1px 3px #000}
#pin{background:#d92b0fb8;text-shadow:0 1px 2px #0009}#cd7,#cgh{text-shadow:0 1px 3px #000}#cd7{background:#7a35d6b8}#cgh{background:#d92a0eb8}
#vcB[aria-pressed=true]{background:#1fd6b4c4!important}
#lvE .q{background:#0814247a}#lvD{width:100%;margin-top:10px;line-height:1.25;min-height:56px}#lvD small{display:block;font-weight:500;font-size:13px;opacity:.9}#lvD:disabled{opacity:1;box-shadow:none;background:#0d2136}`;document.head.append(s);
 const b=document.createElement('button');b.id='lvD';b.className='q';$('vcR').after(b);b.onclick=()=>{if(!amHost()||fairOn())return;LV.df=(roomDf()+1)%TEMPO.length;pushL();tellL();uiL()}}
const fairOn=()=>LV.g&&!LV.g.over&&(LV.ph=='golf'||LV.ph=='race');
function fairUI(){const v=roomDf(),h=amHost(),b=$('lvD'),t=document.createElement('small');b.disabled=!h||!!fairOn();t.textContent=h?fairOn()?'Same for everyone. You can change it between games.':'Same strike timer on every phone. Tap to change it.':'The host sets it. Same strike timer on every phone.';b.replaceChildren('Difficulty for everyone: '+TEMPO[v][0],t)}
const uiFR=uiL2;uiL2=function(){uiFR();if(LV.net&&LV.j>0)fairUI();fairM()};
/* the menu says so too */
function fairM(){const b=$('mTm'),on=liveT(),t=on?`Strike timer: ${TEMPO[roomDf()][0]}, same for everyone`:'Strike timer: '+TEMPO[tempo][0];if(b.textContent!=t)b.textContent=t;b.disabled=on}
const jnFR=joinL;joinL=function(c,make){LV.df=tempo;return jnFR(c,make)};const lvFR=leaveL;leaveL=function(q){lvFR(q);fairM()};
