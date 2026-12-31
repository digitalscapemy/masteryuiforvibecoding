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

/** Dari atas: arus payung pastel mengalir pada jalan melengkung, setiap payung berpusing satu kelopak. */
const PAL = [['#ffffff', '#eef0ee'], ['#f7b7a3', '#ee9f8b'], ['#ffd98e', '#f3c46d'], ['#a9d8c4', '#8cc6b0'], ['#b9cbee', '#9db3df'], ['#f3c6dc', '#e4abc8'], ['#ffffff', '#f3e6d6']];
const LEN = 2600, N = 176;
const U = (() => { const r = mulberry32(29), out: {u: number; o: number; r: number; k: number; rot: number; d: number}[] = []; for (let i = 0; i < N; i++) { let b = {u: 0, o: 0}, bd = -1; for (let q = 0; q < 40; q++) { const c = {u: r(), o: (r() - 0.5) * 560}; let m = 1e9; for (const p of out) { let du = Math.abs(p.u - c.u); du = Math.min(du, 1 - du) * LEN; m = Math.min(m, Math.hypot(du, p.o - c.o)); } if (m > bd) { bd = m; b = c; } } out.push({...b, r: 45 + r() * 15, k: Math.floor(r() * 7), rot: r() * TAU, d: r() > 0.5 ? 1 : -1}); } return out; })();
const path = (u: number, o: number) => { const x = 620 + u * 0 + 620, s = u * LEN - 260, cx = 1240 + 210 * Math.sin((s / LEN) * TAU * 1 + 0.6), dx = 210 * Math.cos((s / LEN) * TAU + 0.6) * (TAU / LEN), n = Math.hypot(1, dx); void x; return [cx + o / n, s - (o * dx) / n * 1]; };
const ROCKS = (() => { const r = mulberry32(3); return Array.from({length: 170}, () => ({x: r() * W, y: r() * H, s: 3 + r() * 12, a: r() * 3})); })();

export const K118UmbrellaStream: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#f6dfb9'], [1, '#ecc793']); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { c.strokeStyle = i % 2 ? 'rgba(255,248,226,0.4)' : 'rgba(206,152,96,0.22)'; c.lineWidth = 6; c.beginPath(); for (let y = -20; y <= H + 20; y += 40) { const x = i * 84 - 90 + 34 * Math.sin(y / 170 + i * 0.5); y > -20 ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
    for (const p of ROCKS) { c.fillStyle = 'rgba(168,112,66,0.3)'; c.beginPath(); c.ellipse(p.x + 4, p.y + 5, p.s, p.s * 0.7, p.a, 0, TAU); c.fill(); c.fillStyle = '#dcb380'; c.beginPath(); c.ellipse(p.x, p.y, p.s, p.s * 0.7, p.a, 0, TAU); c.fill(); }
    // jalan berturap
    const road = (hw: number, f: string) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i <= 60; i++) { const [x, y] = path(i / 60, -hw); i ? c.lineTo(x, y) : c.moveTo(x, y); } for (let i = 60; i >= 0; i--) { const [x, y] = path(i / 60, hw); c.lineTo(x, y); } c.fill(); };
    road(400, 'rgba(172,118,70,0.25)'); road(384, '#fbf3e4'); road(368, '#dcd6cc'); road(356, '#e8e3da');
    c.strokeStyle = 'rgba(190,182,170,0.55)'; c.lineWidth = 2; for (let i = 0; i < 44; i++) { const a = path(i / 44, -356), b = path(i / 44, 356); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    // pokok tepi jalan
    for (const [u, o] of [[0.15, -450], [0.3, 460], [0.36, -470], [0.52, 455], [0.12, 470]]) { const [x, y] = path(u, o); c.fillStyle = 'rgba(120,82,56,0.28)'; c.beginPath(); c.arc(x + 24, y + 30, 62, 0, TAU); c.fill(); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.05 * wave(t, 2, i * 0.11 + u); c.fillStyle = i % 2 ? '#8dbb80' : '#a6cd92'; c.beginPath(); c.ellipse(x + Math.cos(a) * 40, y + Math.sin(a) * 40, 34, 17, a, 0, TAU); c.fill(); } c.fillStyle = '#c4deaa'; c.beginPath(); c.arc(x, y, 20, 0, TAU); c.fill(); }
    // bayang dahulu, kemudian payung ikut kedudukan
    const L = U.map((p) => { const u = fr(p.u + t * 0 - t), q = path(u, p.o + 9 * wave(t, 2, p.u * 5)); return {...p, x: q[0], y: q[1] + 3 * wave(t, 4, p.rot)}; });
    for (const p of L) { c.fillStyle = 'rgba(92,72,84,0.24)'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = p.rot + p.d * TAU * t / 8 + (i / 8) * TAU; c.lineTo(p.x + 26 + Math.cos(a) * p.r, p.y + 34 + Math.sin(a) * p.r); } c.fill(); }
    for (const p of L) { const [a0, b0] = PAL[p.k], rot = p.rot + p.d * TAU * t / 4; for (let i = 0; i < 8; i++) { const a = rot + (i / 8) * TAU, b = a + TAU / 8, m = a + TAU / 16, lit = Math.cos(m + 2.2) * 0.5 + 0.5; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + Math.cos(a) * p.r, p.y + Math.sin(a) * p.r); c.quadraticCurveTo(p.x + Math.cos(m) * p.r * 0.86, p.y + Math.sin(m) * p.r * 0.86, p.x + Math.cos(b) * p.r, p.y + Math.sin(b) * p.r); c.closePath(); c.fillStyle = i % 2 ? a0 : b0; c.fill(); c.fillStyle = lit > 0.5 ? `rgba(255,255,255,${(lit - 0.5) * 0.6})` : `rgba(80,60,90,${(0.5 - lit) * 0.3})`; c.fill(); }
      c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.arc(p.x - p.r * 0.2, p.y - p.r * 0.22, p.r * 0.16, 0, TAU); c.fill(); c.fillStyle = '#8b6a5c'; c.beginPath(); c.arc(p.x, p.y, 4.5, 0, TAU); c.fill(); }
    c.fillStyle = lin(c, 0, 0, 760, 0, [0, 'rgba(250,232,200,0.7)'], [1, 'rgba(250,232,200,0)']); c.fillRect(0, 0, 760, H);
  }} /></AbsoluteFill>;
};
