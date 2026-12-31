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

/** Isometrik: mesin pencuci lantai marmar bergerak dalam gelung, meninggalkan jalur basah berkilat. */
const I = (x: number, y: number, z = 0) => [860 + (x - y) * 0.866, 520 + (x + y) * 0.5 - z];
const RX = 430, RY = 300;
const pos = (u: number) => { const a = u * TAU; return [Math.cos(a) * RX * (1 + 0.1 * Math.cos(2 * a)), Math.sin(a) * RY * (1 + 0.12 * Math.cos(2 * a + 1))]; };
const box = (c: C, m: (x: number, y: number, z: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, a: string, sd: string[], hd: number) => { const cr = [[x, y], [x + w, y], [x + w, y + d], [x, y + d]], nr = [hd - Math.PI / 2, hd, hd + Math.PI / 2, hd + Math.PI]; for (let i = 0; i < 4; i++) { const n = nr[i], v = Math.cos(n) + Math.sin(n); if (v < 0.02) continue; const p = cr[i], q = cr[(i + 1) % 4], k = Math.cos(n) > Math.sin(n) ? 1 : 0; poly(c, sd[k], m(p[0], p[1], z), m(q[0], q[1], z), m(q[0], q[1], z + h), m(p[0], p[1], z + h)); } poly(c, a, ...cr.map(([X, Y]) => m(X, Y, z + h))); };
const VEIN = (() => { const r = mulberry32(28); return Array.from({length: 26 * 26}, () => [r(), r(), r(), r(), r()]); })();

export const K142MarbleScrubber: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#e8ece8'; c.fillRect(0, 0, W, H);
    // jubin marmar dengan urat
    const T = 140; for (let i = -13; i < 13; i++) for (let j = -13; j < 13; j++) { const p = I(i * T, j * T), v = VEIN[(i + 13) * 26 + j + 13]; if (p[0] < -260 || p[0] > W + 260 || p[1] < -160 || p[1] > H + 160) continue; const d = (i + j) & 1, a = I(i * T + 1.5, j * T + 1.5), b = I((i + 1) * T - 1.5, j * T + 1.5), e = I((i + 1) * T - 1.5, (j + 1) * T - 1.5), g = I(i * T + 1.5, (j + 1) * T - 1.5); poly(c, d ? ['#f8f8f3', '#f3f4ef', '#fbfbf8'][Math.floor(v[0] * 3)] : ['#e3e8e4', '#dce3df', '#e8ece8'][Math.floor(v[0] * 3)], a, b, e, g); c.strokeStyle = 'rgba(134,150,150,0.3)'; c.lineWidth = 2; c.beginPath(); const s = I((i + v[1]) * T, j * T + 3), q = I((i + v[2]) * T, (j + 1) * T - 3), m = I((i + v[3]) * T, (j + 0.5) * T); c.moveTo(s[0], s[1]); c.quadraticCurveTo(m[0], m[1], q[0], q[1]); c.stroke(); if ((i % 4 + 4) % 4 === 1 && (j % 4 + 4) % 4 === 1) { const S = (r: number, o: number) => Array.from({length: 8}, (_, k) => I((i + 0.5) * T + Math.cos((k / 8) * TAU + o) * r, (j + 0.5) * T + Math.sin((k / 8) * TAU + o) * r)); const o1 = S(56, TAU / 16), o2 = S(24, 0); poly(c, '#2f7f6d', ...o1); poly(c, '#e7c069', ...S(44, 0).map((x, k) => (k % 2 ? x : o2[k]))); poly(c, '#f8f8f3', ...S(19, TAU / 16)); } }
    // jalur basah: pudar ikut jarak di belakang mesin
    const strip = (len: number, o0: number, o1: number, f: string) => { const n = Math.ceil(len * 130) + 2, A: number[][] = [], B: number[][] = []; for (let i = 0; i <= n; i++) { const u = t - (len * i) / n, a = pos(u), b = pos(u + 0.002), m = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / m, ny = (b[0] - a[0]) / m; A.push(I(a[0] + nx * o0, a[1] + ny * o0)); B.push(I(a[0] + nx * o1, a[1] + ny * o1)); } poly(c, f, ...A, ...B.reverse()); };
    for (let j = 1; j <= 22; j++) { strip((0.92 * j) / 22, 92, -92, 'rgba(96,170,178,0.034)'); strip((0.8 * j) / 22, 52, 14, 'rgba(255,255,255,0.05)'); strip((0.6 * j) / 22, -40, -52, 'rgba(255,255,255,0.05)'); }
    // kilau bintang di jalur basah
    for (let i = 0; i < 9; i++) { const u = i / 9 + 0.03, age = fr(t - u), k = pulse(age, 0.09 + 0.05 * (i % 3), 0.05), p = pos(u), q = I(p[0] + (i % 2 ? 40 : -40), p[1]), s = 34 * k; if (s < 1) continue; c.fillStyle = '#ffffff'; c.beginPath(); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU, r = n % 2 ? s * 0.16 : s; c.lineTo(q[0] + Math.cos(a) * r, q[1] + Math.sin(a) * r); } c.fill(); }
    // mesin
    const p = pos(t), p2 = pos(t + 0.004), hd = Math.atan2(p2[1] - p[1], p2[0] - p[0]), ch = Math.cos(hd), sh = Math.sin(hd), jz = 1.2 * wave(t, 30), m = (x: number, y: number, z: number) => I(p[0] + x * ch - y * sh, p[1] + x * sh + y * ch, z + (z > 20 ? jz : 0)), circ = (x: number, y: number, z: number, r: number, n = 24) => Array.from({length: n}, (_, i) => m(x + Math.cos((i / n) * TAU) * r, y + Math.sin((i / n) * TAU) * r, z));
    poly(c, 'rgba(40,70,72,0.28)', ...[[-110, -70], [120, -74], [120, 74], [-110, 70]].map(([x, y]) => { const q = m(x, y, 0); return [q[0] + 34, q[1] + 22]; }));
    // buih di berus
    for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, r = 84 + 9 * wave(t, 8, i * 0.37), q = m(66 + Math.cos(a) * r * 0.72, Math.sin(a) * r, 5); c.fillStyle = i % 2 ? '#ffffff' : '#d8f0f2'; c.beginPath(); c.arc(q[0], q[1], 9 + 4 * wave(t, 6, i * 0.21), 0, TAU); c.fill(); }
    for (const y of [-44, 44]) { const B = circ(72, y, 4, 42), Bt = circ(72, y, 22, 42); poly(c, '#24655a', ...B); poly(c, '#3aa58c', ...Bt); for (let i = 0; i < 6; i++) { const a = TAU * 6 * t * (y > 0 ? 1 : -1) + (i / 6) * TAU, q = m(72 + Math.cos(a) * 38, y + Math.sin(a) * 38, 23), o = m(72, y, 23); c.strokeStyle = '#d9f2e4'; c.lineWidth = 5; c.beginPath(); c.moveTo(o[0], o[1]); c.lineTo(q[0], q[1]); c.stroke(); } }
    const parts: [number, () => void][] = [
      [0, () => box(c, m, -104, -62, 14, 196, 124, 62, '#fdfefb', ['#cfdbd6', '#b4c5bf'], hd)], [1, () => { box(c, m, -104, -63, 44, 197, 126, 12, '#35a088', ['#35a088', '#28806c'], hd); }], [2, () => box(c, m, 10, -56, 76, 78, 112, 26, '#45b89c', ['#35a088', '#2a8a74'], hd)], [3, () => box(c, m, -100, -56, 76, 74, 112, 58, '#f3f7f3', ['#d2ddd8', '#b7c7c1'], hd)], [4, () => box(c, m, -92, -48, 134, 58, 96, 8, '#e7c069', ['#cda24a', '#b58a37'], hd)]];
    parts.forEach(([, d]) => d());
    // kerusi dan stereng, lampu amaran
    { const a = m(-8, 0, 78); c.fillStyle = '#33474a'; c.beginPath(); c.ellipse(a[0], a[1] - 8, 30, 17, 0, 0, TAU); c.fill(); c.fillStyle = '#4b6469'; c.beginPath(); c.ellipse(a[0], a[1] - 13, 30, 17, 0, 0, TAU); c.fill(); const s0 = m(46, 0, 102), s1 = m(34, 0, 140); c.strokeStyle = '#33474a'; c.lineWidth = 8; c.beginPath(); c.moveTo(s0[0], s0[1]); c.lineTo(s1[0], s1[1]); c.stroke(); c.lineWidth = 7; c.beginPath(); c.ellipse(s1[0], s1[1], 25, 13, 0.1, 0, TAU); c.stroke(); const l = m(-70, 0, 142), on = 0.5 + 0.5 * wave(t, 10); c.fillStyle = rad(c, l[0], l[1] - 12, 60, [0, `rgba(255,180,60,${0.75 * on})`], [1, 'rgba(255,180,60,0)']); c.beginPath(); c.arc(l[0], l[1] - 12, 60, 0, TAU); c.fill(); c.fillStyle = '#ff9f2e'; c.beginPath(); c.roundRect(l[0] - 11, l[1] - 24, 22, 24, 8); c.fill(); }
    // lap getah belakang
    { const a = m(-124, -80, 8), b = m(-124, 80, 8), a2 = m(-124, -80, 26), b2 = m(-124, 80, 26); poly(c, '#33474a', a, b, b2, a2); }
    // tiang marmar serambi dan teduhnya
    for (const [x, y] of [[-760, -120], [-760, 330], [-300, -600], [160, -600]]) { const b = I(x, y), h = 620; poly(c, 'rgba(60,90,92,0.16)', [b[0] - 40, b[1]], [b[0] + 44, b[1] - 6], [b[0] + 420, b[1] + 200], [b[0] + 330, b[1] + 220]); c.fillStyle = lin(c, b[0] - 46, 0, b[0] + 46, 0, [0, '#c3cfca'], [0.3, '#ffffff'], [1, '#a9bbb5']); c.beginPath(); c.ellipse(b[0], b[1], 46, 26, 0, 0, Math.PI); c.lineTo(b[0] - 46, b[1] - h); c.lineTo(b[0] + 46, b[1] - h); c.fill(); for (const [q, k] of [[0, '#e7c069'], [-46, '#2f7f6d']] as [number, string][]) { c.fillStyle = k; c.beginPath(); c.ellipse(b[0], b[1] + q, 52, 29, 0, 0, Math.PI); c.lineTo(b[0] - 52, b[1] + q - 18); c.ellipse(b[0], b[1] + q - 18, 52, 29, 0, Math.PI, 0, true); c.fill(); } }
    c.fillStyle = rad(c, 860, 520, 1250, [0.5, 'rgba(30,70,70,0)'], [1, 'rgba(30,70,70,0.22)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
