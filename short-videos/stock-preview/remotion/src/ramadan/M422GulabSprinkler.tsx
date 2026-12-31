import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly 3D: perenjis air mawar perak berputar, condong dan merenjis titisan. */
type V = [number, number, number];
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const PROF: [number, number][] = [[0, 300], [132, 300], [142, 278], [96, 252], [44, 222], [62, 196], [150, 128], [178, 48], [150, -34], [78, -86], [40, -112], [54, -132], [34, -152], [24, -230], [20, -330], [34, -344], [24, -362], [40, -392], [42, -418], [20, -446], [0, -452]];
const NS = 12, LGT: V = [-0.52, -0.6, 0.61];
const rotX = (p: V, a: number): V => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a)];
const rotZ = (p: V, a: number): V => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a), p[2]];
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const shade = (l: number, gold: boolean) => { const S = gold ? [[92, 44, 20], [214, 142, 58], [255, 238, 180]] : [[70, 72, 112], [170, 178, 208], [255, 255, 255]]; const k = Math.max(0, Math.min(1, l)); return `rgb(${(k < 0.55 ? mix(S[0], S[1], k / 0.55) : mix(S[1], S[2], (k - 0.55) / 0.45)).join(' ')})`; };
const R = mulberry32(55);
const GX = 13, GY = 8, GP = Array.from({length: (GX + 1) * (GY + 1)}, (_, i) => [((i % (GX + 1)) + (R() - 0.5) * 0.7) * (W / (GX - 1)) - 80, (Math.floor(i / (GX + 1)) + (R() - 0.5) * 0.7) * (H / (GY - 1)) - 80, R()]);
const BG = Array.from({length: GX * GY}, (_, i) => { const x = i % GX, y = Math.floor(i / GX), a = y * (GX + 1) + x, f = R() > 0.5; return f ? [[a, a + 1, a + GX + 1], [a + 1, a + GX + 2, a + GX + 1]] : [[a, a + 1, a + GX + 2], [a, a + GX + 2, a + GX + 1]]; }).flat();
const DROPS = Array.from({length: 48}, (_, i) => ({a: -0.62 + R() * 1.0, v: 300 + R() * 420, p: R() * 0.8, s: 5 + R() * 11, i}));
const PET = Array.from({length: 13}, () => ({x: 860 + R() * 900, y: 935 + R() * 90, s: 0.5 + R() * 0.7, a: R() * 360, p: R()}));
export const M422GulabSprinkler: React.FC = () => {
  const t = (useT() + 0.2) % 1, CX = 1290, CY = 560;
  const shake = Math.max(0, Math.sin(TAU * 1 * t + 0.6)) ** 0.7, tilt = -0.42 * ss(shake) - 0.09 * wave(t, 6) * shake, spin = (t * TAU) / 2;
  const tr = (p: V): V => rotX(rotZ(p, tilt), 0.2);
  const ringP = PROF.map(([r, y], j) => Array.from({length: NS}, (_, i): V => { const a = ((i + (j % 2) * 0.5) / NS) * TAU + spin; return tr([Math.cos(a) * r, y, Math.sin(a) * r]); }));
  const faces: {d: string; z: number; c: string}[] = [];
  const add = (a: V, b: V, c: V, gold: boolean) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; let n: V = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = [-n[0] / l, -n[1] / l, -n[2] / l];
    if (n[2] < 0) return; const df = Math.max(0, n[0] * LGT[0] + n[1] * LGT[1] + n[2] * LGT[2]), rim = (1 - n[2]) ** 3 * 0.35;
    const P = (q: V) => { const k = 1900 / (1900 - q[2]); return `${(CX + q[0] * k).toFixed(1)} ${(CY + q[1] * k).toFixed(1)}`; };
    faces.push({d: `M${P(a)}L${P(b)}L${P(c)}Z`, z: a[2] + b[2] + c[2], c: shade(0.1 + df * 0.72 + df ** 14 * 0.5 + rim, gold)});
  };
  for (let j = 0; j < PROF.length - 1; j++) for (let i = 0; i < NS; i++) { const o = j % 2, i1 = (i + 1) % NS, g = [2, 3, 6, 9, 10, 14, 15].includes(j), A = ringP[j], B = ringP[j + 1]; if (o === 0) { add(B[i], A[i1], A[i], g); add(B[i], B[i1], A[i1], g); } else { add(B[i], B[i1], A[i], g); add(B[i1], A[i1], A[i], g); } }
  faces.sort((a, b) => a.z - b.z);
  const tip = tr([0, -452, 0]), dir = Math.atan2(tip[1], tip[0]);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} shapeRendering="geometricPrecision">
        {BG.map((f, i) => { const p = f.map((k) => GP[k]), cx = (p[0][0] + p[1][0] + p[2][0]) / 3, cy = (p[0][1] + p[1][1] + p[2][1]) / 3, k = 0.5 + 0.5 * wave(t, 1, p[0][2]), g = Math.max(0, 1 - Math.hypot(cx - 1290, cy - 480) / 1150), c = mix(mix([92, 26, 66], [178, 52, 98], Math.min(1, g * 1.1)), [255, 176, 178], g * g * 0.75 + k * 0.1); return <path key={i} d={`M${p.map((q) => `${q[0].toFixed(0)} ${q[1].toFixed(0)}`).join('L')}Z`} fill={`rgb(${c.join(' ')})`} stroke={`rgb(${c.join(' ')})`} strokeWidth={1.5} />; })}
        {/* alas segi */}
        {[[470, 78, 40, 0], [390, 60, 0, 1]].map(([rx, ry, dy, k]) => Array.from({length: 10}, (_, i) => { const a = (i * TAU) / 10, b = ((i + 1) * TAU) / 10, y = 872 + dy, q = [CX + Math.cos(a) * rx, y + Math.sin(a) * ry, CX + Math.cos(b) * rx, y + Math.sin(b) * ry], l = 0.5 + 0.5 * Math.cos((a + b) / 2 + 2.5), c = mix(k ? [150, 40, 78] : [98, 24, 62], k ? [240, 134, 146] : [178, 60, 98], l), s = mix([54, 12, 42], [120, 32, 74], 0.5 + 0.5 * Math.cos((a + b) / 2 + 2.6)); return <g key={`${k}${i}`}>{Math.sin((a + b) / 2) > 0 && <path d={`M${q[0]} ${q[1]}L${q[2]} ${q[3]}v44L${q[0]} ${q[1] + 44}Z`} fill={`rgb(${s.join(' ')})`} />}<path d={`M${CX} ${y}L${q[0]} ${q[1]}L${q[2]} ${q[3]}Z`} fill={`rgb(${c.join(' ')})`} /></g>; }))}
        <path d={`M${CX - 150} 872L${CX - 60} 846H${CX + 90}L${CX + 230} 880L${CX + 120} 910H${CX - 70}Z`} fill="#4e0f38" opacity={0.5} />
        {PET.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s}) rotate(${p.a + 8 * wave(t, 1, p.p)})`}><path d="M0 40L-42 6L-26 -30Z" fill="#e4487a" /><path d="M0 40L-26 -30L6 -22Z" fill="#ff86a4" /><path d="M0 40L6 -22L34 -32Z" fill="#f2608c" /><path d="M0 40L34 -32L44 8Z" fill="#b82a60" /></g>)}
        {faces.map((f, i) => <path key={i} d={f.d} fill={f.c} stroke={f.c} strokeWidth={1.2} strokeLinejoin="round" />)}
        {/* titisan */}
        {DROPS.map((d) => { const p = (((t * 2 - d.p * 0.45) % 1) + 1) % 1, on = Math.max(0, Math.sin(TAU * ((t * 2 - d.p * 0.45 - p) / 2) + 0.9)); if (on < 0.3) return null; const a = dir + d.a * 0.8, x = CX + tip[0] + Math.cos(a) * d.v * p * 1.15, y = CY + tip[1] + Math.sin(a) * d.v * p + 760 * p * p, s = d.s * Math.min(1, p * 9) * Math.min(1, (1 - p) * 5); return <g key={d.i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(s / 10).toFixed(3)}) rotate(${d.i * 40 + p * 200})`}><path d="M0 -13L-9 0L0 2Z" fill="#fff" /><path d="M0 -13L9 0L0 2Z" fill="#ffd3e0" /><path d="M-9 0L0 13L0 2Z" fill="#ffb3c8" /><path d="M9 0L0 13L0 2Z" fill="#e884a6" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
