import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Tenunan: lembu Ayrshire muncul baris demi baris di atas tartan, torak benang berlari. */
const CX = 160, CY = 90, S = W / CX;
const SET = [[10, '#7c1626'], [2, '#f2e7cd'], [6, '#173a2e'], [2, '#d9a53a'], [6, '#173a2e'], [2, '#f2e7cd'], [4, '#7c1626']] as const, TOT = SET.reduce((a, b) => a + b[0], 0);
const tar = (i: number) => { let q = ((i % TOT) + TOT) % TOT; for (const [n, c] of SET) { if (q < n) return c; q -= n; } return '#7c1626'; };
let MASK: Uint8ClampedArray | null = null;
const motif = () => { const c = document.createElement('canvas'); c.width = CX; c.height = CY; const g = c.getContext('2d', {willReadFrequently: true})!; g.imageSmoothingEnabled = false; g.translate(103, 73); g.scale(0.112, 0.112);
  const f = (d: string, col: string) => { g.fillStyle = col; g.fill(new Path2D(d)); };
  for (const [x, c2] of [[-250, '#d8c8a6'], [130, '#d8c8a6'], [-310, '#fff6e2'], [70, '#fff6e2']] as const) { f(`M${x - 34} -200H${x + 40}L${x + 24} -20H${x - 18}Z`, c2); f(`M${x - 22} -20H${x + 30}V10H${x - 22}Z`, '#3b1a14'); }
  f('M-360 -380L-400 -200L-390 -90L-370 -90L-370 -210L-330 -330Z', '#fff6e2'); f('M-360 -400L-60 -410L140 -430L230 -400L250 -260L180 -140L-60 -110L-280 -120L-370 -220Z', '#fff6e2'); f('M-340 -390L-190 -400L-170 -250L-260 -170L-360 -230Z', '#a5331f'); f('M-90 -400L60 -410L90 -290L0 -190L-100 -270Z', '#a5331f'); f('M150 -420L230 -390L240 -260L170 -230Z', '#a5331f'); f('M-170 -125L-70 -112L-90 -60L-150 -60Z', '#eda9a0');
  f('M210 -520L300 -530L360 -440L440 -330L420 -270L340 -280L230 -330L180 -400Z', '#fff6e2'); f('M210 -520L290 -528L300 -440L230 -380L190 -420Z', '#a5331f'); f('M390 -360L440 -330L420 -272L370 -280Z', '#eda9a0'); f('M300 -450H336V-414H300Z', '#3b1a14'); f('M240 -515L220 -620L170 -680L200 -690L260 -620L276 -525Z', '#f7d98f'); f('M290 -525L320 -620L380 -660L390 -640L345 -590L320 -515Z', '#f7d98f'); f('M200 -490L110 -510L120 -460L196 -440Z', '#a5331f');
  return g.getImageData(0, 0, CX, CY).data; };
export const G0024AyrshireTartan: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#173a2e'}}><Cv draw={(c) => {
      if (!MASK) MASK = motif();
      const z = S * 2, sweep = ((t * 2) % 1) * (CY + 16) - 8, up = t >= 0.5;
      for (let y = 0; y < CY; y++) for (let x = 0; x < CX; x++) {
        const over = (((x + y) >> 1) & 1) === 0, i = (y * CX + x) * 4, on = MASK[i + 3] > 120, wv = up ? y > sweep : y < sweep; let col: string = over ? tar(x + 4) : tar(y + 4);
        if (on && wv) col = '#' + [0, 1, 2].map((k) => MASK![i + k].toString(16).padStart(2, '0')).join('');
        const sh = Math.sin((x * 0.05 + y * 0.03 - t * 2) * TAU / 2 + 0) * 0, gl = Math.max(0, Math.cos((x / CX + y / CY * 0.5 - t * 1) * TAU)) ** 6 * 0.16 + sh;
        c.fillStyle = mix(col, '#ffffff', gl); c.fillRect(x * z, y * z, z, z);
        c.fillStyle = 'rgba(0,0,0,.28)'; if (over) { c.fillRect(x * z, y * z, 3, z); c.fillRect((x + 1) * z - 3, y * z, 3, z); } else { c.fillRect(x * z, y * z, z, 3); c.fillRect(x * z, (y + 1) * z - 3, z, 3); }
        c.fillStyle = 'rgba(255,255,255,.15)'; if (over) c.fillRect((x + 0.38) * z, y * z + 2, 4, z - 4); else c.fillRect(x * z + 2, (y + 0.38) * z, z - 4, 4);
      }
      const ys = sweep * z, xs = ((t * 12) % 1 < 0.5 ? (t * 12) % 0.5 * 2 : 2 - ((t * 12) % 1) * 2) * 2600 + 300;
      c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, ys + 10, W * 2, 26); const g = c.createLinearGradient(0, ys - 20, 0, ys + 24); g.addColorStop(0, '#e9b876'); g.addColorStop(0.5, '#b97c3a'); g.addColorStop(1, '#6b3f18'); c.fillStyle = g; c.fillRect(0, ys - 20, W * 2, 40);
      c.save(); c.translate(xs, ys); c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(20, 34, 300, 46, 0, 0, 7); c.fill(); const q = c.createLinearGradient(0, -60, 0, 60); q.addColorStop(0, '#f6d7a2'); q.addColorStop(1, '#8a5524'); c.fillStyle = q; c.beginPath(); c.moveTo(-310, 0); c.quadraticCurveTo(-150, -74, 0, -72); c.quadraticCurveTo(150, -74, 310, 0); c.quadraticCurveTo(150, 74, 0, 72); c.quadraticCurveTo(-150, 74, -310, 0); c.fill(); c.fillStyle = '#4a2a10'; c.beginPath(); c.roundRect(-150, -34, 300, 68, 34); c.fill(); for (let k = 0; k < 15; k++) { c.fillStyle = k % 2 ? '#c93a2a' : '#a5261c'; c.fillRect(-120 + k * 16, -26, 15, 52); } c.restore();
    }} /></AbsoluteFill>
  );
};
