// Heavyweight Polar Express Pullman coaches (steel-blue body, deep burgundy window
// band, snow-dusted black clerestory roof, warm-lit narrow windows and gold trim)
// plus the curved observation tail car with red marker lamp, railing and drumhead.

import { TOP } from './geometry.js';
import { drawBogie } from './running-gear.js';

const SNOW = '#dce7f4';
const SNOW_SHADE = '#9fb4cb';
const RED_LAMP = '#ff4a4a';
const RED_CORE = '#ffad99';
const CANOPY_GLOW = '#ffe082';
const RAILING = '#2b3240';
const DRUMHEAD_BG = '#862333';

function pullmanWindow(ctx, x, y, w, h) {
  const g = ctx.layers.body;
  const p = ctx.model.pal;
  g.rect(x - 1, y - 1, w + 2, h + 2, p.outline);
  g.rect(x, y, w, h, p.glass);
  g.hline(x, y, w, p.glassHi);
  ctx.panes.push({ x, y, w, h });
}

function bellows(g, x) {
  g.rect(x - 1, TOP + 2, 3, 17, '#1d222c');
  g.vline(x, TOP + 3, 15, '#465063');
}

function paintClerestoryRoof(g, x0, w, p) {
  // Lower arched roof eaves (TOP + 2..3).
  g.rect(x0, TOP + 2, w, 2, p.roof);
  g.hline(x0 + 1, TOP + 2, w - 2, p.roofHi);
  // Raised central clerestory deck with light frost/snow dusting.
  if (w > 12) {
    g.rect(x0 + 4, TOP + 1, w - 8, 1, p.roof);
    g.hline(x0 + 5, TOP, w - 10, SNOW_SHADE);
    g.hline(x0 + 7, TOP, w - 14, SNOW);
  }
  g.hline(x0, TOP + 3, w, p.outline);
}

function paintObservationTail(ctx, ox, w) {
  const { layers: { body: g }, model: { pal: p }, stripe } = ctx;
  // Open rear observation platform occupies ox..ox+9; enclosed saloon runs ox+10..ox+w-1.
  const deckEnd = ox + 10;
  const bodyX = deckEnd;
  const bodyW = w - 10;

  // Overhanging rounded canopy roof extending over the observation platform.
  g.rect(ox + 1, TOP + 2, w - 2, 2, p.roof);
  g.hline(ox + 2, TOP + 2, w - 4, p.roofHi);
  g.hline(ox + 4, TOP + 1, w - 9, p.roof);
  g.hline(ox + 5, TOP, w - 11, SNOW_SHADE);
  g.hline(ox + 7, TOP, w - 15, SNOW);
  g.hline(ox + 1, TOP + 3, w - 2, p.outline);
  // Iconic red glowing tail marker lamp centered on top of the rounded rear overhang.
  g.rect(ox + 1, TOP + 1, 2, 2, RED_LAMP);
  g.set(ox + 2, TOP + 1, RED_CORE);
  // Warm canopy ceiling bulbs illuminating the open platform.
  g.set(ox + 4, TOP + 4, CANOPY_GLOW);
  g.set(ox + 7, TOP + 4, CANOPY_GLOW);

  // Enclosed rear saloon wall behind the observation deck (flush to ox+w-1 for seamless bellows).
  g.rect(bodyX, TOP + 4, bodyW, 16, p.outline);
  g.rect(bodyX + 1, TOP + 4, bodyW - 2, 15, p.body);
  g.hline(bodyX + 1, TOP + 4, bodyW - 2, p.bodyHi);
  g.hline(bodyX + 1, TOP + 5, bodyW - 2, p.trim);
  // Deep burgundy window band across the saloon.
  g.rect(bodyX + 1, TOP + 6, bodyW - 2, 7, modelWinBand(ctx.model));
  g.hline(bodyX + 1, TOP + 13, bodyW - 2, p.trim);
  g.hline(bodyX + 1, TOP + 17, bodyW - 2, p.bodyLo);
  // Language-colored accent band along the lower sill.
  g.hline(bodyX + 2, TOP + 18, bodyW - 4, stripe);
  g.hline(ox + 1, TOP + 19, w - 1, p.skirt);

  // Warm-lit rear saloon windows (6 narrow panes).
  for (let x = bodyX + 4; x + 4 < ox + w - 5; x += 6) {
    pullmanWindow(ctx, x, TOP + 7, 3, 5);
  }
  // Front vestibule door joining the next coach.
  g.rect(ox + w - 5, TOP + 6, 4, 12, p.door);
  g.rect(ox + w - 4, TOP + 7, 2, 5, p.glass);
  g.vline(ox + w - 1, TOP + 4, 16, p.outline);

  // Open curved observation platform: rear bulkhead glow, iron railing, brass top rail & drumhead.
  g.vline(deckEnd - 1, TOP + 4, 14, p.outline);
  g.rect(ox + 8, TOP + 6, 2, 6, p.glass);
  ctx.panes.push({ x: ox + 8, y: TOP + 7, w: 2, h: 4 });
  // Brass handrail & iron vertical pickets.
  g.hline(ox + 1, TOP + 11, 9, p.trim);
  for (const rx of [ox + 1, ox + 3, ox + 5, ox + 7, ox + 9]) {
    g.vline(rx, TOP + 12, 6, RAILING);
  }
  // Lower curved steel-blue platform sill & rear bumper.
  g.rect(ox + 1, TOP + 17, 10, 2, p.body);
  g.hline(ox + 1, TOP + 17, 10, p.bodyHi);
  g.hline(ox, TOP + 19, 3, p.outline);
  // Rounded burgundy & gold drumhead emblem centered on the rear railing (no text/logos).
  g.rect(ox, TOP + 12, 4, 4, p.trim);
  g.set(ox, TOP + 12, p.outline);
  g.set(ox + 3, TOP + 12, p.outline);
  g.set(ox, TOP + 15, p.outline);
  g.set(ox + 3, TOP + 15, p.outline);
  g.rect(ox + 1, TOP + 13, 2, 2, DRUMHEAD_BG);
}

