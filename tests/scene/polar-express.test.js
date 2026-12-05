import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildSpec } from '../../src/scene/spec.js';
import { SCENE_W, planScene, renderScene } from '../../src/scene/render.js';
import { parseSkyline } from '../../src/landscape/skyline-parse.js';
import { sampleStats, sampleYear } from '../../src/demo/sample.js';
import { POLAR_EXPRESS } from '../../src/trains/polar-express.js';
import { buildTrain } from '../../src/trains/render.js';
import { headlightOf } from '../../src/scene/headlight.js';
import { Grid } from '../../src/graphics/pixel.js';
import { paintGlacierViaduct, paintSnowyTown } from '../../src/landscape/north-pole-journey.js';
import { sceneHeight } from '../../src/scene/layout.js';
import { scenePalette } from '../../src/scene/themes.js';
import { renderCalendar } from '../../src/calendar/render.js';
import { buildReview } from '../../src/review/data.js';
import { renderReview } from '../../src/review/render.js';
import { rasterScene, renderFrame } from '../../tools/export/raster.js';

const northPole = parseSkyline('north-pole');

test('parseSkyline resolves north-pole and its Spanish alias polo-norte', () => {
  const want = { name: 'North Pole', preset: 'north-pole', fill: false, buildings: [], region: undefined };
  assert.deepEqual(parseSkyline('north-pole'), want);
  assert.deepEqual(parseSkyline('polo-norte'), want);
});

test('Polar Express fits every length in both directions, emits steam and anchors a headlight beam', () => {
  for (let cars = 1; cars <= 6; cars++) {
    const right = buildTrain(POLAR_EXPRESS, { cars, streak: 30 });
    const left = buildTrain(POLAR_EXPRESS, { cars, dir: -1, streak: 30 });
    assert.ok(right.width <= SCENE_W, `${cars} cars width ${right.width} <= ${SCENE_W}`);
    assert.ok(right.layers.led.isEmpty() && left.layers.led.isEmpty());
    assert.equal(right.led, null);
    assert.ok(!right.layers.pa.isEmpty() && !right.layers.pb.isEmpty(), 'steam puffs present');
    assert.ok(!right.layers.lit.isEmpty(), 'Pullman windows glow with streak');
    assert.deepEqual(left.layers.body.cells, right.layers.body.mirror().cells);
    assert.ok(headlightOf(POLAR_EXPRESS, right.width), 'headlight lamp anchors night cone');
  }
  for (const extra of ['dining', 'observation', 'mail']) {
    const spec = buildSpec(sampleStats({ total: 2500 }), { train: 'polar-express', unlock: extra });
    const { trains } = planScene(spec);
    assert.ok(trains[0].train.width <= SCENE_W, `unlock ${extra} stays within SCENE_W`);
  }
});

test('Polar Express and North Pole work in single and multi modes in English and Spanish', () => {
  const stats = sampleStats({ total: 1400, streak: 30, yesterday: 6 });
  for (const mode of ['single', 'multi']) {
    for (const [language, stops] of [
      ['en', ['North Pole', 'Glacier Gulch', 'Snowy Town']],
      ['es', ['Polo Norte', 'Glaciar', 'Pueblo Nevado']],
    ]) {
      const spec = buildSpec(stats, {
        train: language === 'es' ? 'expreso-polar' : 'polar-express',
        skyline: northPole,
        mode,
        language,
        date: '2026-12-20',
      });
      const expected = mode === 'single' ? 1 : 3;
      assert.equal(spec.tracks.length, expected);
      assert.deepEqual(
        spec.tracks.map((t) => t.caption.split(' / ')[0]),
        stops.slice(0, expected),
      );
      assert.equal(spec.tracks[0].plaque, language === 'es' ? 'RACHA 30 DÍAS' : 'STREAK 30 DAYS');
      const { trains } = planScene(spec);
      for (const tr of trains) assert.ok(tr.rest >= 0 && tr.rest + tr.train.width <= SCENE_W);
      for (const theme of ['light', 'dark', 'auto']) {
        const svg = renderScene({ ...spec, theme });
        assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'));
        assert.doesNotMatch(svg, /undefined|NaN/);
      }
    }
  }
});

