"use client"
import Commute from "./Commute"
import Phone from "./Phone"
import {useRef,useState,useEffect} from 'react'
import {X,Mail,Route,AlarmClock,Wallet,Plus,CheckCircle2} from 'lucide-react'
const steps=[
 [Route,'Plan your trip','Tell us your route and when you need to reach work.'],
 [AlarmClock,'Pick a departure time','See when to leave and what you could earn.'],
 [Wallet,'Get paid via UPI','Leave in the suggested window. Get paid once Firstlane verifies your trip.']
] as const
const scenes=['flyover','auto','metro','ride','mist','curve','glass','mirror','terracotta','cab']
const questions=[
 ['Can I earn rewards yet?','Firstlane is still a prototype. Join the Bengaluru waitlist for launch updates.'],
 ['Who can join the waitlist?','Anyone who commutes in Bengaluru. We’re starting with trips to work.'],
 ['Can I take a cab or an auto?','We’re still deciding which routes and types of rides will qualify.'],
 ['Do I have to leave early every day?','You pick the mornings that work for you. Each eligible trip earns a reward.'],
 ['How much will I earn?','You’ll see the offer before you leave. The ₹40 shown here is an example.'],
 ['How will you check my trip?','The prototype uses your location to check when you reach work.'],
 ['Is Firstlane free?','Yes. We plan to fund rewards through brand and transport partners.'],
 ['What do I need to sign up?','Just your email. You can share your commute after you join.']
]
function Logo(){return <a className="logo" href="#top"><img src="/favicon.svg" alt=""/><span><i>First</i>lane</span></a>}
export default function Home(){
 const [scene,choose]=useState('terracotta')
 const [days,adjust]=useState(3)
 useEffect(()=>{
 const selected=new URLSearchParams(location.search).get('hero')
 if(selected&&scenes.includes(selected))choose(selected)
 },[])
 const input=useRef<HTMLInputElement>(null)
 const [status,set]=useState('idle')
 const dialog=useRef<HTMLDialogElement>(null)
 const [menu,toggle]=useState(false)
 const [token,saveToken]=useState('')
 const seen=useRef(false)
 function openWaitlist(manual:boolean){
 if(!dialog.current||dialog.current.open)return
 seen.current=true
 try{sessionStorage.setItem('firstlane-seen','1')}catch{}
 toggle(false);dialog.current.showModal()
 if(manual)input.current?.focus()
 }
 function focus(){openWaitlist(true)}
 useEffect(()=>{
 try{if(sessionStorage.getItem('firstlane-seen')||localStorage.getItem('firstlane-joined'))return}catch{}
 const timer=setTimeout(()=>{
 if(!seen.current&&!document.hidden&&!document.querySelector('header.open')&&!document.activeElement?.matches('input,select,textarea'))openWaitlist(false)
 },8000)
 return ()=>clearTimeout(timer)
 },[])
 useEffect(()=>{
 const doc=document.documentElement
 function update(){
 const y=window.scrollY
 const h=document.querySelector<HTMLElement>('.frame')!.offsetHeight
 const t=Math.min(1,Math.max(0,y/(h*.82)))
 doc.classList.toggle("story",t>.51)
 doc.style.setProperty('--travel',String(t))
 doc.style.setProperty('--phase',String(Math.min(1,Math.max(0,(t-.27)*2.5))))
 doc.style.setProperty('--progress',String(y/Math.max(1,doc.scrollHeight-innerHeight)))
 doc.classList.toggle('past',y>h*1.28)
 }
 update()
 window.addEventListener('scroll',update,{passive:true})
 window.addEventListener('resize',update)
 return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
 },[])
 return <main id="top">
 <header className={menu?'open':''} onKeyDown={e=>{if(e.key==='Escape')toggle(false)}}>
 <div className="track"/><div onClick={()=>toggle(false)}><Logo/></div>
 <nav id="nav" onClick={()=>toggle(false)}><a href="#how">How it works</a><a href="#rewards">Rewards</a><a href="#app">The app</a><a href="#faq">FAQs</a></nav>
 <button className="join" onClick={focus}>Join waitlist</button>
 <button className="menu" aria-controls="nav" aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?'Close':'Menu'}</button>
 </header>
 <section className="hero">
 <div className="frame"><div key={scene} className={"photo "+scene} style={{backgroundImage:"url(/"+scene+".webp)"}}/><div className="shade"/>
 <div className="first"><div><h1>Leave early.<br/>Get paid.</h1></div>
 <a className="scroll" href="#story">Scroll</a></div>
 <div className="second"><h2>Office by nine?</h2>
 <p>Firstlane suggests a quieter time to leave and pays you via UPI for eligible trips.</p></div>
 </div><div id="story"/></section>
 <section id="how"><h2>How it works</h2>
 <div className="steps">{steps.map(([,title,copy],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
 <section className="morning" id="commute">
 <img loading="lazy" src="/bengaluru-morning.webp" alt="A green and yellow auto approaching morning traffic on a tree-lined Bengaluru road"/>
 <div><h2>HSR Layout<br/>to Bellandur.</h2></div>
 <ol>
 <li><time>7:45 AM</time><p>Imagine a ₹40 offer for leaving before 8:30.</p></li>
 <li><time>8:15 AM</time><p>You head out on your usual route.</p></li>
 <li><time>8:50 AM</time><p>You reach work. Firstlane verifies the trip and sends ₹40.</p></li>
 </ol></section>
 <section id="rewards"><div><h2>What could<br/>you earn?</h2>
 <p>How many mornings a week could you leave early?</p></div>
 <div className="estimate"><output htmlFor="days" aria-live="polite">₹{days*160}</output>
 <p>{days*4} qualifying trips × ₹40 per trip</p>
 <label htmlFor="days">Mornings per week <b>{days}</b></label>
 <input id="days" type="range" min="1" max="5" step="1" value={days} onChange={e=>adjust(Number(e.target.value))}/>
 <div className="ends"><span>1 day</span><span>5 days</span></div>
 <small>This four-week estimate uses a sample reward. Actual offers may vary.</small></div></section>
 <section id="app"><div className="rings" aria-hidden="true"><i/><i/></div>
 <h2>Inside <br/>Firstlane.</h2><Phone/>
 <div className="try"><p>Tap Rewards to see what four early trips could earn you.</p><a href="https://neekrya.vercel.app/firstlane/index.html" target="_blank" rel="noopener">Try the prototype</a></div></section>
 <section className="city" id="bengaluru"><img loading="lazy" src="/cab-passenger.webp" alt="A commuter looking out of a cab window in Bengaluru"/><div><h2>One less ride<br/>at rush hour.</h2>
 <p>When you take a cab before the rush, that’s one fewer car in the queue.</p></div></section>
 <section id="faq"><h2>FAQs</h2><div>{questions.map(([q,a])=><details key={q}><summary>{q}<Plus size={21}/></summary><p>{a}</p></details>)}</div></section>
 <footer>
 <img className="footer-view" loading="lazy" src="/mist.webp" alt="A lone rider on a tree-lined Bengaluru road in the early morning"/>
 <div className="footgrid">
 <div className="invitation"><h2>Commute in Bengaluru?</h2><p>We’ll email you when Firstlane opens in Bengaluru.</p><button className="join" onClick={focus}>Join waitlist</button></div>
 <div className="footlinks"><h3>Explore</h3><a href="#how">How it works</a><a href="#commute">Sample commute</a><a href="#rewards">Reward calculator</a></div>
 <div className="footlinks"><h3>Firstlane</h3><a href="#app">The app</a><a href="https://neekrya.vercel.app/firstlane/index.html" target="_blank" rel="noopener">Try the prototype</a><a href="#faq">FAQs</a></div>
 </div>
 <Logo/>
 <div className="footline"><span>© 2026 Firstlane</span><span>Bengaluru, India</span><a href="#top">Back to top</a></div>
 </footer>
 <dialog ref={dialog} aria-labelledby="title" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
 <div className="panel"><button className="close" aria-label="Close waitlist" onClick={()=>dialog.current?.close()}><X/></button>
 <h2 id="title">{status==='done'?'You’re on the list.':'Join the waitlist.'}</h2>
 {status!=='done'&&<p>We’ll email you when early access opens in Bengaluru.</p>}
  <div id="signup" aria-live="polite">{status==='done'?<Commute token={token} close={()=>dialog.current?.close()}/>:<>
 <form onSubmit={async e=>{e.preventDefault();if(status==='saving')return;set('saving');try{
 const res=await fetch('/api/waitlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:input.current?.value})})
 if(!res.ok){set(res.status===400?'invalid':'error');return}
 const result=await res.json()
 if(!result.ok||!result.token)throw Error()
 saveToken(result.token);set('done')
 try{localStorage.setItem('firstlane-joined','1')}catch{}
 }catch{set('error')}}}>
 <Mail size={20}/><input type="email" ref={input} autoComplete="email" aria-label="Email address" required maxLength={254} placeholder="Enter your email" readOnly={status==='saving'}/><button disabled={status==='saving'}>{status==='saving'?'Joining…':'Join the waitlist'}</button>
 </form>
 {status==='error'||status==='invalid'?<small role="alert">{status==='invalid'?'Enter a valid email address.':'Couldn’t save your email. Please try again.'}</small>:null}</>}</div>
</div></dialog></main>
}
