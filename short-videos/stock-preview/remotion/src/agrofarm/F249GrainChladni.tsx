import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Corak Chladni: butir beras atas plat tembaga bergetar; tiap mod gelombang menghimpun butir di garis nod baharu. */
const N = 5200, MODES: [number, number, number][] = [[1, 4, -1], [3, 5, 1], [2, 6, -1], [3, 7, -1]];
const fn = (m: [number, number, number], x: number, y: number) => Math.cos(m[0] * Math.PI * x) * Math.cos(m[1] * Math.PI * y) + m[2] * Math.cos(m[1] * Math.PI * x) * Math.cos(m[0] * Math.PI * y);
/** Kedudukan setiap butir untuk setiap mod: turun cerun |f| dari titik asal. */
const POS = (() => {
  const r = mulberry32(99), base = Array.from({length: N}, () => [r() * 0.98 + 0.01, r() * 0.98 + 0.01]);
  return MODES.map((m) => base.map(([bx, by]) => { let x = bx, y = by; const h = 0.002; for (let i = 0; i < 34; i++) { const v = fn(m, x, y), gx = (fn(m, x + h, y) - fn(m, x - h, y)) / (2 * h), gy = (fn(m, x, y + h) - fn(m, x, y - h)) / (2 * h), q = gx * gx + gy * gy + 6; const st = 0.55 * v / q; x -= gx * st; y -= gy * st; x = Math.max(0.008, Math.min(0.992, x)); y = Math.max(0.008, Math.min(0.992, y)); } return [x + (r() - 0.5) * 0.013, y + (r() - 0.5) * 0.013]; }));
})();
const A = (() => { const r = mulberry32(5); return Array.from({length: N}, () => ({a: r() * TAU, p: r(), d: r(), s: 0.8 + r() * 0.4, k: 3 + Math.floor(r() * 5)})); })();
const CX = 1180, CY = 510, S = 680, TX = 0.866, TY = 0.44;
const P = (x: number, y: number, z = 0): [number, number] => [CX + ((x - 0.5) - (y - 0.5)) * S * TX, CY + ((x - 0.5) + (y - 0.5)) * S * TY * 1.12 - z];

