import {useEffect,useRef,useState} from 'react'
import {Play,Pause,Plus,X,Copy,Wifi,Search,Mic,Check,RotateCcw,Menu,Option,CornerDownLeft,MessageCircle,MessagesSquare,Terminal} from 'lucide-react'

// Huddle is open source and installs from its GitHub repo: "Install" goes to the Install section of this page, which
// has the sentence to tell an agent and the one command. There is no packaged app to download yet; when a release
// with the .dmg exists, a Download button can point at https://github.com/Dave-56/huddle/releases/latest
const INSTALL='#install'
const REPO='https://github.com/Dave-56/huddle'
const SAY='Install Huddle from github.com/Dave-56/huddle and get it working.'
const COMMAND='curl -fsSL https://raw.githubusercontent.com/Dave-56/huddle/main/install.sh | sh'
// Waitlist signups go straight from the browser to a Loops form (no server code).
// Set VITE_LOOPS_FORM_ID in .env.local and in the Vercel project settings.
const LOOPS_FORM_ID=(import.meta.env.VITE_LOOPS_FORM_ID as string|undefined)?.trim()||''

function Mark({size=34}:{size?:number}){
 return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 36 36" fill="none"><g stroke="currentColor" strokeWidth="5.1" strokeLinecap="round" transform="skewX(-8) translate(2.5 0)"><path d="M4 16v6m7-12v16m7-22v28m7-22v16m7-12v6"/></g></svg>
}
function Brand(){return <a href="#top" className="brand" aria-label="Huddle home"><Mark/>Huddle</a>}
function Agent({kind}:{kind:string}){
 // Neutral glyphs on purpose: no third-party logos.
 return <span aria-hidden="true" className={'icon '+kind}>{kind==='gpt'?<MessageCircle strokeWidth={2.2}/>:kind==='code'?<Terminal strokeWidth={2.2}/>:<MessagesSquare strokeWidth={2.2}/>}</span>
}
function Wave(){return <span className="wave" aria-hidden="true">{[5,9,16,11,22,29,15,8,17,10,6,9,17,23,13,7,15,11,6,4].map((v,i)=><i key={i} style={{height:v,animationDelay:-i*.132+'s'}}/>)}</span>}
const scripts=[
 {tab:"Review a draft",prompt:"Ask my Launch Plan chat in ChatGPT to check Claude’s launch email.",sourceName:"Email Drafts",targetName:"Launch Plan",from:"Claude",icon:"claude",job:"Launch email",to:"ChatGPT",other:"gpt",working:"Checking dates and links",answer:"The link works. The subject says Friday, but the email says Thursday. Which day is right?",options:["Thursday","Friday"],result:"Claude updated the email in your Email Drafts chat."},
 {tab:"Check on a build",prompt:"Ask my Checkout session in Claude Code how the tests went.",sourceName:"Checkout",targetName:"",from:"Claude Code",icon:"code",job:"Checkout tests",to:"Huddle",other:"hud",working:"Getting your results",answer:"Eight tests passed. Guest checkout failed on mobile. Want Claude Code to investigate?",options:["Investigate","Leave it"],result:"Claude Code is looking into the mobile failure."},
 {tab:"Pass on an idea",prompt:"Send my Podcast Notes from ChatGPT to my Episode 4 chat in Claude.",sourceName:"Podcast Notes",targetName:"Episode 4",from:"ChatGPT",icon:"gpt",job:"Episode outline",to:"Claude",other:"claude",working:"Drafting an introduction",answer:"Claude has two opening ideas. Do you want to start with a listener question or a story?",options:["Question","Story"],result:"Claude added the opening to your podcast draft."}
]
function Demo({run}:{run:number}){
 const [idx,select]=useState(0),[time,setTime]=useState(0),[running,setRun]=useState(false),[answer,setAnswer]=useState('')
 const stage=useRef<HTMLDivElement>(null)
 const s=scripts[idx], waiting=time===100
 function start(){setAnswer('');setTime(1);setRun(true)}
 useEffect(()=>{if(run){stage.current?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});start()}},[run])
 useEffect(()=>{if(!running)return;let id=window.setInterval(()=>setTime(prev=>Math.min(prev+1,100)),85);return()=>clearInterval(id)},[running])
 useEffect(()=>{if(waiting)setRun(false)},[waiting])
 function toggle(){if(waiting || time===0)start();else setRun(!running)}
 const control=waiting?"Replay demo":running?"Pause demo":time?"Resume demo":"Play demo"
 return <section aria-label="Interactive demo" className="demo wrap" id="demo" ref={stage}>
  <div className={'scene'+(running?' running':'')}>
  <div className="menubar" aria-hidden="true"><div><strong>Finder</strong><span>File</span><span>Edit</span><span>View</span><span>Go</span><span>Window</span><span>Help</span></div><div><Mark size={19}/><span className="battery"/><Wifi size={16} strokeWidth={2.5}/><Search size={15} strokeWidth={2.5}/><span className="controlcenter"><i/><i/></span><span>Mon 9:41 AM</span></div></div>
  <div className="panel">
  <div className="panelHead"><div><Mark size={24}/>Huddle</div><span className="shortcut"><Option size={13}/> Option</span></div>
  <div className="spoken" key={idx}><Wave/><div>“{s.prompt}”</div></div>
  <div className="updates" aria-live="polite">
  {waiting ? <div className="answer"><span>{answer?(idx===1&&answer==='Leave it'?'I left the test results in your checkout session.':s.result):s.answer}</span>
  {answer?<small><Check size={15}/> {answer} selected</small>:<div className="choices">{s.options.map((a,i)=><button key={a} onClick={()=>setAnswer(a)}><b>{i+1}</b>{a}</button>)}</div>}</div> :
  <>{[s.from,s.to].map((a,i)=><div className="status" key={a}>{i===1&&s.other==='hud'?<span className="icon"><Mark size={22}/></span>:<Agent kind={i===0?s.icon:s.other}/>}<div><strong>{a}{(i?s.targetName:s.sourceName) && <span> · {i?s.targetName:s.sourceName}</span>}</strong><small>{!i?s.job:time>0&&time<42?'Waiting for '+s.from:s.working}</small></div><span className="state">{i===0&&(time===0||time>41)?<Check size={17} strokeWidth={2.5}/>:i===1&&time>0&&time<42?<i/>:<span className="dots">•••</span>}</span></div>)}</>}
  </div></div>
  <button className="player" aria-label={control} onClick={toggle}>{waiting?<RotateCcw size={14}/>:running?<Pause size={14} fill="currentColor"/>:<Play size={14} fill="currentColor"/>}<span>{control}</span><span className="track"><i style={{width:time+'%'}}/></span></button>
  </div>
  <div className="examples" role="group" aria-label="Choose an example">{scripts.map((x,i)=><button key={x.tab} aria-pressed={idx===i} onClick={()=>{select(i);start()}}>{x.tab}</button>)}</div>
 </section>
}
const faq=[
 ["What is Huddle?","Huddle is a voice-controlled app for your Mac. It lives in the menu bar and helps you pass questions, drafts, and decisions between the AI agents you already use."],
 ["Which AI agents can I use?","Huddle connects to Claude Code sessions on your Mac and to ChatGPT and Claude chats in your browser. You keep using your own accounts."],
 ["How do I talk to Huddle?","Hold the Option (⌥) key, say what you need, then release it. Try “Ask my Checkout session in Claude Code how the tests went.” Huddle finds the session and brings the answer back."],
 ["Where do my messages go?","Huddle stores messages on your Mac. Claude interprets your spoken request, and Huddle passes the request and relevant context to the agents involved. Each provider’s own data policies apply."],
 ["Can I use Huddle on my phone?","Huddle currently runs on one Mac for one person. Phone access is an idea we’re exploring."]]
