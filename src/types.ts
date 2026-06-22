// Grid-/schaakbord-model met FIJNE tegels. Tegel = 22,5 cm zodat alle Chablo-
// maten op (vrijwel) een geheel aantal tegels passen. Elk element bezet meerdere
// tegels naar zijn echte maat → geen overlap, geen gat.

export const CELL = 0.225 // tegelgrootte in meters (22,5 cm)

export interface Piece {
  id: string // unieke instantie-id
  art: string // R41-xxx artikelnummer
  col: number // anker-kolom (min-hoek van de footprint)
  row: number // anker-rij
  rot: number // rotatie 0..3 (× 90°)
  fabric: string // hex-kleur van de stof
}