function modelWinBand(model) {
  return model.winBand ?? '#7c2432';
}

function paintStandardCoach(ctx, ox, w) {
  const { layers: { body: g }, model, stripe } = ctx;
  const p = model.pal;

  paintClerestoryRoof(g, ox + 1, w - 2, p);
  // Main car shell: outline + steel-blue body + gold pinstripes + burgundy window band.
  g.rect(ox + 1, TOP + 4, w - 1, 16, p.outline);
  g.rect(ox + 2, TOP + 4, w - 3, 15, p.body);
  g.hline(ox + 2, TOP + 4, w - 3, p.bodyHi);
  g.hline(ox + 2, TOP + 5, w - 3, p.trim);
  g.rect(ox + 2, TOP + 6, w - 3, 7, modelWinBand(model));
  g.hline(ox + 2, TOP + 13, w - 3, p.trim);
  g.hline(ox + 2, TOP + 17, w - 3, p.bodyLo);
  // Language color accent band along the lower sill so each language stays distinct.
  g.hline(ox + 3, TOP + 18, w - 5, stripe);
  g.hline(ox + 1, TOP + 19, w - 1, p.skirt);

  // End vestibule doors with narrow windows.
  for (const dx of [ox + 2, ox + w - 5]) {
    g.rect(dx, TOP + 6, 4, 12, p.door);
    g.rect(dx + 1, TOP + 7, 2, 5, p.glass);
  }
  // Dense row of 7 tall narrow Pullman passenger windows.
  for (let x = ox + 8; x + 3 < ox + w - 6; x += 6) {
    pullmanWindow(ctx, x, TOP + 7, 3, 5);
  }
  bellows(g, ox + 1);
}

/** Paint a Polar Express heavyweight coach (or observation tail car) with passenger bogies. */
export function drawPolarCar(ctx, car) {
  const { ox, w, isTail } = car;
  if (isTail) paintObservationTail(ctx, ox, w);
  else paintStandardCoach(ctx, ox, w);
  drawBogie(ctx, ox + 13);
  drawBogie(ctx, ox + w - 14);
}
