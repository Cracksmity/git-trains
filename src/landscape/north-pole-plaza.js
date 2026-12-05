// Track 1 of the North Pole skyline: North Pole Square.
// Victorian red-brick toy workshops, tall clock tower (five minutes to midnight),
// curved illuminated colonnade arcade, colossal golden-lit Christmas tree with star,
// gathered red-clad elves, snowy Arctic foothills and night-only Aurora Borealis.

import { rng } from '../graphics/pixel.js';
import { line, polygon } from '../graphics/pixel-shapes.js';

/** Paint a shimmering curtain of Aurora Borealis. When `strip` is true, match Track 2's sky inks in daylight. */
export function paintAurora(g, x0, x1, baseY, amp, freq, phase, strip = false) {
  for (let x = x0; x <= x1; x++) {
    const t = (x - x0) / Math.max(1, x1 - x0);
    const fade = Math.sin(t * Math.PI);
    if (fade < 0.1) continue;
    const cy = Math.round(baseY + amp * Math.sin(x * freq + phase));
    const tall = Math.max(3, Math.round(fade * (10 + 5 * Math.sin(x * 0.23 + phase))));
    for (let dy = 0; dy < tall; dy++) {
      const y = cy - dy;
      if (y < 1 || y >= g.h) continue;
      // Bright folded lower rim rising into softer vertical shimmering rays.
      const bright = dy <= 1 || (dy === 2 && x % 2 === 0);
      const ray = dy < tall * 0.55 ? (x + dy) % 2 === 0 : (x % 3 === 0 && dy % 2 === 0);
      if (!bright && !ray) continue;
      if (strip) {
        const cur = g.get(x, y);
        if (cur === '@npSky0') g.set(x, y, bright ? '@npAuroraHi0' : '@npAurora0');
        else if (cur === '@npSky1') g.set(x, y, bright ? '@npAuroraHi1' : '@npAurora1');
      } else {
        g.set(x, y, bright ? '@auroraHi' : '@aurora');
      }
    }
  }
}

/** Paint a layered snow-dusted evergreen pine tree anchored at (cx, bottom). */
export function paintPine(g, cx, bottom, h, snow = true) {
  g.vline(cx, bottom - 3, 4, '@npTrunk');
  const layers = Math.max(3, Math.floor((h - 2) / 3));
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const y = bottom - h + Math.round(t * (h - 4));
    const hw = Math.max(1, Math.round(1 + t * (h * 0.34)));
    for (let dy = 0; dy < 3; dy++) {
      const rowY = y + dy;
      if (rowY >= bottom - 1) continue;
      const rw = hw + (dy === 2 ? 1 : dy === 0 ? -1 : 0);
      if (rw < 0) continue;
      g.hline(cx - rw, rowY, rw * 2 + 1, dy === 2 ? '@npPineShade' : '@npPine');
      if (rw >= 1) g.hline(cx - rw, rowY, Math.max(1, Math.ceil(rw * 0.7)), '@npPineHi');
      if (snow && dy === 0 && rw >= 1) {
        g.set(cx - rw, rowY, '@npSnow');
        g.set(cx + rw, rowY, '@npSnowShade');
      }
    }
  }
  g.set(cx, bottom - h, snow ? '@npSnowHi' : '@npPineHi');
}

function paintMountains(g, base) {
  // Left distant snowy Arctic peaks (kept low so the station sign & plaque stay clear).
  polygon(g, [[0, base], [0, base - 16], [18, base - 25], [34, base - 19], [52, base - 26], [76, base - 17], [104, base - 12], [122, base]], '@npPeak');
  polygon(g, [[18, base - 25], [27, base - 18], [14, base - 17]], '@npSnowShade');
  polygon(g, [[52, base - 26], [62, base - 18], [46, base - 18]], '@npSnowShade');
  for (const [px, py] of [[18, base - 25], [52, base - 26]]) {
    g.hline(px - 2, py + 1, 5, '@npSnow');
    g.set(px, py, '@npSnowHi');
  }
  // Right snowy Arctic peaks beneath the moon (moon sits at x=392, y=20).
  polygon(g, [[340, base], [362, base - 22], [386, base - 30], [412, base - 23], [434, base - 29], [448, base - 20], [448, base]], '@npPeakShade');
  polygon(g, [[386, base - 30], [399, base - 18], [375, base - 19]], '@npPeak');
  polygon(g, [[434, base - 29], [444, base - 19], [425, base - 20]], '@npPeak');
  for (const [px, py] of [[386, base - 30], [434, base - 29]]) {
    g.hline(px - 2, py + 1, 5, '@npSnow');
    g.hline(px - 4, py + 2, 7, '@npSnowShade');
    g.set(px, py, '@npSnowHi');
  }
}

