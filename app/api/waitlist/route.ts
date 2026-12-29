const base=process.env.SUPABASE_URL+"/rest/v1/rpc/firstlane_"
const apikey=process.env.SUPABASE_PUBLISHABLE_KEY??""
async function rpc(fn:string,params:object){
 const r=await fetch(base+fn,{method:'POST',headers:{apikey,'content-type':'application/json'},body:JSON.stringify(params),signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error('Database unavailable')
 return r.json()
}
export async function POST(req:Request){
 const invalid=()=>Response.json({ok:false},{status:400})
 if(!req.headers.get('content-type')?.startsWith('application/json')||Number(req.headers.get('content-length'))>2048)return invalid()
 const data=await req.json().catch(()=>null) as Record<string,unknown>|null
 if(!data||typeof data!=='object')return invalid()
 try{
 if('token' in data){
  const {token,origin,destination,departure,mode}=data
  if(typeof token!=='string'||token.length!==36||![origin,destination,departure,mode].every(v=>typeof v==='string'&&v.length<=80))return invalid()
  const ok=await rpc('survey',{ticket_id:token,area_from:origin,area_to:destination,leave_at:departure,transport:mode})
  return Response.json({ok})
 }
 const email=typeof data.email==='string'?data.email.trim().toLowerCase():''
 if(email.length>254||!/^[^@\s]+@[^@\s.]+(?:\.[^@\s.]+)+$/.test(email))return invalid()
 const token=await rpc('join',{address:email})
 if(typeof token!=='string'||token.length!==36)throw Error('Invalid response')
 if(process.env.RESEND_API_KEY && process.env.FIRSTLANE_FROM){
 const key=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(email))
 try{
 const mail=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'firstlane-'+Buffer.from(key).toString('hex')},body:JSON.stringify({from:process.env.FIRSTLANE_FROM,to:[email],subject:'You’re on the Firstlane waitlist',text:'Thanks for joining the Firstlane waitlist. We’ll email you when early access opens in Bengaluru.\n\nFirstlane'}),signal:AbortSignal.timeout(5000)})
 if(!mail.ok)console.error('Confirmation unavailable',mail.status)
 }catch{console.error('Confirmation unavailable')}
 }
 return Response.json({ok:true,token},{headers:{'Cache-Control':'no-store'}})
 }catch{return Response.json({ok:false},{status:503})}
}
