import { jaliscoPalette } from '../landscape/jalisco-palette.js';
import { northPolePalette } from '../landscape/north-pole-palette.js';

export function scenePalette(theme, skyline) {
  if (skyline?.preset === 'jalisco') return { ...THEMES[theme], ...jaliscoPalette(theme, skyline.variant) };
  if (skyline?.preset === 'north-pole') return { ...THEMES[theme], ...northPolePalette(theme) };
  return THEMES[theme];
}




export const THEMES = {
  light: {
    sky0: '#bfe0f5', sky1: '#d3ebf9', sky2: '#e5f4fc', sky3: '#f4fafe',
    sun: '#ffd24a', rays: '#ffe58a', moonSpot: 'rgba(0,0,0,0)', star: 'rgba(255,255,255,0)',
    cloud: '#ffffff',
    city2: '#a9c2d8', city: '#92aec8', cityWin: 'rgba(255,214,106,0)',
    haze: '#dff0f7', hill2: '#b4d8b4', hill: '#9cc9a0', tree: '#4d9867', tree2: '#3b7f52',
    house: '#f3e8d4', houseRoof: '#c8693f', win: '#8db4d6',
    ballast: '#8f8a83', ballast2: '#7a766f', sleeper: '#6b5848',
    rail: '#c4c9d1', railDark: '#6b7079', mast: '#58606c', wire: '#3b414b', shadow: 'rgba(0,0,0,0.22)',
    beam: 'rgba(0,0,0,0)', beamSoft: 'rgba(0,0,0,0)',
    text: '#2d3440', capbg: 'rgba(255,255,255,0.55)', speed: 'rgba(255,255,255,0.85)',
  },
  dark: {
    sky0: '#070b1e', sky1: '#0d1531', sky2: '#142046', sky3: '#1d2e5c',
    sun: '#e8eefc', rays: 'rgba(0,0,0,0)', moonSpot: '#b5c0de', star: '#dfe8ff',
    cloud: 'rgba(110,130,210,0.28)',
    city2: '#16204a', city: '#0f1736', cityWin: '#ffd36a',
    haze: '#131d42', hill2: '#122a3a', hill: '#0b2029', tree: '#0a2a22', tree2: '#061f19',
    house: '#2a2e4d', houseRoof: '#3d2a35', win: '#ffd36a',
    ballast: '#2a2b32', ballast2: '#222329', sleeper: '#3b2f27',
    rail: '#7a8191', railDark: '#363a45', mast: '#2d3340', wire: '#151821', shadow: 'rgba(0,0,0,0.28)',
    beam: 'rgba(255,244,176,0.20)', beamSoft: 'rgba(255,238,155,0.09)',
    text: '#a7b4d0', capbg: 'rgba(0,0,0,0.45)', speed: 'rgba(255,255,255,0.7)',
  },
};
