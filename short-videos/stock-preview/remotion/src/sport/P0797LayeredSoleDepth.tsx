import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, mix, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(1279), N = 10, SL = [[-40, 430], [60, 424], [132, 350], [140, 230], [104, 110], [96, 10], [150, -120], [176, -260], [134, -390], [24, -450], [-94, -430], [-168, -320], [-176, -180], [-130, -50], [-116, 70], [-142, 200], [-132, 350]];
const FB = seq(240, () => [r() * W, r() * H, r() * 6.3, 5 + r() * 16]);
/** Tapak kasut kertas berlapis ke dalam, oren ke ungu; lapisan beralih kedalaman. */
export const P0797LayeredSoleDepth: React.FC = () => {
  const t = useT(), CX = 660, CY = 540, px = Math.cos(TAU * t), py = Math.sin(TAU * t), COL = (k: number) => { const u = k / (N - 1); return u < 0.5 ? mix('#ffb25f', '#f0507a', u * 2) : mix('#f0507a', '#43209a', (u - 0.5) * 2); };
  // setiap lapisan berlubang: tapak mengecil
  const hole = (k: number) => { const s = 1.04 - k * 0.062; return SL.map(([x, y], i) => { const n = 1 + 0.018 * Math.sin(i * 2.3 + k * 1.3); return [x * (s - k * 0.018) * n, y * s * n]; }); };
  return (
    <Sv bg="#43209a">
      <defs><G id="lt" a={[0, 0, 1, 1]} s={[[0, '#fff', 0.3], [0.5, '#fff', 0], [1, '#2a0a4a', 0.2]]} /><G id="gl" r s={[[0, '#b98fff', 0.9], [1, '#6a3fd0', 0]]} /></defs>
      {/* dasar + tread bercahaya */}
      <g transform={`translate(${CX - px * 30} ${CY - py * 22}) rotate(14)`}><rect x={-700} y={-900} width={1400} height={1800} fill="#2a1270" /><ellipse rx={190} ry={380} fill="url(#gl)" opacity={0.6 + 0.3 * wave(t, 2)} />{seq(9, (i) => { const y = -300 + i * 74, o = 0.45 + 0.55 * Math.max(0, wave(t, 3, -i * 0.11)); return <path key={i} d={`M-90 ${y}L-45 ${y - 30}L0 ${y}L45 ${y - 30}L90 ${y}`} stroke="#ffd98a" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={o} />; })}</g>
      {seq(N, (i) => N - 1 - i).map((k) => { const d = (N - 1 - k) / (N - 1), dx = lerp(-px * 30, px * 13, d), dy = lerp(-py * 22, py * 10, d), zo = 1 + 0.015 * wave(t, 2, k * 0.08), h = sm(hole(k), true); return <g key={k} transform={`translate(${CX + dx} ${CY + dy}) rotate(14) scale(${zo})`}><path d={`M-2600 -2200H2600V2200H-2600Z${h}`} fillRule="evenodd" fill="#1a0640" opacity={0.3} transform="translate(13 19)" /><path d={`M-2600 -2200H2600V2200H-2600Z${h}`} fillRule="evenodd" fill="#1a0640" opacity={0.17} transform="translate(25 35)" /><path d={`M-2600 -2200H2600V2200H-2600Z${h}`} fillRule="evenodd" fill={COL(k)} /><path d={h} fill="none" stroke={mix(COL(k), '#ffffff', 0.5)} strokeWidth={3.5} /></g>; })}
      {/* gelombang kontur kertas di kanan */}
      {seq(4, (k) => { const x = 1500 + k * 116, c = mix('#ffb25f', '#ffd9a0', k / 3), d = sm([[x - 30 + 15 * wave(t, 1, k * 0.15), -40], [x + 40 + 17 * wave(t, 1, k * 0.15 + 0.2), 220], [x - 36 + 17 * wave(t, 1, k * 0.15 + 0.4), 500], [x + 48 + 17 * wave(t, 1, k * 0.15 + 0.6), 800], [x - 10 + 15 * wave(t, 1, k * 0.15 + 0.8), 1120]]) + 'H1980V-40Z'; return <g key={k}><path d={d} fill="#8a2f4a" opacity={0.17} transform="translate(-15 10)" /><path d={d} fill={c} /></g>; })}
      {FB.map(([x, y, a, l], i) => <path key={i} d={`M${x} ${y}l${Math.cos(a) * l} ${Math.sin(a) * l}`} stroke={i % 2 ? '#fff' : '#7a2f3a'} strokeWidth={1.3} opacity={0.16} />)}
      <rect width={W} height={H} fill="url(#lt)" />{fr(TAU) < 0 ? <path d="M0 0" /> : null}
    </Sv>
  );
};
