import React from 'react';
import {TAU, useT} from '../lib';
import {cam, clamp, Cv, mix, seq} from './P0601StartCorral';

/** Balapan jalur Mobius: lorong putih dan penanda mengalir tanpa hujung. */
export const P0787MobiusTrack: React.FC = () => <Cv draw={(c, t) => {
  const bg = c.createRadialGradient(960, 480, 40, 960, 560, 1200); bg.addColorStop(0, '#4f8fe8'); bg.addColorStop(0.5, '#2457b8'); bg.addColorStop(1, '#0d2560'); c.fillStyle = bg; c.fillRect(0, 0, 1920, 1080);
  const P = cam({x: 0, y: 3.5, z: -9.2, pitch: 0.36, f: 1560, cx: 960, cy: 540}), N = 260, M = 12, R = 2.75, WD = 1.02, rt = 0.34 * Math.sin(TAU * t) + 0.5;
  // v dalam [-1,1]; separuh pintal; bahan mengalir: satu gelung = tukar sisi, jadi pola simetri dalam v
  const S = (u: number, v: number): [number, number, number] => { const a = TAU * u, h = a / 2 + 0.55, d = R + v * WD * Math.cos(h), y = v * WD * Math.sin(h), x = Math.cos(a) * d, z = Math.sin(a) * d * 0.92; return [x * Math.cos(rt) - z * Math.sin(rt), y, x * Math.sin(rt) + z * Math.cos(rt)]; };
  // bayang lantai
  const sh = c.createRadialGradient(960, 900, 20, 960, 900, 700); sh.addColorStop(0, 'rgba(5,14,50,.55)'); sh.addColorStop(1, 'rgba(5,14,50,0)'); c.save(); c.translate(0, 900); c.scale(1, 0.17); c.translate(0, -900); c.fillStyle = sh; c.fillRect(200, 100, 1520, 1600); c.restore();
  const Q: {z: number; p: number[][]; c: string}[] = []; const LD = [-0.45, 0.8, -0.4];
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const u0 = i / N, u1 = (i + 1) / N, v0 = (j / M) * 2 - 1, v1 = ((j + 1) / M) * 2 - 1, W0 = [S(u0, v0), S(u1, v0), S(u1, v1), S(u0, v1)], A = W0[0], B = W0[1], D = W0[3], a = [0, 1, 2].map((m) => B[m] - A[m]), b = [0, 1, 2].map((m) => D[m] - A[m]); let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; const l = Math.hypot(...n); n = n.map((x) => x / l); const vw = [-A[0], 3.5 - A[1], -9.2 - A[2]]; if (n[0] * vw[0] + n[1] * vw[1] + n[2] * vw[2] < 0) n = n.map((x) => -x); const li = clamp(0.5 + 0.5 * (n[0] * LD[0] + n[1] * LD[1] + n[2] * LD[2])), p = W0.map((w) => P(...w)); const base = (Math.floor((u0 - 0) * 20 + 1000 - t * 4) % 2 + 2) % 2 ? '#d9553a' : '#cf4a31'; Q.push({z: (p[0][3] + p[2][3]) / 2, p, c: li > 0.5 ? mix(base, '#ffe2c0', (li - 0.5) * 0.7) : mix(base, '#3a0c2a', (0.5 - li) * 1.1)}); }
  // garis lorong (simetri v) & chevron putih bergerak
  const ln = (v: number, w: number) => { for (let i = 0; i < N; i++) { const u0 = i / N, u1 = (i + 1.06) / N, p = [S(u0, v - w), S(u1, v - w), S(u1, v + w), S(u0, v + w)].map((x) => P(...x)); Q.push({z: (p[0][3] + p[2][3]) / 2 - 0.05, p, c: '#fff8ee'}); } }; [-0.97, -0.5, 0, 0.5, 0.97].forEach((v) => ln(v, Math.abs(v) > 0.9 ? 0.03 : 0.014));
  seq(16, (i) => { const u = (i + t * 4) / 16; [-0.75, -0.25, 0.25, 0.75].forEach((v, k) => { if ((i + (k === 1 || k === 2 ? 1 : 0)) % 2) return; const d = 0.011, h = 0.15, q = [[0, -h], [d, 0], [0, h], [d, h], [d * 2, 0], [d, -h]]; const pr = (a: number[], b: number[], e: number[], f: number[]) => { const p = [a, b, e, f].map(([x, y]) => P(...S(u + x, v + y))); Q.push({z: (p[0][3] + p[2][3]) / 2 - 0.07, p, c: '#ffd76a'}); }; pr(q[0], q[1], q[4], q[5]); pr(q[1], q[2], q[3], q[4]); }); return 0; });
  Q.sort((a, b) => b.z - a.z).forEach((q) => { c.fillStyle = q.c; c.strokeStyle = q.c; c.lineWidth = 1.1; c.beginPath(); q.p.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fill(); c.stroke(); });
  seq(46, (i) => { const u = (t + i * 0.618) % 1, x = ((i * 0.377) % 1) * 1920; c.fillStyle = `rgba(200,225,255,${0.55 * Math.sin(Math.PI * u)})`; c.beginPath(); c.arc(x + 30 * Math.sin(TAU * (u + i * 0.1)), 1040 - u * 980, 2 + (i % 4), 0, TAU); c.fill(); return 0; });
}} />;
