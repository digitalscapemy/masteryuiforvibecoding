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

/** Blueprint: khemah tahan api terlukis, bahagiannya turun dan bercantum, kemudian terangkat semula. */
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const I = (x: number, y: number, z: number) => [1210 + (x - y) * 0.866, 745 + (x + y) * 0.42 - z];
type Seg = number[][];
const S = 250, HW = 210, E = 60;
const sq = (s: number, z: number): Seg => [[-s, -s, z], [s, -s, z], [s, s, z], [-s, s, z], [-s, -s, z]];
const curve = (a: number, b: number): Seg => Array.from({length: 13}, (_, i) => { const u = i / 12, k = 1 - u; return [a * k, b * k, HW + 200 * (u ** 1.7) + 10 * u]; });
const PARTS: {dz: number; seg: Seg[]; fill?: Seg[]; w?: number}[] = [
  {dz: 0, w: 2, seg: [sq(S + 60, -14), sq(S + 60, 0), ...[[-1, 1], [1, 1], [1, -1]].map(([a, b]) => [[a * (S + 60), b * (S + 60), -14], [a * (S + 60), b * (S + 60), 0]])], fill: [sq(S + 60, 0)]},
  {dz: 110, w: 4, seg: [...[[-S, -S], [S, -S], [S, S], [-S, S], [0, S], [S, 0]].map(([a, b]) => [[a, b, 0], [a, b, HW]]), sq(S, HW), ...[[-S, -S], [S, -S], [S, S], [-S, S]].map(([a, b]) => [[a, b, HW - 50], [a * 0.8, b, HW]])]},
  {dz: 215, w: 2.5, seg: [[[-S, S, 6], [-S, S, HW], [0, S, HW], [0, S, 6], [-S, S, 6]], [[0, S, HW], [S, S, HW], [S, S, 6], [0, S, 6]], [[S, S, 6], [S, -S, 6], [S, -S, HW]], ...[0.25, 0.5, 0.75].map((u) => [[S, S - u * 2 * S, 6], [S, S - u * 2 * S, HW]]), [[60, S, 6], [60, S, 150], [190, S, 150], [190, S, 6]], [[125, S, 6], [125, S, 150]], [[-190, S, 90], [-190, S, 160], [-70, S, 160], [-70, S, 90], [-190, S, 90]]], fill: [[[-S, S, 6], [-S, S, HW], [S, S, HW], [S, S, 6]], [[S, S, 6], [S, -S, 6], [S, -S, HW], [S, S, HW]]]},
  {dz: 330, w: 3, seg: [curve(-S - 26, S + 26), curve(S + 26, S + 26), curve(S + 26, -S - 26), curve(0, S + 26), curve(S + 26, 0), sq(S + 26, HW), [[-S - 26, S + 26, HW], [-S - 26, S + 26, HW - 26], [S + 26, S + 26, HW - 26], [S + 26, -S - 26, HW - 26], [S + 26, -S - 26, HW]], [[S + 26, S + 26, HW], [S + 26, S + 26, HW - 26]], ...[0.35, 0.65].map((u) => { const i = Math.round(u * 12), k = 1 - i / 12, z = curve(1, 1)[i][2], s = (S + 26) * k; return [[-s, s, z], [s, s, z], [s, -s, z]]; })], fill: [[...curve(-S - 26, S + 26), ...curve(S + 26, S + 26).reverse()], [...curve(S + 26, S + 26), ...curve(S + 26, -S - 26).reverse()]]},
  {dz: 400, w: 3, seg: [[[0, 0, 418], [0, 0, 486]], [[-14, 0, 430], [14, 0, 430]], [[-20, 0, 418], [20, 0, 418]]]},
];

