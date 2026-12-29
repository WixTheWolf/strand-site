// Reads the scoreboard once a day so the free database never goes to sleep
module.exports=async(q,s)=>{const r=await fetch('https://mjbwumgrxlaeooffewzn.supabase.co/rest/v1/rpc/strand_board',{method:'POST',headers:{apikey:'sb_publishable_ldBU_oyzHU2cf0gTgOb2Hw_s5QmmOt1','Content-Type':'application/json'},body:'{}'});s.status(r.ok?200:502).send(r.ok?'ok':'scoreboard did not answer')};
