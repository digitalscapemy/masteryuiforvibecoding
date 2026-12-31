import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Bandar khemah putih di lembah Mina: 3D low-poly, gelombang cahaya senja melintas bumbung. */
const N = 26, M = 30, SP = 3.1, F = 1250, CY = 10.5, HOR = 360;
const mixc = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
const css = (a: number[]) => `rgb(${a.map(Math.round).join(',')})`;
const MT = (() => { const r = mulberry32(17); return [0, 1, 2].map((l) => Array.from({length: 24}, (_, i) => [i * 90 - 60, HOR + 12 - (40 + r() * 90 + l * 8) * (1.5 - l * 0.35) * (0.55 + 0.8 * Math.abs(i / 23 - 0.42))])); })();

export const K113MinaTents: React.FC = () => {
  const t = useT(), yaw = 0.035 * wave(t, 1), cx = 1.4 * wave(t, 1, 0.25);
  const P = (x: number, y: number, z: number) => { const X = (x - cx) * Math.cos(yaw) - z * Math.sin(yaw), Z = (x - cx) * Math.sin(yaw) + z * Math.cos(yaw), Y = CY - y, ca = 0.955, sa = 0.297, yy = Y * ca - Z * sa * 0.0, k = F / Z; return [960 + X * k, HOR + yy * k]; };
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 420, [0, '#3f3b7a'], [0.45, '#a3628f'], [0.8, '#f59c79'], [1, '#ffd39a']); c.fillRect(0, 0, W, H);
    c.fillStyle = rad(c, 760, 372, 620, [0, 'rgba(255,240,196,0.95)'], [0.1, 'rgba(255,224,160,0.7)'], [1, 'rgba(255,190,130,0)']); c.fillRect(0, 0, W, 700);
    for (const [x, y, w, p] of [[380, 120, 300, 0], [1250, 90, 380, 0.4], [1640, 190, 260, 0.7], [820, 210, 240, 0.2]]) { const o = 40 * wave(t, 1, p); poly(c, 'rgba(255,196,168,0.4)', [x + o, y], [x + w * 0.35 + o, y - 22], [x + w * 0.8 + o, y - 12], [x + w + o, y + 6], [x + w * 0.6 + o, y + 18], [x + w * 0.2 + o, y + 14]); }
    MT.forEach((m, l) => { const a = ['#b0708f', '#8c5583', '#6b4274'][l]; poly(c, a, [-60, HOR + 60], ...m, [W + 60, HOR + 60]); m.forEach((p, i) => { if (i % 2 && m[i + 1]) poly(c, `rgba(255,190,150,${0.2 - l * 0.03})`, p, m[i - 1], [(p[0] + m[i - 1][0]) / 2 + 30, HOR + 50]); }); });
    c.fillStyle = lin(c, 0, HOR, 0, H, [0, '#b97d85'], [0.25, '#8d5f80'], [1, '#43325f']); c.fillRect(0, HOR + 14, W, H);
    for (let j = M; j >= 0; j--) {
      const z = 9.5 + j * SP * 1.02 + (j > 14 ? (j - 14) * 1.3 : 0), order = Array.from({length: N * 2 + 1}, (_, i) => (i % 2 ? 1 : -1) * (N - Math.floor(i / 2)));
      for (const i of order) {
        if (i % 7 === 3) continue; const x = i * SP + (i > 0 ? 0 : 0), q = P(x, 0, z); if (q[0] < -260 || q[0] > W + 260) continue;
        const w = 1.32, e = 1.25, h = 2.95, fog = Math.min(1, j / 27), wv = pulse(t, fr(i / 34 + j / 46), 0.13), lit = mixc([250, 236, 226], [255, 226, 158], wv), dk = mixc([150, 120, 164], [214, 136, 146], wv), F0 = (a: number[], k = 1) => css(mixc(mixc([70, 50, 96], a, k), [238, 166, 140], fog * 0.72));
        const A = P(x - w, e, z - w), B = P(x + w, e, z - w), C1 = P(x + w, e, z + w), D = P(x - w, e, z + w), T = P(x, h, z), a0 = P(x - w, 0, z - w), b0 = P(x + w, 0, z - w), c0 = P(x + w, 0, z + w), d0 = P(x - w, 0, z + w);
        poly(c, `rgba(44,26,70,${0.34 * (1 - fog)})`, a0, b0, P(x + w + 2, 0, z - w + 0.3), P(x + w + 1.4, 0, z + w));
        // bumbung melentur: dua peringkat
        const m = (p: number[], q2: number[], k: number) => [p[0] + (q2[0] - p[0]) * k, p[1] + (q2[1] - p[1]) * k], sag = (p: number[]) => { const u = m(p, T, 0.55); return [u[0], u[1] + (F / z) * 0.26]; };
        if (x > 0) poly(c, F0(lit, 0.8), a0, d0, D, A); else poly(c, F0(dk, 0.8), b0, c0, C1, B);
        poly(c, F0(mixc(lit, dk, 0.35), 0.94), a0, b0, B, A);
        const g = wv * 0.9; poly(c, css(mixc(mixc([96, 66, 104], [255, 206, 110], g), [238, 166, 140], fog * 0.7)), P(x - 0.36, 0, z - w - 0.01), P(x + 0.36, 0, z - w - 0.01), P(x + 0.3, e * 0.8, z - w - 0.01), P(x - 0.3, e * 0.8, z - w - 0.01));
        const sA = sag(A), sB = sag(B), sC = sag(C1), sD = sag(D);
        poly(c, F0(dk), D, C1, sC, sD); poly(c, F0(dk), sD, sC, T);
        poly(c, F0(mixc(lit, [255, 246, 226], 0.4)), A, D, sD, sA); poly(c, F0(mixc(lit, [255, 250, 236], 0.6)), sA, sD, T);
        poly(c, F0(mixc(dk, lit, 0.25)), B, C1, sC, sB); poly(c, F0(mixc(dk, lit, 0.35)), sB, sC, T);
        poly(c, F0(mixc(lit, dk, 0.12)), A, B, sB, sA); poly(c, F0(lit), sA, sB, T);
        if (j < 16) { const tk = F / z; c.fillStyle = F0([255, 226, 160]); c.beginPath(); c.arc(T[0], T[1] - tk * 0.06, tk * 0.09, 0, TAU); c.fill(); }
      }
    }
    // tiang lampu jalan
    for (const [x, z] of [[-10.6, 16], [10.8, 13], [-10.8, 33], [10.8, 30], [10.8, 52], [-10.8, 60]]) { const b = P(x, 0, z), T = P(x, 5.4, z), k = F / z; c.strokeStyle = '#4b375f'; c.lineWidth = k * 0.1; c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(T[0], T[1]); c.lineTo(T[0] + k * 0.6, T[1]); c.stroke(); c.fillStyle = rad(c, T[0] + k * 0.6, T[1], k * 1.5, [0, 'rgba(255,236,180,0.8)'], [1, 'rgba(255,220,150,0)']); c.beginPath(); c.arc(T[0] + k * 0.6, T[1], k * 1.5, 0, TAU); c.fill(); c.fillStyle = '#fffbe2'; c.beginPath(); c.arc(T[0] + k * 0.6, T[1], k * 0.13, 0, TAU); c.fill(); }
  }} /></AbsoluteFill>;
};
