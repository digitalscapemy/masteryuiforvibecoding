import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Ink wash ribut: kilat ungu ditarik ke batang penebat di atas menara data dan turun ke bumi dengan selamat. */
const R = mulberry32(289), RX = 1290, RY = 250;
type P = [number, number];
const bolt = (a: P, b: P, amp: number, n: number, r: () => number): P[] => { let p: P[] = [a, b], k = amp; for (let i = 0; i < n; i++) { const q: P[] = [p[0]]; for (let j = 0; j < p.length - 1; j++) { const m: P = [(p[j][0] + p[j + 1][0]) / 2 + (r() - 0.5) * k, (p[j][1] + p[j + 1][1]) / 2 + (r() - 0.5) * k * 0.5]; q.push(m, p[j + 1]); } p = q; k *= 0.55; } return p; };
const ST = [0.04, 0.37, 0.7].map((h, i) => { const r = mulberry32(900 + i * 7), sx = [1060, 1560, 1240][i], m = bolt([sx, -20], [RX, RY], 260, 5, r), br = [6, 12, 18].map((k) => bolt(m[k], [m[k][0] + (r() - 0.5) * 520, m[k][1] + 130 + r() * 130], 110, 4, r)); return {h, m, br}; });
const CL = Array.from({length: 78}, (_, i) => ({x: R() * 2100 - 90, y: 10 + R() * 250 + (i % 3) * 22, r: 110 + R() * 190, d: 18 + R() * 40, p: R(), v: R()}));
const RAIN = Array.from({length: 260}, () => ({x: R() * 2200, y: R(), l: 28 + R() * 60, k: 5 + Math.floor(R() * 4), o: 0.08 + R() * 0.2}));
const GR = Array.from({length: 1600}, () => ({x: R() * W, y: R() * H, r: 0.5 + R() * 1.2, o: R() * 0.07}));

