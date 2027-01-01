import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, seq, Sv} from './P0601StartCorral';

const r = mulberry32(661), RW = seq(6, (k) => seq(20 - k * 2, (i) => ({x: (i + r() * 0.8) / (19 - k * 2), s: 0.7 + r() * 0.7, p: r(), y: r()}))), BB = seq(36, () => ({x: r(), p: r(), s: 14 + r() * 52, k: 1 + Math.floor(r() * 2), q: r()}));
/** Lorong buih fun run: buih mengembang, gelembung naik. */
export const P0712FoamRun: React.FC = () => {
  const t = useT();
  return (
    <Sv>
      <defs>
        <G id="s" s={[[0, '#6fc6ff'], [0.55, '#d9f3ff'], [1, '#ffe3f2']]} /><radialGradient id="f" cx={0.38} cy={0.3} r={0.8}><stop offset={0} stopColor="#ffffff" /><stop offset={0.55} stopColor="#f4f8ff" /><stop offset={0.85} stopColor="#cfdcff" /><stop offset={1} stopColor="#ffc9e6" /></radialGradient><radialGradient id="f2" cx={0.38} cy={0.3} r={0.8}><stop offset={0} stopColor="#ffffff" /><stop offset={0.6} stopColor="#ffeaf6" /><stop offset={1} stopColor="#c6b9ff" /></radialGradient>
        <radialGradient id="b" cx={0.5} cy={0.5} r={0.5}><stop offset={0.6} stopColor="#fff" stopOpacity={0.05} /><stop offset={0.86} stopColor="#ff9ad6" stopOpacity={0.35} /><stop offset={0.95} stopColor="#8fe6ff" stopOpacity={0.6} /><stop offset={1} stopColor="#fff" stopOpacity={0.9} /></radialGradient><G id="ar" a={[0, 0, 1, 1]} s={[[0, '#ff9ad0'], [0.5, '#ff5fae'], [1, '#b83fa6']]} /><G id="rd" s={[[0, '#9fe3d0'], [1, '#5fc9b6']]} />
      </defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={1500} cy={220} r={96} fill="#fff6cf" /><circle cx={1500} cy={220} r={160 + 10 * wave(t, 1)} fill="#fff6cf" opacity={0.35} />
      <path d="M-20 640C400 560 800 600 960 620S1600 560 1940 630V760H-20Z" fill="#8fdcae" />
      <path d="M880 640H1040L1700 1100H220Z" fill="url(#rd)" />{seq(6, (i) => { const u = fr(i / 6 + t * 2), q = u * u; return <path key={i} d={`M${960 - lerp(5, 40, q)} ${640 + q * 460}h${lerp(10, 80, q)}l${lerp(3, 24, q)} ${lerp(4, 60, q)}h${-lerp(16, 128, q)}Z`} fill="#fff" opacity={0.75} />; })}
      {/* gerbang kembung */}
      <path d="M560 760V430C560 200 1360 200 1360 430V760" stroke="#8f2f86" strokeWidth={104} fill="none" opacity={0.25} transform="translate(12 14)" strokeLinecap="round" /><path d="M560 760V430C560 200 1360 200 1360 430V760" stroke="url(#ar)" strokeWidth={100 + 3 * wave(t, 2)} fill="none" strokeLinecap="round" /><path d="M540 740V430C540 180 1340 180 1346 410" stroke="#ffd3ea" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.8} />
      {seq(9, (i) => { const a = Math.PI + ((i + 0.5) / 9) * Math.PI, x = 960 + Math.cos(a) * 394, y = 436 + Math.sin(a) * 180; return <circle key={i} cx={x} cy={y} r={19 + 4 * wave(t, 3, -i / 9)} fill={i % 2 ? '#fff' : '#ffe27a'} />; })}
      {/* meriam buih kiri kanan + semburan */}
      {[-1, 1].map((d) => <g key={d} transform={`translate(${960 + d * 690} 770) scale(${d} 1)`}><path d="M-20 90L30 0H110L150 90Z" fill="#5f6fd6" /><g transform={`rotate(${-16 + 5 * wave(t, 2, d * 0.2)})`}><rect x={-150} y={-52} width={220} height={96} rx={34} fill="#7f92ff" /><rect x={-164} y={-60} width={46} height={112} rx={14} fill="#ffe27a" /><path d="M-130 -34H40" stroke="#c9d2ff" strokeWidth={13} strokeLinecap="round" opacity={0.8} /></g>{seq(16, (i) => { const u = fr(t * 3 + i / 16), x = -150 - 480 * u, y = 46 - 210 * 4 * u * (1 - u) * 0.9 + 150 * u * u - 30, s = 26 + 72 * u; return <circle key={i} cx={x} cy={y + 24 * Math.sin(i * 2.4)} r={s * Math.min(1, 6 * (1 - u))} fill={i % 2 ? 'url(#f)' : 'url(#f2)'} opacity={0.95} />; })}</g>)}
      {/* buih berlapis dari belakang ke depan, terbelah untuk laluan */}
      {RW.map((row, k) => { const y = 720 + k * 74, gap = 130 + k * 78; return <g key={k}>{row.map((b, i) => { const X = b.x * 2100 - 90, d = X - 960, x = 960 + Math.sign(d || 1) * (gap + Math.abs(d) * (1 - gap / 1050)), s = (46 + k * 22) * b.s * (1 + 0.1 * wave(t, 2, b.p)); return <circle key={i} cx={x + 7 * wave(t, 1, b.p)} cy={y + b.y * 40 + 9 * wave(t, 2, b.p + 0.3)} r={s} fill={(i + k) % 3 ? 'url(#f)' : 'url(#f2)'} />; })}</g>; })}
      {BB.map((b, i) => { const u = fr(b.p + t * b.k), x = b.x * W + 60 * Math.sin(TAU * (u * 2 + b.q)), y = 1120 - u * 1240, s = b.s * (0.5 + 0.5 * Math.min(1, u * 5)); return <g key={i}><circle cx={x} cy={y} r={s} fill="url(#b)" /><path d={`M${x - s * 0.6} ${y - s * 0.25}A${s * 0.66} ${s * 0.66} 0 0 1 ${x - s * 0.1} ${y - s * 0.64}`} stroke="#fff" strokeWidth={s * 0.12} strokeLinecap="round" fill="none" opacity={0.9} /></g>; })}
    </Sv>
  );
};
