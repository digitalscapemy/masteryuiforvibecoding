// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const mix = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s) => Math.round(((p >> s) & 255) * (1 - u) + ((q >> s) & 255) * u); return `rgb(${f(16)},${f(8)},${f(0)})`; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const P = (p, z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
// 8 segi tiga berkongsi bucu; setiap peringkat = kedudukan bucu
const TRI = [[0, 1, 4], [1, 2, 4], [2, 5, 4], [5, 8, 4], [8, 7, 4], [7, 6, 4], [6, 3, 4], [3, 0, 4]];
const ST = [
  [[-330, -250], [0, -250], [330, -250], [-330, 0], [0, 0], [330, 0], [-330, 250], [0, 250], [330, 250]],
  [[-330, -130], [0, -130], [330, -130], [-330, 120], [0, 112], [330, 120], [-330, 112], [0, 104], [330, 112]],
  [[-30, -210], [0, -230], [30, -210], [-250, 120], [0, 92], [250, 120], [-262, 158], [0, 158], [262, 158]],
  [[-18, -218], [0, -250], [18, -218], [-150, 10], [0, 60], [150, 10], [-96, 110], [0, 210], [96, 110]],
  [[-64, 28], [0, -240], [64, 28], [-340, -60], [0, 40], [340, -60], [-200, 170], [0, 178], [200, 170]]];
const SHD = [[0.0, 0.1, 0.28, 0.42, 0.36, 0.22, 0.16, 0.06], [0.0, 0.05, 0.16, 0.5, 0.45, 0.45, 0.4, 0.1], [0.02, 0.26, 0.34, 0.55, 0.48, 0.38, 0.3, 0.06], [0.0, 0.3, 0.4, 0.5, 0.44, 0.24, 0.12, 0.04], [0.0, 0.3, 0.42, 0.56, 0.5, 0.28, 0.2, 0.34]];
/** Dua pencengkam melipat helaian kertas menjadi bot, kemudian membukanya semula. */
export const Z0217BoatFolder: React.FC = () => {
  const t = (useT() + 0.58) % 1;
  const s = t < 0.5 ? t * 2 : t < 0.72 ? 1 : 1 - (t - 0.72) / 0.28, q = Math.min(3.9999, (t < 0.5 ? s * 1.06 : s) * 4), i = Math.floor(q), u = ez(((q % 1) - 0.14) / 0.72), V = ST[i].map((p, k) => [p[0] + (ST[i + 1][k][0] - p[0]) * u, p[1] + (ST[i + 1][k][1] - p[1]) * u]);
  const boat = ez((q - 3.2) / 0.79), bob = boat * 12 * wave(t, 6), rock = boat * 3.4 * wave(t, 3), L = V[3][0] < V[6][0] ? V[3] : V[6], R0 = V[5][0] > V[8][0] ? V[5] : V[8], rel = boat * 130;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.5" cy="0.55" r="0.8"><stop offset="0" stopColor="#fff3c9" /><stop offset="1" stopColor="#f6c64a" /></radialGradient><radialGradient id="sd"><stop offset="0" stopColor="#7a4d00" stopOpacity="0.5" /><stop offset="1" stopColor="#7a4d00" stopOpacity="0" /></radialGradient><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#c3cfdd" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" />
{Array.from({length: 7}, (_, k) => <path key={k} d={`M${-200 + k * 340} 1080L${40 + k * 340} 700L${260 + k * 340} 1080Z`} fill="#e9ae27" opacity={0.16} />)}<path d="M0 860L1920 800V1080H0Z" fill="#edb735" opacity={0.6} />
<ellipse cx={960} cy={872} rx={430 - boat * 80} ry={46} fill="url(#sd)" />
{[0, 1, 2].map((k) => { const v = (t * 3 + k / 3) % 1; return <ellipse key={k} cx={960} cy={858} rx={230 + v * 320} ry={(230 + v * 320) * 0.13} fill="none" stroke="#3a86d8" strokeWidth={7} opacity={boat * (1 - v) * 0.7} />; })}
<g transform={`translate(960 ${660 + bob}) rotate(${rock}) scale(1.06)`} strokeLinejoin="round">{TRI.map((f, k) => { const d = SHD[i][k] + (SHD[i + 1][k] - SHD[i][k]) * u, c = mix('#8fc4ff', '#0f4fa8', d); return <path key={k} d={P(f.map((v) => V[v]))} fill={c} stroke={c} strokeWidth={1.6} />; })}{TRI.map((f, k) => <path key={k} d={P([V[f[0]], V[4]], false)} stroke="#fff" strokeWidth={2.4} opacity={0.42} />)}
{boat > 0 && <path d={`M${V[1][0]} ${V[1][1]}L${V[1][0]} ${V[1][1] - 40 * boat}L${V[1][0] + 46 * boat} ${V[1][1] - 26 * boat + 4 * wave(t, 8)}L${V[1][0]} ${V[1][1] - 12 * boat}Z`} fill="#ff5b4a" />}</g>
{[-1, 1].map((g) => { const p = g < 0 ? L : R0, x = 960 + p[0] * 1.06 + g * rel, y = 660 + p[1] * 1.06 - boat * 60, bx = 960 + g * 860, by = 300, mx = x + g * 210, my = y - 150 - boat * 60; return <g key={g} strokeLinecap="round" strokeLinejoin="round"><path d={`M${bx + g * 140} ${by}L${mx} ${my}L${x + g * 66} ${y}`} stroke="#b9c6d4" strokeWidth={50} fill="none" transform="translate(4 9)" /><path d={`M${bx + g * 140} ${by}L${mx} ${my}L${x + g * 66} ${y}`} stroke="url(#a)" strokeWidth={44} fill="none" /><circle cx={mx} cy={my} r={34} fill="#ff5b4a" /><circle cx={mx} cy={my} r={13} fill="#fff" /><path d={`M${x + g * 78} ${y - 34}v68`} stroke="#22406a" strokeWidth={24} />{[-1, 1].map((e) => <path key={e} d={`M${x + g * 72} ${y + e * 26}L${x + g * 26} ${y + e * (20 + boat * 16)}L${x - g * 8} ${y + e * (5 + boat * 20)}`} stroke="#22406a" strokeWidth={13} fill="none" />)}</g>; })}
    </svg></AbsoluteFill>
  );
};
