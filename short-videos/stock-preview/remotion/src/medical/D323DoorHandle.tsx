import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tombol pintu loyang: kuman ungu bercahaya; kain mikrofiber menyapu ulang-alik, kuman padam dan perlahan tumbuh semula. */
const r = mulberry32(323);
const HX = 860, HY = 560, HL = 640;
const G = Array.from({length: 64}, () => { const x = r() * HL; return {x: HX + x, y: HY - 40 + (r() - 0.5) * 78, s: 9 + r() * 15, a: r() * 360, k: Math.floor(r() * 3), p: r(), n: r()}; });
const PL = Array.from({length: 16}, () => ({x: 1470 + (r() - 0.5) * 170, y: 250 + r() * 640, s: 8 + r() * 12, a: r() * 360, k: Math.floor(r() * 3), p: r()}));
const DU = Array.from({length: 60}, () => [r() * W, r() * H, 1.5 + r() * 4, r()]);
const GRN = Array.from({length: 40}, (_, i) => ({x: i * 50, a: 6 + r() * 16, s: r() * 9, o: 0.12 + r() * 0.3}));
const COL = ['#c77dff', '#ff6bd6', '#7d9bff'];
const Bug: React.FC<{s: number; k: number; a: number}> = ({s, k, a}) => (<g transform={`rotate(${a})`}><circle r={s * 2.6} fill={`url(#h${k})`} />{k === 1 ? <rect x={-s * 1.3} y={-s * 0.6} width={s * 2.6} height={s * 1.2} rx={s * 0.6} fill={COL[1]} /> : <>{Array.from({length: 8}, (_, i) => <path key={i} d={`M0 0V${-s * 1.5}`} transform={`rotate(${i * 45})`} stroke={COL[k]} strokeWidth={s * 0.22} strokeLinecap="round" />)}<circle r={s} fill={COL[k]} /></>}<circle cx={-s * 0.3} cy={-s * 0.28} r={s * 0.28} fill="#fff" opacity={0.85} /></g>);

