import { principles } from '../data/siteContent'
import Reveal from '../components/Reveal'
export default function Thinking() {
 return <main className="page-shell"><section className="page-hero"><span className="eyebrow">NOTES FROM THE PROCESS / 03</span><h1>THINKING IS<br/><em>PART OF THE WORK.</em></h1><p className="page-lead">This is where I document how I approach problems, evaluate ideas and learn the craft of building products. Not a collection of buzzwords — a record of the thinking.</p></section>
 <section className="principles">{principles.map((p,i)=><Reveal key={p.number} delay={i*.08}><article className="principle"><span>{p.number}</span><div><h2>{p.title}</h2><p>{p.body}</p></div><b>↗</b></article></Reveal>)}</section>
 <section className="thinking-note"><span className="eyebrow">CURRENTLY EXPLORING</span><h2>AI-NATIVE<br/><em>PRODUCTS.</em></h2><p>How can AI make a product more useful without making it less understandable, less trustworthy or harder to control?</p><div className="note-tags"><span>USER VALUE</span><span>TRUST</span><span>WORKFLOWS</span><span>HUMAN OVERSIGHT</span></div></section>
 <section className="future-note"><span className="eyebrow">A NOTE TO FUTURE ME</span><p>Keep the questions honest. Show the work. Separate what shipped from what was imagined. And never confuse a polished slide with a solved problem.</p></section>
 </main>
}