function paintArcade(g, base) {
  // Curved red-brick colonnade framing the North Pole tree plaza (x = 154..334).
  const yTop = base - 22;
  g.rect(154, yTop, 180, 22, '@npBrickShade');
  g.rect(154, yTop + 2, 180, 20, '@npBrick');
  // Snowy cornice & golden string lights running across the top of the arcade.
  g.hline(154, yTop - 1, 180, '@npSnow');
  g.hline(154, yTop, 180, '@npStone');
  for (let x = 157; x < 332; x += 4) g.set(x, yTop + 1, '@npTreeGlow');
  // Repeating illuminated arches (each 8 px pitch: 5 px glowing arch + 3 px brick pier).
  for (let x = 158; x + 6 <= 332; x += 8) {
    g.rect(x, yTop + 5, 5, 16, '@npRecess');
    g.hline(x + 1, yTop + 4, 3, '@npStone');
    g.rect(x + 1, yTop + 6, 3, 14, '@npArchGlow');
    g.rect(x + 2, yTop + 7, 1, 12, '@npWin');
    g.hline(x + 1, yTop + 5, 3, '@npBrickLit');
  }
}

function paintClockTower(g, x, base) {
  // Tall Victorian red-brick bell & clock tower on the left of the plaza (x = 96..116).
  const w = 19;
  const cx = x + 9;
  // Brick shaft with cream stone corner quoins.
  g.rect(x + 1, base - 48, w - 2, 48, '@npBrick');
  g.rect(x + w - 5, base - 48, 4, 48, '@npBrickShade');
  for (let y = base - 46; y < base - 2; y += 3) {
    g.set(x + 1, y, '@npStone');
    g.set(x + w - 2, y, '@npStoneShade');
  }
  // Stone string courses / cornices.
  for (const cy of [base - 49, base - 34, base - 18]) {
    g.hline(x, cy, w, '@npStone');
    g.hline(x, cy - 1, w, '@npSnow');
  }
  // Glowing round clock face set to 11:55 (five minutes to midnight!).
  g.rect(cx - 3, base - 44, 7, 7, '@npStone');
  g.rect(cx - 2, base - 43, 5, 5, '@npWinBright');
  g.set(cx, base - 41, '@npRecess'); // center hub
  g.vline(cx, base - 43, 2, '@npRecess'); // minute hand near 12
  g.set(cx - 1, base - 42, '@npRecess'); // hand near 11
  // Narrow glowing arched windows below the clock.
  for (const wy of [base - 30, base - 14]) {
    for (const dx of [4, 12]) {
      g.rect(x + dx, wy, 3, 7, '@npRecess');
      g.rect(x + dx + 1, wy + 1, 1, 5, '@npWin');
    }
  }
  // Open belfry stage & steep snow-dusted dark spire.
  g.rect(x + 3, base - 56, w - 6, 7, '@npBrickLit');
  g.rect(cx - 2, base - 54, 5, 5, '@npRecess');
  g.rect(cx - 1, base - 53, 3, 3, '@npStarGold'); // golden bell
  polygon(g, [[x + 1, base - 56], [cx, base - 68], [x + w - 2, base - 56]], '@npRoof');
  line(g, x + 2, base - 56, cx, base - 68, '@npSnow');
  line(g, x + 3, base - 56, cx, base - 67, '@npSnowShade');
  g.vline(cx, base - 71, 3, '@npStarGold'); // golden finial
}

