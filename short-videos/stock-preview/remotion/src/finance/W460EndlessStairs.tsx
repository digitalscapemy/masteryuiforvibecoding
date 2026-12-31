import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tangga mustahil gaya ukiran: syiling turun tangga mengelilingi menara segi empat tanpa henti. */
const INK = '#3b2a1c';
// Laluan segi empat dalam unjuran: 4 sisi dengan bilangan anak tangga berbeza; setiap langkah "turun" tetapi gelung bertutup.
const DN = 14; // turun setiap anak tangga pada skrin
const SIDES: {n: number; dx: number; dy: number}[] = [{n: 7, dx: 62, dy: 26}, {n: 5, dx: -62, dy: 26}, {n: 7, dx: -62, dy: -54}, {n: 5, dx: 62, dy: -54}];
// jumlah: x = 7*62-5*62-7*62+5*62 = 0; y = 7*26+5*26-7*54-5*54 -> dibetulkan dengan faktor supaya bertutup
const NT = SIDES.reduce((s, q) => s + q.n, 0);
const FIX = -SIDES.reduce((s, q) => s + q.n * q.dy, 0) / NT;
const ST = (() => { const o: {x: number; y: number; s: number}[] = []; let x = 960, y = 330; SIDES.forEach((q, s) => { for (let i = 0; i < q.n; i++) { o.push({x, y, s}); x += q.dx; y += q.dy + FIX; } }); return o; })();
const HX = 62, HY = 27; // separuh jubin
const top = (x: number, y: number) => `M${x} ${y - HY}L${x + HX} ${y}L${x} ${y + HY}L${x - HX} ${y}Z`;
const hat = (x0: number, y0: number, x1: number, y1: number, h: number, n: number) => Array.from({length: n}, (_, i) => { const u = (i + 0.5) / n; return `M${(x0 + (x1 - x0) * u).toFixed(1)} ${(y0 + (y1 - y0) * u).toFixed(1)}v${h}`; }).join('');
export const W460EndlessStairs: React.FC = () => {
  const t = useT(), NC = 6, r = mulberry32(6);
  const ord = ST.map((s, i) => ({...s, i})).sort((a, b) => a.y - b.y), base = 900;
  const coins = Array.from({length: NC}, (_, k) => { const s = ((t * 4 + (k * NT) / NC) % NT), i = Math.floor(s), f = s - i, a = ST[i], b = ST[(i + 1) % NT], e = Math.min(1, f / 0.62), q = e * e * (3 - 2 * e); return {k, x: a.x + (b.x - a.x) * q, y: a.y + (b.y - a.y) * q, z: 30 + Math.abs(Math.sin(Math.PI * e)) * 40, near: q > 0.5 ? (i + 1) % NT : i, rot: s * 90}; });
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="p" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#f8edd3" /><stop offset="1" stopColor="#d3b98c" /></radialGradient><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8b98a" /><stop offset="1" stopColor="#a8814f" /></linearGradient><linearGradient id="q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0dcb4" /><stop offset="1" stopColor="#cfab75" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#p)" />{Array.from({length: 64}, (_, i) => <path key={i} d={`M0 ${i * 17 + 4}Q${400 + r() * 1000} ${i * 17 + r() * 8} 1920 ${i * 17 + 4}`} stroke={INK} strokeWidth={0.9} opacity={0.13} fill="none" />)}
      {[[250, 200, 1.1], [1640, 160, 1.2], [1720, 520, 0.8], [180, 620, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.27) * 24} ${y}) scale(${s})`} stroke={INK} strokeWidth={3} fill="#f8edd3"><path d="M-150 30C-190 24 -180 -20 -138 -14C-128 -62 -60 -72 -42 -32C-14 -64 50 -52 52 -10C96 -32 142 -4 128 30Z" /><path d="M-130 22h70M-110 12h60M-60 2h40M0 22h90M20 12h70M60 2h50" strokeWidth={2} fill="none" opacity={0.7} /></g>)}
      {/* menara: dinding luar di bawah tangga */}
      {ord.map((s) => { const h = base - s.y - HY * 0, L = `M${s.x - HX} ${s.y}V${s.y + h}L${s.x} ${s.y + h + HY}V${s.y + HY}Z`, Rr = `M${s.x + HX} ${s.y}V${s.y + h}L${s.x} ${s.y + h + HY}V${s.y + HY}Z`; return <g key={s.i}><path d={L} fill="url(#q)" stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d={Rr} fill="url(#l)" stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d={hat(s.x, s.y + HY, s.x + HX, s.y, 200, 8)} stroke={INK} strokeWidth={1.7} opacity={0.55} /><path d={hat(s.x - HX, s.y, s.x, s.y + HY, 26, 9)} stroke={INK} strokeWidth={1.5} opacity={0.5} />
        <path d={Array.from({length: 7}, (_, k) => `M${s.x - HX} ${s.y + 60 + k * 54}L${s.x} ${s.y + 60 + k * 54 + HY}L${s.x + HX} ${s.y + 60 + k * 54}`).join('')} stroke={INK} strokeWidth={1.6} fill="none" opacity={0.42} />
        <path d={top(s.x, s.y)} fill="#fbf1d9" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" /><path d={`M${s.x - HX * 0.5} ${s.y + HY * 0.5 - 6}L${s.x} ${s.y + HY - 7}L${s.x + HX * 0.5} ${s.y + HY * 0.5 - 6}`} stroke={INK} strokeWidth={1.5} fill="none" opacity={0.5} />
        {coins.filter((c) => c.near === s.i).map((c) => <g key={c.k}><ellipse cx={c.x + 5} cy={c.y + 4} rx={26} ry={10} fill={INK} opacity={0.4} /><g transform={`translate(${c.x} ${c.y - c.z})`}><ellipse rx={29} ry={29} cx={6} fill="#8a5a1a" stroke={INK} strokeWidth={4} /><circle r={29} fill="#eebb48" stroke={INK} strokeWidth={4} /><circle r={20} fill="none" stroke={INK} strokeWidth={2.4} /><g transform={`rotate(${c.rot})`}><path d="M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4Z" fill={INK} /></g><path d="M-22 -9A24 24 0 0 1 -6 -23" stroke="#fff3c8" strokeWidth={4} fill="none" strokeLinecap="round" /></g></g>)}</g>; })}
      <path d="M0 960C300 930 560 950 700 966C860 985 1080 985 1240 962C1440 934 1700 940 1920 956V1080H0Z" fill="#d9bd8b" stroke={INK} strokeWidth={4} /><path d={Array.from({length: 90}, (_, i) => `M${(i * 211) % 1920} ${985 + ((i * 37) % 90)}h${40 + (i % 5) * 16}`).join('')} stroke={INK} strokeWidth={2} opacity={0.4} />
      <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={INK} strokeWidth={5} opacity={0.8} /><rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke={INK} strokeWidth={2} opacity={0.8} />
    </svg></AbsoluteFill>
  );
};
void DN;
