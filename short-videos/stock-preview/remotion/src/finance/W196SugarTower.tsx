import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kanvas 3D: kiub gula berhablur jatuh menyusun menara pilin menaik; kamera mengitar, menara larut menjadi butiran dan bermula semula. */
const r = mulberry32(88), L = 11, HS = 62, ss = (a: number, b: number, x: number) => Math.min(1, Math.max(0, (x - a) / (b - a)));
const CB = Array.from({length: L}, (_, j) => (j < 4 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]] : j < 7 ? [[-1, 0], [1, 0]] : [[0, 0]]).map(([a, b]) => ({x: a * 66, z: b * 66, y: j * 126, tw: j * 0.13 + (r() - 0.5) * 0.05, rx: (r() - 0.5) * 5, sp: Array.from({length: 54}, () => [Math.floor(r() * 3), r() * 2 - 1, r() * 2 - 1, r(), r()])}))).flat().map((c, n) => ({...c, n})), N = CB.length;
const DUST = Array.from({length: 260}, () => ({a: r() * TAU, d: 90 + r() ** 2 * 560, p: r(), s: 1 + r() * 3.2})), GR = Array.from({length: 520}, () => ({c: Math.floor(r() * N), x: r() * 2 - 1, y: r() * 2 - 1, z: r() * 2 - 1, v: r()}));

export const W196SugarTower: React.FC = () => {
  const t = (useT() + 0.68) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(700, 330, 60, 760, 500, 1250); bg.addColorStop(0, '#d6eefb'); bg.addColorStop(0.5, '#9cccea'); bg.addColorStop(1, '#5a97c6'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const yaw = 0.62 + wave(t, 1) * 0.34, pit = 0.33, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), OX = 720, OY = 930, S = 0.5;
    const pr = (x: number, y: number, z: number) => { const x1 = x * cy - z * sy, z1 = x * sy + z * cy, y2 = y * cp + z1 * -sp * 1, z2 = y * sp * -1 + z1 * -cp, k = 2300 / (2300 + z2); return [OX + x1 * S * k, OY - y2 * S * k, z2]; };
    // meja + bayang
    g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.ellipse(OX, OY + 4, 760, 170, 0, 0, TAU); g.fill();
    DUST.forEach((d) => { const p = pr(Math.cos(d.a) * d.d * 1.5, 0, Math.sin(d.a) * d.d * 1.5); g.fillStyle = `rgba(255,255,255,${0.6 + 0.4 * Math.max(0, wave(t, 3, d.p))})`; g.fillRect(p[0], p[1], d.s, d.s * 0.8); });
    const grow = (n: number) => { const a = n * (0.62 / N), b = 0.8 + (N - 1 - n) * 0.004; return {a, d: ss(b, b + 0.09, t)}; };
    { const n0 = CB.filter((c) => t > grow(c.n).a + 0.03 && grow(c.n).d < 1).length / N; const sg = g.createRadialGradient(OX + 90, OY + 10, 10, OX + 90, OY + 10, 300); sg.addColorStop(0, `rgba(38,84,130,${0.5 * Math.min(1, n0 * 4)})`); sg.addColorStop(1, 'rgba(38,84,130,0)'); g.save(); g.translate(0, OY * 0.68); g.scale(1, 0.32); g.fillStyle = sg; g.beginPath(); g.arc(OX + 90, OY + 10, 300, 0, TAU); g.fill(); g.restore(); }
    const cube = (cx: number, cyy: number, cz: number, tw: number, sc: number, c: typeof CB[number], al: number) => {
      const s = HS * sc, ct = Math.cos(tw), st = Math.sin(tw), T = (x: number, y: number, z: number) => pr(cx + (x * ct - z * st) * s, cyy + (y + 1) * s, cz + (x * st + z * ct) * s);
      const F = [[[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], [[1, -1, -1], [1, -1, 1], [1, 1, 1], [1, 1, -1]], [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1]], [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]]];
      const N3 = [[0, 1, 0], [0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]]; g.globalAlpha = al; let m = 0;
      F.forEach((f, i) => { const nx = N3[i][0] * ct - N3[i][2] * st, nz = N3[i][0] * st + N3[i][2] * ct, zz = nx * sy + nz * cy; if (i && zz < 0.02) return; const P = f.map((v) => T(v[0], v[1], v[2])), li = i === 0 ? 1 : 0.8 + 0.16 * Math.max(0, -(nx * cy - nz * sy)) + 0.05 * zz, col = [236, 246, 253].map((v, q) => Math.round(v * li + [60, 110, 160][q] * (1 - li) * 0.8)); g.fillStyle = `rgb(${col.join(',')})`; g.strokeStyle = g.fillStyle; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); P.forEach((p, q) => (q ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); g.stroke();
        c.sp.forEach((q) => { if (q[0] !== m % 3) return; const a = (q[1] + 1) / 2, b = (q[2] + 1) / 2, px = (P[0][0] * (1 - a) + P[1][0] * a) * (1 - b) + (P[3][0] * (1 - a) + P[2][0] * a) * b, py = (P[0][1] * (1 - a) + P[1][1] * a) * (1 - b) + (P[3][1] * (1 - a) + P[2][1] * a) * b, gl = Math.max(0, Math.sin(TAU * (t * 3 + q[3]))) ** 12; g.fillStyle = q[4] > 0.45 ? `rgba(255,255,255,${0.75 + 0.25 * gl})` : 'rgba(90,140,185,.42)'; const z = 2.4 + q[4] * 2.6 + gl * 5; g.fillRect(px - z / 2, py - z / 2, z, z); }); m++; });
      g.globalAlpha = 1; };
    [...CB].map((c) => ({c, z: (c.x * sy + c.z * cy), y: c.y})).sort((a, b) => a.y - b.y || a.z - b.z).forEach(({c}) => { const q = grow(c.n), u = ss(q.a, q.a + 0.04, t); if (u <= 0 || q.d >= 1) return; const v = t - q.a - 0.04, bo = v > 0 && v < 0.035 ? Math.sin((v / 0.035) * Math.PI) * 13 : 0; cube(c.x, c.y + (1 - u * u) * 1500 + bo, c.z, c.tw + (1 - u) * 1.6, 1 - q.d * 0.9, c, 1 - q.d ** 2); });
    // butiran larut
    GR.forEach((q) => { const c = CB[q.c], d = grow(c.n).d; if (d <= 0 || d >= 1) return; const p = pr(c.x + q.x * 70 * (1 + d * 1.4), Math.max(0, c.y + 62 + q.y * 60 - d * d * (c.y + 100) * (0.6 + q.v)), c.z + q.z * 70 * (1 + d * 1.4)); g.fillStyle = `rgba(255,255,255,${Math.sin(Math.PI * d)})`; const z = 3 + q.v * 5; g.fillRect(p[0], p[1], z, z); });
    // anak panah koral menaik di sisi
    const top = Math.max(0.4, CB.filter((c) => t > grow(c.n).a + 0.03 && grow(c.n).d <= 0).reduce((m, c) => Math.max(m, c.y + 126), 0) / 126), a0 = pr(0, 0, 0)[1] - 6, a1 = pr(0, top * 126, 0)[1] + 10, ax = OX + 260; g.strokeStyle = '#ff6f5e'; g.lineWidth = 17; g.lineCap = 'round'; g.lineJoin = 'round'; if (t < 0.8 && top > 0.5) { g.beginPath(); g.moveTo(ax, a0); g.lineTo(ax, a1); g.moveTo(ax - 32, a1 + 34); g.lineTo(ax, a1); g.lineTo(ax + 32, a1 + 34); g.stroke(); }
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
