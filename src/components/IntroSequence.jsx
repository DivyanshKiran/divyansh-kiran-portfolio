import { useEffect, useState } from 'react'
import { profile } from '../data/siteContent'
import './IntroSequence.css'

const SESSION_KEY = 'dk-portfolio-intro-seen-v1'

export default function IntroSequence() {
  const [visible, setVisible] = useState(() => {
    try { return Boolean(profile.introVideo) && !sessionStorage.getItem(SESSION_KEY) }
    catch { return Boolean(profile.introVideo) }
  })

  useEffect(() => {
    if (!visible) return
    document.body.classList.add('intro-sequence-open')
    return () => document.body.classList.remove('intro-sequence-open')
  }, [visible])

  function finish() {
    try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* session storage may be unavailable */ }
    setVisible(false)
  }

  if (!visible) return null

  return <div className="intro-sequence" role="dialog" aria-label="Portfolio introduction">
    <video
      className="intro-sequence-video"
      src={profile.introVideo}
      autoPlay
      muted
      playsInline
      preload="auto"
      onEnded={finish}
      onError={finish}
    />
    <div className="intro-sequence-footer">
      <span>DIVYANSH KIRAN® / PERSONAL PORTFOLIO</span>
      <button type="button" onClick={finish}>SKIP INTRO ↗</button>
    </div>
  </div>
}
