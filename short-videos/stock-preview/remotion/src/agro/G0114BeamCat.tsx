import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Siluet cahaya: kucing berjalan atas alang bumbung bangsal, habuk emas, merpati terkejut terbang. */
const DU = R(5, 130, (r) => [r() * W, r(), r(), 1.5 + r() * 4.5]);
export const G0114BeamCat: React.FC = () => {
  const t = useT(), K = '#1f0f08', k = 10, S = 118, D = 2500, u0 = (t + 0.42) % 1, x = -330 + u0 * D, dx0 = D / k, yb = 560;
  const leg = (X: number, p: number, h: boolean, c: string) => { const s2 = dx0 * 0.62 / 1.25, [dx, dy] = gait(t * k + p, s2, 30), fx = X + dx, fy = dy - 6, [kx, ky] = ik(X, -104, fx, fy - 14, 56, 50, h ? 1 : -1); return <path key={X + p} d={tube([X, -104, kx, ky, fx, fy - 10, fx + 8, fy], h ? [27, 13, 9, 9] : [20, 12, 9, 9])} fill={c} />; }; void S;
  const rc = (q: number) => wave(t, 2, q);
  return (
    <AbsoluteFill style={{background: '#4a230e'}}><Svg>
      <defs>{rg('w', [[0, '#fff7cf'], [0.5, '#ffd27a'], [1, '#e88a2e']], 0.5, 0.5, 0.6)}{lg('b', [[0, '#7a3a14'], [0.5, '#a5521c'], [1, '#3a1a0a']])}{lg('ry', [[0, '#ffe7a8', 0.6], [1, '#ffe7a8', 0]])}{rg('bw', [[0, '#ffcf7a', 0.6], [1, '#ffcf7a', 0]])}</defs><rect width={W} height={H} fill="url(#b)" />
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M960 -120L${i * 300 - 1000} 1100`} stroke="#2a1206" strokeWidth={9} opacity={0.35} />)}
      <circle cx={960} cy={300} r={760} fill="url(#bw)" /><path d="M780 470V250A180 180 0 0 1 1140 250V470Z" fill="url(#w)" /><path d="M780 470V250A180 180 0 0 1 1140 250V470ZM960 70V470M780 290H1140" stroke={K} strokeWidth={17} fill="none" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${800 + i * 70} 250L${300 + i * 330 + rc(i * 0.2) * 30} 1100H${480 + i * 330 + rc(i * 0.2) * 30}L${850 + i * 70} 250Z`} fill="url(#ry)" opacity={0.28} />)}
      <path d="M-40 760L960 -60L1960 760L1960 660L960 -160L-40 660Z" fill={K} /><path d={`M0 ${yb}H1920V${yb + 74}H0Z`} fill={K} /><path d={`M0 ${yb + 4}H1920`} stroke="#ffb65a" strokeWidth={6} opacity={0.75} /><path d={`M${240} ${yb + 74}V1080H${320}V${yb + 74}ZM${1600} ${yb + 74}V1080H${1680}V${yb + 74}Z`} fill={K} /><path d={`M320 ${yb + 240}L470 ${yb + 74}H410L320 ${yb + 170}ZM1600 ${yb + 240}L1450 ${yb + 74}H1510L1600 ${yb + 170}Z`} fill={K} />
      <g><path d={`M1330 ${yb + 74}q${rc(0) * 20} 90 ${rc(0.1) * 46} 190`} stroke={K} strokeWidth={9} fill="none" /><g transform={`translate(${1330 + rc(0.1) * 46} ${yb + 264}) rotate(${-rc(0.1) * 10})`}><path d="M-34 0H34L44 90Q0 110 -44 90Z" fill={K} /><path d="M-24 10H24L32 82Q0 94 -32 82Z" fill="#ffb65a" opacity={0.7 + 0.2 * wave(t, 9)} /><path d="M-20 0Q0 -44 20 0" stroke={K} strokeWidth={7} fill="none" /></g></g>
      {[520, 590, 1500].map((X, i) => { const d = x + 160 - X, fl = d > -190 && d < 1400 && i < 3 ? Math.min(1, (d + 190) / 500) : 0, f = wave(t, 24, i * 0.3), X2 = X + fl * 500, Y2 = yb - fl * 560 - Math.sin(fl * 3) * 30, bk = d > 1400; return fl >= 1 && !bk ? null : <g key={i} transform={`translate(${fl ? X2 : X} ${fl ? Y2 : yb}) scale(${i === 2 ? -1 : 1} 1)`} opacity={fl ? 1 - fl : 1} fill={K}><path d={sm([-54, -20, -84, -6, -48, -6, -10, 0, 20, -14, 34, -40, 30, -66, 12, -76, 0, -62, -4, -44, -30, -36])} /><path d="M28 -66L48 -60L30 -54Z" />{fl > 0 && <path d={`M-20 -30C-30 ${-60 - f * 70} -80 ${-60 - f * 90} -110 ${-50 - f * 70}C-80 -20 -40 -10 0 -20Z`} />}</g>; })}
      <g transform={`translate(${x} ${yb + 4}) scale(1.25)`}>{leg(72, 0.25, false, '#2f1a10')}{leg(-92, 0, true, '#2f1a10')}
        <path d={`M-112 -126C-160 -130 -176 ${-190} -160 -240C${-150 + rc(0) * 10} -276 ${-186 + rc(0.1) * 30} -300 ${-206 + rc(0.15) * 34} -290`} stroke={K} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={sm([-124, -130, -80, -152, -10, -142, 50, -156, 104, -150, 112, -116, 80, -88, 20, -84, -50, -88, -110, -84])} fill={K} /><path d={`M-120 -138C-80 -158 -10 -148 50 -162C80 -168 100 -160 112 -170`} stroke="#ffb65a" strokeWidth={4} fill="none" opacity={0.85} strokeLinecap="round" />
        <g transform={`rotate(${wave(t, k) * 2.5} 104 -150)`}><path d={sm([78, -140, 96, -190, 128, -212, 164, -202, 182, -174, 172, -152, 140, -142, 110, -120])} fill={K} /><path d="M104 -196L100 -240L130 -210ZM136 -210L150 -248L164 -202Z" fill={K} /><path d="M104 -200L101 -236M150 -244L163 -206M164 -202Q178 -192 182 -174" stroke="#ffb65a" strokeWidth={3.4} fill="none" opacity={0.85} /><ellipse cx={156} cy={-180} rx={6} ry={7} fill="#ffe27a" /><path d="M172 -164l34 -6M170 -160l34 6" stroke={K} strokeWidth={2.4} /></g>
        {leg(92, 0.75, false, K)}{leg(-104, 0.5, true, K)}</g>
      {DU.map(([X, p, q, r], i) => { const u = (t + p) % 1; return <circle key={i} cx={X + wave(t, 1, q) * 60} cy={1100 - u * 1120} r={r} fill="#ffe9a8" opacity={Math.sin(u * Math.PI) * (0.3 + 0.6 * Math.max(0, wave(t, 3, q)))} />; })}
    </Svg></AbsoluteFill>
  );
};
