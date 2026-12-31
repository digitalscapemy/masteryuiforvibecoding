import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU} from '../lib';
import {cross, css, Ctx, Cv, dot, Grain, mixc, norm, P2, P3, poly, rgb, rotX, rotY, sub} from './M201CompassConstruct';

/** Lima bingkai segi lapan bersarang seperti gimbal, setiap satu berpusing pada paksi berselang; permata bintang di pusat. */
const CX = 1265, CY = 470, S = 395, K1 = norm([-0.55, -0.65, 0.62]), K2 = norm([0.85, 0.15, 0.35]);
const FRM = [{r: 1.03, w: 0.085, k: 0}, {r: 0.84, w: 0.075, k: 1}, {r: 0.675, w: 0.066, k: 0}, {r: 0.53, w: 0.058, k: 1}, {r: 0.405, w: 0.05, k: 0}], SPD = [1, -1, 1, 1, -2];
const MET: [P3, P3, P3][] = [[rgb('#6e2f22'), rgb('#d98a6a'), rgb('#ffe6d6')], [rgb('#5b4210'), rgb('#cf9f3f'), rgb('#fff2c4')]];
const oct = (r: number): P3[] => Array.from({length: 8}, (_, i) => [r * Math.cos(((i + 0.5) * TAU) / 8), r * Math.sin(((i + 0.5) * TAU) / 8), 0]);
const pr = (p: P3): P2 => { const k = 5.5 / (5.5 - p[2]); return [CX + p[0] * S * k, CY + p[1] * S * k]; };
const draw = (g: Ctx, t: number) => {
  // podium
  for (const [w, y, h] of [[360, 990, 110], [270, 948, 44]]) { const l = g.createLinearGradient(CX - w, 0, CX + w, 0); l.addColorStop(0, '#5a6238'); l.addColorStop(0.3, '#a4ac74'); l.addColorStop(1, '#3d4426'); g.fillStyle = l; g.beginPath(); g.ellipse(CX, y + h, w, w * 0.17, 0, 0, TAU); g.fill(); g.fillRect(CX - w, y, 2 * w, h); const m = g.createRadialGradient(CX - 70, y, 10, CX, y, w); m.addColorStop(0, '#c9cf9c'); m.addColorStop(1, '#838c57'); g.fillStyle = m; g.beginPath(); g.ellipse(CX, y, w, w * 0.17, 0, 0, TAU); g.fill(); }
  const sh = g.createRadialGradient(0, 0, 0, 0, 0, 1); sh.addColorStop(0, 'rgba(34,38,16,0.7)'); sh.addColorStop(1, 'rgba(34,38,16,0)'); g.save(); g.translate(CX + 10, 950); g.scale(230, 34); g.fillStyle = sh; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
  g.fillStyle = '#8b5a24'; g.fillRect(CX - 9, CY + S * 0.9, 18, 948 - CY - S * 0.9); g.fillStyle = '#f3cf86'; g.fillRect(CX - 5, CY + S * 0.9, 4, 948 - CY - S * 0.9);
  const Q: {p: P3[]; z: number; m: number}[] = []; let M = (p: P3): P3 => rotX(p, 0.2);
  FRM.forEach((f, i) => {
    const prev = M, a = t * TAU * SPD[i] + [0.45, 0.8, 0.5, 1.1, 0.4][i], ax = i % 2; M = (p) => prev(ax ? rotX(p, a) : rotY(p, a)); const O = oct(f.r), I = oct(f.r - f.w), d = f.w * 0.62, up = (v: P3, z: number): P3 => M([v[0], v[1], z]);
    const add = (p: P3[]) => { // bahagi supaya isihan kedalaman tepat
      const n = 4, L = (A: P3, B: P3, u: number): P3 => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u]; for (let k = 0; k < n; k++) { const q = [L(p[0], p[1], k / n), L(p[0], p[1], (k + 1) / n), L(p[3], p[2], (k + 1) / n), L(p[3], p[2], k / n)]; Q.push({p: q, z: (q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4, m: f.k}); } };
    for (let k = 0; k < 8; k++) { const j = (k + 1) % 8; add([up(O[k], d), up(O[j], d), up(I[j], d), up(I[k], d)]); add([up(O[k], -d), up(O[j], -d), up(I[j], -d), up(I[k], -d)]); add([up(O[k], d), up(O[j], d), up(O[j], -d), up(O[k], -d)]); add([up(I[k], d), up(I[j], d), up(I[j], -d), up(I[k], -d)]); }
    // pin engsel ke bingkai luar
    const g0 = i ? FRM[i - 1].r - FRM[i - 1].w : f.r + 0.08, ap = Math.cos(TAU / 16), rr = 0.017; if (i) for (const s of [-1, 1]) { const P = (e: number, u: number, v: number): P3 => prev(ax ? [s * e, u, v] : [u, s * e, v]), e0 = (f.r - 0.01) * ap, e1 = (g0 + 0.01) * ap; for (let k = 0; k < 4; k++) { const c = [[rr, rr], [-rr, rr], [-rr, -rr], [rr, -rr]], A = c[k], B = c[(k + 1) % 4]; Q.push({p: [P(e0, A[0], A[1]), P(e1, A[0], A[1]), P(e1, B[0], B[1]), P(e0, B[0], B[1])], z: P((e0 + e1) / 2, 0, 0)[2], m: 1}); } }
  });
  // permata pusat: oktahedron dua berkait
  for (const q of [0, 1]) { const a = -t * TAU + (q * TAU) / 8, R = 0.17, V: P3[] = [[0, -0.23, 0], [0, 0.23, 0], ...[0, 1, 2, 3].map((k) => [R * Math.cos(a + (k * TAU) / 4), 0, R * Math.sin(a + (k * TAU) / 4)] as P3)]; for (const e of [0, 1]) for (let k = 0; k < 4; k++) { const p = [V[e], V[2 + k], V[2 + ((k + 1) % 4)]]; Q.push({p, z: (p[0][2] + p[1][2] + p[2][2]) / 3, m: 2}); } }
  Q.sort((x, y) => x.z - y.z);
  for (const q of Q) { let n = norm(cross(sub(q.p[1], q.p[0]), sub(q.p[2], q.p[0]))); if (n[2] < 0) n = [-n[0], -n[1], -n[2]]; const d = Math.max(0, dot(n, K1)), e = Math.max(0, dot(n, K2)), sp = Math.max(0, 2 * dot(n, K1) * n[2] - K1[2]) ** 10, [A, B, C] = q.m === 2 ? [rgb('#0d5148'), rgb('#2fae94'), rgb('#d8fff0')] : MET[q.m], v = 0.1 + 0.8 * d + 0.3 * e * e, c = mixc(v < 0.6 ? mixc(A, B, v / 0.6) : mixc(B, C, (v - 0.6) / 0.6), [255, 255, 250], sp * 0.7), s = css(c); poly(g, q.p.map(pr), s, s, 1.2); }
};
export const M249GimbalFrames: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 66% 38%, #dfe2bd 0%, #b3b987 34%, #7a8352 70%, #4d5532 100%)'}}><Cv draw={draw} /><Grain o={0.1} /></AbsoluteFill>;
