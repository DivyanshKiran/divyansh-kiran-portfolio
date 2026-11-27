import { ArrowDown, ArrowUpRight, MoveUpRight, Clapperboard, Code2, BrainCircuit } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { profile, projects, playground } from '../data/siteContent'

function HeroVisual() {
  return <div className="hero-media-wrap portrait-card">
    <img className="hero-image" src={profile.heroImage} alt="Divyansh Kiran" />
    <span className="portrait-index">DK® / THE HUMAN BEHIND THE BUILD</span>
    <span className="portrait-caption">still becoming<span>✳</span></span>
  </div>
}

function Marquee({ children }) { return <div className="marquee" aria-hidden="true"><div className="marquee-track">{Array.from({length:4},(_,i)=><span key={i}>{children} <b>✳</b> </span>)}</div></div> }

export default function Home() {
 const featured = projects.slice(0,3)
 return <main id="top" className="home-v3">
  <section className="intro-hero">
   <div className="hero-meta"><span><i className="live-dot"/> OPEN TO GOOD WORK & GREAT PEOPLE</span><span>BUILDING THINGS / 2026</span></div>
   <div className="hero-composition">
    <motion.div className="hero-title-wrap" initial={{opacity:0,y:50}} animate={{opacity:1,y:0}} transition={{duration:.9,ease:[.2,.8,.2,1]}}>
     <p className="hero-kicker">HEY, I'M DIVYANSH.</p><h1 className="hero-name"><span>DIVYANSH</span><em>KIRAN<span className="red-period">.</span></em></h1>
     <div className="hero-subline"><span>SOFTWARE DEVELOPER.</span><span className="hero-sub-red">PRODUCT THINKER<br/>BY CURIOSITY.</span></div>
    </motion.div>
    <motion.div className="hero-visual" initial={{opacity:0,scale:.9,rotate:3}} animate={{opacity:1,scale:1,rotate:0}} whileHover={{y:-7,rotate:1}} transition={{duration:1.1,delay:.18,ease:[.2,.8,.2,1]}}><HeroVisual/><span className="hand-note note-one">a work in progress ↗</span><span className="hand-note note-two">still becoming...</span></motion.div>
    <span className="hero-side-note">TECH <b>✳</b> PEOPLE <b>✳</b> STORIES <b>✳</b> EVERYTHING</span>
    <span className="hero-orbit orbit-a">✳</span><span className="hero-orbit orbit-b">✳</span>
   </div>
   <div className="hero-bottomline"><span>A CURIOUS MIND WITH A BUILD BUTTON.</span><a href="#the-story">SCROLL TO MEET ME <ArrowDown size={15}/></a><span>NO BORING INTRODUCTIONS ↓</span></div>
  </section>

  <Marquee>IDEAS ARE CHEAP. MAKING THEM MATTER IS THE FUN PART.</Marquee>

  <section className="intro-statement" id="the-story">
   <div className="section-eyebrow"><span>01 / THE SHORT VERSION</span><span>HUMAN FIRST. JOB TITLE SECOND.</span></div>
   <Reveal><h2>I LIKE MAKING<br/><em>THINGS</em> MAKE SENSE<span className="red-period">.</span></h2></Reveal>
   <div className="statement-bottom"><p>{profile.intro} From enterprise systems to early-stage products, I'm drawn to the messy middle between an idea and something people can actually use.</p><Link className="hand-link" to="/about">A LITTLE MORE ABOUT ME <ArrowUpRight size={17}/></Link></div>
   <span className="scribble-star">✳</span>
  </section>

  <section className="work-section section-pad" id="work">
   <div className="section-heading"><div><span className="eyebrow">02 / THINGS I'VE HELPED BRING TO LIFE</span><h2>IDEAS INTO<br/><em>EXPERIENCES.</em></h2></div><p>Some shipped. Some still evolving. All of them taught me something about people, problems and the power of making.</p></div>
   <div className="project-grid">{featured.map((p,i)=><motion.article className={`project-card project-v3 ${p.accent}`} key={p.slug} initial={{opacity:0,y:45}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.65,delay:i*.1}}><Link to={`/work/${p.slug}`} className="project-link"><div className="project-art"><img src={p.cover} alt=""/><span className="project-number">{p.number} / SELECTED WORK</span><span className="project-arrow"><ArrowUpRight size={24}/></span><span className="project-hover-label">OPEN THE STORY ↗</span></div><div className="project-meta"><span>{p.category}</span><span>{p.status}</span></div><h3>{p.name}<sup>↗</sup></h3><p>{p.summary}</p></Link></motion.article>)}</div>
   <div className="center-link"><Link className="pill-link" to="/work">SEE ALL THE WORK <ArrowUpRight size={16}/></Link></div>
  </section>

  <section className="big-quote"><span className="eyebrow">03 / A SMALL BELIEF I CARRY</span><Reveal><h2>GOOD PRODUCTS<br/>DON'T JUST <em>WORK.</em><br/>THEY FEEL RIGHT<span className="quote-dot">.</span></h2></Reveal><p>I'm interested in the space between what people need, what technology can do, and what we should actually build.</p><Link to="/thinking" className="light-link">HOW MY BRAIN WORKS <ArrowUpRight size={16}/></Link><span className="quote-doodle">DK®</span><span className="quote-star">✳</span></section>

  <section className="experience-band section-pad"><div className="section-heading"><div><span className="eyebrow">04 / THE TOOLKIT IS WIDER THAN A TITLE</span><h2>CODE. PRODUCT.<br/><em>CREATIVE CHAOS.</em></h2></div><p>I move between understanding the system, shaping the experience and figuring out what is worth building next.</p></div><div className="discipline-grid"><Link to="/work"><span><Code2/></span><b>01 / ENGINEERING</b><h3>MAKE IT<br/>WORK.</h3><p>Java, SQL, React, React Native, APIs, debugging and the architecture behind the interface.</p><i>EXPLORE WORK ↗</i></Link><Link to="/thinking"><span><BrainCircuit/></span><b>02 / PRODUCT</b><h3>MAKE IT<br/>MATTER.</h3><p>Problem discovery, user journeys, prioritisation, trade-offs and AI-native product thinking.</p><i>HOW I THINK ↗</i></Link><Link to="/playground"><span><Clapperboard/></span><b>03 / STORYTELLING</b><h3>MAKE IT<br/>FEEL.</h3><p>Framing, motion, pacing, visual language and making the details memorable.</p><i>THE PLAYGROUND ↗</i></Link></div></section>

  <section className="play-section section-pad"><div className="section-heading"><div><span className="eyebrow">05 / OUTSIDE THE JOB TITLE</span><h2>THE HUMAN<br/><em>BEHIND THE TABS.</em></h2></div><p>Anime, filmmaking, stories, experiments. The things that make me look at the world a little differently.</p></div><div className="beyond-grid">{playground.map((item,i)=><Reveal key={item.title} delay={i*.08}><Link to="/playground" className={`beyond-card beyond-${i}`}><div className="beyond-image"><img src={item.image} alt=""/><span>0{i+1}</span></div><span>{item.tag}</span><h3>{item.title}</h3><p>{item.body}</p><b>GO DOWN THE RABBIT HOLE ↗</b></Link></Reveal>)}</div></section>

  <section className="last-word"><span className="last-eyebrow">YOU MADE IT THIS FAR. I LIKE YOUR TASTE.</span><h2>WELL, <em>HELLO</em><br/>THERE<span className="red-period">.</span></h2><p>Have a role, an idea, a film recommendation or a weird question?</p><Link to="/contact" className="last-word-link">LET'S MAKE SOMETHING HAPPEN <MoveUpRight size={20}/></Link><span className="last-heart">♡</span><span className="last-foot">END OF PAGE. BEGINNING OF SOMETHING?</span></section>
 </main>
}
