import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca tingkap malam dalam hujan: hospital kabur bercahaya di belakang (bokeh), titis air mengalir turun. Ruang teks kanan. */
const R = mulberry32(77), WINS = Array.from({length: 54}, (_, i) => ({x: 150 + (i % 9) * 92, y: 190 + Math.floor(i / 9) * 104, on: R() > 0.34, w: R(), p: R()}));
const BOK = Array.from({length: 46}, () => ({x: R() * W, y: 700 + R() * 330, r: 16 + R() * 46, c: Math.floor(R() * 4), p: R(), k: 1 + Math.floor(R() * 2), a: 0.12 + R() * 0.3}));
const DOTS = Array.from({length: 620}, () => ({x: R() * W, y: R() * H, r: 1.6 + R() ** 3 * 11}));
const RUN = Array.from({length: 26}, () => ({x: R() * W, p: R(), k: 1 + Math.floor(R() * 2), r: 9 + R() * 9, w: R()}));
const BC = ['255,176,84', '255,214,150', '98,190,255', '90,235,190'];
export const D416RainyWindowWard: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalCompositeOperation = 'source-over';
    const s = g.createLinearGradient(0, 0, 0, H); s.addColorStop(0, '#0a1630'); s.addColorStop(0.55, '#16294f'); s.addColorStop(1, '#0b1428'); g.fillStyle = s; g.fillRect(0, 0, W, H);
    // bangunan kabur: lapisan segi empat separa telus melebar
    for (let k = 7; k >= 0; k--) { g.fillStyle = 'rgba(46,72,118,.13)'; g.beginPath(); g.roundRect(80 - k * 6, 110 - k * 6, 920 + k * 12, 900, 30); g.fill(); g.fillStyle = 'rgba(38,60,102,.1)'; g.beginPath(); g.roundRect(980 - k * 6, 420 - k * 6, 480 + k * 12, 620, 30); g.fill(); }
    const soft = (x: number, y: number, r: number, c: string, a: number, hard = 0.45) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(hard, `rgba(${c},${a * 0.8})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
    for (const w of WINS) if (w.on) { const a = 0.55 + 0.12 * wave(t, 1, w.p), c = w.w > 0.8 ? '150,205,255' : w.w > 0.4 ? '255,196,110' : '255,222,160'; for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(${c},${a * 0.42})`; g.beginPath(); g.roundRect(w.x - k * 6, w.y - k * 6, 54 + k * 12, 62 + k * 12, 10 + k * 6); g.fill(); } }
    g.globalCompositeOperation = 'lighter';
    // palang hijau kabur
    for (let k = 0; k < 6; k++) { const a = 0.17 + 0.03 * wave(t, 2), e = k * 7; g.fillStyle = `rgba(60,240,170,${a})`; g.beginPath(); g.roundRect(1190 - 20 - e, 500 - 62 - e, 40 + e * 2, 124 + e * 2, 8 + e); g.fill(); g.beginPath(); g.roundRect(1190 - 62 - e, 500 - 20 - e, 124 + e * 2, 40 + e * 2, 8 + e); g.fill(); }
    soft(1190, 500, 330, '60,240,170', 0.16, 0.1);
    for (const b of BOK) { const x = (((b.x + wave(t, 1, b.p) * 60) % W) + W) % W, a = b.a * (0.8 + 0.2 * wave(t, b.k, b.p)); g.fillStyle = `rgba(${BC[b.c]},${a})`; g.beginPath(); g.arc(x, b.y, b.r, 0, TAU); g.fill(); g.strokeStyle = `rgba(${BC[b.c]},${a * 0.7})`; g.lineWidth = 2; g.stroke(); }
    g.globalCompositeOperation = 'source-over';
    // wap kaca
    const fog = g.createLinearGradient(0, 0, W, 0); fog.addColorStop(0, 'rgba(150,180,220,.06)'); fog.addColorStop(0.7, 'rgba(20,32,62,.5)'); fog.addColorStop(1, 'rgba(14,24,48,.72)'); g.fillStyle = fog; g.fillRect(0, 0, W, H);
    const drop = (x: number, y: number, r: number, st: number) => { if (r < 0.6) return; const warm = x < 1000 ? '255,200,120' : x < 1480 ? '110,240,190' : '140,180,230'; g.fillStyle = 'rgba(8,16,34,.55)'; g.beginPath(); g.ellipse(x, y, r, r * st, 0, 0, TAU); g.fill(); if (r > 3) { const q = g.createLinearGradient(0, y - r * st, 0, y + r * st); q.addColorStop(0, 'rgba(10,20,42,.7)'); q.addColorStop(0.55, `rgba(${warm},.22)`); q.addColorStop(1, `rgba(${warm},.8)`); g.fillStyle = q; g.beginPath(); g.ellipse(x, y, r * 0.88, r * st * 0.9, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(x - r * 0.32, y - r * st * 0.42, r * 0.2, r * 0.26, 0.5, 0, TAU); g.fill(); } else { g.fillStyle = `rgba(${warm},.6)`; g.beginPath(); g.arc(x, y + r * 0.25, r * 0.55, 0, TAU); g.fill(); } };
    const heads = RUN.map((q) => { const u = (q.p + t * q.k) % 1, e = u + 0.045 * Math.sin(u * TAU * 3) + 0.02 * Math.sin(u * TAU * 7), y = -90 + e * (H + 200), px = (yy: number) => q.x + Math.sin(yy / 90 + q.w * 9) * 9 + Math.sin(yy / 37 + q.w * 4) * 4; return {...q, y, px}; });
    for (const d of DOTS) { let m = 1; for (const h of heads) if (Math.abs(d.x - h.px(d.y)) < h.r + d.r + 2) { const b = h.y - d.y; if (b > -10) m = Math.min(m, Math.max(0, (b - 240) / 420)); } drop(d.x, d.y, d.r * m, 1.12); }
    for (const h of heads) { const len = 330; for (let k = 0; k < 24; k++) { const y0 = h.y - (k / 24) * len, y1 = h.y - ((k + 1) / 24) * len; g.strokeStyle = `rgba(${h.x < 1000 ? '255,214,150' : '150,200,240'},${0.2 * (1 - k / 24)})`; g.lineWidth = h.r * 1.25 * (1 - k / 34); g.beginPath(); g.moveTo(h.px(y0), y0); g.lineTo(h.px(y1), y1); g.stroke(); } for (let k = 1; k < 5; k++) drop(h.px(h.y - k * 62), h.y - k * 62 - h.w * 20, h.r * (0.42 - k * 0.07), 1.3); drop(h.px(h.y), h.y, h.r, 1.35); }
    // bingkai tingkap
    const fr = (x: number, y: number, w: number, h: number, v: boolean) => { const q = v ? g.createLinearGradient(x, 0, x + w, 0) : g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, '#0b1222'); q.addColorStop(0.5, '#27324c'); q.addColorStop(1, '#070c18'); g.fillStyle = q; g.fillRect(x, y, w, h); }; fr(0, 0, 34, H, true); fr(W - 34, 0, 34, H, true); fr(0, 0, W, 30, false); fr(0, H - 56, W, 56, false); fr(1486, 0, 28, H, true);
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
