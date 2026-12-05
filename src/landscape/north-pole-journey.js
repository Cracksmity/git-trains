// Lower tracks of the North Pole journey (each fills exact height = 40 rows):
//   Track 2: Glacier Gulch spiral snowy mountain + illuminated stone viaduct over the frozen sea.
//   Track 3: Quiet snowy midnight town & frosted pine forest where the journey begins.

import { rng } from '../graphics/pixel.js';
import { line, polygon } from '../graphics/pixel-shapes.js';
import { paintAurora, paintPine } from './north-pole-plaza.js';

function stripSky(g, base, height, seed) {
  const bands = [['@npSky0', height], ['@npSky1', 28], ['@npHorizon', 18]];
  for (const [color, top] of bands) g.rect(0, base - top, g.w, top, color);
  for (const [color, top] of bands.slice(1)) {
    const y = base - top;
    for (let x = 0; x < g.w; x++) {
      if (x % 4 === 0) g.set(x, y - 3, color);
      if (x % 2 === 1) g.set(x, y - 2, color);
      if (x % 4 !== 3) g.set(x, y - 1, color);
    }
  }
  const rand = rng(seed);
  for (let i = 0; i < 20; i++) {
    g.set(Math.floor(rand() * g.w), base - height + 1 + Math.floor(rand() * 12), '@npStar');
  }
}

function paintDistantNorthPole(g, x0, horizon) {
  // Distant sparkling silhouette of the North Pole city shining across the frozen sea (Image 10).
  polygon(g, [
    [x0, horizon], [x0 + 10, horizon - 4], [x0 + 18, horizon - 4], [x0 + 24, horizon - 8],
    [x0 + 30, horizon - 8], [x0 + 36, horizon - 4], [x0 + 44, horizon - 4], [x0 + 54, horizon],
  ], '@npBrickShade');
  // Miniature radiant central tree & star spire.
  polygon(g, [[x0 + 23, horizon - 4], [x0 + 27, horizon - 12], [x0 + 31, horizon - 4]], '@npTreeGlow');
  g.set(x0 + 27, horizon - 13, '@npWinBright');
  for (let x = x0 + 6; x < x0 + 48; x += 3) {
    g.set(x, horizon - 1 - ((x * 7) % 3), x % 2 === 0 ? '@npTreeGlow' : '@npWinBright');
  }
}

function paintViaduct(g, x0, x1, base) {
  // Multi-arch illuminated stone/brick viaduct curving over the frozen sea (Image 10).
  const deckY = base - 14;
  // Snow-dusted stone parapet deck.
  g.rect(x0, deckY, x1 - x0, 3, '@npViaduct');
  g.hline(x0, deckY, x1 - x0, '@npSnow');
  g.hline(x0, deckY + 2, x1 - x0, '@npViaductLit');
  // Arched stone piers dipping down to the ice with warm golden fairy lights tucked in each arch.
  const pitch = 18;
  for (let x = x0; x < x1; x += pitch) {
    const pierW = 5;
    const archW = pitch - pierW;
    g.rect(x, deckY + 3, pierW, base - (deckY + 3), '@npViaduct');
    g.vline(x + 1, deckY + 3, base - (deckY + 3), '@npViaductLit');
    const ax0 = x + pierW;
    const ax1 = Math.min(x1 - 1, ax0 + archW - 1);
    if (ax1 - ax0 < 4) continue;
    // Rounded arch spandrels & warm fairy-light rim beneath the arch.
    g.hline(ax0, deckY + 3, ax1 - ax0 + 1, '@npViaduct');
    g.set(ax0, deckY + 4, '@npViaduct');
    g.set(ax1, deckY + 4, '@npViaduct');
    for (let lx = ax0 + 1; lx < ax1; lx += 2) {
      g.set(lx, deckY + 4 + (lx === ax0 + 1 || lx === ax1 - 1 ? 1 : 0), '@npTreeGlow');
    }
    // Warm golden reflection shimmer on the frozen ice directly under the illuminated arch.
    g.hline(ax0 + 2, base - 4, Math.max(2, ax1 - ax0 - 3), '@npArchGlow');
    g.hline(ax0 + 3, base - 2, Math.max(1, ax1 - ax0 - 5), '@npWin');
  }
}