export const F249GrainChladni: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    const bg = g.createRadialGradient(CX, 520, 60, CX, 560, 1250); bg.addColorStop(0, '#3a3340'); bg.addColorStop(0.45, '#19161e'); bg.addColorStop(1, '#070609'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const M = MODES.length, ph = t * M, i0 = Math.floor(ph) % M, f = ph - Math.floor(ph), mv = Math.max(0, Math.min(1, (f - 0.42) / 0.5)), shake = Math.sin(Math.PI * mv);
    // gelombang bunyi sepusat atas meja
    for (let i = 0; i < 9; i++) { const u = (t * 6 + i / 9) % 1; g.strokeStyle = `rgba(232,150,96,${(1 - u) * Math.min(1, u * 6) * 0.3})`; g.lineWidth = 2.4; g.beginPath(); g.ellipse(CX, 905, 160 + u * 760, (160 + u * 760) * 0.27, 0, 0, TAU); g.stroke(); }
    // kaki penggetar
    const sh = g.createRadialGradient(CX, 930, 20, CX, 930, 460); sh.addColorStop(0, 'rgba(0,0,0,0.75)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.translate(0, 660); g.scale(1, 0.29); g.fillStyle = sh; g.fillRect(CX - 500, 430, 1000, 1000); g.restore();
    const cy = (y: number, h: number, r: number, c: string[]) => { const l = g.createLinearGradient(CX - r, 0, CX + r, 0); c.forEach((q, i) => l.addColorStop(i / (c.length - 1), q)); g.fillStyle = l; g.beginPath(); g.ellipse(CX, y + h, r, r * 0.3, 0, 0, Math.PI); g.lineTo(CX - r, y); g.ellipse(CX, y, r, r * 0.3, 0, Math.PI, TAU); g.closePath(); g.fill(); g.fillStyle = c[2]; g.beginPath(); g.ellipse(CX, y, r, r * 0.3, 0, 0, TAU); g.fill(); };
    const vib = Math.sin(TAU * t * 60) * (1.2 + shake * 2.4);
    cy(872, 50, 150, ['#15121a', '#5a5266', '#8d839c', '#3a3344', '#0f0d13']); cy(600 + vib, 280, 26, ['#4a4356', '#d9d2e6', '#9a8fae', '#4a4356', '#1c1822']);
    // plat tembaga
    const th = 17, c0 = P(0, 0, vib), c1 = P(1, 0, vib), c2 = P(1, 1, vib), c3 = P(0, 1, vib), quad = (pts: [number, number][], fill: string | CanvasGradient) => { g.fillStyle = fill; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); };
    const e1 = g.createLinearGradient(c3[0], 0, c2[0], 0); e1.addColorStop(0, '#7a3a1c'); e1.addColorStop(0.6, '#e08a58'); e1.addColorStop(1, '#8a4424'); quad([c3, c2, [c2[0], c2[1] + th], [c3[0], c3[1] + th]], e1);
    const e2 = g.createLinearGradient(c2[0], 0, c1[0], 0); e2.addColorStop(0, '#5a2812'); e2.addColorStop(1, '#a85a34'); quad([c2, c1, [c1[0], c1[1] + th], [c2[0], c2[1] + th]], e2);
    const tp = g.createLinearGradient(c3[0], c0[1], c1[0], c2[1]); tp.addColorStop(0, '#4a2214'); tp.addColorStop(0.3, '#7a3d24'); tp.addColorStop(0.48, '#b9683f'); tp.addColorStop(0.62, '#7a3d24'); tp.addColorStop(1, '#3f1c10'); quad([c0, c1, c2, c3], tp);
    g.save(); g.beginPath(); [c0, c1, c2, c3].forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.clip(); for (let i = 0; i < 90; i++) { const r = mulberry32(i + 40), y = i / 90, a = P(0, y, vib), b = P(1, y, vib); g.strokeStyle = i % 2 ? 'rgba(255,200,160,0.06)' : 'rgba(20,6,0,0.12)'; g.lineWidth = 1 + r() * 2; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } g.restore();
    g.strokeStyle = 'rgba(255,214,176,0.75)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(c3[0], c3[1]); g.lineTo(c2[0], c2[1]); g.lineTo(c1[0], c1[1]); g.stroke();
    // butir beras
    const a = POS[i0], b = POS[(i0 + 1) % M], L: [number, number, number, number, number, number][] = [];
    for (let i = 0; i < N; i++) { const q = A[i], u = Math.max(0, Math.min(1, (mv - q.d * 0.35) / 0.65)), e = u * u * (3 - 2 * u), hop = Math.sin(Math.PI * u), jx = Math.sin(TAU * (t * M * q.k + q.p)) * 0.018 * hop, jy = Math.cos(TAU * (t * M * (q.k + 1) + q.p)) * 0.018 * hop, x = a[i][0] + (b[i][0] - a[i][0]) * e + jx, y = a[i][1] + (b[i][1] - a[i][1]) * e + jy, z = Math.abs(Math.sin(TAU * (t * M * q.k * 2 + q.p))) * 46 * hop * q.s; L.push([x, y, z, q.a + TAU * u * (i % 2 ? 1 : -1), q.s, q.d]); }
    L.sort((p, q) => p[0] + p[1] - q[0] - q[1]);
    for (const [x, y, z, an, s] of L) { const p = P(x, y, vib), l = 5.4 * s, ca = Math.cos(an) * l, sa = Math.sin(an) * l * 0.55; g.strokeStyle = `rgba(20,6,0,${0.5 - Math.min(0.35, z / 120)})`; g.lineWidth = 4.4; g.beginPath(); g.moveTo(p[0] - ca + 2 + z * 0.1, p[1] - sa + 2.6); g.lineTo(p[0] + ca + 2 + z * 0.1, p[1] + sa + 2.6); g.stroke(); g.strokeStyle = '#d9cdb2'; g.lineWidth = 4.3 * s; g.beginPath(); g.moveTo(p[0] - ca, p[1] - sa - z); g.lineTo(p[0] + ca, p[1] + sa - z); g.stroke(); g.strokeStyle = '#fffdf4'; g.lineWidth = 2.2 * s; g.beginPath(); g.moveTo(p[0] - ca * 0.8 - 0.4, p[1] - sa * 0.8 - z - 0.9); g.lineTo(p[0] + ca * 0.7 - 0.4, p[1] + sa * 0.7 - z - 0.9); g.stroke(); }
    // bentuk gelombang di kiri, amplitud ikut peralihan
    for (let k = 0; k < 3; k++) { g.strokeStyle = `rgba(${k ? '232,150,96' : '255,236,206'},${0.75 - k * 0.24})`; g.lineWidth = 4 - k; g.beginPath(); for (let i = 0; i <= 180; i++) { const u = i / 180, m = MODES[i0], n = MODES[(i0 + 1) % M], w = Math.sin(Math.PI * u) ** 2, fr = (m[1] * (1 - mv) + n[1] * mv), y = 940 + Math.sin(TAU * (u * m[1] * 0.8 - t * 8 + k * 0.08)) * (1 - mv) * w * (24 + k * 9) + Math.sin(TAU * (u * n[1] * 0.8 - t * 8 + k * 0.08)) * mv * w * (24 + k * 9) + fr * 0; const x = 110 + u * 560; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    const v = g.createRadialGradient(CX - 100, 540, 500, 960, 540, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#070609'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
