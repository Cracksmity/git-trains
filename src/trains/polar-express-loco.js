// Polar Express steam locomotive: Berkshire 2-8-4 (inspired by Pere Marquette 1225)
// coupled to its coal tender, drawn facing right in a 104x30 pixel grid.
// Uses hand-painted edges (`painted: true`) and whitewall rims on the 4 driving wheels.

import { Grid } from '../graphics/pixel.js';
import { LOCO_ROWS } from './geometry.js';

const INKS = {
  o: '#11141c', // deep silhouette outline
  k: '#1b202b', // charcoal-black boiler & tender body
  d: '#272e3d', // mid-dark steel shadow / cylinders
  m: '#3f495c', // boiler & tender sheen
  h: '#68768f', // crisp highlight along top of boiler & smokebox edge
  w: '#dce3ee', // iconic white running-board & cab sill stripe
  b: '#e4bd68', // brass bell, whistle, cab badge & tender trim line
  B: '#b98e3d', // darker brass shade
  r: '#b5343f', // tiny red builder's diamond on the smokebox
  g: '#c79b52', // warm cab window tint
  G: '#ffe494', // bright glowing cab window highlight
  l: '#fff7c4', // central smokebox headlight (anchors the night light cone)
  c: '#222630', // coal heap dark
  C: '#495264', // coal heap glints
};

function rowsOf(grid) {
  return Array.from({ length: grid.h }, (_, y) =>
    grid.cells.slice(y * grid.w, (y + 1) * grid.w).map((pixel) => pixel ?? '.').join(''));
}

function paintTender(g) {
  // Coal bunker heap rising above the tender deck (x = 7..30, y = 6..8).
  g.hline(10, 6, 17, 'o');
  g.hline(8, 7, 21, 'c');
  for (const x of [11, 15, 19, 24]) g.set(x, 7, 'C');
  g.hline(6, 8, 25, 'c');
  for (const x of [9, 14, 20, 26]) g.set(x, 8, 'C');

  // Tender tank body (x = 1..33, y = 8..22): stepped high collar at the coal bunker.
  g.rect(1, 9, 33, 14, 'k');
  g.rect(5, 8, 25, 2, 'k');
  g.hline(5, 8, 25, 'h');
  g.hline(2, 9, 3, 'h');
  g.hline(30, 9, 4, 'h');
  // Subtle top bevel & side panel shading.
  g.hline(2, 10, 31, 'd');
  g.hline(2, 11, 31, 'm');
  g.hline(2, 19, 31, 'd');
  // Rear ladder / grab iron and front bunker bulkhead edge.
  g.vline(1, 9, 14, 'o');
  g.vline(2, 10, 12, 'd');
  g.vline(33, 9, 14, 'o');
  // Golden decorative side emblem strip (abstract gold, no brand text).
  g.hline(7, 15, 21, 'b');
  for (const x of [11, 17, 23]) g.set(x, 15, 'B');
  // Crisp sill & dark underframe.
  g.hline(1, 21, 33, 'w');
  g.rect(1, 22, 33, 2, 'o');
  // Two dark tender truck side-frames over the 4 small wheels (x = 6, 12, 23, 29).
  for (const tx of [3, 20]) {
    g.rect(tx, 24, 13, 3, 'o');
    g.hline(tx + 1, 25, 11, 'd');
  }
}

function paintCab(g) {
  // Drawbar / vestibule bridge connecting tender and cab (x = 34..36).
  g.rect(34, 15, 3, 7, 'o');
  g.hline(34, 16, 3, 'd');
  g.hline(34, 21, 3, 'd');

  // Cab roof (overhanging gently toward the tender, rising above the boiler).
  g.hline(36, 4, 16, 'o');
  g.hline(37, 5, 15, 'h');
  g.rect(37, 6, 15, 12, 'k');
  g.vline(37, 6, 12, 'o');
  g.vline(51, 6, 12, 'd');
  // Warm glowing cab side window (x = 41..47, y = 7..12).
  g.rect(40, 7, 9, 6, 'o');
  g.rect(41, 8, 7, 4, 'G');
  g.hline(41, 11, 7, 'g');
  g.vline(44, 8, 4, 'o'); // window mullion
  // Small golden number-plate pip below cab window.
  g.hline(42, 14, 5, 'b');
  g.set(44, 14, 'B');
  // Iconic crisp white trim beneath cab and firebox ashpan.
  g.hline(37, 16, 15, 'w');
  g.rect(37, 17, 15, 5, 'd');
  g.hline(38, 18, 13, 'k');
  g.hline(38, 21, 13, 'o');
  // Trailing truck frame (over the 2 trailing wheels at x = 42, 48).
  g.rect(39, 23, 13, 3, 'o');
  g.hline(40, 24, 11, 'd');
}