function paintGlacierGulch(g, cx, base) {
  // Iconic steep craggy spiral-terraced snowy peak (Image 8), rising 39 px tall.
  const peakY = base - 39;
  // Dramatic steep rocky alpine silhouette.
  polygon(g, [
    [cx - 60, base], [cx - 42, base - 12], [cx - 28, base - 21], [cx - 19, base - 30],
    [cx - 9, base - 35], [cx - 2, peakY], [cx + 4, peakY + 3], [cx + 12, base - 31],
    [cx + 19, base - 25], [cx + 28, base - 18], [cx + 44, base - 12], [cx + 58, base],
  ], '@npPeakShade');
  // Moonlit left snow & glacier ridge faces.
  polygon(g, [
    [cx - 58, base], [cx - 41, base - 12], [cx - 27, base - 21], [cx - 18, base - 30],
    [cx - 8, base - 35], [cx - 2, peakY], [cx + 1, peakY + 5], [cx - 2, base - 20], [cx - 14, base],
  ], '@npPeak');
  // Bright craggy snow summit cap & diagonal ridges.
  polygon(g, [
    [cx - 16, base - 29], [cx - 8, base - 35], [cx - 2, peakY], [cx + 4, peakY + 3],
    [cx + 11, base - 29], [cx + 2, base - 27], [cx - 6, base - 24],
  ], '@npSnow');
  line(g, cx - 8, base - 35, cx - 2, peakY, '@npSnowHi');
  g.hline(cx - 4, peakY + 1, 6, '@npSnowHi');
  g.hline(cx - 2, peakY, 4, '@npSnowHi');

  // Three ascending spiral track ledges carved steeply around Glacier Gulch!
  const ledges = [
    [cx - 44, base - 7, cx + 41, base - 13],
    [cx - 28, base - 17, cx + 24, base - 22],
    [cx - 16, base - 26, cx + 13, base - 30],
  ];
  for (const [x0, y0, x1, y1] of ledges) {
    line(g, x0, y0, x1, y1, '@npSnowHi');
    line(g, x0, y0 + 1, x1, y1 + 1, '@npSnowShade');
  }
  // Tiny dark snow-dusted pines clinging along the snowy switchbacks.
  for (const [px, py, ph] of [
    [cx - 32, base - 15, 7], [cx - 23, base - 18, 8], [cx + 18, base - 19, 7],
    [cx + 31, base - 13, 9], [cx - 46, base - 5, 8], [cx + 46, base - 5, 8],
  ]) {
    paintPine(g, px, py, ph);
  }
}

/** Track 2 (40 rows): frozen sea, illuminated viaduct, Glacier Gulch spiral peak & aurora. */
export function paintGlacierViaduct(g, base, height) {
  stripSky(g, base, height, 612);
  // Shimmering Aurora Borealis over the right alpine sky (sky-matched so invisible in daylight).
  paintAurora(g, 314, 442, base - 25, 3, 0.08, 1.1, true);

  const horizon = base - 17;
  // Distant jagged icy peaks along the horizon.
  polygon(g, [[66, horizon], [88, horizon - 9], [108, horizon - 4], [128, horizon - 11], [154, horizon - 5], [182, horizon - 8], [202, horizon]], '@npPeak');
  for (const [px, py] of [[88, horizon - 9], [128, horizon - 11], [182, horizon - 8]]) {
    g.hline(px - 2, py + 1, 5, '@npSnow');
    g.set(px, py, '@npSnowHi');
  }
  paintDistantNorthPole(g, 14, horizon);

  // Frozen moonlit lake / icy sea across the lower band.
  g.rect(0, horizon, g.w, base - horizon, '@npIce');
  const rand = rng(712);
  for (let y = horizon + 1; y < base - 1; y++) {
    for (let x = 0; x < g.w; x += 6 + Math.floor(rand() * 14)) {
      const len = 4 + Math.floor(rand() * 12);
      g.hline(x, y, Math.min(len, g.w - x), rand() < 0.45 ? '@npIceGlint' : '@npIceDeep');
    }
  }
  g.hline(0, horizon, g.w, '@npIceGlint');

  // Right snowy alpine foothill slope & varied frosted pines.
  polygon(g, [[310, base], [346, base - 18], [390, base - 14], [430, base - 20], [448, base - 15], [448, base]], '@npSnowShade');
  polygon(g, [[320, base], [352, base - 14], [398, base - 10], [448, base - 12], [448, base]], '@npSnow');
  for (const [px, py, ph] of [[334, base - 5, 11], [349, base - 3, 15], [362, base - 6, 9], [386, base - 4, 13], [404, base - 3, 16], [420, base - 5, 10], [436, base - 3, 14]]) {
    paintPine(g, px, py, ph);
  }

  // Focal landmarks: Glacier Gulch spiral peak and illuminated frozen-sea viaduct.
  paintGlacierGulch(g, 258, base - 1);
  paintViaduct(g, 0, 192, base - 1);

  // Crisp snowy rail shelf along the bottom row.
  g.hline(0, base - 1, g.w, '@npSnow');
}