test('Glacier Gulch and Snowy Town fill exact 40-row strips and night-only aurora vanishes by day', () => {
  const H = sceneHeight(3);
  const track2 = new Grid(SCENE_W, H);
  paintGlacierViaduct(track2, 140, 40);
  assert.ok(track2.cells.slice(0, 100 * SCENE_W).every((ink) => ink === null));
  assert.ok(track2.cells.slice(100 * SCENE_W, 140 * SCENE_W).every(Boolean));
  assert.ok(track2.cells.slice(140 * SCENE_W).every((ink) => ink === null));

  const track3 = new Grid(SCENE_W, H);
  paintSnowyTown(track3, 192, 40);
  assert.ok(track3.cells.slice(0, 152 * SCENE_W).every((ink) => ink === null));
  assert.ok(track3.cells.slice(152 * SCENE_W, 192 * SCENE_W).every(Boolean));
  assert.ok(track3.cells.slice(192 * SCENE_W).every((ink) => ink === null));

  const day = scenePalette('light', northPole);
  const night = scenePalette('dark', northPole);
  assert.equal(day.npAurora0, day.npSky0);
  assert.equal(day.npAuroraHi0, day.npSky0);
  assert.equal(day.npAurora1, day.npSky1);
  assert.equal(day.npAuroraHi1, day.npSky1);
  assert.notEqual(night.npAurora0, night.npSky0);
  assert.notEqual(night.npAuroraHi0, night.npSky0);
});

test('Christmas decoration combines falling snow and blinking lights, while Jalisco weather skips snow', () => {
  const stats = sampleStats({ total: 1400, streak: 30, yesterday: 6 });
  const xmas = renderScene(buildSpec(stats, { train: 'polar-express', skyline: northPole, date: '2026-12-20', theme: 'auto' }));
  assert.ok(xmas.includes('d-snowcap'), 'Christmas includes snow caps');
  assert.ok(xmas.includes('d-fall0') && xmas.includes('d-fall1'), 'Christmas includes falling snowflakes');
  assert.ok(xmas.includes('d-light0') && xmas.includes('d-light1'), 'Christmas includes blinking lights');

  const jaliscoRain = renderScene(buildSpec(stats, {
    train: 'jalisco',
    skyline: parseSkyline('jalisco'),
    mode: 'multi',
    date: '2026-12-20',
    weather: ['rain', 'rain', 'rain'],
  }));
  assert.ok(!jaliscoRain.includes('d-snowcap'), 'Jalisco live weather suppresses Christmas snow');
  assert.ok(jaliscoRain.includes('d-light0'), 'Jalisco live weather keeps Christmas lights');
});

test('Polar Express renders cleanly in calendar, year-in-review and raster export', () => {
  const stats = sampleStats({ total: 1400, streak: 30, yesterday: 6 });
  const cal = renderCalendar(stats, { model: POLAR_EXPRESS, stripe: '#3178c6', theme: 'auto' });
  assert.ok(cal.startsWith('<svg') && cal.endsWith('</svg>'));
  assert.doesNotMatch(cal, /undefined|NaN/);

  const review = buildReview(sampleYear(2025), { year: 2025 });
  const poster = renderReview(review, { model: POLAR_EXPRESS, stripe: '#3178c6', theme: 'auto' });
  assert.ok(poster.startsWith('<svg') && poster.endsWith('</svg>'));
  assert.doesNotMatch(poster, /undefined|NaN/);

  const spec = buildSpec(stats, { train: 'polar-express', skyline: northPole, mode: 'multi' });
  for (const theme of ['light', 'dark']) {
    const frame = renderFrame(rasterScene(spec, theme), 0);
    assert.equal(frame.w, SCENE_W);
    assert.equal(frame.h, sceneHeight(3));
  }
});

test('Action sample mode runs cleanly with polar-express and north-pole', () => {
  const entry = fileURLToPath(new URL('../../src/index.js', import.meta.url));
  const dir = mkdtempSync(join(tmpdir(), 'git-trains-polar-'));
  try {
    const result = spawnSync(process.execPath, [entry, '--sample'], {
      env: {
        ...process.env,
        'INPUT_OUTPUT-DIR': dir,
        INPUT_TRAIN: 'polar-express',
        INPUT_SKYLINE: 'north-pole',
        INPUT_CALENDAR: 'true',
        INPUT_UNLOCKS: 'false',
      },
      encoding: 'utf8',
    });
    assert.equal(result.status, 0, result.stderr || result.stdout);
    assert.match(result.stdout, /polar-express/);
    assert.ok(readFileSync(join(dir, 'train-dark.svg'), 'utf8').startsWith('<svg'));
    assert.ok(readFileSync(join(dir, 'train-calendar-dark.svg'), 'utf8').startsWith('<svg'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
