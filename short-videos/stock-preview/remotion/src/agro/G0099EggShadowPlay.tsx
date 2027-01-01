import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Still life minimal: satu telur, cahaya berpusing, bayangnya bertukar jadi ayam, itik, burung. */
const SH = [ // 24 titik setiap bentuk: telur, ayam, itik, burung terbang
  Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU - Math.PI / 2; return [Math.cos(a) * 110, -150 + Math.sin(a) * (Math.sin(a) < 0 ? 160 : 140)]; }).flat(),
  [60, -330, 90, -300, 130, -270, 92, -250, 84, -200, 100, -150, 90, -90, 60, -50, 40, -40, 44, 0, 14, 0, 16, -36, -20, -36, -24, 0, -50, 0, -44, -40, -90, -70, -130, -130, -190, -220, -150, -250, -80, -180, -20, -180, 10, -230, 20, -310],
  [70, -280, 104, -250, 170, -236, 108, -216, 96, -180, 120, -130, 110, -70, 70, -30, 40, -16, 46, 0, 10, 0, 10, -14, -30, -14, -34, 0, -64, 0, -60, -18, -110, -40, -160, -90, -200, -130, -140, -130, -70, -140, 0, -160, 24, -200, 26, -260],
  [110, -210, 150, -196, 196, -180, 150, -166, 110, -150, 60, -130, 30, -60, -20, 0, -50, 20, -46, -40, -30, -110, -90, -100, -150, -70, -200, -50, -180, -90, -130, -140, -70, -170, -20, -180, -60, -250, -110, -310, -120, -350, -50, -320, 20, -250, 60, -210]];
export const G0099EggShadowPlay: React.FC = () => {
  const t = useT(), q = t * 4, i = Math.floor(q) % 4, f = ease((q - Math.floor(q) - 0.5) / 0.5), P = SH[i].map((v, k) => v + (SH[(i + 1) % 4][k] - v) * f), sw = wave(t, 1) * 0.16, X0 = 1130, base = 820, rk = wave(t, 4) * 2.2;
  const pr = P.map((v, k) => k % 2 ? 690 + (v) * 1.5 - 30 : 0), px = P.map((v, k) => k % 2 ? 0 : X0 + 330 + v * 1.6 + P[k + 1] * -sw * 1.4), M0 = P.map((_, k) => k % 2 ? pr[k] : px[k]);
  const lx = 420 + wave(t, 1) * 90;
  return (
    <AbsoluteFill style={{background: '#efe2cf'}}><Svg>
      <defs>{rg('w', [[0, '#fff6e6'], [0.6, '#efdcc2'], [1, '#c9ae8f']], 0.62, 0.4, 0.75)}{lg('fl', [[0, '#d9e2ea'], [1, '#a9bccb']])}{rg('e', [[0, '#ffffff'], [0.5, '#f7ead8'], [0.85, '#d9bd9c'], [1, '#b0906f']], 0.32, 0.28, 0.8)}{rg('lg', [[0, '#fff', 0.9], [1, '#fff', 0]])}</defs>
      <rect width={W} height={H} fill="url(#w)" /><path d={`M${lx} -40L900 760H1920V-40Z`} fill="#fff" opacity={0.18} /><path d={sm(M0)} fill="#4f6a86" opacity={0.2} transform="translate(-6 -4) " stroke="#4f6a86" strokeWidth={22} strokeLinejoin="round" strokeOpacity={0.4} /><path d={sm(M0)} fill="#3f5872" opacity={0.78} />
      <rect y={690} width={W} height={390} fill="url(#fl)" /><path d="M0 690H1920" stroke="#8fa5b8" strokeWidth={4} /><path d={`M${X0 - 70} ${base + 4}L${X0 + 200} 690H${X0 + 440 + sw * 100}L${X0 + 84} ${base + 20}Z`} fill="#3f5872" opacity={0.4} />
      <g transform={`rotate(${rk} ${X0} ${base + 14})`}><path d={`M${X0} ${base - 300}C${X0 + 76} ${base - 300} ${X0 + 118} ${base - 170} ${X0 + 118} ${base - 100}C${X0 + 118} ${base - 30} ${X0 + 66} ${base + 14} ${X0} ${base + 14}C${X0 - 66} ${base + 14} ${X0 - 118} ${base - 30} ${X0 - 118} ${base - 100}C${X0 - 118} ${base - 170} ${X0 - 76} ${base - 300} ${X0} ${base - 300}Z`} fill="url(#e)" />{R(5, 60, (r, k) => { const a = r() * TAU, e = Math.sqrt(r()) * 0.92; return <circle key={k} cx={X0 + Math.cos(a) * e * 104} cy={base - 120 + Math.sin(a) * e * 126} r={1 + r() * 2.6} fill="#a5805f" opacity={0.5} />; })}<ellipse cx={X0 - 46 + wave(t, 1) * 8} cy={base - 200} rx={22} ry={42} transform={`rotate(18 ${X0 - 46} ${base - 200})`} fill="url(#lg)" /></g>
      <ellipse cx={X0} cy={base + 18} rx={84} ry={13} fill="#2f4459" opacity={0.5} />
      <path d={`M240 ${base + 120}H640L600 ${base + 150}H280Z`} fill="#8fa9bf" opacity={0} />{R(7, 26, (r, k) => { const u = (t + r()) % 1, z = r(); return <circle key={k} cx={500 + r() * 1100 + wave(t, 1, z) * 50} cy={720 - u * 640} r={1.5 + r() * 3.4} fill="#fff" opacity={Math.sin(u * Math.PI) * 0.8} />; })}
    </Svg></AbsoluteFill>
  );
};
