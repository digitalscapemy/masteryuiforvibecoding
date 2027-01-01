import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Batang jabuticaba: buah membesar dari hijau ke ungu hitam berkilat, jatuh, dan tumbuh semula. */
const BR = R(8, 74, (r, i) => { const k = i < 52; return {x: k ? 1180 + r() * 420 : 860 + (i - 52) * 34 + r() * 20, y: k ? 20 + (i / 52) * 1040 + r() * 40 : 330 - (i - 52) * 4 + (i % 2) * 90 - 30, s: 40 + r() * 36, p: r(), q: r()}; }).sort((a, b) => a.s - b.s);
export const G0152JabuticabaTrunk: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cfe6b5'}}><Svg>
      <defs>{rg('b', [[0, '#f4f9d5'], [0.5, '#b9dc96'], [1, '#5f9a62']], 0.3, 0.35, 0.85)}{lg('tk', [[0, '#8a7560'], [0.35, '#d9c6a8'], [0.7, '#a58c70'], [1, '#5a4838']], 1, 0)}{rg('b0', [[0, '#f4f9b5'], [0.5, '#a5cf5a'], [1, '#4f8a35']], 0.35, 0.3, 0.8)}{rg('b1', [[0, '#ff9ab0'], [0.5, '#b52a55'], [1, '#5a0f30']], 0.35, 0.3, 0.8)}{rg('b2', [[0, '#8a6ab5'], [0.35, '#35184f'], [0.8, '#150820'], [1, '#4a2a6a']], 0.35, 0.3, 0.8)}</defs><rect width={W} height={H} fill="url(#b)" />
      {R(4, 16, (r, i) => <circle key={i} cx={r() * 1000 + wave(t, 1, r()) * 30} cy={r() * H} r={50 + r() * 110} fill={i % 2 ? '#fff' : '#8fc27a'} opacity={0.2} />)}
      {R(5, 20, (r, i) => { const x = 300 + r() * 1700, y = r() * 300 - 40, a = 60 + r() * 60, s = 0.7 + r() * 0.8; return <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, r()) * 5}) scale(${s})`}><path d="M0 0C50 -50 140 -50 210 0C140 50 50 50 0 0Z" fill={i % 2 ? '#3f8a4a' : '#62a955'} /><path d="M0 0H200" stroke="#b5dc8a" strokeWidth={5} /></g>; })}
      <path d={tube([1200, 420, 1040, 380, 860, 300, 660, 290, 500, 230], [66, 48, 40, 27, 11])} fill="url(#tk)" /><path d={tube([1400, -40, 1380, 300, 1410, 640, 1390, 1120], [190, 200, 210, 236])} fill="url(#tk)" />{R(7, 24, (r, i) => { const x = 1210 + r() * 360, y = r() * 1080; return <path key={i} d={sm([x, y, x + 40, y - 40, x + 90, y - 20, x + 80, y + 60, x + 20, y + 70])} fill={['#e9dabf', '#8a7058', '#c2ab8c', '#9fae7c'][i % 4]} opacity={0.5} />; })}
      {BR.map((b, i) => { const u = (t + b.p) % 1, g = ease(Math.min(1, u / 0.42)), fall = u > 0.9 ? (u - 0.9) / 0.1 : 0, d = b.q > 0.55 ? fall : 0, sh = b.q > 0.55 ? 1 : 1 - ease(fall), r = b.s * (0.16 + 0.84 * g) * sh, m = Math.max(0, Math.min(1, (u - 0.2) / 0.16)), n = Math.max(0, Math.min(1, (u - 0.36) / 0.16)), y = b.y + d * d * 1300; if (r < 1) return null; return <g key={i} transform={`translate(${b.x} ${y.toFixed(1)}) scale(${(r / 50).toFixed(4)})`}>{d === 0 && <ellipse cx={8} cy={12} rx={50} ry={48} fill="#2a1a10" opacity={0.35} />}<circle r={50} fill="url(#b0)" />{m > 0 && <circle r={50} fill="url(#b1)" opacity={m} />}{n > 0 && <circle r={50} fill="url(#b2)" opacity={n} />}<ellipse cx={-17} cy={-20} rx={13} ry={9} transform="rotate(-38 -17 -20)" fill="#fff" opacity={0.85} /><path d="M10 38Q32 30 38 10" stroke="#fff" strokeWidth={4} opacity={0.35} fill="none" strokeLinecap="round" /><path d="M-5 42l5 -6l5 6l-5 5z" fill="#d9c9a0" opacity={0.8} /></g>; })}
      {R(12, 26, (r, i) => { const k = i < 18, x = k ? 1190 + r() * 400 : 640 + r() * 380, y = k ? r() * 1060 : 250 + r() * 80, v = (t + r()) % 1, s = Math.sin(v * Math.PI); return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({length: 14}, (_, j) => <path key={j} transform={`rotate(${j * 25.7})`} d="M0 0V-24" stroke="#fff" strokeWidth={3} />)}{Array.from({length: 14}, (_, j) => <circle key={j} cx={Math.sin(j * 0.449) * 25} cy={-Math.cos(j * 0.449) * 25} r={3.4} fill="#f2d86a" />)}</g>; })}
    </Svg></AbsoluteFill>
  );
};
