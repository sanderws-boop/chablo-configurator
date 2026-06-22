import { useEffect, useMemo, useRef, useState } from 'react'
import { Scene } from './Scene'
import { CATALOG, CATEGORY_LABELS, CATALOG_BY_ART, footprint, type Category } from './catalog'
import { COLLECTIONS, DEFAULT_FABRIC, type Fabric } from './fabrics'
import type { Piece } from './types'

const CATEGORY_ORDER: Category[] = ['sofa', 'element', 'chaise', 'connect', 'hocker']

// Zichtbaar bereik van het 2D-schaakbord (in tegels).
const COL0 = -20, ROW0 = -12, BCOLS = 40, BROWS = 24

const key = (c: number, r: number) => `${c},${r}`

// Footprint van een geplaatst stuk in tegels, ná rotatie.
function pieceFootprint(p: Piece) {
  const fp = footprint(CATALOG_BY_ART[p.art])
  return p.rot % 2 === 1 ? { w: fp.d, d: fp.w } : { w: fp.w, d: fp.d }
}

export default function App() {
  // Standaard beginview: een U-opstelling zoals de Pode-referentiefoto —
  // chaise links + 2× 2.5-zits armloos + chaise rechts, in warm grijs.
  const [pieces, setPieces] = useState<Piece[]>([
    { id: 'p1', art: 'R41-802', col: -11, row: 0, rot: 0, fabric: DEFAULT_FABRIC.hex },
    { id: 'p2', art: 'R41-505', col: -6, row: 0, rot: 0, fabric: DEFAULT_FABRIC.hex },
    { id: 'p3', art: 'R41-505', col: 0, row: 0, rot: 0, fabric: DEFAULT_FABRIC.hex },
    { id: 'p4', art: 'R41-801', col: 6, row: 0, rot: 0, fabric: DEFAULT_FABRIC.hex },
  ])
  const [activeArt, setActiveArt] = useState<string | null>(null)
  const [collectionName, setCollectionName] = useState('Milu')
  const [fabric, setFabric] = useState<Fabric>(DEFAULT_FABRIC)
  const collection = COLLECTIONS.find((c) => c.name === collectionName) ?? COLLECTIONS[0]
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [blocked, setBlocked] = useState(false)
  const [dragId, setDragId] = useState<string | null>(null)
  const counter = useRef(5)
  const boardRef = useRef<HTMLDivElement>(null)
  const grab = useRef({ dc: 0, dr: 0 }) // offset tussen cursor-tegel en element-anker

  const cellFromXY = (clientX: number, clientY: number) => {
    const r = boardRef.current!.getBoundingClientRect()
    return {
      col: COL0 + Math.floor(((clientX - r.left) / r.width) * BCOLS),
      row: ROW0 + Math.floor(((clientY - r.top) / r.height) * BROWS),
    }
  }

  const selected = pieces.find((p) => p.id === selectedId) ?? null

  // Bezette tegels van alle stukken (behalve eventueel een uitgesloten stuk).
  const occupiedExcept = (exceptId?: string) => {
    const set = new Set<string>()
    for (const p of pieces) {
      if (p.id === exceptId) continue
      const fp = pieceFootprint(p)
      for (let i = 0; i < fp.w; i++) for (let j = 0; j < fp.d; j++) set.add(key(p.col + i, p.row + j))
    }
    return set
  }
  const fits = (col: number, row: number, fw: number, fd: number, occ: Set<string>) => {
    for (let i = 0; i < fw; i++) for (let j = 0; j < fd; j++) if (occ.has(key(col + i, row + j))) return false
    return true
  }

  // Plaats actief element met zijn MIDDEN op de aangeklikte tegel.
  const place = (clickCol: number, clickRow: number) => {
    if (!activeArt) return
    const fp = footprint(CATALOG_BY_ART[activeArt])
    const col = clickCol - Math.floor(fp.w / 2)
    const row = clickRow - Math.floor(fp.d / 2)
    if (!fits(col, row, fp.w, fp.d, occupiedExcept())) {
      setBlocked(true)
      window.setTimeout(() => setBlocked(false), 600)
      return
    }
    const id = `p${counter.current++}`
    setPieces((ps) => [...ps, { id, art: activeArt, col, row, rot: 0, fabric: fabric.hex }])
    setSelectedId(id)
    setActiveArt(null) // na plaatsen niet blijven plakken; kies opnieuw om nog een te plaatsen
  }
  const rotate = (id: string) =>
    setPieces((ps) => ps.map((p) => (p.id === id ? { ...p, rot: (p.rot + 1) % 4 } : p)))
  const remove = (id: string) => {
    setPieces((ps) => ps.filter((p) => p.id !== id))
    setSelectedId((s) => (s === id ? null : s))
  }
  const recolor = (f: Fabric) => {
    setFabric(f)
    if (selectedId) setPieces((ps) => ps.map((p) => (p.id === selectedId ? { ...p, fabric: f.hex } : p)))
  }

  // Backspace / Delete verwijdert het geselecteerde element (handig, ook Windows).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Backspace' && e.key !== 'Delete') return
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return
      if (selectedId) {
        e.preventDefault()
        remove(selectedId)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedId])

  const onBoardClick = (e: React.MouseEvent) => {
    if (!boardRef.current) return
    if (!activeArt) { setSelectedId(null); return } // lege klik → selectie opheffen
    const { col, row } = cellFromXY(e.clientX, e.clientY)
    place(col, row)
  }

  // Verslepen van een geplaatst element op het schaakbord.
  const startDrag = (e: React.PointerEvent, p: Piece) => {
    e.stopPropagation()
    setSelectedId(p.id)
    const { col, row } = cellFromXY(e.clientX, e.clientY)
    grab.current = { dc: col - p.col, dr: row - p.row }
    setDragId(p.id)
  }
  useEffect(() => {
    if (!dragId) return
    const onMove = (e: PointerEvent) => {
      const { col, row } = cellFromXY(e.clientX, e.clientY)
      const newCol = col - grab.current.dc
      const newRow = row - grab.current.dr
      setPieces((ps) => {
        const p = ps.find((x) => x.id === dragId)
        if (!p || (p.col === newCol && p.row === newRow)) return ps
        const fp = pieceFootprint(p)
        const occ = new Set<string>()
        for (const q of ps) {
          if (q.id === dragId) continue
          const qf = pieceFootprint(q)
          for (let i = 0; i < qf.w; i++) for (let j = 0; j < qf.d; j++) occ.add(key(q.col + i, q.row + j))
        }
        if (!fits(newCol, newRow, fp.w, fp.d, occ)) return ps // botst → blijf staan
        return ps.map((x) => (x.id === dragId ? { ...x, col: newCol, row: newRow } : x))
      })
    }
    const onUp = () => setDragId(null)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [dragId])

  const grouped = useMemo(
    () =>
      CATEGORY_ORDER.map((cat) => ({ cat, items: CATALOG.filter((c) => c.category === cat) })).filter(
        (g) => g.items.length > 0,
      ),
    [],
  )

  const totalWidth = pieces.reduce((s, p) => s + CATALOG_BY_ART[p.art].width, 0)
  const activeHex = selected ? selected.fabric : fabric.hex

  return (
    <div className="app">
      {/* Linkerpaneel — catalogus */}
      <aside className="panel panel--left">
        <div className="brand">
          <img src={`${import.meta.env.BASE_URL}logos/pode.png`} alt="Pode" className="brand__logo" />
          <span className="brand__sub">Chablo · configurator</span>
          <nav className="brand__links">
            <a href="https://www.pode.eu/nl/collectie/banken/chablo" target="_blank" rel="noreferrer">
              Chablo op pode.eu <span className="brand__ext">↗</span>
            </a>
            <a href="https://www.pode.eu/nl/bekleding-en-materialen" target="_blank" rel="noreferrer">
              Bekleding &amp; kleuren <span className="brand__ext">↗</span>
            </a>
            <a href="https://images.pode.eu/catalog" target="_blank" rel="noreferrer">
              Pode beeldbank <span className="brand__ext">↗</span>
            </a>
          </nav>
        </div>
        <div className="hint hint--top">
          {activeArt
            ? `“${CATALOG_BY_ART[activeArt].name}” — klik op het schaakbord om te plaatsen`
            : 'Kies een element om te plaatsen · sleep elementen op het schaakbord om te verplaatsen'}
        </div>
        <div className="scroll">
          {grouped.map((g) => (
            <section key={g.cat} className="group">
              <h3 className="group__title">{CATEGORY_LABELS[g.cat]}</h3>
              <div className="items">
                {g.items.map((it) => (
                  <button
                    key={it.art}
                    className={`item ${activeArt === it.art ? 'is-active' : ''}`}
                    onClick={() => setActiveArt(it.art)}
                  >
                    <span className="item__name">{it.name}{it.approx ? ' *' : ''}</span>
                    <span className="item__meta">{it.art} · {it.width} cm</span>
                  </button>
                ))}
              </div>
            </section>
          ))}
          <p className="legend">* benadering — element zonder eigen 3D-model</p>
        </div>
      </aside>

      {/* Midden — 3D + schaakbord */}
      <main className="stage">
        <div className="stage__canvas">
          <Scene
            pieces={pieces}
            selectedId={selectedId}
            placing={activeArt !== null}
            onPlace={place}
            onSelect={setSelectedId}
          />
          <div className="stage__hint">Sleep om te draaien · scroll om te zoomen</div>
        </div>

        <div className={`board ${blocked ? 'is-blocked' : ''}`}>
          <div className="board__surface" ref={boardRef} onClick={onBoardClick}>
            {pieces.map((p) => {
              const fp = pieceFootprint(p)
              const isSel = p.id === selectedId
              return (
                <button
                  key={p.id}
                  className={`bpiece ${isSel ? 'is-selected' : ''} ${p.id === dragId ? 'is-dragging' : ''}`}
                  style={{
                    left: `${((p.col - COL0) / BCOLS) * 100}%`,
                    top: `${((p.row - ROW0) / BROWS) * 100}%`,
                    width: `${(fp.w / BCOLS) * 100}%`,
                    height: `${(fp.d / BROWS) * 100}%`,
                    background: p.fabric,
                  }}
                  title={`${CATALOG_BY_ART[p.art].name} — sleep om te verplaatsen`}
                  onPointerDown={(e) => startDrag(e, p)}
                  onClick={(e) => e.stopPropagation()}
                />
              )
            })}
          </div>
        </div>
      </main>

      {/* Rechterpaneel */}
      <aside className="panel panel--right">
        <div className="cobrand">
          <img src={`${import.meta.env.BASE_URL}logos/stellingwonen.png`} alt="Stellingwonen" className="cobrand__logo" />
        </div>

        <section className="group">
          <h3 className="group__title">Bekleding</h3>
          <select
            className="collection-select"
            value={collectionName}
            onChange={(e) => setCollectionName(e.target.value)}
          >
            {COLLECTIONS.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}{c.kind === 'leer' ? '' : ' · stof'}
              </option>
            ))}
          </select>
          <div className="swatches">
            {collection.fabrics.map((f) => (
              <button
                key={f.code}
                className={`swatch ${f.hex === activeHex ? 'is-active' : ''}`}
                style={{ background: f.hex }}
                onClick={() => recolor(f)}
                title={`${f.code} · ${f.name}`}
              />
            ))}
          </div>
          <div className="fabric-label">
            {collection.name} — {selected ? 'kleur van geselecteerd element' : 'kleur voor nieuwe elementen'}
          </div>
        </section>

        {selected && (
          <section className="group">
            <h3 className="group__title">Geselecteerd</h3>
            <div className="selbar">
              <span className="selbar__name">{CATALOG_BY_ART[selected.art].name}</span>
              <div className="selbar__actions">
                <button className="btn" onClick={() => rotate(selected.id)}>↻ Draai 90°</button>
                <button className="btn btn--del" onClick={() => remove(selected.id)}>Verwijder</button>
              </div>
            </div>
          </section>
        )}

        <section className="group group--grow">
          <h3 className="group__title">Samenstelling</h3>
          <div className="config">
            {pieces.length === 0 && <p className="empty">Nog niets geplaatst.</p>}
            {pieces.map((p) => {
              const it = CATALOG_BY_ART[p.art]
              return (
                <div
                  key={p.id}
                  className={`row ${p.id === selectedId ? 'is-selected' : ''}`}
                  onClick={() => setSelectedId(p.id)}
                >
                  <span className="row__dot" style={{ background: p.fabric }} aria-hidden />
                  <span className="row__name">{it.name}</span>
                  <span className="row__art">{it.art}</span>
                  <button className="row__del" onClick={(e) => { e.stopPropagation(); remove(p.id) }}>×</button>
                </div>
              )
            })}
          </div>
        </section>

        <div className="summary">
          <div className="summary__row"><span>Elementen</span><span>{pieces.length}</span></div>
          <div className="summary__row"><span>Totale breedte</span><span>{totalWidth} cm</span></div>
        </div>
      </aside>
    </div>
  )
}
