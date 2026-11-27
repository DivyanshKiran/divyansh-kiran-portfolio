import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/siteContent'
export default function Work() {
 return <main className="page-shell"><section className="page-hero"><span className="eyebrow">THE WORK / 02</span><h1>IDEAS INTO<br/><em>EXPERIENCES.</em></h1><p className="page-lead">A mix of enterprise work, early-stage product execution and independent experiments. Each project has a different story — and a different level of completion.</p></section><section className="work-list"><div className="work-list-top"><span>SELECTED PROJECTS ({String(projects.length).padStart(2,'0')})</span><span>SCROLL TO EXPLORE ↓</span></div><div className="project-grid">{projects.map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div></section></main>
}
