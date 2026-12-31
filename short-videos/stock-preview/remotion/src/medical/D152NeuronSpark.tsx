import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Neuron makro bercahaya: isyarat jingga berkumpul dari dendrit ke soma lalu berlari di akson hingga ke hujung bercabang. */
const R = mulberry32(152);
type B = {p: number[][]; w0: number; w1: number; d0: number; d1: number; z: number};
const DEN: B[] = [], AX: B[] = [], SX = 560, SY = 440;
const grow = (out: B[], x: number, y: number, a: number, L: number, w: number, d: number, dep: number, sgn: number, spread: number) => { const n = 12, p = [[x, y]]; let aa = a; for (let i = 0; i < n; i++) { aa += (R() - 0.5) * 0.3; x += (Math.cos(aa) * L) / n; y += (Math.sin(aa) * L) / n; p.push([x, y]); } out.push({p, w0: w, w1: w * 0.6, d0: d, d1: d + sgn * L, z: R()}); if (dep > 0) { const k = R() > 0.75 ? 3 : 2; for (let i = 0; i < k; i++) grow(out, x, y, aa + (i - (k - 1) / 2) * spread + (R() - 0.5) * 0.3, L * (0.68 + R() * 0.2), w * 0.6, d + sgn * L, dep - 1, sgn, spread); } };
[2.5, 3.15, 3.8, 4.5, 5.2, 1.75, 1.1].forEach((a) => grow(DEN, SX + Math.cos(a) * 70, SY + Math.sin(a) * 66, a, 165 + R() * 50, 26, 70, 4, 1, 0.78));
{ const p: number[][] = []; for (let i = 0; i <= 70; i++) { const u = i / 70; p.push([SX + 60 + u * 830, SY + 40 + 250 * u ** 1.3 + 34 * Math.sin(u * 7)]); } AX.push({p, w0: 30, w1: 15, d0: 0, d1: 940, z: 1}); const e = p[70]; [-0.75, -0.28, 0.2, 0.66].forEach((a) => grow(AX, e[0], e[1], a + 0.2, 120 + R() * 40, 12, 940, 2, 1, 0.7)); }
const TIP = AX.filter((b) => b.w1 < 3 && b.p.length === 13).map((b) => b.p[12]);
const BGN = Array.from({length: 90}, () => ({x: R() * W, y: R() * H, r: 1 + R() * 2.4, p: R(), k: 1 + Math.floor(R() * 2)}));
export const D152NeuronSpark: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let q: CanvasGradient = g.createRadialGradient(620, 430, 60, 860, 520, 1250); q.addColorStop(0, '#15386a'); q.addColorStop(0.45, '#0a1d42'); q.addColorStop(1, '#030816'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    // neuron kabur jauh
    for (const [ox, oy, s, o] of [[1280, -160, 0.5, 0.17], [-260, 560, 0.62, 0.14], [1250, 520, 0.42, 0.12]] as number[][]) { g.save(); g.translate(ox + 10 * Math.sin(TAU * (t + ox)), oy); g.scale(s, s); g.globalAlpha = o; g.strokeStyle = '#3f7fc4'; for (const b of DEN) { g.lineWidth = b.w0 + 9; g.beginPath(); b.p.forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); } g.fillStyle = '#3f7fc4'; g.beginPath(); g.arc(SX, SY, 88, 0, TAU); g.fill(); g.restore(); }
    for (const b of BGN) { g.fillStyle = `rgba(140,190,255,${0.25 + 0.25 * Math.sin(TAU * (b.k * t + b.p))})`; g.beginPath(); g.arc(b.x + 16 * Math.sin(TAU * (t + b.p)), b.y + 12 * Math.cos(TAU * (t + b.p)), b.r, 0, TAU); g.fill(); }
    const K = 4, u = (t * K + 0.66) % 1; // satu tembakan: 0-0.4 masuk ke soma, 0.4-1 di akson
    const fd = (d: number) => { let m = 0; for (const s of [0, 1]) { const c = 900 * (1 - (u + s) / 0.42); m += Math.exp(-(((d - c) / 74) ** 2)); } return m; };
    const fa = (d: number) => { let m = 0; for (const s of [0, 1]) { const c = ((u + s - 0.44) / 0.6) * 1500; m += Math.exp(-(((d - c) / 80) ** 2)); } return m; };
    const soma = Math.exp(-(((u - 0.41) / 0.09) ** 2)) + Math.exp(-(((u - 1.41) / 0.09) ** 2));
    const draw = (L: B[], f: (d: number) => number) => {
      for (const pass of [0, 1, 2]) for (const b of L) { g.lineCap = pass === 2 ? 'butt' : 'round'; const n = b.p.length - 1; for (let i = 0; i < n; i++) { const v = i / n, w = b.w0 + (b.w1 - b.w0) * v, k = Math.min(1, f(b.d0 + (b.d1 - b.d0) * v)); g.beginPath(); g.moveTo(b.p[i][0], b.p[i][1]); g.lineTo(b.p[i + 1][0], b.p[i + 1][1]);
        if (pass === 0) { if (k < 0.04) continue; g.strokeStyle = `rgba(255,140,60,${0.2 * k})`; g.lineWidth = w + 40; } else if (pass === 1) { g.strokeStyle = `rgb(${[38 + 217 * k, 96 + 74 * k, 176 - 70 * k].map(Math.round).join()})`; g.lineWidth = w * (1 + 0.18 * k); } else { g.strokeStyle = `rgba(${k > 0.3 ? '255,246,214' : '150,205,255'},${0.32 + 0.6 * k})`; g.lineWidth = w * 0.34; }
        g.stroke(); } }
    };
    draw(DEN, fd); draw(AX, fa);
    // salut mielin separa lut sinar di akson
    const A = AX[0].p; for (let s = 0; s < 6; s++) { const i0 = 5 + s * 10.4, i1 = i0 + 8.6; g.beginPath(); for (let i = Math.floor(i0); i <= i1; i++) g.lineTo(A[i][0], A[i][1]); const k = Math.min(1, fa(((i0 + 4) / 70) * 940)); g.strokeStyle = `rgba(${[90 + 120 * k, 160 + 40 * k, 235].map(Math.round).join()},0.34)`; g.lineWidth = 54; g.stroke(); g.strokeStyle = 'rgba(190,225,255,0.32)'; g.lineWidth = 5; g.save(); g.translate(-4, -21); g.stroke(); g.restore(); }
    // soma
    q = g.createRadialGradient(SX, SY, 30, SX, SY, 270); q.addColorStop(0, `rgba(255,170,90,${0.12 + 0.6 * soma})`); q.addColorStop(1, 'rgba(255,140,60,0)'); g.fillStyle = q; g.fillRect(SX - 280, SY - 280, 560, 560);
    q = g.createRadialGradient(SX - 30, SY - 34, 8, SX, SY, 104); const m = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * soma)).join()})`; q.addColorStop(0, m([150, 205, 255], [255, 244, 210])); q.addColorStop(0.5, m([58, 124, 206], [255, 178, 92])); q.addColorStop(1, m([24, 66, 134], [226, 98, 44])); g.fillStyle = q; g.beginPath(); for (let i = 0; i <= 60; i++) { const a = (i / 60) * TAU, r = 90 + 9 * Math.sin(5 * a + 1) + 5 * Math.sin(3 * a) + 5 * soma; g.lineTo(SX + Math.cos(a) * r, SY + Math.sin(a) * r); } g.fill();
    q = g.createRadialGradient(SX + 4, SY - 2, 3, SX + 10, SY + 4, 40); q.addColorStop(0, m([18, 44, 100], [180, 60, 40])); q.addColorStop(1, m([44, 98, 178], [240, 130, 60])); g.fillStyle = q; g.beginPath(); g.arc(SX + 10, SY + 4, 37, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.arc(SX + 2, SY - 6, 8, 0, TAU); g.fill();
    // hujung sinaps memercik
    for (const [x, y] of TIP) { const k = Math.min(1, fa(1210)); q = g.createRadialGradient(x, y, 0, x, y, 42); q.addColorStop(0, `rgba(255,220,150,${0.35 + 0.65 * k})`); q.addColorStop(0.3, `rgba(255,150,70,${0.2 + 0.4 * k})`); q.addColorStop(1, 'rgba(255,150,70,0)'); g.fillStyle = q; g.fillRect(x - 42, y - 42, 84, 84); g.fillStyle = k > 0.3 ? '#fff0cc' : '#7fb6f0'; g.beginPath(); g.arc(x, y, 7 + 3 * k, 0, TAU); g.fill(); const v = Math.max(0, Math.min(1, ((u + 1 - 0.93) % 1) / 0.35)); if (v > 0 && v < 1) for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(255,214,140,${1 - v})`; g.beginPath(); g.arc(x + Math.cos(i * 1.05 - 1.2) * v * 66, y + Math.sin(i * 1.05 - 1.2) * v * 66, 3.6 * (1 - v) + 1, 0, TAU); g.fill(); } }
  }, [t]);
  return <AbsoluteFill style={{background: '#030816'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
