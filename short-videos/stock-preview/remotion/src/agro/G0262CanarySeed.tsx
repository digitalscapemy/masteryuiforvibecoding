import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0262CanarySeed: React.FC = () => {
  const t = useT(), X = [330, 720, 1080], Y0 = [520, 400, 560], seg = t * 4, s = Math.floor(seg) % 4, f = fr(seg), ord = [0, 1, 2, 1, 0], a = ord[s], b = ord[s + 1], h = ss(0.66, 0.98, f), fly = h > 0 && h < 1, pk = f < 0.62 ? Math.abs(Math.sin(f / 0.62 * Math.PI * 3)) ** 3 : 0, dir = f < 0.66 ? (s === 0 || s === 1 ? 1 : -1) : b > a ? 1 : -1;
  const dip = (i: number) => (i === a ? 1 - ss(0.66, 0.72, f) : 0) * (16 + pk * 6) + (i === b ? ss(0.93, 1, f) * 16 : 0) + wave(t, 2, i * 0.3) * 5 * 0;
  const bx = lerp(X[a], X[b], h), by = lerp(Y0[a] + dip(a), Y0[b] + dip(b), h) - Math.sin(h * Math.PI) * 150, w = fly ? Math.sin(f * 80) : 0;
  const St = ({x, y, sw, c, s2}: {x: number; y: number; sw: number; c: number; s2: number}) => <g><path d={`M${x + sw * 0.2} 1100C${x - 16} ${y + 400} ${x + 10} ${y + 220} ${x + sw} ${y + 60}`} stroke="#5aa05a" strokeWidth={13 * s2} fill="none" /><path d={leaf(330 * s2, 24 * s2)} transform={`translate(${x - 6} ${y + 430}) rotate(-34)`} fill="#6fb868" /><path d={leaf(290 * s2, 22 * s2)} transform={`translate(${x} ${y + 350}) rotate(40)`} fill="#4f9a58" /><g transform={`translate(${x + sw} ${y + 60}) rotate(${sw * 0.25}) scale(${s2})`}>{R(7).map((j) => R(5).map((i) => { const w2 = [26, 40, 46, 46, 40, 30, 16][j]; return <path key={`${i}${j}`} d="M0 14C-15 6 -13 -16 0 -30C13 -16 15 6 0 14Z" transform={`translate(${(i - 2) / 2 * w2} ${-10 - j * 21}) rotate(${(i - 2) * 9})`} fill={(i + j + c) % 2 ? '#f6ebc0' : '#e2d08c'} stroke="#8fae5c" strokeWidth={3} />; }))}</g></g>;
  return (
    <Svg>
      <defs><Lg id="s" c={['#9fdcf2', '#e3f6ee']} /></defs><rect width={W} height={H} fill="url(#s)" />
      {R(3).map((i) => <g key={i} transform={`translate(${fr(i / 3 + t) * 2500 - 300} ${140 + i * 110})`}><path d="M-120 30C-150 0 -100 -30 -70 -16C-50 -60 20 -60 40 -24C80 -46 130 -14 110 20C106 40 -100 44 -120 30Z" fill="#fff" opacity={0.85} /></g>)}
      <path d="M0 820C400 740 700 800 1100 770S1700 740 1920 800V1080H0Z" fill="#b6dd8c" /><path d="M0 920C500 860 1100 930 1920 890V1080H0Z" fill="#93cb76" />
      <g opacity={0.55}>{R(12).map((i) => <St key={i} x={60 + i * 165} y={690 + (i % 3) * 46} sw={wave(t, 1, i * 0.1) * 14} c={i} s2={0.6} />)}</g>
      {X.map((x, i) => <St key={i} x={x} y={Y0[i] + dip(i)} sw={dip(i) * 0.4} c={i} s2={1.25} />)}
      <g transform={`translate(${bx} ${by - 96}) scale(${dir * 1.15} 1.15) rotate(${pk * 38 + (fly ? -12 : 0)})`}>
        <path d="M-60 10L-170 40L-160 62L-50 40Z" fill="#e0a620" /><path d="M-60 16L-158 62L-140 76L-44 44Z" fill="#f2bc2e" />
        {fly ? null : <path d="M-6 52v28m-12 0h30M14 50v28m-12 0h30" stroke="#d97b4a" strokeWidth={7} strokeLinecap="round" fill="none" />}
        <path d="M-74 16C-70 -50 0 -50 20 -56C30 -96 92 -98 98 -52C104 -6 70 58 10 60C-36 62 -74 46 -74 16Z" fill="#ffd93b" /><path d="M10 60C60 50 96 0 92 -36C80 10 40 40 -20 48C-10 58 0 60 10 60Z" fill="#fff1a0" />
        <path d="M94 -60L128 -48L94 -36Z" fill="#f08a4a" /><circle cx={68} cy={-58} r={8} fill="#2b2b33" /><circle cx={71} cy={-61} r={2.8} fill="#fff" /><circle cx={58} cy={-36} r={9} fill="#ffb26b" opacity={0.8} />
        <path d="M20 -16C-10 -30 -60 -14 -92 24C-50 34 0 30 20 -16Z" fill="#e0a620" transform={`rotate(${fly ? -50 + w * 50 : 0} 14 -14)`} />
      </g>
      {R(5).map((i) => { const q = (f - 0.05 - i * 0.05) / 0.45; return q > 0 && q < 1 && f < 0.66 ? <path key={i} d="M0 10C-8 4 -8 -8 0 -14C8 -8 8 4 0 10Z" transform={`translate(${X[a] + dir * (70 + i * 16) + q * 20 * (i - 2)} ${Y0[a] - 40 + q * q * 420}) rotate(${q * 300})`} fill="#e2d08c" opacity={1 - q * q} /> : null; })}
      {R(30).map((i) => <path key={i} d={leaf(60 + (i % 4) * 18, 10)} transform={`translate(${i * 66 + 10} 1090) rotate(${wave(t, 2, i * 0.08) * 7 + (i % 5 - 2) * 8})`} fill={i % 2 ? '#5aa05a' : '#7cc06c'} />)}
    </Svg>
  );
};
