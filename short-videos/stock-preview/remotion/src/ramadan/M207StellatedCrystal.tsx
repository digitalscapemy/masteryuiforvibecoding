import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {cross, css, Ctx, Cv, dot, mixc, norm, P2, P3, poly, rgb, rotX, rotY, sub} from './M201CompassConstruct';

/** Ikosahedron berbintang kaca (20 pancang), berputar 144 darjah pada paksi lima-simetri, di atas podium. */
const G = (1 + Math.sqrt(5)) / 2;
const V0: P3[] = ([[0, 1, G], [0, -1, G], [0, 1, -G], [0, -1, -G], [1, G, 0], [-1, G, 0], [1, -G, 0], [-1, -G, 0], [G, 0, 1], [-G, 0, 1], [G, 0, -1], [-G, 0, -1]] as P3[]).map(norm);
const TILT = Math.atan2(1, G); // bawa bucu (0,1,G) ke atas
const V = V0.map((v) => rotX(v, -(Math.PI / 2 - TILT)));
const FACES: [P3, P3, P3][] = [];
for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) for (let c = b + 1; c < 12; c++) {
  const d = (i: number, j: number) => Math.hypot(...sub(V[i], V[j])); if (d(a, b) < 1.06 && d(b, c) < 1.06 && d(a, c) < 1.06) {
    const n = norm([V[a][0] + V[b][0] + V[c][0], V[a][1] + V[b][1] + V[c][1], V[a][2] + V[b][2] + V[c][2]]), tip: P3 = [n[0] * 1.72, n[1] * 1.72, n[2] * 1.72];
    for (const [p, q] of [[V[a], V[b]], [V[b], V[c]], [V[c], V[a]]]) FACES.push([p, q, tip]);
  }
}
const CX = 1290, CY = 480, R = 232, L1 = norm([-0.6, 0.75, 0.55]), L2 = norm([0.8, 0.1, 0.4]);
const DK = rgb('#0a6472'), MD = rgb('#38c6cb'), LT = rgb('#eafffb'), WARM = rgb('#d9c8ff');
const view = (p: P3, a: number): P3 => rotX(rotY(p, a), 0.3);
const pr = (p: P3, y0: number, s = 1): P2 => { const k = 6 / (6 - p[2]); return [CX + p[0] * R * k * s, y0 - p[1] * R * k * s]; };
const solid = (g: Ctx, a: number, y0: number) => {
  const fs = FACES.map((f) => { const P = f.map((v) => view(v, a)) as [P3, P3, P3]; let n = norm(cross(sub(P[1], P[0]), sub(P[2], P[0]))); const c: P3 = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3, (P[0][2] + P[1][2] + P[2][2]) / 3]; if (dot(n, c) < 0) n = [-n[0], -n[1], -n[2]]; return {P, n, z: c[2]}; }).sort((p, q) => p.z - q.z);
  for (const {P, n, z} of fs) {
    const back = n[2] < 0, d = Math.max(0, dot(n, L1)), w = Math.max(0, dot(n, L2)) ** 2, sp = Math.max(0, 2 * dot(n, L1) * n[2] - L1[2]) ** 14;
    let c = d < 0.5 ? mixc(DK, MD, d * 2) : mixc(MD, LT, d * 2 - 1); c = mixc(c, WARM, 0.5 * w); c = mixc(c, [255, 255, 255], sp * 0.9);
    const q = P.map((v) => pr(v, y0)), gr = g.createLinearGradient(...q[2], (q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2);
    const o = back ? 0.95 : 0.86; gr.addColorStop(0, css(mixc(c, [255, 255, 255], 0.3), o)); gr.addColorStop(1, css(mixc(c, DK, 0.3), o));
    poly(g, q, gr, back ? 'rgba(190,255,245,0.18)' : `rgba(226,255,250,${0.35 + 0.3 * (z > 0 ? 1 : 0)})`, 1.6);
  }
};
const SH = (() => { const r = mulberry32(3); return Array.from({length: 16}, () => ({a: r() * TAU, R: 470 + r() * 170, y: (r() - 0.5) * 460, s: 7 + r() * 17, p: r(), k: r() > 0.5 ? 1 : 2})); })();
const shard = (g: Ctx, s: (typeof SH)[0], t: number, front: boolean) => {
  const a = s.a + t * TAU, z = Math.sin(a); if (z > 0 !== front) return;
  const x = CX + Math.cos(a) * s.R, y = CY + s.y + z * 60 + 10 * wave(t, 1, s.p), q = s.s * (1 + z * 0.3), b = t * TAU * s.k + s.p * 9, w = q * (0.35 + 0.55 * Math.abs(Math.cos(b)));
  poly(g, [[x, y - q * 1.5], [x + w, y], [x, y + q * 1.5]], 'rgba(170,240,236,0.9)'); poly(g, [[x, y - q * 1.5], [x - w, y], [x, y + q * 1.5]], 'rgba(30,140,150,0.9)');
};
const draw = (g: Ctx, t: number) => {
  const a = (t * TAU * 2) / 5, y0 = CY + 12 * wave(t, 1), pod = 930;
  // podium
  for (const [w, y, h, c1, c2] of [[430, 975, 120, '#0a5662', '#12808b'], [330, pod, 60, '#0f6f7a', '#2aa6ab']] as const) {
    const gr = g.createLinearGradient(CX - w, 0, CX + w, 0); gr.addColorStop(0, '#0f6e78'); gr.addColorStop(0.3, '#4fc3bf'); gr.addColorStop(1, c1);
    g.fillStyle = gr; g.beginPath(); g.ellipse(CX, y + h, w, w * 0.2, 0, 0, TAU); g.fill(); g.fillRect(CX - w, y, 2 * w, h);
    const t2 = g.createRadialGradient(CX - 60, y, 10, CX, y, w); t2.addColorStop(0, '#9be8dd'); t2.addColorStop(1, c2); g.fillStyle = t2; g.beginPath(); g.ellipse(CX, y, w, w * 0.2, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(214,255,246,0.6)'; g.lineWidth = 2; g.stroke();
  }
  const sh = g.createRadialGradient(0, 0, 0, 0, 0, 1); sh.addColorStop(0, `rgba(3,46,56,${0.75 - 0.1 * wave(t, 1)})`); sh.addColorStop(1, 'rgba(3,46,56,0)'); g.save(); g.translate(CX + 24, pod + 4); g.scale(270, 48); g.fillStyle = sh; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
  SH.forEach((s) => shard(g, s, t, false)); solid(g, a, y0); SH.forEach((s) => shard(g, s, t, true));
};
export const M207StellatedCrystal: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 67% 42%, #d8f6ee 0%, #8fd9d3 26%, #3aa3a8 55%, #0d5f6c 100%)'}}>
    <div style={{position: 'absolute', left: 0, top: 880, width: W, height: H - 880, background: 'linear-gradient(180deg, rgba(8,78,90,0) 0%, rgba(6,62,74,0.75) 100%)'}} />
    <Cv draw={draw} />
    <AbsoluteFill style={{background: 'linear-gradient(115deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 34%)'}} />
  </AbsoluteFill>
);