function paintWorkshop(g, x, base, w, h, chimneys = []) {
  // Multi-story Victorian red-brick workshop with mansard roof, stone pilasters & lit arches.
  const top = base - h;
  const roofH = 6;
  const wallTop = top + roofH;
  // Smoke-puffing brick chimneys behind the mansard roof.
  for (const cx of chimneys) {
    g.rect(cx, top - 6, 4, 8, '@npBrickShade');
    g.hline(cx - 1, top - 6, 6, '@npStone');
    g.hline(cx, top - 7, 4, '@npSnow');
    // Subtle vertical smoke drift pixels above the chimney.
    g.set(cx + 1, top - 9, '@npSnowShade');
    g.set(cx + 2, top - 11, '@npSnowShade');
  }
  // Snow-draped dark slate mansard roof.
  polygon(g, [[x - 1, wallTop], [x + 3, top], [x + w - 4, top], [x + w, wallTop]], '@npRoof');
  g.hline(x + 3, top, w - 6, '@npSnowHi');
  g.hline(x + 2, top + 1, w - 4, '@npSnow');
  g.hline(x + 1, top + 2, w - 2, '@npSnowShade');
  // Brick facade & warm golden cornice string lights.
  g.rect(x, wallTop, w, base - wallTop, '@npBrick');
  g.rect(x + w - 4, wallTop, 4, base - wallTop, '@npBrickShade');
  g.hline(x - 1, wallTop, w + 2, '@npStone');
  for (let lx = x + 1; lx < x + w - 1; lx += 3) g.set(lx, wallTop + 1, '@npTreeGlow');
  // Vertical cream stone pilasters dividing the bays.
  for (let px = x; px <= x + w - 2; px += 12) {
    g.vline(px, wallTop + 1, base - wallTop - 1, '@npStone');
  }
  // Rows of tall warm-lit multi-pane arched windows.
  const rows = h >= 36 ? [wallTop + 5, wallTop + 15, wallTop + 24] : [wallTop + 5, wallTop + 14];
  for (const wy of rows) {
    if (wy + 6 >= base) continue;
    for (let wx = x + 3; wx + 6 < x + w - 1; wx += 12) {
      g.rect(wx, wy, 7, 6, '@npRecess');
      g.rect(wx + 1, wy + 1, 5, 4, '@npWin');
      g.hline(wx + 1, wy + 1, 5, '@npWinBright');
      g.vline(wx + 3, wy + 1, 4, '@npRecess'); // window mullion
      g.hline(wx, wy - 1, 7, '@npBrickLit');
    }
  }
}

function paintGiantTree(g, cx, base) {
  // Colossal 74-px North Pole Christmas tree centered at cx = 244.
  const topY = base - 74;
  const trunkTop = base - 5;
  // Warm light pool & snowy plinth at the base of the tree.
  g.rect(cx - 28, base - 3, 57, 3, '@npArchGlow');
  g.hline(cx - 26, base - 2, 53, '@npWin');
  g.rect(cx - 4, trunkTop, 9, 5, '@npTrunk');

  // Sculpted evergreen bough tiers from topY to trunkTop.
  const treeH = trunkTop - topY;
  for (let dy = 0; dy < treeH; dy++) {
    const y = topY + dy;
    const t = dy / treeH;
    // Tiered bough scalloping every 6 rows so it reads as lush fir branches, not a flat cone.
    const tier = dy % 6;
    const flare = tier === 5 ? 2 : tier === 4 ? 1 : tier === 0 ? -1 : 0;
    const hw = Math.max(1, Math.round(1 + t * 22 + flare * Math.min(1, t * 2.2)));
    for (let dx = -hw; dx <= hw; dx++) {
      const x = cx + dx;
      const edge = Math.abs(dx) >= hw - 1;
      const shade = dx > Math.floor(hw * 0.35) || tier === 5;
      const lit = dx < -Math.floor(hw * 0.25) && tier <= 2;
      g.set(x, y, lit ? '@npPineHi' : shade ? '@npPineShade' : '@npPine');
      // Snow-dusted outer bough tips on every second tier.
      if (edge && tier <= 1 && dy > 4) g.set(x, y, dx < 0 ? '@npSnow' : '@npSnowShade');
    }
  }

  // Sweeping spiral golden fairy-light garlands wrapping down the tree.
  for (let band = 0; band < 7; band++) {
    const y0 = topY + 7 + band * 9;
    const t = (y0 - topY) / treeH;
    const hw = Math.max(2, Math.round(1 + t * 21));
    for (let dx = -hw + 1; dx <= hw - 1; dx++) {
      const y = y0 + Math.round(((dx + hw) / (2 * hw)) * 4);
      if (y >= trunkTop - 1) continue;
      if ((dx + band) % 2 === 0) g.set(cx + dx, y, (dx + band) % 4 === 0 ? '@npStarGold' : '@npTreeGlow');
    }
  }

  // Festive jewel-toned ornaments scattered across the boughs.
  const rand = rng(1225);
  const ornaments = ['@npOrnRed', '@npStarGold', '@npOrnCyan', '@npOrnRed', '@npTreeGlow'];
  for (let i = 0; i < 42; i++) {
    const dy = 8 + Math.floor(rand() * (treeH - 12));
    const hw = Math.max(1, Math.round((dy / treeH) * 20) - 2);
    const dx = Math.round((rand() * 2 - 1) * hw);
    g.set(cx + dx, topY + dy, ornaments[i % ornaments.length]);
  }

  // Radiant golden star crowning the tree (cx, topY - 2).
  const sy = topY - 2;
  g.rect(cx - 1, sy - 1, 3, 3, '@npStarGold');
  g.vline(cx, sy - 4, 9, '@npStarGold');
  g.hline(cx - 4, sy, 9, '@npStarGold');
  g.set(cx, sy, '@npWinBright');
  for (const [dx, dy] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) g.set(cx + dx, sy + dy, '@npTreeGlow');
}

