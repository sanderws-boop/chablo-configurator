# Chablo Configurator

Web-configurator voor het Pode **Chablo** (R41) modulaire bankensysteem, gebouwd voor
[Stellingwonen](https://www.stellingwonen.nl). Kies elementen, plaats ze op een
schaakbord-raster, draai en versleep ze, en bekleed de bank met echte Pode-stofcollecties —
met een live 3D-render.

**Live:** https://sanderws-boop.github.io/chablo-configurator/

## Functies

- Alle 23 R41 Chablo-elementen (banken, 1-/2.5-/3-/3.5-zits, chaiselongues, verbindings-sofa's, hockers)
- Raster-plaatsing: klik om te plaatsen, sleep om te verplaatsen, draai per 90°, Backspace/Delete verwijdert
- Pode-bekledingscollecties (Evla, Milu, Dive, Hallingdal, leer …) met live herkleuren
- 3D-render via react-three-fiber (.3ds-modellen)

## Lokaal draaien

```bash
npm install
npm run dev
```

## Stack

React · react-three-fiber · three.js · Vite · TypeScript

## Hosting

Een push naar `main` bouwt en publiceert automatisch naar GitHub Pages
(zie `.github/workflows/deploy.yml`).
