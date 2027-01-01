/* Two films. The intro, a minute long with a narrator, opens the game while everything loads behind it. NINE YEARS, the whole history, plays from Champions and the Clubhouse.
   The page itself starts it (index.html, N9), so it is up before any of this has arrived. Here: the buttons, the setting, and no game sound under it. */
if(window.N9){
 const t9N=thNow;thNow=function(){return N9.on()?1:t9N()};
 const bk9=(id,t)=>{const b=document.createElement('button');b.id=id;b.type='button';b.className='q';b.hidden=true;b.textContent=t;$('mor').querySelector('.row').append(b);return b};
 const opT=()=>`Opening film: ${mem('strand-open')==='0'?'off':'on'}`,o9=bk9('n9O',opT());o9.onclick=()=>{mem('strand-open',mem('strand-open')==='0'?'1':'0');o9.textContent=opT()};
 const all9=()=>{snd();tvOff();N9.play('close')};bk9('n9P','Nine years, the film').onclick=all9;bk9('n9I','The intro').onclick=()=>{snd();tvOff();N9.play('open')};
 $('wR').onclick=$('cR').onclick=all9;$('wR').textContent='Watch the whole story';
 /* the music picks up again the moment the film lets go */
 N9.off=()=>{theater();musLevel()}}
