// Volledige Chablo (Pode R41) catalogus — alle 23 elementen van de specsheet.
// Er zijn 15 echte .3ds-modellen; AL/AR-varianten worden exact gespiegeld
// (mirror), en 3 elementen zonder eigen model worden dimensioneel benaderd
// met het dichtstbijzijnde model (approx). Maten/oriëntatie geverifieerd met
// scripts/measure.mjs.

import { CELL } from './types'

export type Category = 'sofa' | 'element' | 'chaise' | 'connect' | 'hocker'

export interface CatalogItem {
  art: string // R41-xxx artikelnummer
  name: string
  category: Category
  width: number // cm (frontbreedte)
  depth: number // cm
  model?: string // welk .3ds te laden (default = art)
  mirror?: boolean // gespiegeld renderen (AL ↔ AR)
  baseRot?: number // basisrotatie in stappen van 90° (model-oriëntatie corrigeren)
  approx?: boolean // dimensioneel correct, vorm benaderd (geen eigen .3ds)
}

/** Aantal tegels dat een element inneemt (breedte × diepte), op de cel afgerond. */
export function footprint(item: CatalogItem): { w: number; d: number } {
  return {
    w: Math.max(1, Math.round(item.width / 100 / CELL)),
    d: Math.max(1, Math.round(item.depth / 100 / CELL)),
  }
}

const D = 90 // standaard elementdiepte (cm)

export const CATALOG: CatalogItem[] = [
  // ---- Banken (sofa's) ----
  { art: 'R41-500', name: 'Bank 2.5-zits', category: 'sofa', width: 180, depth: D },
  { art: 'R41-300', name: 'Bank 3-zits', category: 'sofa', width: 205, depth: D, model: 'R41-500', approx: true },
  { art: 'R41-400', name: 'Bank 3.5-zits', category: 'sofa', width: 230, depth: D },

  // ---- 1-zits elementen ----
  { art: 'R41-102', name: 'Element 1-zits · arm links', category: 'element', width: 87, depth: D },
  { art: 'R41-101', name: 'Element 1-zits · arm rechts', category: 'element', width: 87, depth: D },
  { art: 'R41-105', name: 'Element 1-zits · zonder armen', category: 'element', width: 87, depth: D },

  // ---- 2.5-zits elementen ----
  { art: 'R41-502', name: 'Element 2.5-zits · arm links', category: 'element', width: 157, depth: D, model: 'R41-501', mirror: true },
  { art: 'R41-501', name: 'Element 2.5-zits · arm rechts', category: 'element', width: 157, depth: D },
  { art: 'R41-505', name: 'Element 2.5-zits · zonder armen', category: 'element', width: 135, depth: D },

  // ---- 3-zits elementen ----
  { art: 'R41-302', name: 'Element 3-zits · arm links', category: 'element', width: 182, depth: D, model: 'R41-301', mirror: true },
  { art: 'R41-301', name: 'Element 3-zits · arm rechts', category: 'element', width: 182, depth: D },

  // ---- 3.5-zits elementen ----
  { art: 'R41-402', name: 'Eindstuk 3.5-zits · arm links', category: 'element', width: 207, depth: D },
  { art: 'R41-401', name: 'Eindstuk 3.5-zits · arm rechts', category: 'element', width: 207, depth: D, model: 'R41-402', mirror: true },
  { art: 'R41-405', name: 'Element 3.5-zits · zonder armen', category: 'element', width: 185, depth: D },

  // ---- Hoekelement ----
  { art: 'R41-600', name: 'Hoekelement 90°', category: 'element', width: 87, depth: 87, model: 'R41-105', approx: true },

  // ---- Chaiselongue ----
  { art: 'R41-802', name: 'Chaiselongue · arm links', category: 'chaise', width: 105, depth: 164 },
  { art: 'R41-801', name: 'Chaiselongue · arm rechts', category: 'chaise', width: 105, depth: 164 },

  // ---- Verbindings-sofa (Schakelbank) — breedte zit langs model-Y, dus baseRot ----
  { art: 'R41-702', name: 'Verbindings-sofa Large · links', category: 'connect', width: 201, depth: 90, model: 'R41-701', mirror: true, baseRot: 1 },
  { art: 'R41-701', name: 'Verbindings-sofa Large · rechts', category: 'connect', width: 201, depth: 90, baseRot: 1 },
  { art: 'R41-704', name: 'Verbindings-sofa XL · links', category: 'connect', width: 226, depth: 90, model: 'R41-703', mirror: true, baseRot: 1 },
  { art: 'R41-703', name: 'Verbindings-sofa XL · rechts', category: 'connect', width: 226, depth: 90, baseRot: 1 },

  // ---- Hocker / poef ----
  { art: 'R41-850', name: 'Hocker 57×87', category: 'hocker', width: 57, depth: 87 },
  { art: 'R41-900', name: 'Hocker 87×87', category: 'hocker', width: 87, depth: 87, model: 'R41-850', approx: true },
]

export const CATALOG_BY_ART: Record<string, CatalogItem> = Object.fromEntries(
  CATALOG.map((c) => [c.art, c]),
)

export const CATEGORY_LABELS: Record<Category, string> = {
  sofa: 'Banken',
  element: 'Elementen',
  chaise: 'Chaise longue',
  connect: 'Verbindings-sofa',
  hocker: 'Hocker / poef',
}
