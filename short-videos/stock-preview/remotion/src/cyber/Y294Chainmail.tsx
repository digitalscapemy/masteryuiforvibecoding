import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Ukiran etsa: makro baju rantai; jarum menusuk, gelang melentur dan menahan, kilau hijau merambat. */
const DX = 104, DY = 62, R = mulberry32(294), ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
type G = {x: number; y: number; o: number; q: number}; const RG: G[] = [];
for (let j = -1; j < 20; j++) for (let i = 0; i < 14; i++) { const x = 700 + i * DX + (j % 2 ? DX / 2 : 0), y = j * DY, e = 760 + 60 * Math.sin(j * 0.55) + 34 * Math.sin(j * 1.3); if (x < e || x > 2030) continue; RG.push({x, y, o: j % 2, q: R()}); }
const HIT = [{x: 1230, y: 330, h: 0.1}, {x: 1540, y: 640, h: 0.43}, {x: 1130, y: 780, h: 0.76}];
const SC = Array.from({length: 260}, () => ({x: R() * W, y: R() * H, l: 12 + R() * 60, o: 0.03 + R() * 0.07}));

export const Y294Chainmail: React.FC = () => {
  const t = (useT() + 0.12) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; const ink = '#2e2013';
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#f3e6c8'); bg.addColorStop(1, '#dcc597'); g.fillStyle = bg; g.fillRect(0, 0, W, H); for (const s of SC) { g.strokeStyle = `rgba(90,60,25,${s.o})`; g.lineWidth = 1.4; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x + s.l, s.y + 2); g.stroke(); }
    const st = HIT.map((h) => { let d = t - h.h; d -= Math.round(d); return {...h, d, p: ss((d + 0.05) / 0.05) * (1 - ss((d - 0.05) / 0.07)), gap: 420 * (1 - ss((d + 0.16) / 0.15)) + 420 * ss((d - 0.06) / 0.16), v: d > 0.05 && d < 0.3 ? Math.exp(-(d - 0.05) * 24) * Math.sin((d - 0.05) * 150) : 0, w: d > -0.01 && d < 0.34 ? (d + 0.01) / 0.35 : -1}; });
    const sw = (x: number, y: number) => 7 * Math.sin(TAU * t + x * 0.004 + y * 0.006);
    // bayang kain hijau di belakang
    g.fillStyle = '#35543c'; g.beginPath(); g.moveTo(W + 20, -20); for (let y = -20; y <= H + 20; y += 20) { const j = y / DY; g.lineTo(782 + 60 * Math.sin(j * 0.55) + 34 * Math.sin(j * 1.3) + sw(760, y), y); } g.lineTo(W + 20, H + 20); g.fill(); g.strokeStyle = 'rgba(20,38,24,0.55)'; g.lineWidth = 2; for (let k = -1100; k < 1200; k += 11) { g.beginPath(); g.moveTo(820 + k + 1100, -10); g.lineTo(820 + k, H + 10); if (820 + k > 860) g.stroke(); }
    const pos = RG.map((r) => { let dx = 0, dy = sw(r.x, r.y), gl = 0; for (const s of st) { const a = r.x - s.x, b = r.y - s.y, d = Math.hypot(a, b), k = Math.exp(-((d / 190) ** 2)); dx += (30 * s.p + 9 * s.v) * k; dy += (30 * s.p + 9 * s.v) * k * 0.72; if (s.w >= 0) gl = Math.max(gl, Math.exp(-(((d - s.w * 900) / 90) ** 2)) * (1 - s.w)); if (s.p > 0) gl = Math.max(gl, s.p * Math.exp(-((d / 120) ** 2))); } return {x: r.x + dx + sw(r.y, r.x) * 0.5, y: r.y + dy, o: r.o, q: r.q, gl}; });
    // gelang: dua arah condong berselang; separuh bawah dilukis dahulu supaya berjalin
    const seg = (r: typeof pos[0], a0: number, a1: number) => { const ti = r.o ? 0.38 : -0.38; g.save(); g.translate(r.x, r.y); g.rotate(ti); g.scale(1, 0.86); g.lineCap = 'butt'; const Q = 52, body = r.gl > 0.02 ? `rgb(${(214 - 104 * r.gl) | 0},${(196 + 34 * r.gl) | 0},${(156 - 36 * r.gl) | 0})` : '#d6c49c'; g.strokeStyle = ink; g.lineWidth = 21; g.beginPath(); g.arc(0, 0, Q, a0, a1); g.stroke(); g.strokeStyle = body; g.lineWidth = 15; g.beginPath(); g.arc(0, 0, Q, a0, a1); g.stroke(); g.strokeStyle = 'rgba(46,32,19,0.8)'; g.lineWidth = 1.7; for (let a = a0; a < a1; a += 0.075) { const s = Math.sin(a - 0.6), L = 2 + 9 * Math.max(0, s); if (s < 0.05) continue; g.beginPath(); g.moveTo(Math.cos(a) * (Q + 7), Math.sin(a) * (Q + 7)); g.lineTo(Math.cos(a + 0.05) * (Q + 7 - L), Math.sin(a + 0.05) * (Q + 7 - L)); g.stroke(); } g.strokeStyle = `rgba(255,248,226,${0.75 + 0.25 * r.gl})`; g.lineWidth = 3.4; const b0 = Math.max(a0, -2.6), b1 = Math.min(a1, -1.2); if (b1 > b0) { g.beginPath(); g.arc(0, 0, Q + 1, b0, b1); g.stroke(); } if (a0 <= 0.1 && a1 >= 0.3) { g.fillStyle = ink; g.beginPath(); g.arc(Q, 6, 4.6, 0, TAU); g.fill(); } g.restore(); };
    pos.forEach((r) => seg(r, 0, Math.PI)); pos.forEach((r) => seg(r, Math.PI, TAU));
    // jarum / lembing halus
    for (const s of st) { if (s.gap > 415) continue; const an = Math.atan2(0.72, 1), k = s.p * 34 - s.gap, tx = s.x - 30 + Math.cos(an) * k, ty = s.y - 22 + Math.sin(an) * k, bd = s.p * 0.05; g.save(); g.translate(tx, ty); g.rotate(an + bd); g.fillStyle = 'rgba(46,32,19,0.22)'; g.beginPath(); g.moveTo(14, 30); g.lineTo(-900, 14); g.lineTo(-900, 54); g.fill(); g.fillStyle = '#efe4c6'; g.strokeStyle = ink; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(-150, -17); g.lineTo(-1300, -20); g.lineTo(-1300, 20); g.lineTo(-150, 17); g.closePath(); g.fill(); g.stroke(); g.lineWidth = 1.8; for (let i = 0; i < 100; i++) { const x = -24 - i * 12, w = Math.min(17, -x * 0.113); g.beginPath(); g.moveTo(x, w); g.lineTo(x - 9, w - w * (0.75 + 0.3 * Math.sin(i * 2.1))); g.stroke(); } g.lineWidth = 2.4; g.beginPath(); g.moveTo(-10, -1); g.lineTo(-1300, -4); g.stroke(); g.restore();
      if (s.p > 0.4) { g.strokeStyle = `rgba(47,122,74,${s.p})`; g.lineWidth = 6; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = -2.9 + i * 0.62 + (i > 3 ? 0.55 : 0), r0 = 50 + 14 * s.p, r1 = r0 + 36; g.beginPath(); g.moveTo(tx + Math.cos(a) * r0, ty + Math.sin(a) * r0); g.lineTo(tx + Math.cos(a) * r1, ty + Math.sin(a) * r1); g.stroke(); } } }
    g.strokeStyle = 'rgba(46,32,19,0.75)'; g.lineWidth = 4; g.strokeRect(34, 34, W - 68, H - 68); g.lineWidth = 1.6; g.strokeRect(46, 46, W - 92, H - 92); const V = g.createRadialGradient(960, 540, 600, 960, 540, 1180); V.addColorStop(0, 'rgba(80,50,15,0)'); V.addColorStop(1, 'rgba(80,50,15,0.38)'); g.fillStyle = V; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#e9d9b4'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
