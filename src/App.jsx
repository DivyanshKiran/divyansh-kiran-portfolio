import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Work from './pages/Work'
import CaseStudy from './pages/CaseStudy'
import Thinking from './pages/Thinking'
import Playground from './pages/Playground'
import Contact from './pages/Contact'
import IntroSequence from './components/IntroSequence'
function ScrollToTop() { const { pathname } = useLocation(); useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname]); return null }
function AnimatedRoutes() {
 const location = useLocation()
 return <AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.35,ease:[.22,1,.36,1]}}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/work" element={<Work/>}/><Route path="/work/:slug" element={<CaseStudy/>}/><Route path="/thinking" element={<Thinking/>}/><Route path="/playground" element={<Playground/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></motion.div></AnimatePresence>
}
export default function App() { return <><IntroSequence/><ScrollToTop/><Navbar/><Cursor/><div className="custom-cursor-anchor"/><AnimatedRoutes/><Footer/></> }
