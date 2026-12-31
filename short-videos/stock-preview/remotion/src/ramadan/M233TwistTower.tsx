import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {css, Ctx, Cv, Grain, mixc, P2, P3, poly, rgb, starPts, trace} from './M201CompassConstruct';

/** Menara 24 plat kayu segi empat: berpintal menjadi heliks, kemudian lurus dan berpintal arah sebaliknya. */
const N = 24, CX = 1270, BY = 905, S = 205, HH = 23, GAP = 7, EL = 0.52;
const CO: [P3, P3, P3][] = [['#f0c894', '#c98f55', '#8d5a34'], ['#fbeedb', '#dcc3a0', '#a98a66'], ['#5fb8a0', '#2f8a78', '#1c5f56'], ['#e29a5c', '#b56a35', '#7c421f']].map((c) => c.map(rgb) as [P3, P3, P3]);
const pj = (x: number, y: number, z: number): P2 => { const k = 1 + (y * Math.cos(EL) * 0.00028) + z * 0.00016; return [CX + x * k, BY + y * Math.sin(EL) * k - z * Math.cos(EL) * 1.02]; };
const draw = (g: Ctx, t: number) => {
  const tw = wave(t, 1, 0.23) * 1.9, base = t * TAU + 0.35;
  for (let i = 0; i < N; i++) {
    const a = base + (i / (N - 1)) * tw, z0 = i * (HH + GAP), z1 = z0 + HH, s = S * (1 - i * 0.006), c = CO[i % 4], V = [0, 1, 2, 3].map((k) => [s * Math.SQRT2 * Math.cos(a + (k * TAU) / 4), s * Math.SQRT2 * Math.sin(a + (k * TAU) / 4)] as P2);
    // teras gelap antara plat
    if (i) { const r = 78, p = Array.from({length: 20}, (_, k) => pj(r * Math.cos((k * TAU) / 20), r * Math.sin((k * TAU) / 20), z0 - GAP)); poly(g, p, '#4a2c1a'); }
    for (let k = 0; k < 4; k++) { const A = V[k], B = V[(k + 1) % 4], nx = Math.cos(a + ((k + 0.5) * TAU) / 4), ny = Math.sin(a + ((k + 0.5) * TAU) / 4); if (ny <= 0) continue; const l = Math.max(0, -nx * 0.75 + ny * 0.5), col = mixc(c[2], c[1], Math.min(1, 0.15 + l)); const P = [pj(...A, z1), pj(...B, z1), pj(...B, z0), pj(...A, z0)], gr = g.createLinearGradient(...P[0], ...P[1]); gr.addColorStop(0, css(mixc(col, [255, 240, 214], 0.12))); gr.addColorStop(1, css(mixc(col, [40, 20, 10], 0.14))); poly(g, P, gr, css(mixc(col, [40, 20, 10], 0.3)), 1); }
    const T = V.map((v) => pj(...v, z1)), gr = g.createLinearGradient(CX - 300, 0, CX + 300, 0); gr.addColorStop(0, css(mixc(c[0], [255, 250, 236], 0.3))); gr.addColorStop(1, css(c[0])); poly(g, T, gr, css(mixc(c[0], [255, 252, 240], 0.6)), 2);
    // urat kayu
    if (i % 4 !== 2) { g.strokeStyle = css(mixc(c[1], c[0], 0.4), 0.6); g.lineWidth = 1.5; for (let q = 1; q < 12; q++) { const u = q / 12, L = (m: P2, n: P2, f: number): P2 => [m[0] + (n[0] - m[0]) * f, m[1] + (n[1] - m[1]) * f], A = L(V[0], V[1], u), B = L(V[3], V[2], u), w = Math.sin(q * 5.1 + i) * 9, M: P2 = [(A[0] + B[0]) / 2 + w, (A[1] + B[1]) / 2 + w]; g.beginPath(); g.moveTo(...pj(...A, z1)); g.quadraticCurveTo(...pj(...M, z1), ...pj(...B, z1)); g.stroke(); } }
    if (i < N - 1) { g.save(); g.beginPath(); trace(g, T); g.clip(); const a2 = base + ((i + 1) / (N - 1)) * tw, s2 = S * 0.99; poly(g, [0, 1, 2, 3].map((k) => pj(s2 * 1.414 * Math.cos(a2 + (k * TAU) / 4) + 16, s2 * 1.414 * Math.sin(a2 + (k * TAU) / 4) + 14, z1)), 'rgba(60,30,14,0.4)'); g.restore(); }
    else { const st = (R: number, r: number, f: string, z: number) => poly(g, starPts(8, R, r, a).map(([x, y]) => pj(x, y, z)), f); st(132, 94, 'rgba(90,40,16,0.4)', z1 - 2); st(128, 91, '#2f8a78', z1 + 5); st(92, 65, '#fbeedb', z1 + 8); st(48, 34, '#d98a3c', z1 + 11); }
  }
};
export const M233TwistTower: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #dff0e6 0%, #cbe6da 62%, #a9cfc0 74%, #94bfaf 100%)'}}>
    <Cv res={0.1} style={{opacity: 0.55}} draw={(g, t) => { const a = t * TAU + 0.35; poly(g, [0, 1, 2, 3].map((k) => { const p = pj(310 * Math.cos(a + (k * TAU) / 4), 310 * Math.sin(a + (k * TAU) / 4), 0); return [p[0] + 60, p[1] + 24] as P2; }), '#1c4a3e'); poly(g, [[CX + 90, BY - 40], [CX + 680, BY - 10], [CX + 700, BY + 80], [CX + 80, BY + 110]], 'rgba(28,74,62,0.55)'); }} />
    <Cv draw={draw} /><AbsoluteFill style={{background: 'radial-gradient(circle at 24% 18%, rgba(255,255,246,0.7) 0%, rgba(255,255,246,0) 46%)'}} /><Grain o={0.1} />
  </AbsoluteFill>
);
