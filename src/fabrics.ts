// Pode-bekledingscollecties (van pode.eu/nl/bekleding-en-materialen).
// De site publiceert geen hex-waarden, dus de kleuren zijn zo goed mogelijk
// benaderd uit de kleurnamen — voor exacte matching zijn de echte stalen nodig.

export interface Fabric {
  code: string
  name: string
  hex: string
}

export interface Collection {
  name: string
  kind: 'stof' | 'leer'
  fabrics: Fabric[]
}

export const COLLECTIONS: Collection[] = [
  {
    name: 'Evla',
    kind: 'stof',
    fabrics: [
      { code: '159', name: 'Light Blue', hex: '#8fb4d6' },
      { code: '135', name: 'Blue', hex: '#4a72ab' },
      { code: '149', name: 'Dark Blue', hex: '#2c3e72' },
      { code: '151', name: 'Turquoise', hex: '#3fa0a8' },
      { code: '138', name: 'Dark Green', hex: '#3c5a40' },
      { code: '160', name: 'Light Green', hex: '#8fa86a' },
      { code: '134', name: 'Maroon', hex: '#7a3640' },
      { code: '157', name: 'Dark Red', hex: '#8e2f38' },
      { code: '136', name: 'Red', hex: '#b8443e' },
      { code: '154', name: 'Pink', hex: '#d18a92' },
      { code: '139', name: 'Yellow', hex: '#dcab3c' },
      { code: '153', name: 'Camel', hex: '#b08f5e' },
      { code: '144', name: 'Dark Brown', hex: '#5a4334' },
      { code: '021', name: 'Anthracite', hex: '#3a3d40' },
      { code: '155', name: 'Warm Grey', hex: '#9a9186' },
      { code: '142', name: 'Grey', hex: '#8c8c8a' },
      { code: '137', name: 'Light Grey', hex: '#c2c0bb' },
      { code: '162', name: 'Sand', hex: '#cabfa3' },
      { code: '028', name: 'White', hex: '#e8e6df' },
    ],
  },
  {
    name: 'Milu',
    kind: 'stof',
    fabrics: [
      { code: '03', name: 'Iron', hex: '#5a5d61' },
      { code: '06', name: 'Sand', hex: '#cfc7b6' },
      { code: '07', name: 'Feather', hex: '#e3ddcf' },
      { code: '09', name: 'Papyrus', hex: '#cbbfa6' },
      { code: '11', name: 'Elephant', hex: '#6a5f54' },
      { code: '12', name: 'Ash', hex: '#9a9893' },
      { code: '13', name: 'Mushroom', hex: '#b3a48f' },
      { code: '15', name: 'Linden', hex: '#7c8169' },
      { code: '23', name: 'Brick', hex: '#a8625a' },
      { code: '26', name: 'Sun', hex: '#c9a23f' },
    ],
  },
  {
    name: 'Dive',
    kind: 'stof',
    fabrics: [
      { code: '30', name: 'Warm Grey', hex: '#9a9186' },
      { code: '05', name: 'Light Brown', hex: '#a98c6b' },
      { code: '38', name: 'Yellow', hex: '#d8b13a' },
      { code: '27', name: 'Blue', hex: '#3f6699' },
      { code: '33', name: 'Violet', hex: '#6b5a8e' },
      { code: '35', name: 'Dark Green', hex: '#3c5a45' },
      { code: '11', name: 'Dark Grey', hex: '#4a4a4d' },
      { code: '08', name: 'Light Grey', hex: '#b8b6b1' },
      { code: '07', name: 'White', hex: '#e8e6df' },
    ],
  },
  {
    name: 'Dyada',
    kind: 'stof',
    fabrics: [
      { code: '46', name: 'Light Blue', hex: '#8fb0cf' },
      { code: '60', name: 'Brick', hex: '#b15a47' },
      { code: '20', name: 'Mustard', hex: '#ca9a3a' },
      { code: '32', name: 'Green', hex: '#4f8a5b' },
      { code: '18', name: 'Warm Grey', hex: '#9a9186' },
      { code: '59', name: 'Dark Grey', hex: '#4a4a4d' },
      { code: '42', name: 'Blue', hex: '#3f6699' },
    ],
  },
  {
    name: 'Essential',
    kind: 'stof',
    fabrics: [
      { code: '8', name: 'Nimbus', hex: '#c9cdd0' },
      { code: '10', name: 'Paloma', hex: '#9aa0a3' },
      { code: '11', name: 'Frost', hex: '#d8dadb' },
      { code: '12', name: 'Anthracite', hex: '#3a3d40' },
      { code: '26', name: 'Egret', hex: '#e3ded2' },
      { code: '2', name: 'Peyote', hex: '#c8bca3' },
      { code: '6', name: 'Sedona', hex: '#b5673f' },
      { code: '9', name: 'Aragon', hex: '#7a8b6a' },
      { code: '27', name: 'Allure', hex: '#8a6d8e' },
      { code: '21', name: 'Saragosso', hex: '#3b5266' },
    ],
  },
  {
    name: 'Fresco',
    kind: 'stof',
    fabrics: [
      { code: '206', name: 'Lemon', hex: '#d9c24a' },
      { code: '403', name: 'Rattan', hex: '#c2a878' },
      { code: '500', name: 'Copper', hex: '#b06a3f' },
      { code: '140', name: 'Robusta', hex: '#6e5a44' },
      { code: '919', name: 'Ivy', hex: '#4a6347' },
      { code: '409', name: 'Celadon', hex: '#a7c0a3' },
      { code: '729', name: 'Seagrass', hex: '#8a9b78' },
      { code: '722', name: 'Pearl', hex: '#ddd7c8' },
      { code: '402', name: 'Almond', hex: '#cdbfa6' },
      { code: '723', name: 'Orchid', hex: '#c98aa0' },
      { code: '414', name: 'Tobacco', hex: '#7a5a3c' },
      { code: '700', name: 'Shadow', hex: '#4a4a48' },
      { code: '408', name: 'Titanium', hex: '#a8a9a6' },
      { code: '878', name: 'Steel', hex: '#7e8a90' },
      { code: '898', name: 'Lunar', hex: '#c5c8cb' },
    ],
  },
  {
    name: 'Tweed',
    kind: 'stof',
    fabrics: [
      { code: '319', name: 'Heron', hex: '#6a7a86' },
      { code: '490', name: 'Kombu', hex: '#4a5648' },
      { code: '439', name: 'Aquatic', hex: '#3f6e8a' },
      { code: '280', name: 'Sedge', hex: '#8a8a5c' },
      { code: '139', name: 'Steel', hex: '#7e8a90' },
      { code: '290', name: 'Gravel', hex: '#8c857a' },
      { code: '905', name: 'Concrete', hex: '#adaaa3' },
      { code: '910', name: 'Brindle', hex: '#9a8268' },
      { code: '110', name: 'Graphite', hex: '#44464a' },
    ],
  },
  {
    name: 'Hallingdal',
    kind: 'stof',
    fabrics: [
      { code: '103', name: 'Hallingdal 103', hex: '#e6e3da' },
      { code: '110', name: 'Hallingdal 110', hex: '#b9b6ad' },
      { code: '126', name: 'Hallingdal 126', hex: '#7c7b76' },
      { code: '116', name: 'Hallingdal 116', hex: '#5d6b76' },
      { code: '130', name: 'Hallingdal 130', hex: '#cba23c' },
      { code: '153', name: 'Hallingdal 153', hex: '#a23c33' },
      { code: '173', name: 'Hallingdal 173', hex: '#34506e' },
      { code: '180', name: 'Hallingdal 180', hex: '#4f6b4a' },
      { code: '227', name: 'Hallingdal 227', hex: '#3a3a3c' },
      { code: '368', name: 'Hallingdal 368', hex: '#7a8b6a' },
      { code: '687', name: 'Hallingdal 687', hex: '#b5673f' },
      { code: '764', name: 'Hallingdal 764', hex: '#6b5a8e' },
    ],
  },
  {
    name: 'Monza',
    kind: 'stof',
    fabrics: [
      { code: '45', name: 'Monza 45', hex: '#c9cdd0' },
      { code: '55', name: 'Monza 55', hex: '#8c8c8a' },
      { code: '58', name: 'Monza 58', hex: '#4a4a4d' },
      { code: '84', name: 'Monza 84', hex: '#b5673f' },
      { code: '08', name: 'Monza 08', hex: '#cba23c' },
      { code: '00', name: 'Monza 00', hex: '#e8e6df' },
      { code: '09', name: 'Monza 09', hex: '#4f6b4a' },
      { code: '66', name: 'Monza 66', hex: '#34506e' },
      { code: '27', name: 'Monza 27', hex: '#a23c33' },
    ],
  },
  {
    name: 'Sotega (leer)',
    kind: 'leer',
    fabrics: [
      { code: 'Fuchsgold', name: 'Fuchsgold', hex: '#b07a3c' },
      { code: 'Marone', name: 'Marone', hex: '#6e4630' },
      { code: 'Schoko', name: 'Schoko', hex: '#4a3528' },
      { code: 'Smoke', name: 'Smoke', hex: '#6a6560' },
      { code: 'Hellbeige', name: 'Hellbeige', hex: '#cabfa6' },
      { code: 'Carmin', name: 'Carmin', hex: '#8e3038' },
      { code: 'Forest', name: 'Forest', hex: '#3c5040' },
      { code: 'Ocean', name: 'Ocean', hex: '#335a72' },
      { code: 'Lichtgrau', name: 'Lichtgrau', hex: '#b8b6b1' },
      { code: 'Platin', name: 'Platin', hex: '#9a9a98' },
      { code: 'Anthrazit', name: 'Anthrazit', hex: '#3a3d40' },
      { code: 'Schwarz', name: 'Schwarz', hex: '#2a2a2c' },
    ],
  },
]

// Standaard-stof: Milu Mushroom (warm grijs/greige — zoals de referentiebank).
export const DEFAULT_FABRIC: Fabric = COLLECTIONS[1].fabrics[6]
