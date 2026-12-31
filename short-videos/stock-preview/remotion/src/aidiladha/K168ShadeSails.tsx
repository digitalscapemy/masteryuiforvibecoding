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

/** Dari atas: kain layar teduhan di halaman masjid Teluk, bayang bergerak merentas jubin dan pokok. */
const SL = [[[-60, 60], [640, -40], [560, 520]], [[640, -40], [1300, 40], [900, 560]], [[1300, 40], [1990, -60], [1780, 520]], [[-80, 560], [560, 520], [300, 1130]], [[560, 520], [1120, 620], [760, 1130]], [[1120, 620], [1780, 520], [1500, 1130]]] as number[][][];
const KS = ['#fffdf6', '#e8c48c', '#fffdf6', '#8fc3cf', '#fffdf6', '#e2a37e'];
const DIN = (() => { const r = mulberry32(12); return Array.from({length: 500}, () => [r() * W, r() * H, 0.6 + r() * 2, r()]); })();

export const K168ShadeSails: React.FC = () => {
  const t = useT(), dx = 74 + 58 * wave(t, 1), dy = 96 + 34 * wave(t, 1, 0.25);
  /** Tepi melengkung ke dalam, alun mengikut masa. */
  const edge = (c: C, p: number[][], s: number, ox: number, oy: number, k: number) => { const g = [(p[0][0] + p[1][0] + p[2][0]) / 3, (p[0][1] + p[1][1] + p[2][1]) / 3]; c.beginPath(); for (let i = 0; i < 3; i++) { const a = p[i], b = p[(i + 1) % 3], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = 0.24 + 0.05 * wave(t, 2, i * 0.31 + k * 0.17), ca = [m[0] + (g[0] - m[0]) * q * 1.6, m[1] + (g[1] - m[1]) * q * 1.6], A = [g[0] + (a[0] - g[0]) * s + ox, g[1] + (a[1] - g[1]) * s + oy], B = [g[0] + (b[0] - g[0]) * s + ox, g[1] + (b[1] - g[1]) * s + oy]; if (!i) c.moveTo(A[0], A[1]); c.quadraticCurveTo(ca[0] + ox, ca[1] + oy, B[0], B[1]); } c.closePath(); return g; };
  return <AbsoluteFill><Cv draw={(c) => {
    // jubin halaman
    c.fillStyle = '#f1e2c6'; c.fillRect(0, 0, W, H); for (let i = 0; i < 17; i++) for (let j = 0; j < 10; j++) { const x = i * 120 - 30, y = j * 120 - 60, e = (i + j) % 2; c.fillStyle = e ? '#ecd9b7' : '#f6ead2'; c.fillRect(x + 2, y + 2, 116, 116); if (e) { c.save(); c.translate(x + 60, y + 60); c.fillStyle = '#d9b988'; for (let k = 0; k < 2; k++) { c.rotate(TAU / 8); c.fillRect(-19, -19, 38, 38); } c.fillStyle = '#2f7f95'; c.rotate(TAU / 8); c.fillRect(-11, -11, 22, 22); c.fillStyle = '#f6ead2'; c.beginPath(); c.arc(0, 0, 5, 0, TAU); c.fill(); c.restore(); } }
    // saluran air bersilang dan kolam
    c.fillStyle = '#d6bd92'; c.fillRect(880, 0, 160, H); c.fillRect(0, 470, W, 160); c.fillStyle = '#3f9fb0'; c.fillRect(912, 0, 96, H); c.fillRect(0, 502, W, 96); for (let i = 0; i < 46; i++) { const v = i % 2, u = fr(i / 46 + t * (v ? 2 : 1)), o = 0.5; c.fillStyle = `rgba(214,244,244,${o})`; c.beginPath(); if (v) c.ellipse(-60 + u * (W + 120), 516 + (i * 17) % 68, 26, 2.4, 0, 0, TAU); else c.ellipse(926 + (i * 13) % 68, -60 + u * (H + 120), 2.4, 24, 0, 0, TAU); c.fill(); }
    c.save(); c.translate(960, 550); c.fillStyle = '#d6bd92'; c.beginPath(); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, r = i % 2 ? 178 : 214; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); c.fillStyle = '#2b8a9e'; c.beginPath(); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, r = i % 2 ? 150 : 182; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); for (let i = 0; i < 4; i++) { const u = fr(2 * t + i / 4); c.strokeStyle = `rgba(230,250,250,${0.8 * (1 - u)})`; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 24 + 124 * u, 0, TAU); c.stroke(); } c.fillStyle = '#f6ead2'; c.beginPath(); c.arc(0, 0, 27, 0, TAU); c.fill(); for (let i = 0; i < 10; i++) { const u = fr(3 * t + i / 10), a = i * 2.4; c.fillStyle = `rgba(255,255,255,${1 - u})`; c.beginPath(); c.arc(Math.cos(a) * 46 * u, Math.sin(a) * 46 * u, 6 - 3 * u, 0, TAU); c.fill(); } c.restore();
    // pokok kurma dalam petak
    for (const [x, y, p] of [[330, 260, 0], [1590, 260, 0.3], [330, 850, 0.6], [1590, 850, 0.8]]) { c.fillStyle = '#c49a66'; c.fillRect(x - 66, y - 66, 132, 132); c.fillStyle = '#8f6b44'; c.fillRect(x - 54, y - 54, 108, 108); for (const sh of [1, 0]) for (let i = 0; i < 13; i++) { const a = (i / 13) * TAU + 0.05 * wave(t, 2, p + i * 0.08), l = 112 - (i % 3) * 12; c.save(); c.translate(x + (sh ? dx * 0.6 : 0), y + (sh ? dy * 0.6 : 0)); c.rotate(a); c.fillStyle = sh ? 'rgba(96,66,76,0.24)' : i % 2 ? '#3f8f5f' : '#63b072'; c.beginPath(); c.moveTo(0, -4); c.quadraticCurveTo(l * 0.5, -22, l, 0); c.quadraticCurveTo(l * 0.5, 22, 0, 4); c.fill(); if (!sh) { c.strokeStyle = 'rgba(220,244,190,0.55)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(6, 0); c.lineTo(l * 0.9, 0); c.stroke(); } c.restore(); } c.fillStyle = '#a4743f'; c.beginPath(); c.arc(x, y, 14, 0, TAU); c.fill(); }
    // bayang layar
    SL.forEach((p, k) => { edge(c, p, 0.97, dx, dy, k); c.fillStyle = 'rgba(92,70,96,0.36)'; c.fill(); });
    // debu cahaya di antara layar
    for (const [x, y, s, p] of DIN) { c.fillStyle = `rgba(255,255,255,${0.16 + 0.14 * wave(t, 2, p)})`; c.beginPath(); c.arc(x + 12 * wave(t, 1, p * 3), y + 10 * wave(t, 1, p * 5), s, 0, TAU); c.fill(); }
    // layar: kain dengan lipatan jejari
    SL.forEach((p, k) => { const g = edge(c, p, 1, 0, 0, k); c.save(); c.shadowColor = 'rgba(80,56,70,0.28)'; c.shadowBlur = 14; c.shadowOffsetX = 5; c.shadowOffsetY = 7; c.fillStyle = KS[k]; c.fill(); c.restore(); c.save(); edge(c, p, 1, 0, 0, k); c.clip(); for (let i = 0; i < 3; i++) { const a = p[i], fa = Math.atan2(g[1] - a[1], g[0] - a[0]); for (let q = -4; q < 5; q++) { const an = fa + q * 0.085 + 0.012 * wave(t, 2, q * 0.13 + i * 0.3 + k * 0.1), l = 470; c.fillStyle = q % 2 ? 'rgba(255,255,255,0.4)' : 'rgba(120,84,88,0.075)'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] + Math.cos(an - 0.034) * l, a[1] + Math.sin(an - 0.034) * l); c.lineTo(a[0] + Math.cos(an + 0.034) * l, a[1] + Math.sin(an + 0.034) * l); c.fill(); } } const gx = g[0] + 180 * wave(t, 1, k * 0.13), gy = g[1] + 90 * wave(t, 1, k * 0.2 + 0.2); c.fillStyle = rad(c, gx, gy, 330, [0, 'rgba(255,255,255,0.5)'], [0.6, 'rgba(255,255,255,0.08)'], [1, 'rgba(110,76,90,0.17)']); c.fillRect(g[0] - 700, g[1] - 700, 1400, 1400); c.restore(); edge(c, p, 0.985, 0, 0, k); c.strokeStyle = 'rgba(160,118,84,0.6)'; c.lineWidth = 3; c.setLineDash([11, 8]); c.stroke(); c.setLineDash([]); });
    // cincin dan tiang
    const done = new Set<string>(); SL.flat().forEach(([x, y]) => { const k = `${x},${y}`; if (done.has(k)) return; done.add(k); c.fillStyle = 'rgba(80,56,70,0.4)'; c.beginPath(); c.arc(x + 8, y + 10, 25, 0, TAU); c.fill(); c.fillStyle = rad(c, x - 7, y - 8, 32, [0, '#ffffff'], [0.6, '#cfd8da'], [1, '#7f8f96']); c.beginPath(); c.arc(x, y, 22, 0, TAU); c.fill(); c.fillStyle = '#d9a441'; c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); });
  }} /></AbsoluteFill>;
};