function paintSnowyHouse(g, x, base, w, wallH, style) {
  const top = base - wallH;
  const roofH = 6 + (w > 24 ? 1 : 0);
  const peakX = x + Math.floor(w / 2);
  const wall = style === 'brick' ? '@npBrick' : style === 'slate' ? '@npSlateWall' : '@npWood';
  const wallLit = style === 'brick' ? '@npBrickLit' : style === 'slate' ? '@npSlateWallLit' : '@npWoodLit';
  // Brick chimney with cozy smoke wisp.
  const chX = x + w - 6;
  g.rect(chX, top - roofH - 2, 3, 6, '@npBrickShade');
  g.hline(chX, top - roofH - 3, 3, '@npSnow');
  g.set(chX + 1, top - roofH - 5, '@npSnowShade');
  // House facade & shaded side wall.
  g.rect(x, top, w, wallH, wall);
  g.rect(x, top, Math.max(3, w - 5), wallH, wallLit);
  // Steep gable snow-draped roof with overhanging eaves.
  polygon(g, [[x - 2, top + 1], [peakX, top - roofH], [x + w + 1, top + 1]], '@npCottageRoof');
  line(g, x - 2, top, peakX, top - roofH, '@npSnowHi');
  line(g, peakX, top - roofH, x + w + 1, top, '@npSnow');
  line(g, x - 1, top + 1, peakX, top - roofH + 1, '@npSnowShade');
  // Warm glowing upstairs & downstairs windows + front porch doorway.
  for (let wx = x + 3; wx + 3 < x + w - 2; wx += 7) {
    g.rect(wx, top + 3, 4, 4, '@npRecess');
    g.rect(wx + 1, top + 4, 2, 2, '@npWinBright');
    if (wallH >= 13) {
      const door = wx === x + 3;
      g.rect(wx, top + 9, 4, door ? wallH - 9 : 4, '@npRecess');
      g.rect(wx + 1, top + 10, 2, door ? 3 : 2, '@npWin');
    }
  }
}

function paintBareWinterTree(g, cx, bottom, h) {
  g.vline(cx, bottom - h + 3, h - 2, '@npTrunk');
  line(g, cx, bottom - Math.floor(h * 0.55), cx - 5, bottom - h + 2, '@npTrunk');
  line(g, cx, bottom - Math.floor(h * 0.65), cx + 5, bottom - h + 1, '@npTrunk');
  line(g, cx - 2, bottom - Math.floor(h * 0.72), cx - 4, bottom - h, '@npSnowShade');
  line(g, cx + 2, bottom - Math.floor(h * 0.78), cx + 4, bottom - h, '@npSnow');
}

function paintStreetLamp(g, x, base) {
  g.vline(x, base - 9, 8, '@npTrunk');
  g.rect(x - 1, base - 11, 3, 3, '@npLampGlow');
  g.set(x, base - 10, '@npWinBright');
  g.hline(x - 2, base - 1, 5, '@npLampGlow');
}

/** Track 3 (40 rows): quiet midnight snowy town & snow-laden pine forest. */
export function paintSnowyTown(g, base, height) {
  stripSky(g, base, height, 825);
  // Distant snowy hills & dark evergreen forest ridge.
  for (let x = 0; x < g.w; x++) {
    const hill = Math.round(21 + 3 * Math.sin(x / 52) + 2 * Math.sin(x / 19));
    g.vline(x, base - hill, hill, '@npPeak');
    const snow = Math.round(14 + 2 * Math.sin(x / 36 + 1.4));
    g.vline(x, base - snow, snow, '@npSnowShade');
  }
  // Background pine silhouettes along the snowy ridge.
  for (let x = 6; x < g.w; x += 15) {
    paintPine(g, x, base - 10, 10 + (x % 5), true);
  }
  // Snowy neighborhood ground.
  g.rect(0, base - 8, g.w, 8, '@npSnow');
  g.hline(0, base - 8, g.w, '@npSnowHi');

  // Storybook snow-draped houses with varied heights, walls and warm porch lights.
  const houses = [
    [14, 22, 14, 'wood'], [80, 27, 16, 'slate'], [160, 21, 13, 'brick'],
    [232, 28, 16, 'wood'], [314, 22, 14, 'slate'], [382, 26, 15, 'brick'],
  ];
  for (const [hx, hw, hh, style] of houses) paintSnowyHouse(g, hx, base - 3, hw, hh, style);

  // Foreground snow-laden pines, bare frosted winter trees & warm streetlamps.
  for (const [px, ph] of [[4, 13], [52, 14], [126, 15], [202, 13], [280, 14], [354, 15], [424, 14]]) {
    paintPine(g, px, base - 2, ph, true);
  }
  for (const [tx, th] of [[70, 15], [148, 14], [298, 16], [372, 14]]) {
    paintBareWinterTree(g, tx, base - 2, th);
  }
  for (const lx of [64, 141, 218, 294, 366, 438]) paintStreetLamp(g, lx, base - 2);

  g.hline(0, base - 2, g.w, '@npSnowShade');
  g.hline(0, base - 1, g.w, '@npSnow');
}
