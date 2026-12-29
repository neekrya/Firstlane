import {useState} from 'react'
export default function Commute({token,close}:{token:string,close:()=>void}){
 const [state,set]=useState('ready')
 if(state==='saved')return <><p>Thanks for sharing your commute.</p><button className="join" onClick={close}>Done</button></>
 return <form className="survey" onSubmit={async e=>{
 e.preventDefault()
 const answers=Object.fromEntries(new FormData(e.currentTarget))
 if(!Object.values(answers).some(v=>String(v).trim()))return close()
 set('saving')
 try{
 const res=await fetch('/api/waitlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...answers,token})})
 if(!res.ok||!(await res.json()).ok)throw Error()
 set('saved')
 }catch{set('error')}
 }}>
 <p>Help us choose our first routes. All questions are optional.</p>
 <fieldset><legend>Where do you travel for work?</legend>
 <div><input name="origin" aria-label="From neighbourhood" placeholder="From area" maxLength={80}/><input name="destination" aria-label="To neighbourhood" placeholder="To area" maxLength={80}/></div></fieldset>
 <label>When do you usually leave?<input type="time" name="departure"/></label>
 <label>How do you get to work?<select name="mode"><option value="">Choose a travel mode</option>{['Auto','Cab','Car','Two-wheeler','Metro','Bus','Carpool','Walk or cycle','Other'].map(v=><option key={v}>{v}</option>)}</select></label>
 {state==='error'&&<small role="alert">Your spot is saved. Please try saving your answers again.</small>}
 <div><button disabled={state==='saving'}>{state==='saving'?'Saving…':'Save answers'}</button><button className="skip" type="button" onClick={close}>Skip</button></div>
 </form>
}
