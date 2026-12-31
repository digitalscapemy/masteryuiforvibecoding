import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph tiga dakwat: turbin angin di rabung ladang kanola, titik halftone, salah daftar dakwat yang sengaja. */
const Y = '#ffd400', B = '#2b4bd8', PK = '#ff5c8a', PAP = '#f7f1e3';
const r0 = mulberry32(376);
const hf = (f: (x: number, y: number) => number, x0: number, y0: number, x1: number, y1: number, g: number, off: number) => { let d = ''; for (let j = 0; j * g * 0.5 < y1 - y0; j++) for (let i = 0; i * g < x1 - x0; i++) { const x = x0 + i * g + (j % 2) * g * 0.5 + off, y = y0 + j * g * 0.5, r = Math.min(0.62, f(x, y)) * g * 0.62; if (r > 0.6) d += `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(r * 2).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-r * 2).toFixed(1)} 0`; } return d; };
const SKY = hf((x, y) => 0.06 + 0.62 * (y / 640) ** 1.3 * (0.72 + 0.28 * Math.sin(x / 420)), 0, 0, W, 870, 17, 0);
const SKYB = hf((x, y) => 0.34 * (1 - y / 520) ** 1.4 + 0.04 * Math.sin(x / 200), 0, 0, W, 460, 17, 6);
const ridge = (x: number) => 720 - 90 * Math.sin(x / 520 + 0.9) - 34 * Math.sin(x / 210);
const ridge2 = (x: number) => 830 - 50 * Math.sin(x / 420 + 2.6);
const pth = (f: (x: number) => number) => 'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${f(i * 40).toFixed(1)}`).join('L') + `L${W} ${H}L0 ${H}Z`;
const HILLB = hf((x, y) => { const d = y - ridge(x); return d < 4 ? 0 : 0.5 * Math.exp(-d / 90) + 0.12; }, 0, 560, W, 900, 15, 0);
const CAN = Array.from({length: 520}, () => { const x = r0() * W, u = r0(), y = ridge2(x) + 26 + u * u * 260; return {x, y, s: 0.35 + (y - 780) / 260, p: r0() * 0.1}; }).sort((a, b) => a.y - b.y);
const ROWS = Array.from({length: 15}, (_, i) => { const a = (i - 7) * 270; return `M${1000 + a * 0.24} ${ridge2(1000 + a * 0.24) + 8}Q${960 + a * 0.6} 900 ${960 + a * 1.35} 1090`; }).join('');
const TB = [{x: 420, h: 330, s: 0.6, n: 3, p: 10}, {x: 1210, h: 540, s: 1.15, n: 2, p: 40}, {x: 1660, h: 400, s: 0.78, n: 3, p: 75}];

const Turbine: React.FC<{x: number; h: number; s: number; rot: number; c: string; full?: boolean}> = ({x, h, s, rot, c, full}) => {
  const y = ridge(x) + 14;
  return <g><path d={`M${x - 13 * s} ${y}L${x - 6 * s} ${y - h}H${x + 6 * s}L${x + 13 * s} ${y}Z`} fill={c} opacity={full ? 1 : 0.9} /><path d={`M${x - 14 * s} ${y - h - 10 * s}H${x + 34 * s}V${y - h + 9 * s}H${x - 14 * s}Z`} fill={c} />
    <g transform={`translate(${x} ${y - h}) rotate(${rot}) scale(${s})`}>{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M-7 -6C-24 -50 -17 -120 -3 -268C-1 -276 3 -276 4 -268C9 -140 11 -60 8 -6Z" fill={c} />)}<circle r={17} fill={c} /></g></g>;
};

export const F376TurbineRidge: React.FC = () => {
  const t = useT();
  const M: React.CSSProperties = {mixBlendMode: 'multiply'};
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: PAP}}>
      <rect width={W} height={H} fill={PAP} />
      <path d={SKY} fill={PK} style={M} /><path d={SKYB} fill={B} opacity={0.8} style={M} />
      {/* awan: kertas kosong */}
      {[[260, 210, 1], [860, 130, 0.72], [1500, 250, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 40} ${y}) scale(${s})`}><path d="M-210 40C-250 0 -190 -50 -140 -30C-120 -100 -20 -104 4 -46C50 -90 140 -66 142 -8C210 -20 230 40 180 44Z" fill={PAP} /><path d="M-210 40C-250 0 -190 -50 -140 -30C-120 -100 -20 -104 4 -46C50 -90 140 -66 142 -8C210 -20 230 40 180 44Z" fill="none" stroke={B} strokeWidth={5} transform="translate(7 5)" style={M} /></g>)}
      <path d={pth(ridge)} fill={PAP} /><path d={pth(ridge)} fill="#7fd0c4" opacity={0.75} style={M} /><path d={HILLB} fill={B} style={M} opacity={0.75} transform="translate(4 3)" />
      {TB.map((b, i) => { const a = b.p + t * 120 * b.n * 2; return <g key={i}><Turbine {...b} rot={a} c={PAP} full /><g style={M} transform="translate(8 5)" opacity={0.75}><Turbine {...b} rot={a} c={PK} /></g><g style={M}><g transform={`translate(0 0)`}><Turbine {...b} rot={a} c={B} /></g></g></g>; })}
      <path d={pth(ridge2)} fill={PAP} /><path d={pth(ridge2)} fill={Y} style={M} /><path d={ROWS} stroke={PK} strokeWidth={9} fill="none" opacity={0.55} style={M} transform="translate(5 2)" /><path d={ROWS} stroke={B} strokeWidth={5} fill="none" opacity={0.5} style={M} />
      {CAN.map((c, i) => { const s = wave(t, 2, -c.x / 1500 + c.p) * 7; return <g key={i} transform={`translate(${c.x} ${c.y}) scale(${c.s}) rotate(${s})`}><path d="M0 0L0 -46M0 -16L-14 -28M0 -22L13 -34" stroke={B} strokeWidth={4} fill="none" /><path d="M-9 -48a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M-22 -32a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M6 -38a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M-7 -64a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" fill={i % 3 ? Y : PK} stroke={i % 3 ? PK : 'none'} strokeWidth={2.4} transform="translate(2 1)" /></g>; })}
      {Array.from({length: 7}, (_, i) => { const u = (t + i / 7) % 1, x = -120 + u * (W + 240), y = 420 + ((i * 97) % 170) + wave(t, 2, i * 0.2) * 14; return <path key={i} d={`M${x} ${y}q20 -${14 + wave(t, 20, i * 0.3) * 13} 40 0q20 -${14 + wave(t, 20, i * 0.3) * 13} 40 0`} stroke={B} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
    </svg>
  );
};
void TAU;
