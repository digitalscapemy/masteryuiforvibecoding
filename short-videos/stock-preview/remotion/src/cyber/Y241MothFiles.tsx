import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Etsa: rama-rama memakan lubang pada helaian dokumen lama; "bit rot" sebagai kerosakan perlahan. */
const INK = '#2e2219', R = mulberry32(241);
const blob = (seed: number, n = 14) => { const r = mulberry32(seed); return Array.from({length: n}, () => 0.75 + r() * 0.5); };
const HOLE = [[1130, 330, 62, 1], [1320, 420, 84, 2], [1050, 560, 48, 3], [1255, 640, 70, 4], [1420, 700, 46, 5], [1150, 780, 56, 6], [1400, 260, 40, 7]].map(([x, y, r, s]) => ({x, y, r, b: blob(s as number), p: R()}));
const hp = (h: typeof HOLE[0], k: number) => { const p = h.b.map((q, i) => { const a = (i / h.b.length) * TAU; return [h.x + Math.cos(a) * h.r * q * k, h.y + Math.sin(a) * h.r * q * k]; }); let d = `M${((p[0][0] + p[p.length - 1][0]) / 2).toFixed(1)} ${((p[0][1] + p[p.length - 1][1]) / 2).toFixed(1)}`; p.forEach((q, i) => { const m = p[(i + 1) % p.length]; d += `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${((q[0] + m[0]) / 2).toFixed(1)} ${((q[1] + m[1]) / 2).toFixed(1)}`; }); return d + 'Z'; };
const hat = (x: number, y: number, w: number, h: number, g: number, sl: number, seed: number) => { const r = mulberry32(seed); let d = ''; for (let i = 0; i < w / g; i++) { const xx = x + i * g + (r() - 0.5) * 3; d += `M${xx.toFixed(0)} ${(y + r() * 14).toFixed(0)}L${(xx + sl).toFixed(0)} ${(y + h - r() * 14).toFixed(0)}`; } return d; };
const ROWS = Array.from({length: 13}, (_, i) => ({y: 260 + i * 50, l: 180 + R() * 330, b: R() > 0.72}));
const wingV = Array.from({length: 7}, (_, i) => `M8 -8Q${40 + i * 9} ${-70 + i * 12} ${78 + i * 9} ${-104 + i * 25}`).join('');
const Moth: React.FC<{f: number; c: string}> = ({f, c}) => (
  <g>{[-1, 1].map((s) => <g key={s} transform={`scale(${s * f} 1)`}><path d="M6 -10C30 -92 110 -132 158 -112C166 -70 128 -12 70 6C96 22 104 60 74 84C44 80 14 40 6 14Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d={wingV} stroke={INK} strokeWidth={2.2} fill="none" opacity={0.75} /><path d="M70 6C50 10 26 8 10 4M74 84C60 60 34 26 12 12" stroke={INK} strokeWidth={2.4} fill="none" /><rect x={92} y={-78} width={24} height={24} transform="rotate(14 104 -66)" fill="#f3ead2" stroke={INK} strokeWidth={4} /><rect x={99} y={-71} width={10} height={10} transform="rotate(14 104 -66)" fill={INK} /><path d="M150 -104Q150 -70 112 -24" stroke={INK} strokeWidth={9} strokeDasharray="6 7" fill="none" opacity={0.7} /><circle cx={62} cy={48} r={9} fill="#f3ead2" stroke={INK} strokeWidth={3.5} /></g>)}
    <path d="M0 -26C15 -22 15 22 0 74C-15 22 -15 -22 0 -26Z" fill="#8a6a48" stroke={INK} strokeWidth={4} /><path d="M-9 4H9M-10 18H10M-8 32H8M-6 46H6" stroke={INK} strokeWidth={3} /><circle cy={-32} r={12} fill="#6b4d33" stroke={INK} strokeWidth={4} /><path d="M-5 -42C-14 -64 -32 -74 -46 -72M5 -42C14 -64 32 -74 46 -72" stroke={INK} strokeWidth={3.4} fill="none" /></g>
);
const M = [{h: 1, s: 1.05, a: -20, k: 6, c: '#c9b48c'}, {h: 3, s: 0.8, a: 40, k: 7, c: '#8fa7ad'}, {h: 0, s: 0.72, a: 150, k: 6, c: '#b9a27a'}, {h: 5, s: 0.62, a: -80, k: 8, c: '#a9b8b4'}];

export const Y241MothFiles: React.FC = () => {
  const t = useT();
  const hk = (h: typeof HOLE[0]) => { const u = (t + h.p) % 1; return u < 0.86 ? 0.35 + 0.65 * (u / 0.86) ** 0.8 : 1 - 0.65 * ((u - 0.86) / 0.14) ** 2 * (3 - 2 * ((u - 0.86) / 0.14)); };
  return (
    <AbsoluteFill style={{background: '#d8c8a4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.45" r="0.85"><stop offset="0" stopColor="#efe2c2" /><stop offset="0.6" stopColor="#d9c8a2" /><stop offset="1" stopColor="#a78f66" /></radialGradient>
          <linearGradient id="pg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fdf6e2" /><stop offset="1" stopColor="#ecdcb6" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={hat(0, 0, 900, 1080, 17, 0, 1) + hat(1560, 0, 380, 1080, 13, 0, 2)} stroke={INK} strokeWidth={2} opacity={0.16} />
        <path d={hat(990, 960, 620, 70, 9, 40, 3)} stroke={INK} strokeWidth={3} opacity={0.5} />
        {/* helaian belakang */}
        <g transform="rotate(7 1240 560)"><path d="M960 160H1540V960H960Z" fill="#cdb98e" stroke={INK} strokeWidth={5} /><path d={hat(1500, 170, 40, 780, 8, -6, 4)} stroke={INK} strokeWidth={2.4} opacity={0.6} /></g><g transform="rotate(-4 1240 560)"><path d="M950 150H1540V950H950Z" fill="#dfcea5" stroke={INK} strokeWidth={5} /></g>
        {/* helaian utama */}
        <path d="M940 140C1100 128 1380 150 1520 136L1560 180C1552 420 1566 700 1550 940C1360 956 1120 934 944 950C930 700 950 400 940 140Z" fill={INK} opacity={0.35} transform="translate(12 16)" /><path d="M940 140C1100 128 1380 150 1520 136L1560 180C1552 420 1566 700 1550 940C1360 956 1120 934 944 950C930 700 950 400 940 140Z" fill="url(#pg)" stroke={INK} strokeWidth={6} />
        <path d="M1520 136C1514 156 1520 172 1524 186L1560 180" fill="#d3be8f" stroke={INK} strokeWidth={5} /><path d={hat(1500, 200, 46, 730, 7, 3, 5) + hat(950, 900, 590, 40, 8, 10, 6)} stroke={INK} strokeWidth={2} opacity={0.5} />
        <rect x={990} y={186} width={210} height={26} fill={INK} opacity={0.8} />{ROWS.map((r, i) => <path key={i} d={`M990 ${r.y}H${990 + r.l}`} stroke={r.b ? '#3f6470' : INK} strokeWidth={r.b ? 11 : 6} opacity={0.72} strokeDasharray={i % 3 ? undefined : '120 14 60 14'} />)}
        {/* lubang dan bayangnya */}
        {HOLE.map((h, i) => { const k = hk(h); return <g key={i}><path d={hp(h, k * 1.13)} fill="#c9ad74" stroke="#7a5a34" strokeWidth={3} strokeDasharray="7 5" /><path d={hp(h, k)} fill="#54452f" stroke={INK} strokeWidth={5} /><path d={hp({...h, x: h.x + 7, y: h.y + 9}, k * 0.86)} fill="#b9a071" /><path d={`M${h.x - h.r * 0.5 * k} ${h.y + 8}h${h.r * k}M${h.x - h.r * 0.4 * k} ${h.y + 20}h${h.r * 0.8 * k}`} stroke={INK} strokeWidth={2.6} opacity={0.5} /></g>; })}
        {/* serbuk */}
        {Array.from({length: 40}, (_, i) => { const h = HOLE[i % 7], u = (t * 2 + i * 0.271) % 1, s = (6 + (i % 4) * 3) * Math.sin(Math.PI * u); return <rect key={i} x={-s / 2} y={-s / 2} width={s} height={s} transform={`translate(${h.x + ((i * 29) % 60) - 30 + 18 * wave(t, 2, i * 0.1)} ${h.y + 20 + u * 330}) rotate(${i * 30 + 270 * u})`} fill={i % 3 ? '#f7ecce' : '#3f6470'} stroke={INK} strokeWidth={2.4} />; })}
        {M.map((m, i) => { const h = HOLE[m.h], k = hk(h), a = TAU * (t * (i % 2 ? -1 : 1) + i * 0.27), x = h.x + Math.cos(a) * h.r * k * 1.15, y = h.y + Math.sin(a) * h.r * k * 1.15; return <g key={i} transform={`translate(${x} ${y}) rotate(${m.a + (a * 180) / Math.PI * 1 + 90}) scale(${m.s})`}><g opacity={0.35} transform="translate(14 18)"><path d="M0 -60L150 -110L70 80L0 30L-70 80L-150 -110Z" fill={INK} /></g><Moth f={0.62 + 0.38 * Math.abs(wave(t, m.k, i * 0.2))} c={m.c} /></g>; })}
        {/* rama-rama terbang di ruang kiri */}
        {[[640, 300, 0.55, 0], [420, 700, 0.42, 0.4]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 130 * wave(t, 1, p)} ${y + 60 * wave(t, 2, p)}) rotate(${40 + 26 * wave(t, 1, p + 0.25)}) scale(${s})`} opacity={0.9}><Moth f={0.25 + 0.75 * Math.abs(wave(t, 20, p))} c={i ? '#8fa7ad' : '#c9b48c'} /></g>)}
        <path d="M34 34H1886V1046H34Z" fill="none" stroke={INK} strokeWidth={4} opacity={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