export const D323DoorHandle: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(TAU * t), cx = HX + 30 + u * (HL - 90); // kain
  // masa kain melalui x: kiri->kanan dalam 0..0.5, balik 0.5..1; kuman hilang selepas disapu, tumbuh sebelum sapuan berikut
  const germ = (x: number, n: number) => { const q = Math.max(0, Math.min(1, (x - HX - 30) / (HL - 90))), t1 = Math.acos(1 - 2 * q) / TAU, t2 = 1 - t1; const last = t >= t2 ? t2 : t >= t1 ? t1 : t2 - 1, next = t < t1 ? t1 : t < t2 ? t2 : t1 + 1, g = (t - last) / Math.max(0.001, next - last); return next - last < 0.12 ? 0 : Math.max(0, Math.min(1, (g - 0.35 - n * 0.3) / 0.3)); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="d"><stop offset="0" stopColor="#1a1030" /><stop offset="0.5" stopColor="#33204f" /><stop offset="1" stopColor="#1b1130" /></linearGradient>
        <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b4a1f" /><stop offset="0.18" stopColor="#ffe7a8" /><stop offset="0.4" stopColor="#d8a648" /><stop offset="0.75" stopColor="#7d5520" /><stop offset="1" stopColor="#c08a3c" /></linearGradient>
        <linearGradient id="bp"><stop offset="0" stopColor="#7d5520" /><stop offset="0.2" stopColor="#f3cf83" /><stop offset="0.6" stopColor="#c08d3f" /><stop offset="1" stopColor="#5f3f18" /></linearGradient>
        <linearGradient id="cl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9ff3e4" /><stop offset="0.5" stopColor="#3fbfb0" /><stop offset="1" stopColor="#1c7f7c" /></linearGradient>
        {COL.map((c, k) => <radialGradient key={k} id={`h${k}`}><stop offset="0" stopColor={c} stopOpacity="0.6" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
        <linearGradient id="ray" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cdb4ff" stopOpacity="0.5" /><stop offset="1" stopColor="#cdb4ff" stopOpacity="0" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#06030f" stopOpacity="0.75" /><stop offset="1" stopColor="#06030f" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#d)" />
      {GRN.map((g, i) => <path key={i} d={`M${g.x} -10C${g.x + g.a} ${300 + 60 * Math.sin(g.s)} ${g.x - g.a} 700 ${g.x + 6} 1090`} stroke={i % 2 ? '#0e0820' : '#6d4d94'} strokeWidth={4} fill="none" opacity={g.o} />)}
      {[[90, 80, 560, 400], [90, 560, 560, 440]].map(([x, y, w, h], i) => <g key={i} fill="none"><rect x={x} y={y} width={w} height={h} rx={8} stroke="#0c0719" strokeWidth={16} /><rect x={x + 12} y={y + 12} width={w - 24} height={h - 24} rx={6} stroke="#7a5aa3" strokeWidth={4} opacity={0.6} /></g>)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${-200 + i * 260} -20H${-40 + i * 260}L${1100 + i * 330} 1100H${720 + i * 330}Z`} fill="url(#ray)" opacity={0.35 + 0.18 * wave(t, 1, i * 0.33)} />)}
      <ellipse cx={1500} cy={620} rx={230} ry={520} fill="url(#sh)" />
      <rect x={1370} y={170} width={200} height={760} rx={36} fill="url(#bp)" /><rect x={1386} y={186} width={168} height={728} rx={26} fill="none" stroke="#ffe7a8" strokeWidth={4} opacity={0.7} />
      {[218, 882].map((y) => <g key={y} transform={`translate(1470 ${y})`}><circle r={15} fill="#7d5520" /><path d="M-10 -6L10 6" stroke="#ffe7a8" strokeWidth={5} /></g>)}
      <path d="M1470 745a24 24 0 1 1 0.1 0ZM1458 736h24l8 62h-40Z" fill="#170d2a" />
      {/* tombol */}
      <ellipse cx={HX + 330} cy={HY + 100} rx={420} ry={60} fill="url(#sh)" />
      <circle cx={1470} cy={HY - 36} r={96} fill="url(#br)" /><circle cx={1470} cy={HY - 36} r={74} fill="none" stroke="#5f3f18" strokeWidth={5} opacity={0.6} />
      <path d={`M${HX + 30} ${HY - 88}C${HX + 200} ${HY - 104} ${HX + 420} ${HY - 90} ${HX + HL} ${HY - 88}V${HY + 14}C${HX + 420} ${HY + 10} ${HX + 200} ${HY + 24} ${HX + 30} ${HY + 12}C${HX - 34} ${HY + 8} ${HX - 34} ${HY - 84} ${HX + 30} ${HY - 88}Z`} fill="url(#br)" /><path d={`M${HX + 40} ${HY - 68}C${HX + 200} ${HY - 82} ${HX + 420} ${HY - 70} ${HX + HL - 90} ${HY - 68}`} stroke="#fff8e0" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.85} />
      {PL.map((g, i) => <g key={i} transform={`translate(${g.x} ${g.y}) scale(${0.85 + 0.15 * wave(t, 2, g.p)})`}><Bug s={g.s} k={g.k} a={g.a + 20 * wave(t, 1, g.p)} /></g>)}
      {G.map((g, i) => { const v = germ(g.x, g.n); return v > 0.01 ? <g key={i} transform={`translate(${g.x} ${g.y}) scale(${v * (0.92 + 0.08 * wave(t, 4, g.p))})`}><Bug s={g.s} k={g.k} a={g.a + 24 * wave(t, 1, g.p)} /></g> : null; })}
      {/* kain mikrofiber membalut tombol */}
      <g transform={`translate(${cx} ${HY - 38}) rotate(${-9 * Math.sin(TAU * t)})`}>
        <path d="M-104 -72C-60 -96 60 -98 106 -70C128 20 120 150 150 286C96 250 70 312 22 268C-20 316 -60 258 -132 292C-98 160 -126 30 -104 -72Z" fill="#06030f" opacity={0.4} transform="translate(16 20)" /><path d="M-104 -72C-60 -96 60 -98 106 -70C128 20 120 150 150 286C96 250 70 312 22 268C-20 316 -60 258 -132 292C-98 160 -126 30 -104 -72Z" fill="url(#cl)" />
        {[-62, -18, 30, 74].map((x, i) => <path key={i} d={`M${x} -78C${x + 14} 30 ${x - 16} 130 ${x + (i - 1.5) * 12} 262`} stroke={i % 2 ? '#d5fff7' : '#125f60'} strokeWidth={i % 2 ? 6 : 10} fill="none" opacity={0.4} strokeLinecap="round" />)}<path d="M-120 262C-60 236 -20 288 24 244C70 284 96 226 142 258" stroke="#eafffb" strokeWidth={7} strokeDasharray="12 9" fill="none" opacity={0.75} />
      </g>
      {Array.from({length: 9}, (_, i) => { const q = (t * 4 + i / 9) % 1; return <path key={i} d="M0 -13L3 -3L13 0L3 3L0 13L-3 3L-13 0L-3 -3Z" transform={`translate(${cx - Math.sign(Math.sin(TAU * t)) * (130 + (i % 4) * 46)} ${HY - 110 + (i % 3) * 50}) scale(${1.5 * Math.sin(Math.PI * q) * Math.abs(Math.sin(TAU * t))})`} fill="#eafffb" />; })}
      {DU.map(([x, y, s, p], i) => <circle key={i} cx={x + 20 * wave(t, 1, p)} cy={y + 24 * wave(t, 1, p + 0.3)} r={s} fill="#dcc8ff" opacity={0.22 + 0.2 * wave(t, 2, p)} />)}
    </svg>
  );
};