function paintBoilerAndFront(g) {
  // Boiler domes & fittings along the crown (y = 3..6).
  g.vline(59, 5, 2, 'b'); // brass safety valves / whistle
  g.set(60, 5, 'B');
  // Long sand dome (x = 64..74, y = 4..6) and steam dome (x = 77..82, y = 4..6).
  g.hline(65, 4, 9, 'o');
  g.hline(64, 5, 11, 'h');
  g.hline(64, 6, 11, 'k');
  g.hline(78, 4, 4, 'o');
  g.hline(77, 5, 6, 'h');
  g.hline(77, 6, 6, 'k');
  // Smokestack / chimney at the front (x = 88..91, y = 3..6; smoke column = 89).
  g.rect(88, 3, 4, 4, 'o');
  g.hline(88, 3, 4, 'h');
  g.rect(89, 4, 2, 3, 'k');
  // Brass bell mounted ahead of the stack (x = 93..95, y = 4..6).
  g.set(94, 4, 'b');
  g.hline(93, 5, 3, 'b');
  g.set(95, 5, 'B');

  // Main cylindrical boiler barrel (x = 52..96, y = 6..16).
  g.rect(52, 6, 44, 10, 'k');
  g.hline(52, 6, 44, 'o');
  g.hline(52, 7, 44, 'm');
  g.hline(52, 8, 44, 'h'); // specular cylindrical highlight
  g.hline(52, 13, 44, 'd');
  g.hline(52, 14, 44, 'k');
  // Subtle boiler jacket bands & piping.
  for (const bx of [59, 68, 77, 85]) g.vline(bx, 7, 7, 'o');
  // Slightly lighter gunmetal smokebox front section (x = 86..96).
  g.rect(86, 7, 10, 8, 'd');
  g.hline(86, 8, 10, 'h');
  g.hline(86, 9, 10, 'm');
  // Tiny red builder's diamond plate on the smokebox side (like Pere Marquette 1225).
  g.set(89, 11, 'r');
  g.set(90, 11, 'r');
  // Air compressor / side reservoir tanks along the lower boiler flank.
  g.rect(61, 11, 12, 3, 'o');
  g.hline(62, 12, 10, 'm');

  // Iconic white running-board stripe stepping down toward the pilot deck!
  g.hline(52, 15, 42, 'w');
  g.hline(52, 16, 40, 'o');
  g.vline(93, 15, 4, 'w');
  g.hline(93, 18, 6, 'w');

  // Rounded smokebox front face + central warm glowing headlight ('l').
  g.rect(96, 7, 2, 11, 'd');
  g.vline(97, 8, 9, 'o');
  g.vline(98, 9, 5, 'd');
  g.set(97, 7, 'b'); // top front marker lamp
  g.rect(98, 10, 2, 3, 'l'); // bright central headlight (anchors night headlightBeam)
  g.set(97, 11, 'b');

  // Chassis frame & heavy steam cylinder block behind the pilot.
  g.rect(52, 17, 40, 5, 'o');
  g.hline(53, 18, 36, 'd');
  g.rect(90, 17, 7, 6, 'k');
  g.hline(91, 17, 5, 'm');
  g.hline(91, 18, 5, 'h');
  g.vline(96, 18, 5, 'o');

  // Pilot beam & sloped slatted cowcatcher (x = 97..103, y = 19..28).
  g.rect(97, 19, 3, 3, 'k');
  g.hline(97, 19, 3, 'h');
  for (let row = 0; row < 7; row++) {
    const y = 22 + row;
    const end = 98 + Math.min(5, Math.floor((row * 5) / 6));
    g.hline(97, y, end - 96, row % 2 === 0 ? 'k' : 'd');
    g.set(end, y, row % 2 === 0 ? 'h' : 'm');
  }
  g.hline(96, 28, 8, 'o');
}

/** Build the 104x30 Polar Express Berkshire 2-8-4 steam locomotive + coal tender. */
export function polarLocomotive() {
  const g = new Grid(104, LOCO_ROWS);
  paintTender(g);
  paintCab(g);
  paintBoilerAndFront(g);
  return {
    w: g.w,
    rows: rowsOf(g),
    painted: true,
    inks: INKS,
    smoke: 89,
    wheels: {
      d: 9,
      // 4 big driving wheels (the -8- of 2-8-4) with iconic whitewall rims and connecting rod.
      drive: [57, 67, 77, 87],
      // 4 tender truck wheels + 2 trailing firebox wheels + 1 leading pilot wheel.
      small: [6, 12, 23, 29, 42, 48, 95],
      rod: true,
      color: '#202633',
      rim: '#dce3ee',
    },
  };
}
