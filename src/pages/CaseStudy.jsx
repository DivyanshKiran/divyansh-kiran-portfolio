import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/siteContent'
import MediaBlock from '../components/MediaBlock'
import Reveal from '../components/Reveal'
export default function CaseStudy() {
 const { slug } = useParams()
 const p = projects.find(x => x.slug === slug)
 if (!p) return <Navigate to="/work" replace/>
 return <main className="page-shell case-page"><div className="case-back"><Link to="/work"><ArrowLeft size={16}/> BACK TO WORK</Link><span>{p.number} / CASE STUDY</span></div><section className="case-hero"><span className="eyebrow">{p.category} · {p.year}</span><h1>{p.name}<span className="red-dot">.</span></h1><p className="page-lead">{p.summary}</p><div className="case-cover"><img src={p.cover} alt=""/></div><div className="case-facts"><div><span>MY ROLE</span><b>{p.role}</b></div><div><span>STATUS</span><b>{p.status}</b></div><div><span>TOOLS / STACK</span><b>{p.stack.join(' · ')}</b></div></div></section>
 {p.productBrief && <section className="product-brief"><div className="product-brief-heading"><span className="eyebrow">PRODUCT BRIEF / THE THINKING BEHIND THE BUILD</span><h2>THE PRODUCT<br/><em>IN A NUTSHELL.</em></h2><p>Working brief for the problem space. Success signals are proposed measurement ideas, not claimed outcomes.</p></div><div className="product-brief-grid"><article><span>01 / WHO IT SERVES</span><h3>Target users</h3><p>{p.productBrief.audience}</p></article><article><span>02 / THE JOB TO BE DONE</span><h3>User need</h3><p>{p.productBrief.job}</p></article><article><span>03 / MVP SCOPE</span><h3>First useful version</h3><ul>{p.productBrief.mvp.map(item => <li key={item}>{item}</li>)}</ul></article><article><span>04 / PROPOSED SUCCESS SIGNALS</span><h3>How I'd measure it</h3><ul>{p.productBrief.signals.map(item => <li key={item}>{item}</li>)}</ul></article></div></section>}
 <section className="case-content"><div className="case-problem"><span className="eyebrow">THE PROBLEM</span><h2>START WITH<br/><em>THE WHY.</em></h2><p>{p.problem}</p></div><div className="case-highlights"><span className="eyebrow">WHAT'S IN THE MIX</span>{p.highlights.map((h,i)=><div className="highlight-row" key={h}><span>0{i+1}</span><p>{h}</p></div>)}</div></section>
 <section className="case-sections">{p.sections.map((s,i)=><Reveal key={s.title}><article className="case-section"><span>0{i+1}</span><div><h2>{s.title}</h2><p>{s.body}</p></div></article></Reveal>)}</section>
 <section className="case-media-section"><span className="eyebrow">IN THE FRAME / MEDIA & DEMOS</span><h2>SHOW, DON'T<br/><em>JUST TELL.</em></h2><div className="media-grid">{p.media.map((m,i)=><div key={i}><MediaBlock item={m}/><p className="media-caption">{m.caption}</p></div>)}</div></section>
 <div className="next-project"><span>KEEP EXPLORING</span><Link to="/work">BACK TO ALL WORK <ArrowUpRight size={18}/></Link></div>
 </main>
}
