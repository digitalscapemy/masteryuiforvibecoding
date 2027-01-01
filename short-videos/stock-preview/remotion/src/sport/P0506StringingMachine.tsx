import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, lerp, clamp, ss, hold, arr, F, headPath, Svg, LG, RG} from './bm';

const MA = arr(20, (i) => { const c = ((i + 0.5) / 20 - 0.5) * 2 * 86; const h = Math.sqrt(Math.max(0, 1 - (c / 89) ** 2)); return [c, -7 - 104 * h, c, -7 + 116 * h]; }), CR = arr(20, (i) => { const c = ((i + 0.5) / 20 - 0.5) * 2 * 106 - 2; const h = Math.sqrt(Math.max(0, 1 - ((c + 2) / 114) ** 2)); return [-88 * h, c, 88 * h, c]; });
export const P0506StringingMachine: React.FC = () => {
  const t = useT(), d = mod(t + 0.52), p = ss(0.03, 0.5, d) * 40, out = 1 - ss(0.86, 0.98, d), dr = hold(d, 0.02, 0.06, 0.78, 0.84), ang = 28 * wave(t, 1), S = 3.3, i = Math.min(39, Math.floor(p)), fr = p - i, sg = i < 20 ? MA[i] : CR[i - 20], hx = lerp(sg[0], sg[2], i % 2 ? 1 - fr : fr), hy = lerp(sg[1], sg[3], i % 2 ? 1 - fr : fr);
  return (
    <AbsoluteFill><Svg bg="#3a3f48">
      <defs><RG id="bg" r={0.8} s={[[0, '#59616d'], [1, '#23272e']]} /><LG id="m" x2={1} y2={1} s={[[0, '#dfe4ea'], [0.5, '#8f98a5'], [1, '#4b535f']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><path d={arr(20, (k) => `M${k * 120 - 200} ${H}L${k * 120 + 300} 0`).join('')} stroke="#fff" opacity={0.018} strokeWidth={44} />
      <g transform="translate(760 560)"><circle r={505} fill="#000" opacity={0.28} cx={12} cy={18} /><circle r={500} fill="#2b3038" /><circle r={500} fill="none" stroke="#6b7481" strokeWidth={10} />{arr(60, (k) => <path key={k} d="M0 -486V-462" stroke={k % 5 ? '#5a626e' : '#e5493b'} strokeWidth={k % 5 ? 4 : 8} transform={`rotate(${k * 6})`} />)}
        <g transform={`rotate(${ang})`}><rect x={-60} y={-470} width={120} height={940} rx={30} fill="#3c434e" /><rect x={-60} y={-470} width={26} height={940} rx={13} fill="#525b68" />
          {[[0, -446, 0], [-352, -150, -66], [352, -150, 66], [-330, 200, -116], [330, 200, 116], [0, 436, 180]].map(([x, y, r], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-40} y={-44} width={80} height={70} rx={14} fill="url(#m)" /><rect x={-26} y={8} width={52} height={44} rx={10} fill="#e5493b" /><circle cy={-12} r={13} fill="#2b3038" /></g>)}
          <g transform={`scale(${S})`}><path d="M0 120V236" stroke="#1b1e24" strokeWidth={9} /><path d="M-2 122V236" stroke="#8a93a0" strokeWidth={2} /><path d={headPath()} fill="none" stroke="#17191e" strokeWidth={14} /><path d={headPath()} fill="none" stroke="#e5493b" strokeWidth={9} /><path d={headPath()} fill="none" stroke="#fff" strokeWidth={2} opacity={0.5} transform="translate(-1.6 -1.6)" />
            <g opacity={out} stroke="#f2f7d0" strokeWidth={1.5} strokeLinecap="round">{[...MA, ...CR].map((q, k) => { const v = clamp(p - k), r = k % 2; return v <= 0 ? null : <path key={k} d={r ? `M${F(q[2])} ${F(q[3])}L${F(lerp(q[2], q[0], v))} ${F(lerp(q[3], q[1], v))}` : `M${F(q[0])} ${F(q[1])}L${F(lerp(q[0], q[2], v))} ${F(lerp(q[1], q[3], v))}`} />; })}</g>
            {dr > 0.01 && p < 39.95 && <g opacity={dr}><circle cx={hx} cy={hy} r={6} fill="#ffd257" /><circle cx={hx} cy={hy} r={11} fill="none" stroke="#ffd257" strokeWidth={1.6} /></g>}</g></g>
        <circle r={0} /></g>
      <g transform="translate(1500 560)"><rect x={-130} y={-210} width={300} height={420} rx={28} fill="#2b3038" stroke="#6b7481" strokeWidth={8} /><rect x={-96} y={-170} width={232} height={150} rx={14} fill="#10241c" />{arr(13, (k) => <rect key={k} x={-82 + k * 16} y={-40 - 110 * (k / 13)} width={10} height={110 * (k / 13) + 8} rx={3} fill={k / 13 < 0.35 + 0.5 * Math.abs(wave(t, 5)) * dr ? '#5dffb0' : '#1f4a38'} />)}{[0, 1, 2].map((k) => <circle key={k} cx={-60 + k * 80} cy={50} r={24} fill={k === Math.floor(t * 10) % 3 ? '#e5493b' : '#4b535f'} />)}<rect x={-96} y={110} width={232} height={60} rx={12} fill="#4b535f" /><g transform={`translate(${-60 + 150 * Math.abs(wave(t, 5)) * dr} 140)`}><rect x={-26} y={-38} width={52} height={76} rx={10} fill="url(#m)" /></g></g>
      <path d={`M1258 560C1300 ${540 + 20 * wave(t, 5)} 1330 ${600} 1370 590`} stroke="#f2f7d0" strokeWidth={5} fill="none" opacity={dr} />
    </Svg></AbsoluteFill>
  );
};
