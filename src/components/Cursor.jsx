import { useEffect } from 'react'
export default function Cursor() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const dot = document.querySelector('.custom-cursor')
    if (!dot) return
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf
    const move = e => { tx = e.clientX; ty = e.clientY; dot.classList.add('cursor-active') }
    const down = () => dot.classList.add('cursor-down')
    const up = () => dot.classList.remove('cursor-down')
    const animate = () => { x += (tx-x)*.24; y += (ty-y)*.24; dot.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`; raf = requestAnimationFrame(animate) }
    const hover = e => dot.classList.toggle('cursor-hover', !!e.target.closest('a,button,[role="button"]'))
    addEventListener('pointermove', move); addEventListener('pointerdown', down); addEventListener('pointerup', up); addEventListener('pointerover', hover)
    raf = requestAnimationFrame(animate)
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove',move); removeEventListener('pointerdown',down); removeEventListener('pointerup',up); removeEventListener('pointerover',hover) }
  }, [])
  return <div className="custom-cursor" aria-hidden="true"><span/></div>
}