function paintElves(g, base) {
  // Sea of tiny red-clad elves gathered around the base of the great Christmas tree.
  const rand = rng(2512);
  for (const [from, to] of [[176, 218], [270, 312]]) {
    for (let x = from; x <= to; x += 3) {
      if (rand() < 0.22) continue;
      const y = base - 2 - (rand() < 0.4 ? 1 : 0);
      g.rect(x, y - 2, 2, 3, '@npElfCoat'); // red winter coat
      g.set(x, y - 3, '@npElfFace'); // face
      g.set(x, y - 4, '@npOrnRed'); // pointed elf cap
    }
  }
}

function paintLamppost(g, x, base) {
  g.vline(x, base - 10, 9, '@npRoof');
  g.hline(x - 1, base - 2, 3, '@npRoof');
  g.rect(x - 2, base - 13, 5, 4, '@npLampGlow');
  g.rect(x - 1, base - 12, 3, 3, '@npRoof');
  g.set(x, base - 11, '@npWinBright');
  g.set(x, base - 13, '@npSnow');
}

/** Paint the North Pole Plaza behind Track 1 (448 x GY0). */
export function paintNorthPolePlaza(g, base) {
  // Shimmering night-only Aurora Borealis avoiding station sign (left) and moon (x~392).
  paintAurora(g, 118, 208, 22, 3, 0.08, 0.4);
  paintAurora(g, 276, 368, 24, 4, 0.07, 1.9);

  paintMountains(g, base);
  // Curved red-brick colonnade arcade wrapping the square.
  paintArcade(g, base);

  // Far-left low snowy workshops tucked beneath the station sign (kept below y = 52).
  paintWorkshop(g, 2, base, 38, 24);
  paintWorkshop(g, 42, base, 42, 27, [62]);
  // Grand left Clock Tower & Toy Workshop wing.
  paintClockTower(g, 96, base);
  paintWorkshop(g, 117, base, 48, 39, [132]);

  // Grand right stepped Victorian Toy Factory wings & cozy snowy guardhouse.
  paintWorkshop(g, 324, base, 44, 42, [342]);
  paintWorkshop(g, 366, base, 34, 34, [382]);
  paintWorkshop(g, 400, base, 24, 23);

  // Snow-dusted evergreens framing the edges of the plaza.
  for (const [px, ph] of [[87, 15], [428, 19], [438, 15], [445, 11]]) paintPine(g, px, base - 1, ph);

  // Centerpiece colossal Christmas tree & red-clad elves.
  paintGiantTree(g, 244, base);
  paintElves(g, base);

  // Warm Victorian lampposts lining the snowy plaza promenade.
  for (const lx of [84, 169, 319, 395]) paintLamppost(g, lx, base - 1);

  // Crisp snow-covered plaza apron meeting the frosty rails.
  g.hline(0, base - 2, g.w, '@npSnowShade');
  g.hline(0, base - 1, g.w, '@npSnow');
}
