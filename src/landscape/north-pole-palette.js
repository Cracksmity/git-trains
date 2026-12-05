// Light (crisp Arctic winter daylight) and dark (Polar Express Christmas Eve night)
// palettes for the North Pole skyline. Night-only aurora and starlight inks vanish
// cleanly into the daytime sky so both themes look intentional.

const INKS = {
  // Override core scene sky, celestial body and frosty track inks.
  sky0: ['#8cb8dc', '#04091b'],
  sky1: ['#adcfe8', '#091331'],
  sky2: ['#cee4f3', '#11224d'],
  sky3: ['#ebf3fa', '#1a3366'],
  sun: ['#ffe084', '#e8f1ff'],
  rays: ['#fff1b8', 'rgba(0,0,0,0)'],
  moonSpot: ['rgba(0,0,0,0)', '#b4c5e4'],
  star: ['rgba(255,255,255,0)', '#e8f2ff'],
  cloud: ['#f6faff', 'rgba(110,145,215,0.22)'],
  ballast: ['#aeb8c4', '#263042'],
  ballast2: ['#93a0b0', '#1c2535'],
  sleeper: ['#564a46', '#2d2a34'],
  rail: ['#d8e2ee', '#8fa2bc'],
  railDark: ['#647082', '#384459'],
  mast: ['#657182', '#343f56'],
  wire: ['#4e5a6b', '#1b2438'],

  // Night-only Aurora Borealis curtains: transparent on Track 1, sky-matched on Track 2.
  aurora: ['rgba(0,0,0,0)', 'rgba(52,208,162,0.34)'],
  auroraHi: ['rgba(0,0,0,0)', 'rgba(142,255,214,0.58)'],
  npAurora0: ['#9dc3e2', '#174854'],
  npAuroraHi0: ['#9dc3e2', '#3aa88b'],
  npAurora1: ['#c2ddf0', '#1c5464'],
  npAuroraHi1: ['#c2ddf0', '#48bd9c'],

  // Multi-track strip sub-skies (Glacier Gulch & Snowy Town).
  npSky0: ['#9dc3e2', '#07112b'],
  npSky1: ['#c2ddf0', '#11224a'],
  npHorizon: ['#e4eff8', '#1d3666'],
  npStar: ['#9dc3e2', '#dce9ff'],

  // Snow, glacial peaks and frozen sea.
  npSnow: ['#f5f9ff', '#c9dcf0'],
  npSnowHi: ['#ffffff', '#e6f1fc'],
  npSnowShade: ['#bdd0e6', '#7292b8'],
  npPeak: ['#8ea8c6', '#3d587f'],
  npPeakShade: ['#6884a6', '#213557'],
  npIce: ['#9ec5e3', '#23426e'],
  npIceDeep: ['#7ca6c9', '#162d50'],
  npIceGlint: ['#deeffc', '#8ab8e6'],

  // Victorian red-brick North Pole workshops, stone quoins, roofs and warm windows.
  npBrick: ['#a6463d', '#6e282d'],
  npBrickLit: ['#c75e50', '#963b3e'],
  npBrickShade: ['#7d312c', '#471a22'],
  npStone: ['#dfd4c2', '#8f8488'],
  npStoneShade: ['#b8ab9a', '#5e5866'],
  npRoof: ['#3c475c', '#1e273c'],
  npRecess: ['#4f3437', '#261823'],
  npWin: ['#e2b969', '#ffd978'],
  npWinBright: ['#f6dea0', '#fff2b8'],
  npArchGlow: ['#d69d52', '#e8a84e'],

  // Giant Christmas tree, frosted pines, ornaments and red-clad elves.
  npPine: ['#2b6143', '#153a30'],
  npPineHi: ['#3f7d58', '#225645'],
  npPineShade: ['#1c4230', '#0c2420'],
  npStarGold: ['#f5c43d', '#ffea80'],
  npTreeGlow: ['#e8ae3c', '#ffd166'],
  npOrnRed: ['#d63c41', '#ff5a5f'],
  npOrnCyan: ['#3898c8', '#6ee0ff'],
  npElfCoat: ['#c43238', '#cf383e'],
  npElfFace: ['#f0ccb0', '#d9b092'],

  // Viaduct & Snowy Town details.
  npViaduct: ['#8f7b72', '#4a3d49'],
  npViaductLit: ['#b89b84', '#8e6a5e'],
  npWood: ['#7d5d4b', '#3b3346'],
  npWoodLit: ['#a37e66', '#564b63'],
  npSlateWall: ['#6c7c92', '#2c3954'],
  npSlateWallLit: ['#889ab0', '#3f5072'],
  npCottageRoof: ['#524d5c', '#25293e'],
  npTrunk: ['#5d4a44', '#262436'],
  npLampGlow: ['rgba(255,214,112,0.16)', 'rgba(255,214,112,0.34)'],
};

/** @param {string} theme */
export function northPolePalette(theme) {
  const index = theme === 'dark' ? 1 : 0;
  return Object.fromEntries(Object.entries(INKS).map(([key, pair]) => [key, pair[index]]));
}
