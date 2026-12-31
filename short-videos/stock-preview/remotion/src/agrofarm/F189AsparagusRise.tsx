import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tunas asparagus menembusi pasir berperingkat, kemudian surut; latar pic lembut. */
const GY = 860;
type S = {x: number; h: number; w: number; p: number; z: number; l: number};
const SP: S[] = (() => { const r = mulberry32(9), o: S[] = []; for (let i = 0; i < 12; i++) o.push({x: 90 + i * 158 + r() * 40, h: 250 + r() * 130, w: 22, p: i / 12 + r() * 0.05, z: 0, l: (r() - 0.5) * 5}); for (let i = 0; i < 8; i++) o.push({x: 170 + i * 226 + r() * 40, h: 400 + r() * 170, w: 37, p: (i * 3 % 8) / 8, z: 1, l: (r() - 0.5) * 5}); for (let i = 0; i < 5; i++) o.push({x: 40 + i * 452 + r() * 60, h: 380 + r() * 130, w: 58, p: (i * 2 % 5) / 5 + 0.1, z: 2, l: (r() - 0.5) * 4}); return o; })();
const PAL = [['#c7dcae', '#a9c595', '#8db083', '#c9b8c0'], ['#a8cf7f', '#77ab5c', '#4c8148', '#a581a8'], ['#8abf62', '#558f47', '#2f6338', '#8a5a92']];
const Spear: React.FC<{s: S; t: number}> = ({s, t}) => {
  const c = PAL[s.z], h = s.h, w = s.w, N = 7, sc: React.ReactNode[] = [];
  for (let i = 0; i < N; i++) { const y = -h * (0.12 + i * 0.085), d = i % 2 ? 1 : -1; sc.push(<path key={i} transform={`translate(${d * w * 0.4} ${y})`} d={`M${-w * 0.34} 0C${-w * 0.34} ${-w * 0.5} ${-w * 0.1} ${-w * 0.9} 0 ${-w * 1.15}C${w * 0.1} ${-w * 0.9} ${w * 0.34} ${-w * 0.5} ${w * 0.34} 0Z`} fill={c[3]} opacity={0.9} />); }
  const tip: React.ReactNode[] = []; for (let r = 0; r < 6; r++) { const y = -h * 0.74 - r * h * 0.05, q = w * (1.06 - r * 0.12); for (const k of r % 2 ? [-0.5, 0.5] : [-0.85, 0, 0.85]) tip.push(<path key={`${r}${k}`} transform={`translate(${k * q * 0.72} ${y}) rotate(${k * 13})`} d={`M${-q * 0.5} ${q * 0.3}C${-q * 0.62} ${-q * 0.5} ${-q * 0.2} ${-q * 1.2} 0 ${-q * 1.62}C${q * 0.2} ${-q * 1.2} ${q * 0.62} ${-q * 0.5} ${q * 0.5} ${q * 0.3}Z`} fill={(r + (k > 0 ? 1 : 0)) % 2 ? c[1] : c[3]} stroke={c[2]} strokeWidth={w * 0.045} />); }
  return (
    <g>
      <path d={`M${-w} 60C${-w} ${-h * 0.4} ${-w * 0.98} ${-h * 0.62} ${-w * 0.95} ${-h * 0.72}C${-w * 0.8} ${-h * 0.9} ${-w * 0.3} ${-h} 0 ${-h * 1.06}C${w * 0.3} ${-h} ${w * 0.8} ${-h * 0.9} ${w * 0.95} ${-h * 0.72}C${w * 0.98} ${-h * 0.62} ${w} ${-h * 0.4} ${w} 60Z`} fill={c[1]} />
      <path d={`M${-w} 60C${-w} ${-h * 0.4} ${-w * 0.98} ${-h * 0.62} ${-w * 0.95} ${-h * 0.72}L${-w * 0.45} ${-h * 0.75}L${-w * 0.4} 60Z`} fill={c[0]} /><path d={`M${w} 60V${-h * 0.4}L${w * 0.95} ${-h * 0.72}L${w * 0.42} ${-h * 0.74}L${w * 0.46} 60Z`} fill={c[2]} opacity={0.6} />
      {sc}{tip}<circle cx={wave(t, 1) * 0} cy={0} r={0} />
    </g>
  );
};
const sand = (() => { const r = mulberry32(3); return Array.from({length: 520}, () => ({x: r() * W, y: r(), r: 1 + r() * 3.4, l: r() > 0.5})); })();
const dune = (y: number, a: number, p: number) => `M0 ${H}V${y}${Array.from({length: 33}, (_, i) => `L${i * 60} ${(y + Math.sin(i * 0.36 + p) * a + Math.sin(i * 0.9 + p * 2) * a * 0.3).toFixed(1)}`).join('')}V${H}Z`;

