import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Isometrik geometri: molekul bau berbentuk segi tiga, kubus dan silinder turun ke soket sepadan pada membran lalu soket menyala. */
const S = 50, C = Math.cos(Math.PI / 6), OX = 960, OY = 560;
const iso = (x: number, y: number, z = 0) => [OX + (x - y) * C * S, OY + (x + y) * 0.5 * S - z * S];
type K = {x: number; y: number; k: number; o: number}; const SK: K[] = []; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) SK.push({x: i * 3.1, y: j * 3.1, k: ((i * 2 + j * 5) % 3 + 3) % 3, o: (((i + 3) * 0.37 + (j + 3) * 0.61) % 1)});
const COL = [['#ffd75e', '#e8a92c', '#c7841c'], ['#7be0a4', '#43b878', '#2a8d5a'], ['#ff9ac0', '#e5628f', '#b8426c']];
const poly = (n: number, r: number, a0: number) => Array.from({length: n}, (_, i) => [Math.cos(a0 + (i / n) * TAU) * r, Math.sin(a0 + (i / n) * TAU) * r]);
const FORM = [poly(3, 1.02, Math.PI / 4), poly(4, 1.02, 0), poly(28, 0.86, 0)];
export const D178ScentLocks: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineJoin = 'round';
    let q: CanvasGradient = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, '#efe6ff'); q.addColorStop(1, '#cbb5f2'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const e = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
    const pl = (p: number[][], f: string, a = 1) => { g.globalAlpha = a; g.fillStyle = f; g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill(); g.globalAlpha = 1; };
    // prisma tegak: sisi dipilih ikut normal menghadap penonton
    const prism = (f: number[][], x: number, y: number, z0: number, z1: number, c: string[], a = 1, sc = 1) => { const n = f.length, area = f.reduce((s, p, i) => s + p[0] * f[(i + 1) % n][1] - f[(i + 1) % n][0] * p[1], 0) > 0 ? 1 : -1; for (let i = 0; i < n; i++) { const p = f[i], r = f[(i + 1) % n], nx = (r[1] - p[1]) * area, ny = -(r[0] - p[0]) * area; if (nx + ny <= 0) continue; const l = Math.hypot(nx, ny), m = nx / l > ny / l ? 2 : 1; pl([iso(x + p[0] * sc, y + p[1] * sc, z1), iso(x + r[0] * sc, y + r[1] * sc, z1), iso(x + r[0] * sc, y + r[1] * sc, z0), iso(x + p[0] * sc, y + p[1] * sc, z0)], c[m], a); } pl(f.map((p) => iso(x + p[0] * sc, y + p[1] * sc, z1)), c[0], a); };
    // papan membran
    const B = 11.6, sq = [[B, B], [-B, B], [-B, -B], [B, -B]]; g.save(); g.translate(0, 60); pl(sq.map(([x, y]) => iso(x, y, -2)), 'rgba(90,60,150,0.25)'); g.restore(); prism(sq, 0, 0, -2, -1.1, ['#8f6fd6', '#7a58c4', '#6646ad']); prism(sq, 0, 0, -1.1, -0.9, ['#fff', '#e9ddff', '#d3c0f7']); prism(sq, 0, 0, -0.9, 0, ['#b79bf0', '#9a7be0', '#8362cc']);
    g.strokeStyle = 'rgba(255,255,255,0.2)'; g.lineWidth = 2; for (let i = -3.5; i <= 3.5; i++) { let a = iso(i * 3.1, -B, 0), b = iso(i * 3.1, B, 0); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); a = iso(-B, i * 3.1, 0); b = iso(B, i * 3.1, 0); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    const st = SK.map((s) => { const u = (t * 2 + s.o) % 1; return {s, u, on: e((u - 0.36) / 0.05) * (1 - e((u - 0.7) / 0.16)), z: u < 0.36 ? 9 - 9.0 * e(u / 0.36) : 0, a: u < 0.36 ? e(u / 0.08) : 1 - e((u - 0.72) / 0.14)}; });
    // soket: alas timbul + lubang bentuk, saluran saraf menyala di bawah
    for (const {s, on} of st) { const w = 1.32, bs = [[w, w], [-w, w], [-w, -w], [w, -w]]; prism(bs, s.x, s.y, 0, 0.34, ['#d9c8fb', '#a98be8', '#9172d6']); const F = FORM[s.k]; g.save(); g.beginPath(); F.forEach((p) => g.lineTo(...(iso(s.x + p[0] * 1.08, s.y + p[1] * 1.08, 0.34) as [number, number]))); g.closePath(); g.clip(); pl(F.map((p) => iso(s.x + p[0] * 1.3, s.y + p[1] * 1.3, 0.34)), '#4e3590'); pl(F.map((p) => iso(s.x + p[0] * 1.08, s.y + p[1] * 1.08, -0.3)), on > 0 ? COL[s.k][0] : '#6a4db4', on > 0 ? 0.35 + 0.65 * on : 1); g.restore(); if (on > 0.02) { const [x, y] = iso(s.x, s.y, 0.3); q = g.createRadialGradient(x, y, 0, x, y, 130); q.addColorStop(0, COL[s.k][0]); q.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = 0.6 * on; g.fillStyle = q; g.beginPath(); g.ellipse(x, y, 130, 76, 0, 0, TAU); g.fill(); g.globalAlpha = 1; } }
    // molekul turun, masuk, kemudian larut; diisih ikut kedalaman
    for (const {s, u, on, z, a} of st.sort((p, r) => p.s.x + p.s.y - r.s.x - r.s.y)) { if (a <= 0.01) continue; const F0 = FORM[s.k], sp = (1 - e(u / 0.34)) * TAU * 0.5, F = s.k === 2 ? F0 : F0.map((p) => [p[0] * Math.cos(sp) - p[1] * Math.sin(sp), p[0] * Math.sin(sp) + p[1] * Math.cos(sp)]); if (z > 0.05) { g.globalAlpha = 0.24 * a * (1 - z / 9.5); g.fillStyle = '#3a2470'; g.beginPath(); F.forEach((p) => g.lineTo(...(iso(s.x + p[0], s.y + p[1], 0.35) as [number, number]))); g.closePath(); g.fill(); g.globalAlpha = 1; } const h = 1.15 * (u > 0.72 ? 1 - 0.7 * e((u - 0.72) / 0.14) : 1); prism(F, s.x, s.y, z + 0.05, z + 0.05 + h, COL[s.k], a, 0.98); { const [x, y] = iso(s.x, s.y, z + 0.05 + h); g.globalAlpha = 0.65 * a; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x - 6, y - 4, 13, 7, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
      if (on > 0 && u < 0.62) { const v = (u - 0.38) / 0.24; if (v > 0 && v < 1) { const [x, y] = iso(s.x, s.y, 1.4); g.strokeStyle = COL[s.k][0]; g.globalAlpha = 1 - v; g.lineWidth = 6 * (1 - v) + 1; g.beginPath(); g.ellipse(x, y, 30 + 74 * v, 17 + 42 * v, 0, 0, TAU); g.stroke(); g.globalAlpha = 1; } } }
  }, [t]);
  return <AbsoluteFill style={{background: '#efe6ff'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
