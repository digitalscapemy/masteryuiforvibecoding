import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Model serotonin bola dan batang pastel: gelang indola + rantai etilamina berputar penuh, titik cahaya mengelilingi. */
type A = {p: number[]; e: 'C' | 'N' | 'O' | 'H'}; const s = Math.sin, c = Math.cos, D = Math.PI / 180;
const hx = [0, 60, 120, 180, 240, 300].map((a) => [c((a + 30) * D) * 1.4, s((a + 30) * D) * 1.4, 0]); // gelang benzena, atom 0(30°) dan 5(330°) dikongsi
const AT: A[] = hx.map((p) => ({p, e: 'C' as const}));
AT.push({p: [2.54, 1.13, 0], e: 'C'}, {p: [3.36, 0, 0], e: 'C'}, {p: [2.54, -1.13, 0], e: 'N'}); // 6=C3, 7=C2, 8=N1
AT.push({p: [3.0, 2.56, 0.25], e: 'C'}, {p: [4.44, 2.8, -0.25], e: 'C'}, {p: [4.92, 4.14, 0.15], e: 'N'}); // rantai 9,10,11
AT.push({p: [-1.25, 2.1, 0], e: 'O'});
AT[12].p = [hx[2][0] * 1.96, hx[2][1] * 1.96, 0];
const BD: number[][] = [[0, 1, 2], [1, 2, 1], [2, 3, 2], [3, 4, 1], [4, 5, 2], [5, 0, 1], [0, 6, 1], [6, 7, 2], [7, 8, 1], [8, 5, 1], [6, 9, 1], [9, 10, 1], [10, 11, 1], [2, 12, 1]];
const hy = (i: number, p: number[]) => { AT.push({p: [AT[i].p[0] + p[0], AT[i].p[1] + p[1], AT[i].p[2] + p[2]], e: 'H'}); BD.push([i, AT.length - 1, 1]); };
hy(1, [0, 1.08, 0]); hy(3, [-0.93, -0.54, 0]); hy(4, [0, -1.08, 0]); hy(7, [1.08, 0, 0]); hy(8, [0.4, -0.95, 0]); hy(9, [-0.5, 0.45, -0.85]); hy(9, [-0.3, 0.4, 1.0]); hy(10, [0.55, -0.55, 0.75]); hy(10, [0.35, -0.2, -1.05]); hy(11, [-0.55, 0.65, -0.5]); hy(11, [0.9, 0.25, -0.3]); hy(12, [-0.8, 0.5, 0.2]);
const m = [0, 1, 2].map((d) => AT.reduce((a, b) => a + b.p[d], 0) / AT.length); AT.forEach((a) => { a.p = a.p.map((v, d) => v - m[d]); });
const COL = {C: [122, 134, 178], N: [92, 160, 248], O: [255, 128, 118], H: [255, 246, 236]}, RAD = {C: 0.47, N: 0.5, O: 0.5, H: 0.31};
export const D184SerotoninModel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'butt';
    let q: CanvasGradient = g.createRadialGradient(1260, 440, 60, 1060, 540, 1250); q.addColorStop(0, '#fffaf2'); q.addColorStop(0.4, '#ffe6df'); q.addColorStop(0.75, '#e9d3f0'); q.addColorStop(1, '#c0b3e6'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 16; i++) { const x = (i * 347) % W, y = (i * 211) % H + 22 * Math.sin(TAU * (t + i * 0.17)), r = 26 + (i % 5) * 26; g.fillStyle = `rgba(255,255,255,${0.16 + (i % 3) * 0.06})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    const CX = 1235, CY = 520 + 12 * Math.sin(TAU * t), S = 114, ry = TAU * t, rx = 0.34 + 0.14 * Math.sin(TAU * t), rz = -0.42, cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), cz = Math.cos(rz), sz = Math.sin(rz);
    const P = AT.map((a) => { const [x0, y0, z0] = a.p, x1 = x0 * cz - y0 * sz, y1 = x0 * sz + y0 * cz, x2 = x1 * cy + z0 * sy, z1 = -x1 * sy + z0 * cy, y2 = y1 * cx - z1 * sx, z2 = y1 * sx + z1 * cx, k = 1 + z2 * 0.055; return {x: CX + x2 * S * k, y: CY - y2 * S * k, z: z2, k, a}; });
    g.save(); g.translate(CX, 990); g.scale(1, 0.12); q = g.createRadialGradient(0, 0, 20, 0, 0, 470); q.addColorStop(0, 'rgba(110,80,150,0.42)'); q.addColorStop(1, 'rgba(110,80,150,0)'); g.fillStyle = q; g.fillRect(-480, -480, 960, 960); g.restore();
    const IT: {z: number; f: () => void}[] = [];
    for (const [i, j, o] of BD) { const A0 = P[i], B0 = P[j], len = Math.hypot(...AT[i].p.map((v, d) => v - AT[j].p[d])), fa = (RAD[AT[i].e] * 0.86) / len, fb = (RAD[AT[j].e] * 0.86) / len, L2 = (f: number) => ({x: A0.x + (B0.x - A0.x) * f, y: A0.y + (B0.y - A0.y) * f, z: A0.z + (B0.z - A0.z) * f, k: A0.k}), a = L2(fa), b = L2(1 - fb); IT.push({z: (a.z + b.z) / 2, f: () => { const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, w = 13 * (a.k + b.k), of = o === 2 ? [-1, 1] : [0]; for (const s2 of of) { const sh = s2 * w * 0.62, ww = o === 2 ? w * 0.68 : w; const G = g.createLinearGradient(a.x + nx * (sh - ww / 2), a.y + ny * (sh - ww / 2), a.x + nx * (sh + ww / 2), a.y + ny * (sh + ww / 2)); const up = ny < 0; const st = ['#8f86ad', '#ffffff', '#d8d0ea', '#7d7499']; G.addColorStop(0, up ? st[3] : st[0]); G.addColorStop(up ? 0.66 : 0.32, st[1]); G.addColorStop(up ? 0.4 : 0.6, st[2]); G.addColorStop(1, up ? st[0] : st[3]); g.strokeStyle = G; g.lineWidth = ww; g.beginPath(); g.moveTo(a.x + nx * sh, a.y + ny * sh); g.lineTo(b.x + nx * sh, b.y + ny * sh); g.stroke(); } }}); }
    for (const p of P) IT.push({z: p.z, f: () => { const r = RAD[p.a.e] * S * p.k, C = COL[p.a.e], k = 0.86 + 0.06 * p.z, m2 = (f: number, w2 = 0) => `rgb(${C.map((v) => Math.round(Math.max(0, Math.min(255, v * f * k + w2)))).join()})`; const G = g.createRadialGradient(p.x - r * 0.36, p.y - r * 0.42, r * 0.05, p.x, p.y, r); G.addColorStop(0, m2(1.2, 90)); G.addColorStop(0.3, m2(1.14, 16)); G.addColorStop(0.75, m2(0.92)); G.addColorStop(1, m2(0.66)); g.fillStyle = G; g.beginPath(); g.arc(p.x, p.y, r, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(p.x - r * 0.38, p.y - r * 0.44, r * 0.17, r * 0.1, -0.7, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,220,240,0.35)'; g.lineWidth = r * 0.07; g.beginPath(); g.arc(p.x, p.y, r * 0.93, 0.35, 1.5); g.stroke(); }});
    // manik cahaya mengorbit
    for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU + TAU * t * (i % 2 ? 1 : 2), z = Math.sin(a) * 4.6, x = CX + Math.cos(a) * 590, y = CY + Math.sin(a) * 120 + 30 * Math.sin(i * 1.7), r = (6 + (i % 4) * 2.4) * (1 + z * 0.07); IT.push({z, f: () => { const G = g.createRadialGradient(x, y, 0, x, y, r * 2.6); G.addColorStop(0, ['rgba(255,206,120,1)', 'rgba(255,150,170,1)', 'rgba(150,190,255,1)'][i % 3]); G.addColorStop(0.35, ['rgba(255,206,120,0.6)', 'rgba(255,150,170,0.6)', 'rgba(150,190,255,0.6)'][i % 3]); G.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = G; g.beginPath(); g.arc(x, y, r * 2.6, 0, TAU); g.fill(); }}); }
    IT.sort((a, b) => a.z - b.z).forEach((i) => i.f());
  }, [t]);
  return <AbsoluteFill style={{background: '#ffe6df'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
