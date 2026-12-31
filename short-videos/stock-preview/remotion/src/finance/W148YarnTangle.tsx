import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** String art: benang merah merambat antara paku dan menjerat syiling; ditarik satu demi satu, kemudian terurai. */
const r = mulberry32(90), CX = 1190, CY = 540, N = 72, R = 420;
const PIN = Array.from({length: N}, (_, i) => { const a = (i / N) * TAU - 1.57; return [CX + Math.cos(a) * R, CY + Math.sin(a) * R]; });
const CP = Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU; return [CX + Math.cos(a) * 128, CY + Math.sin(a) * 128]; });
// turutan garis: tangen mengelilingi syiling + beberapa sauh luar
const OUT = [[640, 200], [560, 420], [600, 700], [760, 930], [1700, 180], [1800, 420], [1780, 720], [1640, 940]];
const SEG: {a: number[]; b: number[]; k: number}[] = [];
{ let p = 0; for (let i = 0; i < 170; i++) { const q = (p + 25 + (i % 5 === 0 ? 1 : 0) + (i % 11 === 0 ? 8 : 0)) % N; SEG.push({a: PIN[p], b: PIN[q], k: 0}); p = q; } for (let i = 0; i < 48; i++) SEG.push({a: CP[i % 24], b: PIN[(i * 7 + 3) % N], k: 1}); OUT.forEach((o, i) => { for (let j = 0; j < 5; j++) SEG.push({a: o, b: PIN[(Math.round(((Math.atan2(o[1] - CY, o[0] - CX) + 1.57 + TAU) / TAU) * N) + (j - 2) * 3 + N) % N], k: 2}); void i; }); }
const WOOD = Array.from({length: 7}, (_, i) => ({y: i * 156, c: ['#6a4229', '#5c3822', '#704830', '#64402a', '#593520', '#6d452c', '#613c26'][i], g: Array.from({length: 26}, () => ({x: r() * W, y: r() * 150, l: 160 + r() * 620, a: (r() - 0.5) * 12, o: r()}))}));

