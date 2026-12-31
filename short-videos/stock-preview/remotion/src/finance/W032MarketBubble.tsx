import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buih sabun berisi carta bar mini mengembang dari kon peniup, pecah menjadi titisan, kemudian buih baharu lahir. */
const r = mulberry32(91), BX = 1300, POP = 0.72;
const DR = Array.from({length: 64}, () => ({a: r() * TAU, v: 0.5 + r() * 0.9, s: 4 + r() * 13, h: r() * 360}));
const SM = Array.from({length: 13}, () => ({x: r() * W, s: 18 + r() * 60, p: r(), k: 1 + Math.floor(r() * 2), h: r()}));
const GRS = Array.from({length: 150}, (_, i) => ({x: i * 13 - 10 + r() * 8, h: 40 + r() * 90, l: (r() - 0.5) * 30, c: ['#8ccfa0', '#a7dcb0', '#6fbd92'][i % 3]}));
export const W032MarketBubble: React.FC = () => {
  const t = useT(), v = (t + 0.45) % 1, g = v < POP ? v / POP : 0, e = 1 - (1 - g) ** 1.7, R = v < POP ? 26 + 330 * e : 0, wob = Math.min(1, g * 1.3), trem = g > 0.86 ? wave(t, 90) * 6 * (g - 0.86) / 0.14 : 0, p = v >= POP ? (v - POP) / (1 - POP) : -1;
  const born = p > 0.72 ? (p - 0.72) / 0.28 : 0, y = 800 - R * 0.98 - 20, RR = Math.max(R, born * 26), cy = R ? y : 800 - RR - 20 + 6;
  const rx = RR * (1 + 0.03 * wob * wave(t, 4)) + trem, ry = RR * (1 - 0.03 * wob * wave(t, 4)) - trem;
  const Film: React.FC<{k: number}> = ({k}) => <ellipse rx={rx * (0.985 - k * 0.07)} ry={ry * (0.985 - k * 0.07)} fill="none" stroke={`url(#w32f${k})`} strokeWidth={(16 - k * 3) * Math.min(1, RR / 120)} opacity={0.75 - k * 0.14} transform={`rotate(${(k % 2 ? -1 : 1) * t * 360 + k * 50})`} />;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#cfe6fb 0%, #e9dcf7 45%, #fde4e6 78%)'}}>
      <svg width={W} height={H}>
        <defs>
          {[['#ff9ad5', '#8fe3ff', '#ffe58f'], ['#9affd8', '#c79bff', '#ffc09a'], ['#8fc6ff', '#ffb0e0', '#b6ffc4']].map((c, i) => <linearGradient key={i} id={'w32f' + i} x1="0" y1="0" x2="1" y2="1">{c.map((q, k) => <stop key={k} offset={k / 2} stopColor={q} />)}</linearGradient>)}
          <radialGradient id="w32b"><stop offset=".55" stopColor="#fff" stopOpacity=".05" /><stop offset=".82" stopColor="#e7c9ff" stopOpacity=".22" /><stop offset=".96" stopColor="#9fe6ff" stopOpacity=".5" /><stop offset="1" stopColor="#ff9ad5" stopOpacity=".65" /></radialGradient>
          <linearGradient id="w32g" x1="0" x2="1"><stop offset="0" stopColor="#49c78f" /><stop offset="1" stopColor="#249468" /></linearGradient>
          <radialGradient id="w32s"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="w32c" x1="0" x2="1"><stop offset="0" stopColor="#ffb36b" /><stop offset=".5" stopColor="#ff8a4a" /><stop offset="1" stopColor="#d9622a" /></linearGradient>
        </defs>
        <circle cx={360} cy={260} r={420} fill="url(#w32s)" />
        <path d="M0 830Q420 700 900 800T1920 760V1080H0Z" fill="#c9e8cf" /><path d="M0 910Q600 800 1200 890T1920 860V1080H0Z" fill="#a9d9b4" />
        {SM.map((s, i) => { const u = (t * s.k + s.p) % 1, x = s.x + 50 * wave(t, 1, s.p); return <g key={i} transform={`translate(${x} ${1140 - u * 1260}) scale(${Math.min(1, u * 8)})`}><circle r={s.s} fill="url(#w32b)" /><path d={`M${-s.s * 0.62} ${-s.s * 0.3}A${s.s * 0.7} ${s.s * 0.7} 0 0 1 ${-s.s * 0.15} ${-s.s * 0.67}`} stroke="#fff" strokeWidth={s.s * 0.12} strokeLinecap="round" fill="none" /></g>; })}
        {RR > 0 && <g transform={`translate(${BX + 5 * wave(t, 3) * wob} ${cy})`}>
          <ellipse rx={rx} ry={ry} fill="#fff" opacity={0.2} />
          {R > 40 && [0.32, 0.46, 0.6, 0.78, 0.98].map((h, i) => { const w = R * 0.17, bh = R * 0.95 * h * (0.92 + 0.08 * wave(t, 5, i * 0.2)), x = (i - 2) * R * 0.245 - w / 2; return <g key={i}><rect x={x} y={R * 0.5 - bh} width={w} height={bh} rx={R * 0.02} fill="url(#w32g)" /><rect x={x + w * 0.12} y={R * 0.5 - bh + w * 0.12} width={w * 0.18} height={Math.max(0, bh - w * 0.24)} rx={R * 0.01} fill="#fff" opacity={0.4} /></g>; })}
          {R > 40 && <path d={`M${-R * 0.62} ${R * 0.1}L${-R * 0.25} ${-R * 0.1}L0 ${-R * 0.04}L${R * 0.42} ${-R * 0.62}M${R * 0.2} ${-R * 0.58}L${R * 0.44} ${-R * 0.64}L${R * 0.44} ${-R * 0.38}`} fill="none" stroke="#ff7aa8" strokeWidth={R * 0.035} strokeLinecap="round" strokeLinejoin="round" />}
          <ellipse rx={rx} ry={ry} fill="url(#w32b)" />{[0, 1, 2].map((k) => <Film key={k} k={k} />)}
          <path d={`M${-rx * 0.74} ${-ry * 0.28}A${rx * 0.8} ${ry * 0.8} 0 0 1 ${-rx * 0.22} ${-ry * 0.76}`} stroke="#fff" strokeWidth={RR * 0.075} strokeLinecap="round" fill="none" opacity={0.9} /><ellipse cx={rx * 0.58} cy={ry * 0.55} rx={RR * 0.09} ry={RR * 0.045} fill="#fff" opacity={0.7} transform={`rotate(-42 ${rx * 0.58} ${ry * 0.55})`} />
        </g>}
        {p >= 0 && p < 0.75 && <g>{DR.map((d, i) => { const q = p / 0.75, D = 340 + d.v * 300 * (1 - (1 - q) ** 2.4); return <circle key={i} cx={BX + Math.cos(d.a) * D} cy={450 + Math.sin(d.a) * D + 380 * q * q} r={d.s * (1 - q)} fill={`hsl(${d.h} 90% 82%)`} stroke="#fff" strokeWidth={2} />; })}{[0, 1].map((k) => <circle key={k} cx={BX} cy={450} r={350 + p * (300 + k * 140)} fill="none" stroke={k ? '#fff' : '#ffc1e6'} strokeWidth={12 * Math.max(0, 1 - p * 3)} strokeDasharray="60 34" opacity={Math.max(0, 1 - p * 3)} />)}
          {[0.32, 0.46, 0.6, 0.78, 0.98].map((h, i) => { const q = p / 0.75, bh = 356 * 0.95 * h; return <g key={i} transform={`translate(${BX + (i - 2) * 87 * (1 + q * 1.6)} ${450 + 178 - bh / 2 + 900 * q * q}) rotate(${(i - 2) * 80 * q + 30 * q})`}><rect x={-30} y={-bh / 2} width={60} height={bh} rx={7} fill={q > 0.05 ? '#e5534b' : 'url(#w32g)'} /></g>; })}</g>}
        <g transform={`translate(${BX} 800)`}><path d="M-46 -14L-16 250H16L46 -14Z" fill="url(#w32c)" /><ellipse cy={-14} rx={46} ry={12} fill="#a5481c" /><ellipse cy={-15} rx={38} ry={8} fill="#ffe3f4" opacity={0.8} />{[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 8} ${40 + i * 60}q${40 - i * 8} 14 ${80 - i * 16} 0`} stroke="#ffd1a3" strokeWidth={7} fill="none" opacity={0.7} />)}</g>
        {GRS.map((b, i) => { const s = b.l + 14 * wave(t, 2, -b.x / 900); return <path key={i} d={`M${b.x - 6} 1085Q${b.x + s * 0.3} ${1085 - b.h * 0.6} ${b.x + s} ${1085 - b.h}Q${b.x + s * 0.4 + 5} ${1085 - b.h * 0.5} ${b.x + 7} 1085Z`} fill={b.c} />; })}
      </svg>
    </AbsoluteFill>
  );
};