// One line to copy: click anywhere on it. The tick shows for a moment.
function CopyLine({label,text}:{label:string,text:string}){
 const [done,set]=useState(false)
 const copy=()=>{navigator.clipboard?.writeText(text).then(()=>{set(true);setTimeout(()=>set(false),1600)}).catch(()=>{})}
 return <div className="copy"><small>{label}</small><button type="button" onClick={copy} title="Copy" aria-label={'Copy: '+text}><code>{text}</code>{done?<Check size={17}/>:<Copy size={17}/>}</button></div>
}
function SignUp({compact=false}:{compact?:boolean}){
 const [state,change]=useState('idle')
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault()
  const data=new FormData(e.currentTarget)
  const email=String(data.get('email')||'').trim().toLowerCase()
  if(email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@.]+$/u.test(email)){change('invalid');return}
  if(data.get('company')){change('done');return} // honeypot: bots fill this hidden field
  if(!LOOPS_FORM_ID){change('error');return}
  change('pending')
  try{const r=await fetch('https://app.loops.so/api/newsletter-form/'+LOOPS_FORM_ID,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({email,source:'Website waitlist',userGroup:'Waitlist'})})
  const j=await r.json().catch(()=>null) as {success?:boolean}|null
  change(r.ok&&j?.success?'done':r.status===429?'busy':'error')}catch{change('error')}
 }
 return <div className={compact?'signup compact':'signup'}>{state==='done'?<div className="success" role="status"><div><Check/></div><h2>You’re on the list.</h2><p>Huddle updates will come by email.</p></div>:<>
 <Mark size={42}/><h2>Get updates</h2><p>New versions, by email.</p>
 <form onSubmit={submit}><input autoFocus={compact} name="email" aria-label="Email address" autoComplete="email" required type="email" maxLength={254} placeholder="Your email address"/><input aria-hidden="true" name="company" tabIndex={-1} autoComplete="off" className="honey"/><button type="submit" className="pill dark" disabled={state==='pending'}>{state==='pending'?'Sending…':'Get updates'}</button></form>
 {(state==='invalid'||state==='error'||state==='busy')&&<p className="error" role="alert">{state==='invalid'?'Please check your email address.':state==='busy'?'Too many tries just now. Please wait a minute and try again.':'We couldn’t save your email. Please try again.'}</p>}
 <p className="fine">We’ll only email you about Huddle. <a href="/privacy.html">Privacy</a></p></>}</div>
}
export default function Home(){
 const [run,setRun]=useState(0),[open,menu]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 const join=()=>{menu(false);dialog.current?.showModal()}
 return <main id="top">
 <header className="wrap"><Brand/><nav className={open?'visible':''} onClick={()=>menu(false)}><a href="#features">How it works</a><a href="#demo">Examples</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></nav>
 <div className="navAct"><a className="pill dark" href={INSTALL}>Install</a><button className="mobile" aria-label="Menu" aria-expanded={open} onClick={()=>menu(!open)}>{open?<X/>:<Menu/>}</button></div></header>
 <section className="hero">
 <h1>Let your AI agents<br/>talk to each other.</h1>
 <p>Use your voice to hand off work between ChatGPT,<br className="wide"/> Claude, and Claude Code, right from your Mac.</p>
 <div className="actions"><a className="pill dark" href={INSTALL}>Install</a><button className="pill light" onClick={()=>setRun(n=>n+1)}><Play size={15} fill="currentColor"/>Play demo</button></div>
 <p className="oss">Open source (MIT) · <a href={REPO}>View on GitHub</a></p>
 </section>
 <Demo run={run}/>
 <section className="features wrap" id="features"><h2>Just say the word.</h2>
 <div className="cards">
 <article><h3>Start with your voice</h3><p>Hold Option and tell Huddle which chat you need. You can stay right where you are.</p><div className="art keyart" aria-hidden="true"><div className="key"><Option size={27}/>option</div><div className="record"><Mic size={20}/><Wave/></div></div></article>
 <article><h3>Get a second opinion</h3><p>Ask one agent to check another’s work. Huddle returns the feedback to the original chat.</p><div className="art links" aria-hidden="true"><span><Agent kind="claude"/></span><div className="trail">∙ ∙ ∙</div><span><Agent kind="gpt"/></span></div></article>
 <article><h3>Know when to step in</h3><p>See who needs you in your menu bar. When there’s a decision, pick an answer and let work continue.</p><div className="art decide" aria-hidden="true"><div><span><Mark size={19}/> Needs you</span><strong>Which draft should I use?</strong><small><b>1</b> Shorter version <CornerDownLeft size={14}/></small><small><b>2</b> Original version</small></div></div></article>
 </div></section>
 <section id="pricing" className="wrap pricing"><h2>Pricing</h2><p>The only difference between plans is voice minutes.</p>
 <div className="plans">
 <div className="plan"><h3>Free</h3><div className="price">$0</div><p className="mins">20 minutes of voice a month</p><p>Huddle’s voice works out of the box. No card, no sign-up.</p><a className="pill light" href={INSTALL}>Install</a></div>
 <div className="plan pick"><h3>Plus</h3><div className="price">$12<small>a month</small></div><p className="mins">120 minutes of voice a month</p><p>Start free, upgrade in the app.</p><a className="pill dark" href={INSTALL}>Install</a></div>
 <div className="plan"><h3>Your own key</h3><div className="price">$0</div><p className="mins">No limit from Huddle</p><p>Use your own Google Gemini key and pay Google directly. Huddle is open source (MIT).</p><a className="pill light" href="https://github.com/Dave-56/huddle">View on GitHub</a></div>
 </div>
 <p className="note">Every plan: every feature. Huddle’s brain uses your own Claude sign-in.</p></section>
 <section id="install" className="wrap install"><h2>Install</h2><p>Huddle is open source. Ask your agent to install it, or run one command.</p>
 <div className="copies"><CopyLine label="Tell Claude Code, Codex or Grok" text={SAY}/><CopyLine label="Or run this in Terminal" text={COMMAND}/></div>
 <p className="note">Needs a Mac, Node 22 or newer, and Claude Code signed in. <a href={REPO+'#install'}>Every step on GitHub</a></p></section>
 <section id="faq" className="wrap faq"><h2>Questions?</h2><div>{faq.map(([q,a])=><details key={q}><summary>{q}<Plus size={20}/></summary><p>{a}</p></details>)}</div></section>
 <section id="waitlist" className="wrap final"><SignUp/></section>
 <footer className="wrap"><Brand/><span>© 2026 Huddle</span><a href="/privacy.html">Privacy</a></footer>
 <p className="legal wrap">Huddle is made by <a href="https://uselayer.sh">Layer</a>, an independent studio. It is not affiliated with or endorsed by OpenAI, Anthropic or Apple. ChatGPT, Claude, Claude Code and Mac are trademarks of their owners.</p>
 <dialog ref={dialog} aria-label="Get Huddle updates" onClick={(e)=>{if(e.target===dialog.current)dialog.current?.close()}}><div><button aria-label="Close" className="close" onClick={()=>dialog.current?.close()}><X size={20}/></button><SignUp compact/></div></dialog>
 </main>
}
