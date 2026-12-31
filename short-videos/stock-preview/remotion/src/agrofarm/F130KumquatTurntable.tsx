import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pokok limau kasturi dalam pasu seramik berputar 360° di atas pentas studio. Ruang teks kiri. */
type V = [number, number, number];
const CX = 1300, CY = 600, S = 250, TILT = 0.2, F = 7;
const LEAF = (() => { const r = mulberry32(5), o: {p: V; n: V; a: number; s: number; c: number; w: number}[] = []; for (let i = 0; i < 560; i++) { const y = 1 - (2 * (i + 0.5)) / 560, a = i * 2.39996, q = Math.sqrt(1 - y * y), R = 0.74 + r() * 0.36, n: V = [Math.cos(a) * q, y, Math.sin(a) * q]; if (y < -0.86) continue; o.push({p: [n[0] * R * 1.02, 0.86 + n[1] * R * 0.95, n[2] * R * 1.02], n, a: r() * TAU, s: 0.2 + r() * 0.1, c: r(), w: r()}); } return o; })();
const FRUIT = (() => { const r = mulberry32(14), o: {p: V; s: number; c: number; w: number}[] = []; for (let i = 0; i < 62; i++) { const y = 0.82 - (1.62 * (i + 0.5)) / 62, a = i * 2.39996 + 0.6, q = Math.sqrt(1 - y * y), R = 1.06 + r() * 0.1; o.push({p: [Math.cos(a) * q * R, 0.84 + y * R * 0.95, Math.sin(a) * q * R], s: 0.115 + r() * 0.035, c: r(), w: r()}); } return o; })();
const POT: [number, number][] = [[0.36, -1.62], [0.46, -1.6], [0.56, -1.42], [0.63, -1.16], [0.62, -0.94], [0.56, -0.8], [0.62, -0.74], [0.62, -0.66]]; // jejari, y

