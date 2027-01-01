import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Makro: salak 3D, sisik ular terkupas dalam gelombang dan menutup semula; isi krim di bawah. */
const RW = 19, CL = 22, rad = (v: number) => 330 * Math.pow(Math.sin(Math.PI * Math.min(0.999, 0.1 + v * 0.9)), 0.72) * (1 - v * 0.34) * (v > 0.9 ? 1 - (v - 0.9) * 5 : 1);
export const G0151SalakSnakefruit: React.FC = () => {
  const t = useT(), sp = t / CL * 4, sc: {z: number; n: React.ReactNode}[] = [], tl = -16 + wave(t, 1) * 3;
  const P = (v: number, a: number, o = 0): number[] => { const r = rad(Math.max(0, Math.min(1, v))) + o, y = -400 + (1 - v) * 800; return [Math.sin(a) * r, y + Math.cos(a) * r * 0.1, Math.cos(a) * r]; };
  for (let j = 0; j < RW; j++) for (let i = 0; i < CL; i++) { const v = j / RW * 0.96, a = ((i + (j % 2) * 0.5) / CL + sp / 1) * TAU, c = Math.cos(a); if (c < -0.12) continue; const th = Math.sin(a), d = gate(t, 0.08 + v * 0.26 + Math.abs(th - 0.15) * 0.1, 0.2 + v * 0.26 + Math.abs(th - 0.15) * 0.1, 0.56 + (1 - v) * 0.2, 0.68 + (1 - v) * 0.2) * Math.max(0, 1 - Math.abs(th - 0.1) * 1.5) * (v < 0.1 ? 0 : 1), da = Math.PI / CL * 1.14, A0 = P(v - 0.035, a), L = P(v + 0.02, a - da), Q = P(v + 0.02, a + da), T = P(v + 0.1, a, 15), lift = d * 190; const f = (p: number[], k: number) => `${(p[0] + th * lift * k).toFixed(1)} ${(p[1] + lift * k * 0.75 * (v < 0.5 ? 1 : 0.9)).toFixed(1)}`, sh = Math.max(0, th * -0.45 + c * 0.75 + 0.1 - (v < 0.2 ? 0.1 : 0)), col = mix('#2a120a', mix('#b5643a', '#e0a56a', Math.max(0, sh - 0.6) * 1.8), Math.min(1, sh * 1.15)); if (d > 0.985) continue; sc.push({z: v * 10 + c, n: <g key={j + '-' + i} opacity={1 - Math.max(0, d - 0.7) * 3.4}><path d={`M${f(A0, 0.4)}Q${f(L, 0.6)} ${f(L, 0.8)}Q${f([(L[0] + T[0]) / 2 - 3, (L[1] + T[1]) / 2, 0], 1)} ${f(T, 1.25)}Q${f([(Q[0] + T[0]) / 2 + 3, (Q[1] + T[1]) / 2, 0], 1)} ${f(Q, 0.8)}Q${f(Q, 0.6)} ${f(A0, 0.4)}Z`} fill={col} stroke="#1f0d07" strokeWidth={3} strokeLinejoin="round" /><path d={`M${f(A0, 0.5)}L${f(T, 1.2)}`} stroke={mix(col, '#ffe0b0', 0.35)} strokeWidth={3.4} opacity={0.7} strokeLinecap="round" /><path d={`M${f([T[0], T[1] + 5, 0], 1.2)}l${(th * 8).toFixed(1)} -13`} stroke="#1f0d07" strokeWidth={5} strokeLinecap="round" /></g>}); }
  sc.sort((a, b) => a.z - b.z); const body = sm(Array.from({length: 26}, (_, i) => { const v = i < 13 ? i / 12 : (25 - i) / 12, s = i < 13 ? -1 : 1; return [s * rad(v) * 0.965, -400 + (1 - v) * 800]; }).flat(), true, 0.16);
  return (
    <AbsoluteFill style={{background: '#150b08'}}><Svg>
      <defs>{rg('b', [[0, '#5a2f1a'], [0.5, '#2a150d'], [1, '#0f0705']], 0.34, 0.45, 0.75)}{rg('f', [[0, '#fffbe9'], [0.6, '#f6e2b0'], [1, '#c9985a']], 0.36, 0.35, 0.75)}{rg('sh', [[0, '#000', 0.7], [1, '#000', 0]])}{lg('rim', [[0, '#ffb05a', 0.85], [1, '#ffb05a', 0]], 1, 0)}</defs><rect width={W} height={H} fill="url(#b)" />
      {R(5, 34, (r, i) => { const u = (t + r()) % 1; return <circle key={i} cx={r() * W} cy={1120 - u * 1200} r={2 + r() * 5} fill="#ffc98a" opacity={Math.sin(u * Math.PI) * 0.35} />; })}<ellipse cx={690} cy={990} rx={420} ry={46} fill="url(#sh)" />
      <g transform={`translate(690 520) rotate(${tl}) scale(1.02)`}><path d={body} fill="url(#f)" />{[-110, 50, 190].map((x, i) => <path key={x} d={`M${x * 0.3} -330Q${x * 1.3} 20 ${x * 0.5} 360`} stroke="#c9985a" strokeWidth={9} opacity={0.55} fill="none" strokeLinecap="round" />)}<path d="M-120 -90Q-190 40 -130 190" stroke="#fff" strokeWidth={26} opacity={0.75} fill="none" strokeLinecap="round" />
        {sc.map((s) => s.n)}<path d={sm([-26, 400, 0, 380, 26, 400, 20, 440, -14, 446])} fill="#3a1c10" stroke="#1f0d07" strokeWidth={5} /></g>
    </Svg></AbsoluteFill>
  );
};