export const K115TentBlueprint: React.FC = () => {
  const t = fr(useT() + 0.56), draw = ease(t / 0.26) * (1 - ease((t - 0.9) / 0.1)), ex = 1 - ease((t - 0.3) / 0.2) * (1 - ease((t - 0.74) / 0.14));
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = rad(c, 1150, 520, 1300, [0, '#1f5fa8'], [0.6, '#154785'], [1, '#0c2f61']); c.fillRect(0, 0, W, H);
    for (let i = 0; i <= 64; i++) { c.strokeStyle = i % 5 ? 'rgba(180,215,255,0.09)' : 'rgba(190,222,255,0.2)'; c.lineWidth = i % 5 ? 1 : 1.6; c.beginPath(); c.moveTo(i * 30, 0); c.lineTo(i * 30, H); c.moveTo(0, i * 30); c.lineTo(W, i * 30); c.stroke(); }
    c.strokeStyle = 'rgba(220,238,255,0.55)'; c.lineWidth = 3; c.strokeRect(42, 42, W - 84, H - 84); c.lineWidth = 1.4; c.strokeRect(54, 54, W - 108, H - 108);
    c.lineJoin = 'round'; c.lineCap = 'round';
    // bayang lantai dan lingkaran binaan
    c.setLineDash([10, 12]); c.lineDashOffset = -44 * t; c.strokeStyle = 'rgba(200,228,255,0.4)'; c.lineWidth = 1.8; for (const r of [430, 520]) { c.beginPath(); c.ellipse(1210, 745, r, r * 0.485, 0, 0, TAU); c.stroke(); } c.setLineDash([]);
    // garis pandu antara bahagian
    if (ex > 0.02) { c.setLineDash([5, 9]); c.strokeStyle = `rgba(255,214,130,${0.7 * ex * draw})`; c.lineWidth = 2; for (const [a, b] of [[-S, S], [S, S], [S, -S]]) { const p = I(a, b, 0), q = I(a, b, HW + 330 * ex); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); } c.setLineDash([]); }
    PARTS.forEach((P, i) => {
      const dz = P.dz * ex, d = Math.max(0, Math.min(1, draw * 1.6 - i * 0.13));
      (P.fill ?? []).forEach((f, k) => { const pt = f.map(([x, y, z]) => I(x, y, z + dz)); poly(c, `rgba(${k ? '120,180,240' : '200,228,255'},${0.17 * d})`, ...pt); });
      for (const s of P.seg) { const pt = s.map(([x, y, z]) => I(x, y, z + dz)); let L = 0; for (let j = 1; j < pt.length; j++) L += Math.hypot(pt[j][0] - pt[j - 1][0], pt[j][1] - pt[j - 1][1]); if (d <= 0.001) continue; c.setLineDash([L * d + 0.01, L * 1.1 + 4]); c.lineDashOffset = 0; c.strokeStyle = 'rgba(238,247,255,0.96)'; c.lineWidth = P.w ?? 2.5; c.beginPath(); pt.forEach((p, j) => (j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); if (d < 0.99) { let q = L * d, j = 1; while (j < pt.length - 1 && q > Math.hypot(pt[j][0] - pt[j - 1][0], pt[j][1] - pt[j - 1][1])) { q -= Math.hypot(pt[j][0] - pt[j - 1][0], pt[j][1] - pt[j - 1][1]); j++; } const l = Math.hypot(pt[j][0] - pt[j - 1][0], pt[j][1] - pt[j - 1][1]) || 1, x = pt[j - 1][0] + (pt[j][0] - pt[j - 1][0]) * q / l, y = pt[j - 1][1] + (pt[j][1] - pt[j - 1][1]) * q / l; c.fillStyle = '#ffd682'; c.beginPath(); c.arc(x, y, 4.5, 0, TAU); c.fill(); } }
      c.setLineDash([]);
    });
    // garis ukuran
    const dim = (a: number[], b: number[]) => { c.strokeStyle = `rgba(255,214,130,${0.85 * draw})`; c.lineWidth = 2; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] + (b[0] - a[0]) * draw, a[1] + (b[1] - a[1]) * draw); c.stroke(); for (const p of [a, b]) { c.fillStyle = `rgba(255,214,130,${draw})`; c.beginPath(); c.arc(p[0], p[1], 5, 0, TAU); c.fill(); } };
    dim(I(-S, S + 120, 0), I(S, S + 120, 0)); dim(I(S + 120, S, 0), I(S + 120, -S, 0)); dim([1730, 745 - 0], [1730, 745 - (HW + 200 + 330 * ex) * 0.9]);
    // rajah kecil: pelan atas dan sambungan pasak
    c.save(); c.translate(210, 850); c.strokeStyle = 'rgba(224,240,255,0.85)'; c.lineWidth = 2.4; c.strokeRect(-90, -90, 180, 180); c.strokeRect(-76, -76, 152, 152); c.beginPath(); for (const [a, b] of [[-90, -90], [90, 90], [-90, 90], [90, -90]]) { c.moveTo(0, 0); c.lineTo(a * draw, b * draw); } c.stroke(); c.rotate(TAU * t / 4); c.beginPath(); c.arc(0, 0, 40, 0, TAU); c.moveTo(-54, 0); c.lineTo(54, 0); c.moveTo(0, -54); c.lineTo(0, 54); c.stroke(); c.restore();
    c.save(); c.translate(470, 850); c.strokeStyle = 'rgba(224,240,255,0.85)'; c.lineWidth = 2.4; c.beginPath(); c.arc(0, 0, 92, 0, TAU); c.stroke(); const dr = 26 * (1 - ex); c.beginPath(); c.moveTo(-70, 34); c.lineTo(70, 34); c.stroke(); c.beginPath(); c.rect(-9, -64 + dr, 18, 84); c.moveTo(-9, 20 + dr); c.lineTo(0, 44 + dr); c.lineTo(9, 20 + dr); c.moveTo(-26, -64 + dr); c.lineTo(26, -64 + dr); c.moveTo(-9, -40 + dr); c.lineTo(-62, -70); c.stroke(); for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-60 + i * 22, 34); c.lineTo(-72 + i * 22, 50); c.stroke(); } c.restore();
  }} /></AbsoluteFill>;
};
