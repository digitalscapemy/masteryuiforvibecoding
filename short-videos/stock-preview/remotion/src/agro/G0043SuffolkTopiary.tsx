import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Topiari biri-biri Suffolk: daun tumbuh, gunting taman memotong keliling, bunga putih mekar. */
const IN = (x: number, y: number, p: number[]) => { let c = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { if ((p[i + 1] > y) !== (p[j + 1] > y) && x < ((p[j] - p[i]) * (y - p[i + 1])) / (p[j + 1] - p[i + 1]) + p[i]) c = !c; } return c; };
const BD = [-330, -300, -250, -410, -120, -452, 40, -458, 190, -430, 290, -350, 312, -230, 270, -130, 150, -80, -20, -70, -200, -80, -310, -150, -350, -230], HD = [250, -400, 300, -480, 390, -490, 450, -420, 490, -320, 500, -260, 450, -230, 380, -260, 310, -270];
const fill = (p: number[], n: number, s: number) => { const r = mul(s), L: number[][] = []; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; p.forEach((v, i) => i % 2 ? (y0 = Math.min(y0, v), y1 = Math.max(y1, v)) : (x0 = Math.min(x0, v), x1 = Math.max(x1, v))); while (L.length < n) { const x = x0 - 12 + r() * (x1 - x0 + 24), y = y0 - 12 + r() * (y1 - y0 + 24); if (IN(x, y, p)) L.push([x, y, r() * 360, 0.7 + r() * 0.6, r(), (y - y0) / (y1 - y0)]); } return L.sort((a, b) => b[1] - a[1]); };
function mul(s: number) { let i = 0; const a = R(s, 30000, (r) => r()); return () => a[i++ % a.length]; }
const LB = fill(BD, 720, 4), LH = fill(HD, 210, 6), FL = fill(BD, 34, 8);
const LEAF = 'M0 15C-13 6 -12 -10 0 -18C12 -10 13 6 0 15Z';
export const G0043SuffolkTopiary: React.FC = () => {
  const t = useT(), a0 = t * TAU, sx = -20 + Math.cos(a0) * 420, sy = -270 - Math.sin(a0) * 0 + Math.sin(a0) * 250, snip = Math.max(0, wave(t, 10)) * 22;
  const grow = (x: number, y: number) => { const a = Math.atan2((y + 270) / 250, (x + 20) / 420), d = (((a0 - a) / TAU) % 1 + 1) % 1; return 1 + 0.55 * d * d * Math.min(1, Math.hypot((x + 20) / 330, (y + 270) / 190)); };
  const cone = (x: number, y: number, s: number) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0H60L50 70H-50Z" fill="#c9683f" /><path d="M-68 -14H68V10H-68Z" fill="#dd8252" /><path d="M-10 -14V-40H10V-14Z" fill="#6b4a2f" />{[[0, -80, 74], [0, -190, 56], [0, -276, 38]].map(([X, Y, r], i) => <g key={i}><circle cx={X} cy={Y} r={r} fill="#2c6b3f" />{R(i + 3, 40, (q, j) => { const b = q() * TAU, e = Math.sqrt(q()) * r; return <path key={j} transform={`translate(${X + Math.cos(b) * e} ${Y + Math.sin(b) * e}) rotate(${q() * 360}) scale(.8)`} d={LEAF} fill={mix('#215232', '#7cc062', 0.5 - (Math.sin(b) * e) / r / 2 + q() * 0.2)} />; })}</g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#cfe9ee'}}><Svg>
      <defs>{lg('s', [[0, '#a9dcec'], [1, '#f2f7e2']])}{lg('hg', [[0, '#5fa35a'], [1, '#2f6b43']])}{lg('pt', [[0, '#f0e2c0'], [1, '#dcc493']])}</defs><rect width={W} height={H} fill="url(#s)" />
      {[0, 1].map((i) => <path key={i} transform={`translate(${((t + i / 2) % 1) * 2600 - 340} ${150 + i * 90})`} d="M-160 30A50 50 0 0 1 -110 -40A80 80 0 0 1 36 -60A60 60 0 0 1 136 -12A26 26 0 0 1 160 30Z" fill="#fff" opacity={0.85} />)}
      <path d="M0 590H700V520H760V470H860V520H920V590H1000V520H1060V470H1160V520H1220V590H1920V760H0Z" fill="url(#hg)" /><path d="M870 760V600a90 90 0 0 1 180 0V760Z" fill="#dff0d8" /><path d="M870 760V600a90 90 0 0 1 180 0V760" stroke="#235238" strokeWidth={10} fill="none" />
      <path d="M0 740H1920V1080H0Z" fill="#7cbf5f" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${960 + (i - 3.5) * 130} 740L${960 + (i - 3.5) * 620} 1080H${960 + (i - 3) * 620}L${960 + (i - 3) * 130} 740Z`} fill="#8acb6c" />)}<path d="M880 740H1040L1240 1080H680Z" fill="url(#pt)" />
      {cone(230, 860, 1.05)}{cone(1700, 860, 1.05)}{cone(560, 780, 0.55)}{cone(1380, 780, 0.55)}
      <ellipse cx={970} cy={984} rx={440} ry={44} fill="#3f7a3a" opacity={0.45} /><path d="M560 960H1380L1350 1016H590Z" fill="#e6d6b0" stroke="#a5905f" strokeWidth={6} /><path d="M540 936H1400V966H540Z" fill="#f4e8c8" stroke="#a5905f" strokeWidth={6} />
      <g transform="translate(970 940)">
        {[[-220, 0], [-150, 1], [150, 0], [220, 1]].map(([x, f], i) => <g key={i}><path d={`M${x - 24} -130H${x + 24}L${x + 18} 0H${x - 18}Z`} fill={f ? '#17251c' : '#22352a'} />{R(20 + i, 22, (q, j) => <path key={j} transform={`translate(${x - 18 + q() * 36} ${-120 + q() * 118}) rotate(${q() * 360}) scale(.72)`} d={LEAF} fill={mix('#1b2a20', '#4a6b52', q())} />)}</g>)}
        <path d={sm(BD)} fill="#1f5231" />{LB.map(([x, y, a, s, q, v], i) => { const g = grow(x, y); return <path key={i} transform={`translate(${(-20 + (x + 20) * (1 + (g - 1) * 0.16)).toFixed(1)} ${(-270 + (y + 270) * (1 + (g - 1) * 0.2)).toFixed(1)}) rotate(${(a + wave(t, 2, q) * 8).toFixed(1)}) scale(${(s * g).toFixed(2)})`} d={LEAF} fill={mix(mix('#7fd06a', '#1d5a35', v), '#c9f08a', (g - 1) * 0.7 + q * 0.12)} />; })}
        {FL.map(([x, y, a, s, q], i) => { const o = 0.25 + 0.75 * (0.5 + 0.5 * wave(t, 1, q)); return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s * o * 1.2})`}>{[0, 72, 144, 216, 288].map((b) => <ellipse key={b} transform={`rotate(${b})`} cy={-13} rx={9} ry={13} fill="#fff" />)}<circle r={7} fill="#f7c93f" /></g>; })}
        <path d={sm(HD)} fill="#16231b" />{LH.map(([x, y, a, s, q, v], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, q) * 8}) scale(${s * 0.92})`} d={LEAF} fill={mix('#54705c', '#1a2a20', v * 0.8 + q * 0.2)} />)}
        <path d={sm([300, -440, 230, -452 + wave(t, 2) * 5, 180, -400, 220, -376, 290, -396])} fill="#22352a" />{R(33, 20, (q, j) => <path key={j} transform={`translate(${200 + q() * 86} ${-438 + q() * 48}) rotate(${q() * 360}) scale(.7)`} d={LEAF} fill={mix('#1b2a20', '#54705c', q())} />)}<circle cx={414} cy={-400} r={17} fill="#fff" /><circle cx={416} cy={-399} r={8} fill="#111" />
        <g transform={`translate(${-20 + (sx + 20) * 1.13} ${-270 + (sy + 270) * 1.2}) rotate(${(a0 * 180) / Math.PI + 180})`}>
          {[-1, 1].map((s) => <g key={s} transform={`rotate(${s * (7 + snip * 0.7)})`}><path d={`M0 0L${-6 * s} -14L-150 ${-4 * s}L-20 ${8 * s}Z`} fill="#dfe8ea" stroke="#6f8288" strokeWidth={4} strokeLinejoin="round" /><path d={`M0 0L60 ${14 * s}L170 ${30 * s}`} stroke="#d9402f" strokeWidth={22} strokeLinecap="round" fill="none" /></g>)}<circle r={11} fill="#6f8288" /></g>
        {R(40, 16, (r, i) => { const u = (t * 10 + r()) % 1, p = Math.floor(t * 10 + 0) * 0, X = -20 + (sx + 20) * 0.98 + (r() - 0.5) * 70 + p, Y = -270 + (sy + 270) + u * u * 240; return <path key={i} transform={`translate(${X + (r() - 0.5) * 60 * u} ${Y}) rotate(${u * 300 + r() * 360}) scale(${0.8 * (1 - u)})`} d={LEAF} fill="#9bd86a" />; })}
      </g>
    </Svg></AbsoluteFill>
  );
};
