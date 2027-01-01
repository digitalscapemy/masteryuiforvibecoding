import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, el, fillAll, grain, lerp, mod, put} from './C0001TissueSquares';

/** Satu garis berterusan melukis bintang, hati, bulatan dan petir. */
const shape = (k: number, x: number, y: number, s: number): number[][] => {
  if (k === 0) return Array.from({length: 11}, (_, i) => { const a = Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? s : s * 0.42; return [x + q * Math.cos(a), y + q * Math.sin(a)]; });
  if (k === 1) return Array.from({length: 41}, (_, i) => { const a = Math.PI + (i / 40) * TAU; return [x + (s / 16) * 16 * Math.sin(a) ** 3, y - (s / 16) * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]; });
  if (k === 2) return Array.from({length: 65}, (_, i) => { const a = Math.PI / 2 + (i / 32) * TAU, q = s * (1 - 0.35 * (i / 64)); return [x + q * Math.cos(a), y + q * Math.sin(a) + (i / 64) * s * 0.35]; });
  return [[x - s * 0.1, y + s], [x + s * 0.1, y + s * 0.1], [x - s * 0.5, y + s * 0.1], [x + s * 0.15, y - s], [x + s * 0.02, y - s * 0.25], [x + s * 0.55, y - s * 0.25], [x - s * 0.1, y + s]];
};
const AN = [[0, 190, 300, 120], [1, 470, 480, 120], [2, 720, 250, 92], [3, 960, 470, 130], [0, 1220, 260, 105], [1, 1480, 470, 105], [2, 1710, 280, 110]];
const RAW: number[][] = [[-80, 640]]; AN.forEach(([k, x, y, s], i) => { const S = shape(k, x, y, s), L = RAW[RAW.length - 1], a = S[0], c1 = [lerp(L[0], a[0], 0.45), Math.max(L[1], a[1]) + 120 + 30 * (i % 2)]; for (let j = 1; j < 16; j++) { const u = j / 16; RAW.push([(1 - u) ** 2 * L[0] + 2 * u * (1 - u) * c1[0] + u * u * a[0], (1 - u) ** 2 * L[1] + 2 * u * (1 - u) * c1[1] + u * u * a[1]]); } RAW.push(...S); }); for (let j = 1; j < 16; j++) { const L = [1710, 380], u = j / 15; RAW.push([lerp(L[0], W + 90, u), L[1] + 180 * Math.sin(u * 2.2)]); }
const PT: number[][] = []; for (let i = 0; i < RAW.length - 1; i++) { const [a, b] = [RAW[i], RAW[i + 1]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); for (let j = 0; j < n; j++) PT.push([lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n)]); }
const r = mulberry32(211), DT = Array.from({length: 60}, () => [r() * W, r() * 620 + 40, r(), 4 + r() * 5]);
export const C0021SingleLineShapes: React.FC = () => <Cv d={(c, tt) => {
  const t = tt + 0.5;
  put(c, 'b', (k) => { fillAll(k, '#d9b98c'); const q = mulberry32(9); for (let i = 0; i < 2600; i++) { const x = q() * W, y = q() * H, a = q() * 3, l = 4 + q() * 14; k.strokeStyle = q() < 0.5 ? 'rgba(110,70,30,.16)' : 'rgba(255,240,210,.22)'; k.lineWidth = 1; k.beginPath(); k.moveTo(x, y); k.lineTo(x + l * Math.cos(a), y + l * Math.sin(a)); k.stroke(); } grain(k, 0.1); });
  const n = PT.length, hd = mod(t) * n * 1.9, tl = hd - n * 0.9;
  c.strokeStyle = 'rgba(95,58,28,.22)'; c.lineWidth = 3; c.beginPath(); PT.forEach((p) => c.lineTo(p[0], p[1])); c.stroke();
  for (const o of [-1, 0]) { const a = Math.max(0, Math.floor(tl - o * 0)), b = Math.min(n - 1, Math.floor(hd)); if (o || b <= a) continue; c.strokeStyle = '#b5261e'; c.lineWidth = 9; c.beginPath(); for (let i = a; i <= b; i++) c.lineTo(PT[i][0], PT[i][1]); c.stroke(); if (hd < n) { el(c, PT[b][0], PT[b][1], 15, 15, '#b5261e'); el(c, PT[b][0] - 4, PT[b][1] - 5, 4, 4, '#ffd9cf'); } }
  for (const [x, y, p, s] of DT) { const d = Math.min(...[0].map(() => { const i = Math.floor(mod(x / W + 0.02) * n), e = (hd - i) / n; return e < 0 ? 0 : e < 0.12 ? e / 0.12 : e < 0.85 ? 1 : Math.max(0, 1 - (e - 0.85) / 0.1); })); if (d > 0) { el(c, x + 6 * Math.sin(TAU * (2 * t + p)), y + 8 * Math.cos(TAU * (t + p)), s * d, s * d, p < 0.5 ? '#6b3f1f' : '#f7ead3'); } }
}} />;
