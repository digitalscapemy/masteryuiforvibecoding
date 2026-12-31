import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Garis neon: pokok jagung 3D di atas meja putar, cincin laser mengimbas naik turun dan meninggalkan titik ukuran. */
type V = [number, number, number];
type Leaf = {y: number; a: number; len: number; up: number; w: number};
const LEAVES: Leaf[] = Array.from({length: 10}, (_, i) => ({y: 70 + i * 58, a: i * 2.72 + 0.4, len: 330 - Math.abs(i - 4) * 26, up: 120 + i * 9, w: 30 - Math.abs(i - 4) * 1.6}));
const SEG = 16;
const mid = (l: Leaf, u: number): V => { const r = l.len * u, y = l.y + l.up * 2.1 * u - l.up * 2.5 * u * u; return [Math.cos(l.a) * r, y, Math.sin(l.a) * r]; };
const edge = (l: Leaf, u: number, s: number): V => { const m = mid(l, u), w = l.w * Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.08)) ** 0.7; return [m[0] - Math.sin(l.a) * w * s, m[1] + 9 * Math.sin(u * 14 + s) * u, m[2] + Math.cos(l.a) * w * s]; };

export const F370PhenotypeScan: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalCompositeOperation = 'source-over';
    const bg = c.createRadialGradient(1260, 520, 80, 1200, 560, 1200); bg.addColorStop(0, '#0d2b2a'); bg.addColorStop(0.5, '#061413'); bg.addColorStop(1, '#010404'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const rot = t * TAU, tilt = 0.2, CX = 1260, GY = 880;
    const pr = ([x, y, z]: V) => { const X = x * Math.cos(rot) + z * Math.sin(rot), Z = -x * Math.sin(rot) + z * Math.cos(rot), Y = y * Math.cos(tilt) - Z * Math.sin(tilt) * -1, D = Z * Math.cos(tilt), k = 1700 / (1700 + D); return {x: CX + X * k, y: GY - Y * k, k, z: D}; };
    const fix = ([x, y, z]: V) => { const Y = y * Math.cos(tilt) + z * Math.sin(tilt), D = z * Math.cos(tilt), k = 1700 / (1700 + D); return {x: CX + x * k, y: GY - Y * k}; };
    const sy = 345 - 345 * Math.cos(t * 2 * TAU) + 10; // satah laser, dua pusingan
    // bilik: bingkai kebuk
    const rect = (X: number, Y0: number, Y1: number, Z: number) => { const q = [[-X, Y0, Z], [X, Y0, Z], [X, Y1, Z], [-X, Y1, Z]].map((v) => fix(v as V)); c.beginPath(); q.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); c.closePath(); c.stroke(); };
    c.strokeStyle = 'rgba(80,220,190,0.28)'; c.lineWidth = 2.4; rect(470, -10, 800, 420); c.strokeStyle = 'rgba(80,220,190,0.14)'; for (let i = 1; i < 8; i++) { const a = fix([-470 + i * 117.5, -10, 420]), b = fix([-470 + i * 117.5, 800, 420]); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); } for (let i = 1; i < 7; i++) { const a = fix([-470, -10 + i * 116, 420]), b = fix([470, -10 + i * 116, 420]); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
    c.strokeStyle = 'rgba(80,220,190,0.3)'; for (const [x, y] of [[-470, -10], [470, -10], [-470, 800], [470, 800]]) { const a = fix([x, y, 420]), b = fix([x, y, -420]); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
    // meja putar
    const ring = (r: number, y: number, col: string, w: number, d?: number[]) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(d ?? []); c.beginPath(); for (let i = 0; i <= 72; i++) { const a = (i / 72) * TAU, p = pr([Math.cos(a) * r, y, Math.sin(a) * r]); i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); } c.stroke(); c.setLineDash([]); };
    ring(250, -8, 'rgba(120,255,220,0.8)', 4); ring(250, -40, 'rgba(120,255,220,0.35)', 3); ring(215, -8, 'rgba(120,255,220,0.35)', 2);
    for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU, p = pr([Math.cos(a) * 250, -8, Math.sin(a) * 250]), q = pr([Math.cos(a) * (i % 3 ? 234 : 218), -8, Math.sin(a) * (i % 3 ? 234 : 218)]); c.strokeStyle = 'rgba(120,255,220,0.7)'; c.lineWidth = i % 3 ? 2 : 4; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); }
    // pasu
    for (const [r, y] of [[86, 66], [80, 40], [70, 16], [62, -6]]) ring(r, y, 'rgba(255,180,90,0.85)', 3.4); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, p = pr([Math.cos(a) * 86, 66, Math.sin(a) * 86]), q = pr([Math.cos(a) * 62, -6, Math.sin(a) * 62]); c.strokeStyle = 'rgba(255,180,90,0.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); }
    c.globalCompositeOperation = 'lighter';
    const heat = (y: number) => Math.exp(-(((y - sy) / 34) ** 2));
    const seg = (a: V, b: V, w: number, base: number) => { const p = pr(a), q = pr(b), h = heat((a[1] + b[1]) / 2), d = Math.max(0.35, Math.min(1, 0.72 - p.z / 900)); c.strokeStyle = `rgba(${60 + h * 195},${(210 + h * 45)},${110 + h * 120},${Math.min(1, base * d + h * 0.6)})`; c.lineWidth = w * p.k * (1 + h * 0.7); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); };
    const glow = (a: V, b: V, w: number) => { const p = pr(a), q = pr(b); c.strokeStyle = 'rgba(40,220,110,0.09)'; c.lineWidth = w; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); };
    // batang
    for (let i = 0; i < 22; i++) { const y0 = 60 + i * 28, y1 = y0 + 28; glow([0, y0, 0], [0, y1, 0], 42); for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU, r0 = 14 - i * 0.4, r1 = r0 - 0.4; seg([Math.cos(a) * r0, y0, Math.sin(a) * r0], [Math.cos(a) * r1, y1, Math.sin(a) * r1], 3, 0.75); } }
    for (const l of LEAVES) for (let i = 0; i < SEG; i++) { const u = i / SEG, v = (i + 1) / SEG; if (i % 2 === 0) glow(mid(l, u), mid(l, Math.min(1, v + 1 / SEG)), 46); seg(mid(l, u), mid(l, v), 3, 0.7); seg(edge(l, u, 1), edge(l, v, 1), 3.2, 0.95); seg(edge(l, u, -1), edge(l, v, -1), 3.2, 0.95); seg(edge(l, u, 1), edge(l, u, -1), 1.6, 0.42); }
    // jambak jantan
    for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU, s = k ? 1 : 0; for (let i = 0; i < 6; i++) { const f = (u: number): V => [Math.cos(a) * s * (66 * u), 676 + 118 * u - s * 50 * u * u, Math.sin(a) * s * 66 * u]; seg(f(i / 6), f((i + 1) / 6), 3.4, 0.85); const p = pr(f((i + 1) / 6)); c.fillStyle = 'rgba(255,220,120,0.8)'; c.beginPath(); c.arc(p.x, p.y, 3.6, 0, TAU); c.fill(); } }
    // tongkol
    for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; for (let i = 0; i < 6; i++) { const f = (u: number): V => { const r = 25 * Math.sin(Math.PI * (u * 0.9 + 0.08)); return [40 + 50 * u + Math.cos(a) * r, 290 + 130 * u, 14 + Math.sin(a) * r]; }; const p0 = f(i / 6), p1 = f((i + 1) / 6); const p = pr(p0), q = pr(p1), h = heat(p0[1]); c.strokeStyle = `rgba(255,${200 + h * 55},${70 + h * 150},0.75)`; c.lineWidth = 3; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); } }
    // satah laser
    c.beginPath(); for (let i = 0; i <= 60; i++) { const a = (i / 60) * TAU, p = fix([Math.cos(a) * 410, sy, Math.sin(a) * 410]); i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); } const m = fix([0, sy, 0]), lg = c.createRadialGradient(m.x, m.y, 20, m.x, m.y, 420); lg.addColorStop(0, 'rgba(255,60,110,0.05)'); lg.addColorStop(1, 'rgba(255,60,110,0.3)'); c.fillStyle = lg; c.fill(); c.strokeStyle = 'rgba(255,90,130,0.95)'; c.lineWidth = 3.6; c.stroke(); c.strokeStyle = 'rgba(255,60,110,0.2)'; c.lineWidth = 16; c.stroke();
    // pengimbas pada rel kiri dan kanan
    c.globalCompositeOperation = 'source-over';
    for (const s of [-1, 1]) { const a = fix([s * 440, -10, 0]), b = fix([s * 440, 800, 0]), p = fix([s * 440, sy, 0]); c.strokeStyle = 'rgba(120,255,220,0.8)'; c.lineWidth = 5; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); c.fillStyle = '#0a1f1e'; c.strokeStyle = '#ff6a90'; c.lineWidth = 4; c.beginPath(); c.roundRect(p.x - 25, p.y - 34, 50, 68, 10); c.fill(); c.stroke(); c.fillStyle = '#ffd0dc'; c.beginPath(); c.arc(p.x - s * 25, p.y, 8, 0, TAU); c.fill(); }
    // profil ukuran di kiri: bar lebar ikut ketinggian, menyala di aras imbasan (tiada huruf)
    for (let i = 0; i < 30; i++) { const y = 20 + i * 25, w = 50 + 150 * Math.abs(Math.sin(i * 0.42)) * (1 - Math.abs(i - 13) / 24), h = heat(y), p = fix([-470, y, 0]); c.fillStyle = `rgba(${90 + h * 165},${230},${170 + h * 40},${0.22 + h * 0.75})`; c.fillRect(p.x - 90 - w, p.y - 5, w, 10); }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