export const F189AsparagusRise: React.FC = () => {
  const t = useT(), grow = (p: number) => { const u = (((t + p) % 1) + 1) % 1; if (u < 0.5) { const q = u / 0.5; return 1 - Math.pow(1 - q, 3) + 0.05 * Math.sin(q * Math.PI * 3) * (1 - q); } if (u < 0.72) return 1; const q = (u - 0.72) / 0.28; return 1 - q * q * (3 - 2 * q); };
  const base = [GY - 90, GY + 10, GY + 150];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf0e6" /><stop offset="0.55" stopColor="#fbd6bf" /><stop offset="1" stopColor="#f3b598" /></linearGradient>{[['#f3cfae', '#e6b48d'], ['#e7b48a', '#cf8f63'], ['#c98658', '#96562f']].map(([a, b], i) => <linearGradient key={i} id={`d${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>)}</defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1330} cy={470} r={330 + wave(t, 1) * 12} fill="#fff6ec" opacity={0.65} /><circle cx={1330} cy={470} r={236 + wave(t, 1, 0.1) * 10} fill="#ffe2cd" opacity={0.8} />
        {[0, 1, 2].map((z) => (
          <g key={z}>
            {SP.filter((s) => s.z === z).map((s, i) => { const g = grow(s.p), y = base[z] + 30, d = (1 - g) * (s.h * 1.1 + 50); return (
              <g key={i}><g transform={`translate(${s.x} ${y + d}) rotate(${s.l + wave(t, 1, s.p) * 1.5})`}><Spear s={s} t={t} /></g></g>
            ); })}
            <path d={dune(base[z], [16, 15, 20][z], z * 1.8 + 0.6)} fill={`url(#d${z})`} />
            {SP.filter((s) => s.z === z).map((s, i) => { const g = grow(s.p), y = base[z] + Math.sin((s.x / 60) * 0.36 + z * 1.8 + 0.6) * [16, 15, 20][z]; return <g key={i} transform={`translate(${s.x} ${y + 6})`}><path d={`M${-s.w * 2.4} 12C${-s.w * 1.5} ${-10 - 14 * Math.min(1, g * 3)} ${-s.w} ${-8 - 16 * Math.min(1, g * 3)} ${-s.w * 0.7} 4H${s.w * 0.7}C${s.w} ${-8 - 16 * Math.min(1, g * 3)} ${s.w * 1.5} ${-10 - 14 * Math.min(1, g * 3)} ${s.w * 2.4} 12Z`} fill={['#edc29c', '#dba377', '#b97548'][z]} />{[-1.6, -1.1, 1.2, 1.7].map((k, j) => <circle key={j} cx={k * s.w} cy={-2 - (j % 2) * 4} r={s.w * 0.12} fill={['#dcae86', '#b9764a', '#80431f'][z]} />)}</g>; })}
            {sand.filter((_, i) => i % 3 === z).map((q, i) => <circle key={i} cx={q.x} cy={base[z] + 34 + q.y * [80, 110, 70][z]} r={q.r * (0.6 + z * 0.4)} fill={q.l ? '#fff0dc' : '#7a4322'} opacity={0.3} />)}
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
