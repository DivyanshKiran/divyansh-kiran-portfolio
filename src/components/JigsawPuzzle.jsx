import { useMemo, useState } from 'react'
import { RefreshCw, Shuffle, Trophy, Move } from 'lucide-react'
import './JigsawPuzzle.css'

function shuffledOrder(total) {
  const values = Array.from({ length: total }, (_, i) => i)
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[values[i], values[j]] = [values[j], values[i]]
  }
  if (values.every((value, index) => value === index)) {
    ;[values[0], values[1]] = [values[1], values[0]]
  }
  return values
}

export default function JigsawPuzzle({ image = '/media/divyansh-portrait.jpg', rows = 3, columns = 3 }) {
  const total = rows * columns
  const [tiles, setTiles] = useState(() => shuffledOrder(total))
  const [selected, setSelected] = useState(null)
  const [moves, setMoves] = useState(0)
  const [dragged, setDragged] = useState(null)
  const solved = useMemo(() => tiles.every((value, index) => value === index), [tiles])
  const correct = tiles.filter((value, index) => value === index).length

  function swap(from, to) {
    if (from === null || from === to || solved) return
    setTiles(current => {
      const next = [...current]
      ;[next[from], next[to]] = [next[to], next[from]]
      return next
    })
    setMoves(value => value + 1)
    setSelected(null)
    setDragged(null)
  }

  function restart() {
    setTiles(shuffledOrder(total))
    setMoves(0)
    setSelected(null)
    setDragged(null)
  }

  function handleTileClick(index) {
    if (solved) return
    if (selected === null) setSelected(index)
    else if (selected === index) setSelected(null)
    else swap(selected, index)
  }

  return <section className={`jigsaw-card ${solved ? 'is-solved' : ''}`} aria-label="Interactive portrait jigsaw puzzle">
    <div className="jigsaw-topline"><span><i/> INTERACTIVE SELF-PORTRAIT / 001</span><span>{String(correct).padStart(2, '0')} / {total} PIECES</span></div>
    <div className="jigsaw-board" style={{ '--puzzle-cols': columns, '--puzzle-rows': rows }}>
      {tiles.map((source, slot) => {
        const sourceRow = Math.floor(source / columns)
        const sourceCol = source % columns
        const x = columns === 1 ? 0 : (sourceCol / (columns - 1)) * 100
        const y = rows === 1 ? 0 : (sourceRow / (rows - 1)) * 100
        return <button
          key={slot}
          type="button"
          className={`jigsaw-piece ${selected === slot ? 'selected' : ''} ${dragged === slot ? 'dragging' : ''} ${source === slot ? 'in-place' : ''}`}
          style={{
            backgroundImage: `url("${image}")`,
            backgroundSize: `${columns * 100}% ${rows * 100}%`,
            backgroundPosition: `${x}% ${y}%`,
          }}
          aria-label={`Puzzle piece ${slot + 1}${source === slot ? ', correct position' : ''}`}
          onClick={() => handleTileClick(slot)}
          draggable={!solved}
          onDragStart={() => setDragged(slot)}
          onDragOver={event => event.preventDefault()}
          onDrop={event => { event.preventDefault(); swap(dragged, slot) }}
          onDragEnd={() => setDragged(null)}
        ><span>{String(source + 1).padStart(2, '0')}</span></button>
      })}
      {solved && <div className="jigsaw-win"><Trophy size={30}/><strong>PICTURE PERFECT.</strong><span>YOU PUT ME TOGETHER.</span></div>}
    </div>
    <div className="jigsaw-controls">
      <div className="jigsaw-instructions"><Move size={15}/><span>{solved ? `Solved in ${moves} moves. Nice work!` : 'Tap two pieces to swap, or drag one onto another.'}</span></div>
      <div className="jigsaw-actions"><span className="jigsaw-moves">{moves} MOVES</span><button type="button" onClick={restart}><Shuffle size={14}/> SHUFFLE</button><button type="button" onClick={restart} aria-label="Restart puzzle"><RefreshCw size={14}/></button></div>
    </div>
  </section>
}