export const F130KumquatTurntable: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); const rot = t * TAU, cr = Math.cos(rot), sr = Math.sin(rot), ct = Math.cos(TILT), st = Math.sin(TILT);
    const R = (p: V): V => [p[0] * cr + p[2] * sr, p[1], -p[0] * sr + p[2] * cr], P = (p: V): V => { const y = p[1] * ct - p[2] * st, z = p[1] * st + p[2] * ct, k = F / (F - z); return [CX + p[0] * S * k, CY - y * S * k, z]; };
    const bg = g.createRadialGradient(1300, 460, 60, 1150, 540, 1300); bg.addColorStop(0, '#d5eef5'); bg.addColorStop(0.5, '#8fc6da'); bg.addColorStop(1, '#4f91b0'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // pentas bulat berputar
    const ell = (y: number, r: number, c: string | CanvasGradient) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i <= 80; i++) { const a = (i / 80) * TAU, q = P([Math.cos(a) * r, y, Math.sin(a) * r]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.fill(); };
    const fs = g.createRadialGradient(0, 0, 0, 0, 0, 1); fs.addColorStop(0, 'rgba(20,60,90,.45)'); fs.addColorStop(1, 'rgba(20,60,90,0)'); g.save(); g.translate(CX + 20, 1046); g.scale(520, 74); g.fillStyle = fs; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    const sg = g.createLinearGradient(CX - 380, 0, CX + 380, 0); sg.addColorStop(0, '#ffffff'); sg.addColorStop(0.5, '#dbe7ec'); sg.addColorStop(1, '#8fb0c0'); for (let i = 0; i < 12; i++) ell(-1.86 + i * 0.02, 1.36, sg); ell(-1.63, 1.36, '#f6fbfc'); ell(-1.628, 1.22, '#e6f0f3');
    for (let i = 0; i < 24; i++) { const a = rot + (i / 24) * TAU, q = P([Math.cos(a) * 1.29, -1.627, Math.sin(a) * 1.29]); g.fillStyle = '#f2a33c'; g.beginPath(); g.ellipse(q[0], q[1], 7, 2.6, 0, 0, TAU); g.fill(); }
    ell(-1.625, 0.62, 'rgba(40,80,100,.3)');
    // pasu: jalur menegak dengan corak
    const N = 48, face: {z: number; f: () => void}[] = [];
    for (let j = 0; j < POT.length - 1; j++) for (let i = 0; i < N; i++) { const a = rot + (i / N) * TAU, b = rot + ((i + 1) / N) * TAU, m = (a + b) / 2, [r0, y0] = POT[j], [r1, y1] = POT[j + 1]; if (Math.sin(m) < -0.12) continue; const q = [P([Math.cos(a) * r0, y0, Math.sin(a) * r0]), P([Math.cos(b) * r0, y0, Math.sin(b) * r0]), P([Math.cos(b) * r1, y1, Math.sin(b) * r1]), P([Math.cos(a) * r1, y1, Math.sin(a) * r1])], li = 0.58 + 0.5 * Math.max(0, -Math.cos(m) * 0.55 + Math.sin(m) * 0.65), k = i % 8, blue = j === 6 || j === 0 || (j === 3 && (k === 3 || k === 4)) || (j === 2 && k > 1 && k < 6) || (j === 4 && k % 2 === 0), c = blue ? [36, 92, 168] : [250, 250, 246]; face.push({z: q[0][2], f: () => { g.fillStyle = g.strokeStyle = `rgb(${c.map((v) => Math.min(255, v * li) | 0).join(',')})`; g.lineWidth = 1; g.beginPath(); q.forEach((p, x) => (x ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); g.stroke(); }}); }
    face.forEach((f) => f.f()); ell(-0.66, 0.62, '#2c63a8'); ell(-0.662, 0.55, '#4a3426'); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(CX - 96, CY + 296, 11, 54, 0.12, 0, TAU); g.fill();
    // batang
    const items: {z: number; f: () => void}[] = [], tr = (a: V, b: V, w: number) => { const p = P(R(a)), q = P(R(b)); items.push({z: Math.min(p[2], q[2]) - 0.1, f: () => { g.lineCap = 'round'; g.strokeStyle = '#5b3d28'; g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); g.strokeStyle = '#a57b52'; g.lineWidth = w * 0.3; g.beginPath(); g.moveTo(p[0] - w * 0.22, p[1]); g.lineTo(q[0] - w * 0.22, q[1]); g.stroke(); }}); };
    tr([0, -0.7, 0], [0.04, -0.2, 0.02], 34); tr([0.04, -0.2, 0.02], [0, 0.3, 0], 28); [[0.5, 0.6, 0.3], [-0.5, 0.5, 0.2], [0.1, 0.6, -0.5], [-0.2, 0.7, 0.5]].forEach((b) => tr([0.03, -0.1, 0], b as V, 15));
    for (const l of LEAF) {
      const s = wave(t, 2, l.w) * 0.02, n = R(l.n), c0 = R([l.p[0] + s, l.p[1], l.p[2] + s]), up: V = Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]; const cx = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; let u = cx(up, n); const ul = Math.hypot(...u); u = u.map((v) => v / ul) as V; const v = cx(n, u), ca = Math.cos(l.a), sa = Math.sin(l.a), d = u.map((q, i) => q * ca + v[i] * sa + n[i] * 0.35) as V, e = u.map((q, i) => -q * sa + v[i] * ca) as V;
      const at = (a: number, b: number, h = 0): V => P(c0.map((q, i) => q + d[i] * a * l.s + e[i] * b * l.s + n[i] * h * l.s) as V), A = at(-0.9, 0), B = at(0.95, 0, -0.15), C = at(0, 0.42, 0.12), D = at(0, -0.42, 0.12), z = P(c0)[2], li = Math.max(0.28, 0.52 + 0.5 * (n[0] * -0.42 + n[1] * 0.6 + n[2] * 0.45)), base = l.c > 0.6 ? [96, 164, 66] : l.c > 0.25 ? [58, 132, 62] : [36, 104, 60];
      items.push({z, f: () => { const pl = (X: V, k: number) => { g.fillStyle = `rgb(${base.map((q) => Math.min(255, q * li * k) | 0).join(',')})`; g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo(X[0] * 1.36 - (A[0] + B[0]) * 0.18, X[1] * 1.36 - (A[1] + B[1]) * 0.18, B[0], B[1]); g.closePath(); g.fill(); }; pl(C, 1.25); pl(D, 0.94); g.strokeStyle = `rgba(214,240,150,${0.5 * li})`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke(); }});
    }
    for (const f of FRUIT) { const c0 = R([f.p[0], f.p[1] + wave(t, 2, f.w) * 0.012, f.p[2]]), p = P(c0), r = f.s * S * (F / (F - p[2])), dk = Math.max(0.5, Math.min(1.04, 0.84 + p[2] * 0.22)); items.push({z: p[2] + 0.02, f: () => { const h = g.createRadialGradient(p[0] - r * 0.35, p[1] - r * 0.4, r * 0.05, p[0], p[1], r * 1.12), m = (a: number[]) => `rgb(${a.map((v) => Math.min(255, v * dk) | 0).join(',')})`; h.addColorStop(0, m([255, 226, 140])); h.addColorStop(0.35, m(f.c > 0.5 ? [255, 162, 40] : [250, 146, 30])); h.addColorStop(1, m([196, 82, 8])); g.fillStyle = 'rgba(12,50,30,.3)'; g.beginPath(); g.ellipse(p[0] + r * 0.16, p[1] + r * 0.24, r * 1.02, r * 1.16, 0, 0, TAU); g.fill(); g.fillStyle = h; g.beginPath(); g.ellipse(p[0], p[1], r * 0.95, r * 1.1, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.ellipse(p[0] - r * 0.34, p[1] - r * 0.46, r * 0.18, r * 0.11, -0.7, 0, TAU); g.fill(); g.fillStyle = '#4f7f34'; g.beginPath(); g.ellipse(p[0], p[1] - r * 1.02, r * 0.22, r * 0.12, 0, 0, TAU); g.fill(); }}); }
    items.sort((a, b) => a.z - b.z).forEach((i) => i.f());
  }, [t]);
  return <AbsoluteFill style={{background: '#8fc6da'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
