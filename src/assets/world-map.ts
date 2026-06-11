/**
 * 簡略化した世界地図シルエット（equirectangular, viewBox 0 0 1000 500）。
 * 拠点ドットの left=(lng+180)/360, top=(90-lat)/180 と座標系を一致させている。
 * 写実ではなく大陸の概形。
 */
const worldMap = [
  // North America
  'M120 90 L250 75 L300 95 L290 140 L250 175 L210 195 L260 235 L235 250 L200 215 L165 165 L135 130 Z',
  // Central America
  'M250 250 L290 250 L320 300 L300 305 L275 275 Z',
  // South America
  'M300 290 L350 285 L370 330 L355 400 L325 440 L305 420 L295 360 L290 320 Z',
  // Europe
  'M490 95 L560 85 L575 110 L555 135 L520 140 L495 125 Z',
  // Africa
  'M510 160 L580 155 L600 200 L585 280 L555 330 L525 310 L510 250 L500 200 Z',
  // Asia
  'M580 80 L800 70 L860 100 L840 150 L780 165 L700 160 L640 180 L600 150 L585 115 Z',
  // Southeast Asia / Indonesia
  'M780 230 L860 225 L880 250 L840 270 L800 260 Z',
  // Australia
  'M830 320 L910 315 L935 355 L900 390 L850 380 L825 350 Z',
].join(' ')

export default worldMap
