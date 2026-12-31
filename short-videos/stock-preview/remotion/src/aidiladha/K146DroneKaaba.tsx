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

/** Ratusan dron bercahaya: dari cincin berpusar menjadi kubus, berputar, kemudian kembali ke cincin. */
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const S = 150, CX = 1130, CY = 400;
type Dr = {c: number[]; r: number[]; k: string; d: number; p: number};
const DR: Dr[] = (() => {
  const r = mulberry32(90), pts: {p: number[]; k: string}[] = [], g = 13, st = (2 * S) / (g - 1);
  for (let f = 0; f < 4; f++) { const a = (f * TAU) / 4, ca = Math.cos(a), sa = Math.sin(a); for (let i = 0; i < g - 1; i++) for (let j = 0; j < g + 2; j++) { const u = -S + i * st, v = -S * 1.14 + j * st, edge = i === 0 || j === 0 || j === g + 1, band = j === 3 || j === 4, door = f === 0 && i > 6 && i < 10 && j > 7 && j < 13; if (!edge && !band && !door && (i + j) % 2) continue; pts.push({p: [u * ca - S * sa, v, u * sa + S * ca], k: door || (band && (i + j) % 2 === 0) ? 'gold' : band ? 'goldd' : edge ? 'white' : 'blue'}); } }
  for (let i = 1; i < g - 1; i++) for (let j = 1; j < g - 1; j++) if ((i + j) % 2 === 0) pts.push({p: [-S + i * st, -S * 1.14, -S + j * st], k: 'blue'});
  return pts.map(({p, k}, i) => { const q = i / pts.length, ring = i % 3, R = 250 + ring * 74, a = q * TAU * 23.7; return {c: p, r: [R, ring === 0 ? -20 : ring === 1 ? 16 : 50, a], k, d: r() * 0.09, p: r()}; });
})();
const COL: Record<string, string> = {gold: '255,206,96', goldd: '255,226,160', white: '235,246,255', blue: '110,180,255'};
const STR = (() => { const r = mulberry32(3); return Array.from({length: 240}, () => [r() * W, r() * 720, 0.5 + r() * 1.3, r()]); })();
const MT = (() => { const r = mulberry32(47); return [0, 1, 2].map((l) => Array.from({length: 34}, (_, i) => [i * 62 - 60, 830 + l * 62 - (24 + r() * 96) * (1.1 - l * 0.24)])); })();

export const K146DroneKaaba: React.FC = () => {
  const t = fr(useT() + 0.5), spin = TAU * t / 1 * 0.5 + 0.0;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 900, [0, '#040a20'], [0.5, '#0c1f48'], [0.85, '#27457a'], [1, '#5a6f9c']); c.fillRect(0, 0, W, H);
    for (const [x, y, s, p] of STR) { c.fillStyle = `rgba(210,226,255,${0.24 + 0.24 * wave(t, 2, p)})`; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); }
    const glow = 0.5; c.fillStyle = rad(c, CX, CY, 620, [0, `rgba(80,140,255,${0.2 * glow + 0.1})`], [1, 'rgba(80,140,255,0)']); c.fillRect(0, 0, W, H);
    const F = 1500, ti = 0.3, prj = (x: number, y: number, z: number) => { const y1 = y * Math.cos(ti) + z * Math.sin(ti), z1 = z * Math.cos(ti) - y * Math.sin(ti), k = F / (F + z1); return [CX + x * k, CY + y1 * k, k]; };
    const pos = (d: Dr, tt: number) => {
      const f = fr(tt), m = ease((f - 0.1 - d.d) / 0.2) * (1 - ease((f - 0.68 - d.d) / 0.2)), a = spin * 0 + TAU * tt * 0.5 + 0.62, ca = Math.cos(a), sa = Math.sin(a), C1 = [d.c[0] * ca - d.c[2] * sa, d.c[1] + 7 * wave(tt, 2), d.c[0] * sa + d.c[2] * ca];
      const ra = d.r[2] + TAU * tt * (d.r[1] === 16 ? -1 : 1), R1 = [Math.cos(ra) * d.r[0], d.r[1] + 12 * wave(tt, 2, d.p), Math.sin(ra) * d.r[0]], h = Math.sin(Math.PI * m) * (60 * (d.p - 0.5)); return [R1[0] + (C1[0] - R1[0]) * m, R1[1] + (C1[1] - R1[1]) * m + h, R1[2] + (C1[2] - R1[2]) * m, m];
    };
    const L = DR.map((d) => { const p = pos(d, t), q = pos(d, t - 0.006); return {d, a: prj(p[0], p[1], p[2]), b: prj(q[0], q[1], q[2]), z: p[2], m: p[3]}; }).sort((a, b) => b.z - a.z);
    // pantulan pada tasik
    const WL = 948; for (let l = 0; l < 3; l++) { const m = MT[l], k = ['#1b2f5c', '#10204a', '#081233'][l]; poly(c, k, [-60, 1090], ...m, [W + 60, 1090]); c.strokeStyle = 'rgba(150,190,255,0.16)'; c.lineWidth = 2; c.beginPath(); m.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); }
    for (let i = 0; i < 74; i++) { const x = 30 + i * 26 + (i * 7) % 11, y = 926 + ((i * 13) % 19), o = 0.5 + 0.4 * wave(t, 2, i * 0.17); c.fillStyle = `rgba(255,${200 + (i % 3) * 20},${120 + (i % 4) * 26},${o})`; c.beginPath(); c.arc(x, y, 1.6 + (i % 3) * 0.8, 0, TAU); c.fill(); }
    c.fillStyle = lin(c, 0, WL, 0, H, [0, '#16305c'], [1, '#050b22']); c.fillRect(0, WL, W, H - WL); for (const p of L) { const y = WL + (WL - p.a[1]) * 0.16 + 4, sw = 12 * wave(t, 3, y / 60 + p.d.p * 0.2); c.fillStyle = `rgba(${COL[p.d.k]},0.13)`; c.beginPath(); c.ellipse(p.a[0] + sw, y, 13, 2.2, 0, 0, TAU); c.fill(); } for (let i = 0; i < 26; i++) { const y = WL + 6 + i * 5, x = 300 + ((i * 373) % 1300) + 40 * wave(t, 1, i * 0.21); c.fillStyle = 'rgba(150,190,255,0.10)'; c.beginPath(); c.ellipse(x, y, 130, 1.6, 0, 0, TAU); c.fill(); }
    // dron
    c.lineCap = 'round'; for (const {d, a, b, z, m} of L) { const back = z > 40 ? 0.42 + 0.58 * (1 - m) : 1, tw = 0.8 + 0.2 * wave(t, 5, d.p), k = m > 0.4 ? COL[d.k] : d.k === 'blue' || d.k === 'white' ? '150,205,255' : '255,214,130', o = back * tw; c.strokeStyle = `rgba(${k},${0.32 * o})`; c.lineWidth = 3 * a[2]; c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(a[0], a[1]); c.stroke(); c.fillStyle = `rgba(${k},${0.17 * o})`; c.beginPath(); c.arc(a[0], a[1], 9.5 * a[2], 0, TAU); c.fill(); c.fillStyle = `rgba(${k},${0.4 * o})`; c.beginPath(); c.arc(a[0], a[1], 5.2 * a[2], 0, TAU); c.fill(); c.fillStyle = `rgba(255,255,250,${o})`; c.beginPath(); c.arc(a[0], a[1], 2.7 * a[2], 0, TAU); c.fill(); }
  }} /></AbsoluteFill>;
};