export const W148YarnTangle: React.FC = () => {
  const t = (useT() + 0.5) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    WOOD.forEach((w) => { g.fillStyle = w.c; g.fillRect(0, w.y, W, 156); w.g.forEach((q) => { g.strokeStyle = q.o > 0.5 ? 'rgba(30,14,6,.28)' : 'rgba(210,160,110,.16)'; g.lineWidth = 1.5 + q.o * 3; g.beginPath(); g.moveTo(q.x, w.y + q.y); g.bezierCurveTo(q.x + q.l * 0.3, w.y + q.y + q.a, q.x + q.l * 0.7, w.y + q.y - q.a, q.x + q.l, w.y + q.y); g.stroke(); }); g.fillStyle = 'rgba(20,8,2,.55)'; g.fillRect(0, w.y, W, 5); g.fillStyle = 'rgba(255,220,170,.12)'; g.fillRect(0, w.y + 5, W, 3); });
    const lg = g.createRadialGradient(560, 160, 60, 900, 520, 1300); lg.addColorStop(0, 'rgba(255,224,170,.4)'); lg.addColorStop(0.5, 'rgba(255,200,140,.05)'); lg.addColorStop(1, 'rgba(12,4,0,.62)'); g.fillStyle = lg; g.fillRect(0, 0, W, H);
    const M = SEG.length, dr = t < 0.62 ? t / 0.62 : t < 0.74 ? 1 : 1 - (t - 0.74) / 0.26, f = dr * M, tight = Math.max(0, 1 - Math.abs(t - 0.68) / 0.08);
    // syiling di tengah
    const js = wave(t, 26) * 2.4 * tight, x = CX + js, y = CY + js * 0.6;
    g.fillStyle = 'rgba(15,5,0,.5)'; g.beginPath(); g.ellipse(x + 14, y + 18, 122, 122, 0, 0, TAU); g.fill();
    const cg = g.createLinearGradient(x - 110, y - 110, x + 110, y + 110); cg.addColorStop(0, '#fff3b8'); cg.addColorStop(0.45, '#eeb03a'); cg.addColorStop(1, '#98600d'); g.fillStyle = cg; g.beginPath(); g.arc(x, y, 118, 0, TAU); g.fill(); g.strokeStyle = '#8a560b'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 96, 0, TAU); g.stroke(); g.fillStyle = '#a66a10'; g.beginPath(); for (let i = 0; i < 10; i++) { const q = (i / 10) * TAU, m = i % 2 ? 28 : 66; g.lineTo(x + Math.sin(q) * m, y - Math.cos(q) * m); } g.closePath(); g.fill(); g.strokeStyle = '#ffe9a4'; g.lineWidth = 3; g.stroke();
    // bayang benang dahulu
    const seg = (i: number) => { const s = SEG[i], u = Math.min(1, Math.max(0, f - i)); return {s, u, bx: s.a[0] + (s.b[0] - s.a[0]) * u, by: s.a[1] + (s.b[1] - s.a[1]) * u}; };
    g.strokeStyle = 'rgba(20,6,0,.2)'; g.lineWidth = 4; g.beginPath(); for (let i = 0; i < M; i++) { const q = seg(i); if (q.u > 0) { g.moveTo(q.s.a[0] + 7, q.s.a[1] + 9); g.lineTo(q.bx + 7, q.by + 9); } } g.stroke();
    for (let i = 0; i < M; i++) { const q = seg(i); if (q.u <= 0) continue; const vib = Math.exp(-Math.max(0, f - i - 1) / 3) * Math.sin((f - i) * 5) * 7 * (t < 0.62 ? 1 : 0), mx = (q.s.a[0] + q.bx) / 2 + vib, my = (q.s.a[1] + q.by) / 2 + vib; g.strokeStyle = ['#c8202c', '#e8414a', '#a5141f'][q.s.k === 2 ? 2 : i % 2]; g.lineWidth = 2.9; g.beginPath(); g.moveTo(q.s.a[0], q.s.a[1]); g.quadraticCurveTo(mx, my, q.bx, q.by); g.stroke(); if (i % 3 === 0) { g.strokeStyle = 'rgba(255,190,180,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(q.s.a[0], q.s.a[1] - 1); g.quadraticCurveTo(mx, my - 1, q.bx, q.by - 1); g.stroke(); } }
    // paku
    [...PIN, ...OUT].forEach((p, i) => { const o = i >= N; g.fillStyle = 'rgba(15,5,0,.45)'; g.beginPath(); g.arc(p[0] + 5, p[1] + 7, o ? 12 : 8, 0, TAU); g.fill(); const q = o ? 11 : 7.5, n = g.createRadialGradient(p[0] - q * 0.4, p[1] - q * 0.4, 0.5, p[0], p[1], q); n.addColorStop(0, '#fff'); n.addColorStop(0.35, '#d9c08a'); n.addColorStop(1, '#5a4014'); g.fillStyle = n; g.beginPath(); g.arc(p[0], p[1], q, 0, TAU); g.fill(); });
    // bebola benang bergolek di kiri
    const bx = 280, by = 830, ba = -dr * 14, br = 118 - dr * 26; const last = SEG[Math.max(0, Math.min(M - 1, Math.floor(f)))], hs = seg(Math.max(0, Math.min(M - 1, Math.floor(f)))); void last; g.strokeStyle = '#c8202c'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(bx + br * 0.7, by - br * 0.6); g.bezierCurveTo(bx + 260, by - 60 + wave(t, 6) * 12, 600, 620 + wave(t, 4) * 16, hs.bx, hs.by); g.stroke();
    g.fillStyle = 'rgba(15,5,0,.5)'; g.beginPath(); g.ellipse(bx + 20, by + 26, br * 1.05, br, 0, 0, TAU); g.fill(); const yg = g.createRadialGradient(bx - 40, by - 46, 8, bx, by, br); yg.addColorStop(0, '#ff7b78'); yg.addColorStop(0.5, '#d22a34'); yg.addColorStop(1, '#6e0c16'); g.fillStyle = yg; g.beginPath(); g.arc(bx, by, br, 0, TAU); g.fill();
    g.save(); g.beginPath(); g.arc(bx, by, br, 0, TAU); g.clip(); g.translate(bx, by); g.rotate(ba); for (let k = 0; k < 4; k++) { g.save(); g.rotate(k * 0.86); for (let i = -4; i <= 4; i++) { g.strokeStyle = i % 2 ? 'rgba(255,170,165,.6)' : 'rgba(90,6,14,.6)'; g.lineWidth = 3.4; g.beginPath(); g.ellipse(0, i * 7 + k * 12 - 18, br * 1.02, 34 + Math.abs(i) * 5, 0, 0, Math.PI); g.stroke(); } g.restore(); } g.restore();
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
