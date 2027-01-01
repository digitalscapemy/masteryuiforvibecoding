import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {cam, clamp, fr, G, mix, pl, seq, Sv} from './P0601StartCorral';

const C = cam({x: -1.2, y: 1.15, z: 0, f: 980, cy: 560, pitch: 0.06}), RR = 62, r = mulberry32(501);
/** lorong 1 melengkung ke kiri: pusat (-RR, .) */
const Q = (s: number, d: number, y = 0) => { const a = s / RR; return C(-RR + Math.cos(a) * (RR + d), y, 0.5 + Math.sin(a) * (RR + d)); };
const S0 = 0.6, S1 = 84, SS = seq(70, (i) => S0 * (S1 / S0) ** (i / 69)), BK = seq(260, () => [r() * W, 250 + r() * 210, r()]);
/** Lampu pacu LED pada rel dalam balapan: gelombang hijau dan biru mengejar. */
export const P0695PaceLightsRail: React.FC = () => {
  const t = useT(), strip = (d0: number, d1: number, y = 0) => pl([...SS.map((s) => Q(s, d0, y)), ...[...SS].reverse().map((s) => Q(s, d1, y))]), N = 120, GP = 0.7;
  return (
    <Sv bg="#060a18">
      <defs><G id="s" s={[[0, '#050816'], [0.5, '#162652'], [1, '#0a1228']]} /><G id="tk" s={[[0, '#5a2a2a'], [0.4, '#a8432f'], [1, '#6a2018']]} /><G id="fd" s={[[0, '#123c33'], [1, '#0a211c']]} /><G id="gg" r s={[[0, '#d9ffe0', 0.95], [0.3, '#35ff8a', 0.5], [1, '#35ff8a', 0]]} /><G id="bb" r s={[[0, '#e0f3ff', 0.95], [0.3, '#35a8ff', 0.5], [1, '#35a8ff', 0]]} /><G id="fl" r s={[[0, '#fff', 0.9], [0.2, '#cfe2ff', 0.35], [1, '#cfe2ff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {/* tribun */}
      <path d="M0 210C500 250 1400 250 1920 190V520H0Z" fill="#101b3c" />{seq(7, (i) => <path key={i} d={`M0 ${240 + i * 34}C500 ${278 + i * 30} 1400 ${278 + i * 30} 1920 ${222 + i * 36}`} stroke="#22325f" strokeWidth={9} strokeDasharray="17 7" fill="none" />)}
      {BK.map(([x, y, p], i) => <rect key={i} x={x} y={y} width={5} height={5} fill={p > 0.7 ? '#ffe3a6' : '#7fa8ff'} opacity={0.4 + 0.4 * wave(t, 2, p)} />)}
      {[240, 760, 1240, 1740].map((x, i) => <g key={i}><path d={`M${x} 260V90`} stroke="#22325f" strokeWidth={10} /><rect x={x - 52} y={54} width={104} height={40} rx={5} fill="#22325f" />{seq(5, (k) => <circle key={k} cx={x - 40 + k * 20} cy={74} r={8} fill="#fff" />)}<circle cx={x} cy={74} r={190} fill="url(#fl)" opacity={0.55} /></g>)}
      <rect y={486} width={W} height={600} fill="url(#fd)" />
      <path d={strip(0.14, 10.4)} fill="url(#tk)" />
      {/* pantulan cahaya atas lorong 1 */}
      {seq(60, (i) => { const s = S0 + i * 0.9 + 0.2, k = fr(s / 21 - 4 * t), g = Math.exp(-(((k - 0.5) / 0.11) ** 2)), b = Math.exp(-((((fr(k + 0.5)) - 0.5) / 0.11) ** 2)); return g + b > 0.03 ? <path key={i} d={pl([Q(s, 0.14), Q(s + 0.93, 0.14), Q(s + 0.93, 1.34), Q(s, 1.34)])} fill={g > b ? '#35ff8a' : '#35a8ff'} opacity={Math.max(g, b) * 0.42} /> : null; })}
      {seq(9, (i) => <path key={i} d={strip(0.14 + i * 1.22, 0.19 + i * 1.22 + 0.01)} fill="#fff2ea" opacity={0.85} />)}
      {/* rel */}
      <path d={strip(0, 0.13, 0.07)} fill="#dfe7f2" /><path d={pl([...SS.map((s) => Q(s, 0.13, 0.07)), ...[...SS].reverse().map((s) => Q(s, 0.13, 0))])} fill="#8fa0ba" />
      {seq(N, (i) => N - 1 - i).map((i) => { const s = S0 + 0.5 + i * GP, p = Q(s, 0.065, 0.1), z = p[2], k = fr(s / 21 - 4 * t), g = Math.exp(-(((k - 0.5) / 0.1) ** 2)), b = Math.exp(-((((fr(k + 0.5)) - 0.5) / 0.1) ** 2)), o = Math.max(g, b), c = g > b ? '#35ff8a' : '#35a8ff'; return <g key={i}><ellipse cx={p[0]} cy={p[1]} rx={Math.max(1.6, z * 0.045)} ry={Math.max(1.2, z * 0.028)} fill={mix('#3a475c', mix(c, '#ffffff', 0.5), clamp(o * 1.5))} />{o > 0.06 && <ellipse cx={p[0]} cy={p[1]} rx={z * 0.5 * o + 3} ry={z * 0.42 * o + 3} fill={g > b ? 'url(#gg)' : 'url(#bb)'} opacity={o} />}</g>; })}
      {seq(20, (i) => { const u = fr(t + i * 0.381); return <circle key={i} cx={(i * 331) % W} cy={900 - u * 800} r={2 + (i % 2)} fill="#cfe2ff" opacity={0.4 * Math.sin(Math.PI * u)} />; })}
      <path d={`M0 0`} opacity={TAU * 0} />
    </Sv>
  );
};
