// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';


const r = mulberry32(313), BL = Array.from({length: 46}, () => [r() * W, r() * H, 120 + r() * 300, r()]), ICE = Array.from({length: 260}, () => [r(), r(), 1.5 + r() * 4.5, r()]), PX = 1500, PY = -130, RI = Array.from({length: 26}, (_, i) => 760 + i * 25);
/** Bulan gembala mengukir alur dalam gelang planet; gelang beralun di belakangnya, cat air. */
export const Z0313ShepherdMoon: React.FC = () => {
  const t = useT();
  const CX = PX, CY = PY, TL = 0.5, ms = 0.58 + 0, A = Math.PI * (0.66 + 0.05 * wave(t, 1)), MR = 1120, el = (R, a, w = 0) => [CX + Math.cos(a) * (R + w), CY + Math.sin(a) * (R + w) * TL + 340], M = el(MR, A), NA = 150;
  const edge = (R, s) => Array.from({length: NA + 1}, (_, i) => { const a = Math.PI * 0.06 + (i / NA) * Math.PI * 1.4, d = a - A, near = Math.abs(R - MR) < 110 ? (1 - Math.abs(R - MR) / 110) : 0, lag = s > 0 ? Math.max(0, d) : Math.max(0, -d), w = near * 26 * Math.sin(lag * 26 - 0) * Math.exp(-lag * 2.4) * (lag > 0 ? 1 : 0); return el(R, a, w); });
  const path = (p) => p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L');
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a3468" /><stop offset="0.5" stopColor="#6a4f8c" /><stop offset="1" stopColor="#2b4a72" /></linearGradient><radialGradient id="b1"><stop offset="0" stopColor="#e89ab4" stopOpacity="0.2" /><stop offset="0.85" stopColor="#e89ab4" stopOpacity="0.14" /><stop offset="1" stopColor="#e89ab4" stopOpacity="0" /></radialGradient><radialGradient id="b2"><stop offset="0" stopColor="#5fc0c0" stopOpacity="0.2" /><stop offset="0.9" stopColor="#5fc0c0" stopOpacity="0.16" /><stop offset="1" stopColor="#5fc0c0" stopOpacity="0" /></radialGradient><radialGradient id="pl" cx="0.3" cy="0.75" r="0.8"><stop offset="0" stopColor="#ffe2cf" /><stop offset="0.5" stopColor="#f0a9a8" /><stop offset="1" stopColor="#8a5a98" /></radialGradient><radialGradient id="mn" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.6" stopColor="#cfd6e6" /><stop offset="1" stopColor="#6f7aa6" /></radialGradient><radialGradient id="gw"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#bg)" />{BL.map(([x, y, q, o], i) => <ellipse key={i} cx={x + 20 * wave(t, 1, o)} cy={y} rx={q * 1.5} ry={q * 0.7} fill={`url(#${o > 0.5 ? 'b1' : 'b2'})`} />)}{Array.from({length: 70}, (_, i) => <circle key={i} cx={(i * 271) % 1920} cy={(i * 167) % 1080} r={1.2 + (i % 3)} fill="#fff" opacity={0.3 + 0.5 * (0.5 + 0.5 * wave(t, 2, i * 0.21))} />)}
<circle cx={CX} cy={CY + 200} r={640} fill="url(#pl)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${CX - 640} ${CY + 130 + i * 78}Q${CX - 200} ${CY + 240 + i * 74 + 10 * wave(t, 1, i * 0.1)} ${CX + 640} ${CY + 90 + i * 78}`} stroke={['#fff3e6', '#c77f9e', '#f7c6b0'][i % 3]} strokeWidth={22 + (i % 3) * 14} strokeOpacity={0.28} fill="none" clipPath="url(#pc)" />)}<clipPath id="pc"><circle cx={CX} cy={CY + 200} r={640} /></clipPath>
{RI.slice(0, -1).map((R, i) => Math.abs(R + 12 - MR) < 16 ? null : <path key={i} d={`M${path(edge(R + 2, -1))}L${path(edge(R + 22, -1).reverse())}Z`} fill={['#f7dcc8', '#d79ab0', '#8fb9c4', '#fff0e0', '#a884b8'][i % 5]} opacity={0.34 + ((i * 7) % 5) * 0.09} />)}{RI.slice(0, -1).map((R, i) => Math.abs(R + 12 - MR) < 16 ? null : <path key={i} d={`M${path(edge(R + 2, 1))}`} fill="none" stroke="#fff" strokeWidth={2.4} opacity={0.38} />)}
{ICE.map(([p, q, s, o], i) => { const R = 770 + q * 630, sp = 1, u = (p + t * sp * (R < 1120 ? 2 : 1)) % 1, a = Math.PI * 0.06 + u * Math.PI * 1.4; if (Math.abs(R - MR) < 22) return null; const e = el(R, a); return <circle key={i} cx={e[0]} cy={e[1]} r={s} fill="#fff" opacity={(0.45 + o * 0.5) * Math.min(1, u * 9, (1 - u) * 9)} />; })}
<circle cx={M[0]} cy={M[1]} r={130} fill="url(#gw)" /><circle cx={M[0]} cy={M[1]} r={46} fill="url(#mn)" />{[[-14, -8, 9], [14, 10, 7], [4, -22, 5], [-8, 18, 5]].map(([x, y, q], i) => <circle key={i} cx={M[0] + x} cy={M[1] + y} r={q} fill="#8f98bc" opacity={0.55} />)}{[0, 1].map((i) => { const u = (t * 3 + i / 2) % 1; return <circle key={i} cx={M[0]} cy={M[1]} r={56 + u * 80} fill="none" stroke="#ffe9c9" strokeWidth={4} opacity={(1 - u) * 0.6} />; })}
    </svg></AbsoluteFill>
  );
};
