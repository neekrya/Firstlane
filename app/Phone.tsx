import {useState} from 'react'
import {House,Gift,Trophy,UserRound,BatteryFull,Wifi,Signal,Bell,Check,Clock3,MapPin} from 'lucide-react'
function MapView(){return <div className="map">
<svg viewBox="0 0 300 340" aria-hidden="true">
<defs>
<pattern id="blocks" width="59" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(-17)"><path d="M0 0H59V46H0Z M0 22H59 M24 0V22M40 22V46" stroke="#fffdf9" strokeWidth="3" fill="none"/></pattern>
<linearGradient id="fade" x2="0" y2="1"><stop stopColor="#e6eef3"/><stop offset="1" stopColor="#e6eef3" stopOpacity="0"/></linearGradient>
</defs>
<rect width="300" height="340" fill="#eeeae3"/><rect width="300" height="340" fill="url(#blocks)"/>
<path d="M-5 177l48-14 16 46-63 21M172 296l27-32 49 12 6 40-81 16M216 55l90-20v80l-62 15Z" fill="#d5e5ce"/>
<path d="M300 204q-30-17-47 6t-4 24q32 4 13 36t38 26" fill="#bcddea"/>
<g stroke="#fffef9" fill="none" strokeWidth="7"><path d="M-12 137L85 109 130 134 310 81M0 306L65 250 160 220 190 165 305 131M69 0L88 93 121 232 142 345M254 346L186 237 145 101 151 0M0 258L307 171M48 342L153 278 309 232"/></g>
<rect width="300" height="175" fill="url(#fade)"/>
<path d="M83 270L76 247 153 223Q161 221 165 212L187 171Q190 166 197 164L225 155" fill="none" stroke="#fff" strokeWidth="9"/>
<path d="M83 270L76 247 153 223Q161 221 165 212L187 171Q190 166 197 164L225 155" fill="none" stroke="#d754db" strokeWidth="5" strokeLinejoin="round"/>
<circle cx="83" cy="270" r="21" fill="#609cf844"/><circle cx="83" cy="270" r="8" fill="#3f8fff" stroke="white" strokeWidth="3"/>
<g fontSize="9" fill="#787570" fontWeight="700"><text x="27" y="188">HSR Layout</text><text x="193" y="250">Bellandur</text></g>
</svg><MapPin className="pin" fill="#17151a" color="white"/>
<div className="greet">Good morning,<strong>Rohit 👋</strong><span>Leave by 8:30 AM</span></div><Bell className="bell"/>
</div>}
const tabs=['Home','Rewards','Ranks','Profile']
export default function Phone(){
 const [active,change]=useState(0)
 return <div className="preview" aria-label="Interactive Firstlane sample">
 <div className="phone"><div className="screen">
 <div className="status">8:15<i/><Signal/><Wifi/><BatteryFull/></div>
 {active===0?<><MapView/><div className="sheet"><div className="grab"/>
 <label>Today’s reward</label>
 <div className="cash"><strong>₹40</strong><span><Check/> Earned</span><small>For leaving before 8:30 AM</small><small><Clock3/>34 min saved</small></div>
 <div className="stats">{[['2.7','Hrs saved'],['₹160','Rewards'],['12','Trips']].map(([n,t])=><div key={t}><b>{n}</b><label>{t}</label></div>)}</div>
 <label>Next milestone</label><b>₹200</b><small>3 more early trips to unlock</small><div className="meter"/></div></>:<div className="other">
 <h3>{tabs[active]}</h3>
 <strong>{['','₹160','#2','Rohit 👋'][active]}</strong>
 <p>{['','Total UPI rewards','This week in Bengaluru','Your usual commute'][active]}</p>
 {[[],[['Today','+ ₹40'],['Yesterday','+ ₹40'],['Monday','+ ₹40'],['Friday','+ ₹40']],[['1. Ananya','5 trips'],['2. Rohit','4 trips'],['3. Vikram','3 trips']],[['From','HSR Layout'],['To','Bellandur'],['Arrive by','9:00 AM']]][active].map(([k,v])=><div key={k}>{k}<b>{v}</b></div>)}</div>}
 <div className="tabs">{[House,Gift,Trophy,UserRound].map((Icon,i)=><button key={i} onClick={()=>change(i)} aria-pressed={i===active}><Icon/>{tabs[i]}</button>)}</div>
 </div></div><div className="caption">Interactive preview · Sample data</div></div>
}
