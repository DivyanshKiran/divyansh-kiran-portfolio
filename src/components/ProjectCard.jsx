import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
export default function ProjectCard({ project, index = 0 }) {
  return <motion.article className={`project-card ${project.accent}`} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07, duration: .55 }}>
    <Link to={`/work/${project.slug}`} className="project-link">
      <div className="project-art"><img src={project.cover} alt="" /><span className="project-number">{project.number} / SELECTED WORK</span><span className="project-arrow"><ArrowUpRight size={22}/></span></div>
      <div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div>
      <h3>{project.name}</h3><p>{project.summary}</p>
    </Link>
  </motion.article>
}
