import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, X, ArrowUpRight, Instagram, Linkedin, Github, Youtube } from 'lucide-react'
import { navigation, profile } from '../data/siteContent'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])
  return <>
    <header className="site-header">
      <Link to="/" className="brand-mark" aria-label="Divyansh Kiran home">DK<span>®</span></Link>
      <button className={`heart-menu ${open ? 'is-open' : ''}`} onClick={() => setOpen(v => !v)} aria-label={open ? 'Close menu' : 'Open navigation menu'} aria-expanded={open}>
        {open ? <X size={24}/> : <Heart size={24} fill="currentColor"/>}
      </button>
    </header>
    <div className={`menu-overlay ${open ? 'visible' : ''}`} aria-hidden={!open}>
      <div className="menu-overlay-top"><span>THE INTERNET IS YOURS.</span><span>DK® / INDEX 2026</span></div>
      <nav className="menu-list">
        {navigation.map((item, i) => <Link key={item.path} to={item.path} onClick={() => setOpen(false)} className={location.pathname === item.path ? 'current' : ''}>
          <span className="menu-index">0{i + 1}</span><span>{item.label}</span><ArrowUpRight className="menu-arrow" size={25}/>
        </Link>)}
      </nav>
      <div className="menu-bottom"><span>NOT JUST A JOB TITLE.</span><span>BUILT WITH CURIOSITY, CAFFEINE & A LITTLE CHAOS.</span><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16}/></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16}/></a><a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16}/></a><a href={profile.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={16}/></a></div>
      <span className="menu-watermark">DK®</span>
    </div>
  </>
}
