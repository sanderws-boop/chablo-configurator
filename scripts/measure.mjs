// Leest alle .3ds-modellen en rapporteert de ruwe bounding box (units) per
// bestand én van het grootste object (= kussenlichaam). Hiermee bepalen we de
// juiste globale schaal en welke as de breedte is. Volledig offline.
import { readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'models')

function parse3ds(buf) {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  let p = 0
  const objects = [] // {name, min:[x,y,z], max:[x,y,z]}
  let cur = null

  function readChunk(end) {
    while (p < end) {
      const id = dv.getUint16(p, true)
      const len = dv.getUint32(p + 2, true)
      const next = p + len
      const body = p + 6
      switch (id) {
        case 0x4d4d: // main
        case 0x3d3d: // editor
        case 0x4100: // triangular mesh
          p = body
          readChunk(next)
          p = next
          break
        case 0x4000: { // object block: null-terminated name, then subchunks
          p = body
          let name = ''
          while (dv.getUint8(p) !== 0) { name += String.fromCharCode(dv.getUint8(p)); p++ }
          p++ // skip null
          cur = { name, min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity], n: 0 }
          objects.push(cur)
          readChunk(next)
          p = next
          break
        }
        case 0x4110: { // vertex list
          const count = dv.getUint16(body, true)
          let q = body + 2
          for (let i = 0; i < count; i++) {
            const x = dv.getFloat32(q, true); const y = dv.getFloat32(q + 4, true); const z = dv.getFloat32(q + 8, true)
            q += 12
            if (cur) {
              cur.min[0] = Math.min(cur.min[0], x); cur.max[0] = Math.max(cur.max[0], x)
              cur.min[1] = Math.min(cur.min[1], y); cur.max[1] = Math.max(cur.max[1], y)
              cur.min[2] = Math.min(cur.min[2], z); cur.max[2] = Math.max(cur.max[2], z)
              cur.n += 1
            }
          }
          p = next
          break
        }
        default:
          p = next
      }
    }
  }
  readChunk(buf.length)
  return objects.filter((o) => o.n > 0)
}

const files = readdirSync(dir).filter((f) => f.endsWith('.3ds')).sort()
for (const f of files) {
  const buf = readFileSync(join(dir, f))
  const objs = parse3ds(buf)
  // overall bbox
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity]
  let biggest = null, bestVol = -1
  for (const o of objs) {
    for (let i = 0; i < 3; i++) { min[i] = Math.min(min[i], o.min[i]); max[i] = Math.max(max[i], o.max[i]) }
    const s = [o.max[0] - o.min[0], o.max[1] - o.min[1], o.max[2] - o.min[2]]
    const vol = s[0] * s[1] * s[2]
    if (vol > bestVol) { bestVol = vol; biggest = { s, name: o.name } }
  }
  const size = [max[0] - min[0], max[1] - min[1], max[2] - min[2]].map((v) => Math.round(v))
  const bsize = biggest.s.map((v) => Math.round(v))
  const names = objs.map((o) => {
    const s = [o.max[0] - o.min[0], o.max[1] - o.min[1], o.max[2] - o.min[2]].map((v) => Math.round(v))
    return `${o.name}(${s.join('x')},n=${o.n})`
  })
  console.log(
    `${f.replace('.3ds', '').padEnd(9)} full=${size.join(',').padEnd(18)} | ${names.join('  ')}`,
  )
}
