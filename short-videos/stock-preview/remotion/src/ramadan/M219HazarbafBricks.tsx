import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W} from '../lib';
import {css, Ctx, Cv, Grain, mixc, P2, P3, poly, rgb, smooth} from './M201CompassConstruct';

/** Dinding bata Seljuk: bata menonjol dan masuk mengikut riak wajik, cahaya senget dari kiri atas. */
const BW = 132, BH = 44, G = 7, COLS = 17, ROWS = 26;
type B = {x: number; y: number; w: number; d: number; c: P3; gl: boolean};
const BR: B[] = [];
(() => {
  const r = mulberry32(12), PX = 6, PY = 18; // tempoh wajik dalam unit separuh bata / baris
  for (let j = 0; j < ROWS; j++) for (let i = -1; i < COLS; i++) {
    const hx = i * 2 + (j & 1), u = Math.abs((((hx + 1) % (PX * 2)) + PX * 2) % (PX * 2) - PX) / PX, v = Math.abs(((j + 4) % PY) - PY / 2) / (PY / 2), d = (u + v) / 2; // 0..1
    const s = r(), q = Math.floor(d * 5.999), b = q % 2 ? mixc(rgb('#8a3f28'), rgb('#a5512f'), s) : mixc(rgb('#dba26c'), rgb('#edc08c'), s); BR.push({x: hx * BW * 0.5 - 40, y: j * BH - 24, w: BW - G, d, c: b, gl: d < 0.14});
  }
})();
const TQ = rgb('#1c9aa6');
const draw = (g: Ctx, t: number) => {
  g.fillStyle = '#5c3524'; g.fillRect(0, 0, W, H);
  const hs = BR.map((b) => { const k = 0.5 + 0.5 * Math.sin(TAU * (b.d * 1.5 - t * 2)); return 6 + 46 * smooth(k); });
  // bayang dahulu, kemudian bata (tinggi rendah)
  g.fillStyle = 'rgba(38,14,14,0.36)';
  BR.forEach((b, i) => { const h = hs[i]; for (const q of [0.5, 1]) { const o = h * 1.25 * q; poly(g, [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w + o, b.y + o * 0.8], [b.x + b.w + o, b.y + BH - G + o * 0.8], [b.x + o, b.y + BH - G + o * 0.8], [b.x, b.y + BH - G]], 'rgba(38,14,14,0.3)'); } });
  const ord = BR.map((_, i) => i).sort((a, b) => hs[a] - hs[b]);
  for (const i of ord) {
    const b = BR[i], h = hs[i], ex = -h * 0.34, ey = -h * 0.3, x = b.x + ex, y = b.y + ey, w = b.w, hh = BH - G, k = h / 52, base = b.gl ? TQ : b.c, c = mixc(mixc(base, [60, 20, 30], 0.3 * (1 - k)), [255, 226, 176], 0.3 * k);
    poly(g, [[x + w, y], [x + w, y + hh], [b.x + w, b.y + hh], [b.x + w, b.y]], css(mixc(c, [46, 14, 24], 0.55))); poly(g, [[x, y + hh], [x + w, y + hh], [b.x + w, b.y + hh], [b.x, b.y + hh]], css(mixc(c, [40, 10, 24], 0.7)));
    const gr = g.createLinearGradient(x, y, x + w, y + hh); gr.addColorStop(0, css(mixc(c, [255, 240, 210], 0.16))); gr.addColorStop(1, css(mixc(c, [80, 24, 20], 0.12))); poly(g, [[x, y], [x + w, y], [x + w, y + hh], [x, y + hh]], gr);
    g.strokeStyle = 'rgba(255,238,206,0.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 1, y + hh); g.lineTo(x + 1, y + 1); g.lineTo(x + w, y + 1); g.stroke();
    if (b.gl) { g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 12, y + 8, w * 0.45, 4); } else for (let q = 0; q < 5; q++) { const s = Math.sin(i * 12.9 + q * 78.2) * 43758.5, f = s - Math.floor(s), s2 = f * 97.3 - Math.floor(f * 97.3); g.fillStyle = q % 2 ? 'rgba(90,34,20,0.26)' : 'rgba(255,230,190,0.24)'; g.fillRect(x + 6 + f * (w - 22), y + 5 + s2 * (hh - 12), 5 + f * 8, 3); }
  }
  void ([] as P2[]);
};
export const M219HazarbafBricks: React.FC = () => (
  <AbsoluteFill><Cv draw={draw} />
    <AbsoluteFill style={{background: 'linear-gradient(200deg, rgba(34,10,18,0.93) 0%, rgba(34,10,18,0.84) 24%, rgba(34,10,18,0) 50%), radial-gradient(circle at 22% 62%, rgba(255,214,140,0.3) 0%, rgba(255,214,140,0) 50%)'}} /><Grain o={0.2} size={1.2} seed={7} /></AbsoluteFill>
);
