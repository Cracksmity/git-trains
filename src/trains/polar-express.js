// Polar Express preset model: Pere Marquette 1225 Berkshire 2-8-4 steam locomotive
// with coal tender, pulling heavyweight steel-blue & burgundy Pullman coaches and a
// curved observation tail car. Palette + winBand also drive the calendar mini-train.

import { polarLocomotive } from './polar-express-loco.js';

export const POLAR_EXPRESS = {
  id: 'polar-express',
  name: 'Polar Express',
  coach: 'polar',
  carWidth: 54,
  pal: {
    outline: '#141822',
    gangway: '#1e232e',
    wheel: '#242a36',
    skirt: '#252c39',
    roofHi: '#5e6f84',
    roof: '#1f2531',
    roofVent: '#161a24',
    upper: '#3f6891',
    body: '#3f6891',
    bodyHi: '#5984ad',
    bodyLo: '#2b4b6d',
    trim: '#e4bd68',
    dark: '#1b202b',
    glass: '#5b4b3f',
    glassHi: '#9b8362',
    door: '#2f5072',
    doorHi: '#4a7096',
  },
  winBand: '#7c2432',
  bands: [...'tbbaldd'],
  row3: 't',
  win: { y0: 6, y1: 11 },
  doors: 2,
  pant: null,
  roofBoxes: false,
  loco: polarLocomotive(),
};