export const Y289LightningRod: React.FC = () => {
  const t = (useT() + 0.052) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    const rad = (x: number, y: number, r: number, s: [number, string][]) => { const b = g.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, c]) => b.addColorStop(o, c)); g.fillStyle = b; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
    const fl = ST.map((s) => { const d = (((t - s.h) % 1) + 1) % 1; return {s, d, f: d < 0.13 ? Math.min(1, d / 0.004) * Math.exp(-d * 26) * (0.78 + 0.22 * Math.cos(d * 420)) : 0}; }), F = Math.max(...fl.map((x) => x.f));
    g.fillStyle = '#e3e0e6'; g.fillRect(0, 0, W, H); const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#8a879a'); bg.addColorStop(0.5, '#c9c6d2'); bg.addColorStop(1, '#ece9ec'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    if (F > 0) rad(RX, RY - 60, 1100, [[0, `rgba(196,150,255,${0.75 * F})`], [0.5, `rgba(214,184,255,${0.36 * F})`], [1, 'rgba(214,184,255,0)']]);
    // awan dakwat
    for (const c of CL) { const x = c.x + c.d * Math.sin(TAU * (t + c.p)), y = c.y + c.d * 0.35 * Math.cos(TAU * (t + c.p)), v = 26 + c.v * 34; rad(x, y, c.r, [[0, `rgba(${v + 40 * F},${v - 2 + 26 * F},${v + 16 + 66 * F},0.34)`], [0.72, `rgba(${v + 20},${v + 16},${v + 32},0.17)`], [0.94, `rgba(${v},${v},${v + 14},0.13)`], [1, 'rgba(40,40,56,0)']]); }
    // gunung berlapis
    [[640, '#a9a6b6', 60, 0.0038, 0.4], [730, '#7d7a8e', 72, 0.0052, 2.1], [820, '#4b4860', 46, 0.007, 4.4]].forEach((m, j) => { const [y, c, a, k, p] = m as [number, string, number, number, number]; const G = g.createLinearGradient(0, y - 120, 0, y + 260); G.addColorStop(0, c); G.addColorStop(1, 'rgba(226,223,230,0.05)'); g.fillStyle = G; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 10) g.lineTo(x, y - a * Math.sin(x * k + p) - a * 0.5 * Math.sin(x * k * 2.7 + p * 2) - 7 * Math.sin(x * 0.05 + j)); g.lineTo(W, H); g.fill(); });
    for (let i = 0; i < 6; i++) { const x = 160 + i * 340 + 60 * Math.sin(TAU * (t + i * 0.17)); g.save(); g.translate(x, 800 + (i % 2) * 70); g.scale(3.4, 0.5); rad(0, 0, 100, [[0, 'rgba(240,238,243,0.62)'], [1, 'rgba(240,238,243,0)']]); g.restore(); }
    // tanah
    g.fillStyle = '#2a2838'; g.beginPath(); g.moveTo(0, H); g.lineTo(0, 1000); for (let x = 0; x <= W; x += 20) g.lineTo(x, 966 - 70 * Math.exp(-(((x - RX) / 420) ** 2)) + 8 * Math.sin(x * 0.02)); g.lineTo(W, H); g.fill();
    // menara data: sapuan dakwat
    const ink = '#1d1b2a'; for (let i = 0; i < 5; i++) { const y = 860 - i * 82, w = 168 - i * 9; g.fillStyle = ink; g.beginPath(); g.moveTo(RX - w, y + 34); g.quadraticCurveTo(RX - w - 5, y, RX - w + 5, y - 36); g.lineTo(RX + w - 3, y - 38); g.quadraticCurveTo(RX + w + 6, y, RX + w - 2, y + 34); g.fill(); g.strokeStyle = 'rgba(200,196,214,0.4)'; g.lineWidth = 3; g.beginPath(); g.moveTo(RX - w + 22, y - 22); g.lineTo(RX + 14, y - 23); g.stroke(); for (let k = 0; k < 4; k++) { const a = 0.55 + 0.45 * Math.sin(TAU * (3 * t + i * 0.23 + k * 0.31)); rad(RX + 48 + k * 27, y, 17, [[0, `rgba(196,150,255,${0.8 * a})`], [1, 'rgba(196,150,255,0)']]); g.fillStyle = `rgba(238,226,255,${0.5 + 0.5 * a})`; g.beginPath(); g.arc(RX + 48 + k * 27, y, 5.5, 0, TAU); g.fill(); } }
    g.fillStyle = ink; g.beginPath(); g.moveTo(RX - 150, 498); g.quadraticCurveTo(RX - 60, 470, RX - 24, 424); g.lineTo(RX + 24, 424); g.quadraticCurveTo(RX + 60, 470, RX + 150, 498); g.fill(); g.lineWidth = 13; g.strokeStyle = ink; g.beginPath(); g.moveTo(RX, 430); g.lineTo(RX, RY + 24); g.stroke(); g.lineWidth = 7; g.beginPath(); g.moveTo(RX, RY + 40); g.lineTo(RX, RY); g.stroke(); [380, 350, 320].forEach((y, i) => { g.lineWidth = 11; g.beginPath(); g.moveTo(RX - 30 + i * 6, y); g.lineTo(RX + 30 - i * 6, y); g.stroke(); }); g.fillStyle = ink; g.beginPath(); g.arc(RX, RY + 26, 14, 0, TAU); g.fill();
    // kabel bumi di sisi
    const G: P[] = [[RX - 14, 424], [RX - 196, 520], [RX - 206, 900], [RX - 300, 950], [RX - 380, 1010]]; g.strokeStyle = '#3b3750'; g.lineWidth = 10; g.beginPath(); G.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke();
    const ln = (p: P[], w: number, c: string) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.stroke(); };
    for (const {s, d, f} of fl) { if (f > 0.02) { ln(s.m, 34, `rgba(150,84,240,${0.24 * f})`); ln(s.m, 17, `rgba(170,110,255,${0.55 * f})`); s.br.forEach((b) => { ln(b, 11, `rgba(150,84,240,${0.26 * f})`); ln(b, 4, `rgba(236,220,255,${0.9 * f})`); }); ln(s.m, 7.5, `rgba(255,250,255,${Math.min(1, f * 1.4)})`); rad(RX, RY, 200, [[0, `rgba(255,248,255,${f})`], [0.25, `rgba(190,130,255,${0.65 * f})`], [1, 'rgba(190,130,255,0)']]); }
      if (d > 0.002 && d < 0.2) { const L = G.slice(1).map((p, i) => Math.hypot(p[0] - G[i][0], p[1] - G[i][1])), T = L.reduce((a, b) => a + b, 0), pt = (u: number): P => { let q = Math.max(0, Math.min(0.9999, u)) * T; for (let i = 0; i < L.length; i++) { if (q <= L[i]) return [G[i][0] + ((G[i + 1][0] - G[i][0]) * q) / L[i], G[i][1] + ((G[i + 1][1] - G[i][1]) * q) / L[i]]; q -= L[i]; } return G[4]; }; const u = d / 0.13, a = 1 - Math.max(0, (d - 0.12) / 0.08); for (let k = 0; k < 26; k++) { const [x, y] = pt(u - k * 0.016), e = a * (1 - k / 26); if (u - k * 0.016 > 0) rad(x, y, 30, [[0, `rgba(240,226,255,${0.7 * e})`], [0.3, `rgba(170,100,255,${0.45 * e})`], [1, 'rgba(170,100,255,0)']]); } if (u > 1) { const e = a * Math.min(1, (u - 1) * 6); g.save(); g.translate(G[4][0], G[4][1]); g.scale(2.4, 0.5); rad(0, 0, 130, [[0, `rgba(176,110,255,${0.6 * e})`], [1, 'rgba(176,110,255,0)']]); g.restore(); } } }
    // hujan
    for (const r of RAIN) { const y = ((r.y + t * r.k) % 1) * (H + 160) - 100, x = r.x - y * 0.17; g.strokeStyle = `rgba(50,46,72,${r.o})`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - r.l * 0.17, y + r.l); g.stroke(); }
    for (const q of GR) { g.fillStyle = `rgba(30,26,44,${q.o})`; g.fillRect(q.x, q.y, q.r, q.r); }
  }, [t]);
  return <AbsoluteFill style={{background: '#c9c6d2'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
