import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, mix, seq, sm, Sv} from './P0601StartCorral';

/** Bar rentak larian naik turun membentuk pemandangan bukit dan pokok. */
export const P0758PaceBars: React.FC = () => {
  const t = useT(), N = 48, BW = W / N, hh = (i: number, s: number) => { const u = i / N; return s === 2 ? 330 + 150 * Math.sin(TAU * (u * 2 - t)) + 62 * Math.sin(TAU * (u * 5 + 2 * t)) : s === 1 ? 470 + 130 * Math.sin(TAU * (u * 1 + t + 0.3)) + 60 * Math.sin(TAU * (u * 4 - t)) : 560 + 110 * Math.sin(TAU * (u * 2 + t + 0.6)) + 46 * Math.sin(TAU * (u * 7 - 2 * t)); };
  const line = seq(N, (i) => [(i + 0.5) * BW, H - 70 - hh(i, 2)]), run = fr(t) * N, ri = Math.floor(run), X = (q: number) => (q + 0.5) * BW, ry = H - 70 - lerp(hh(ri, 2), hh(ri + 1, 2), run - ri);
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#2a1458'], [0.5, '#6a2c8f'], [0.8, '#e0567a'], [1, '#ffa45f']]} /><G id="b2" s={[[0, '#ffc25f'], [0.4, '#ff8a4a'], [1, '#c93a6a']]} /><G id="b1" s={[[0, '#b5509f'], [1, '#6a2c8f']]} /><G id="b0" s={[[0, '#7a3fa8', 0.9], [1, '#42207a']]} /><G id="su" r s={[[0, '#fff3c8'], [0.5, '#ffd27a'], [1, '#ffb05f']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />{seq(7, (i) => <path key={i} d={`M0 ${200 + i * 110}H${W}`} stroke="#fff" strokeWidth={2} strokeDasharray="6 16" opacity={0.18} />)}
      {/* matahari = carta donut */}<g transform="translate(1390 300)"><circle r={118} fill="url(#su)" /><circle r={150} fill="none" stroke="#fff" strokeWidth={9} opacity={0.18} /><circle r={150} fill="none" stroke="#ffd27a" strokeWidth={9} strokeLinecap="round" strokeDasharray={`${942 * (0.5 + 0.3 * wave(t, 1))} 942`} transform={`rotate(${-90 + 360 * t})`} /><circle r={176} fill="none" stroke="#ff8a4a" strokeWidth={6} strokeLinecap="round" strokeDasharray={`${1105 * (0.45 + 0.25 * wave(t, 1, 0.3))} 1106`} transform={`rotate(${90 - 360 * t})`} /></g>
      {seq(N, (i) => { const h = hh(i, 0); return <rect key={i} x={i * BW + 3} y={H - 70 - h} width={BW - 6} height={h} rx={7} fill="url(#b0)" />; })}{seq(N, (i) => { const h = hh(i, 1); return <rect key={i} x={i * BW + 3} y={H - 70 - h} width={BW - 6} height={h} rx={7} fill="url(#b1)" />; })}
      {seq(N, (i) => { const h = hh(i, 2), on = Math.exp(-(((i - run + N * 1.5) % N - N / 2) ** 2) / 6); return <g key={i}><rect x={i * BW + 3} y={H - 70 - h} width={BW - 6} height={h} rx={7} fill="url(#b2)" />{on > 0.05 && <rect x={i * BW + 3} y={H - 70 - h} width={BW - 6} height={h} rx={7} fill="#fff3c8" opacity={0.65 * on} />}{i % 6 === 2 && <g transform={`translate(${(i + 0.5) * BW} ${H - 70 - h})`}><path d="M-4 0V-26H4V0Z" fill="#5b1f5f" /><path d={`M-24 -18L0 -78L24 -18Z`} fill="#7a2f7f" /><path d="M0 -78L24 -18H0Z" fill="#5b1f5f" /></g>}{i % 12 === 9 && <g transform={`translate(${(i + 0.5) * BW} ${H - 70 - h})`}><path d="M0 0V-86" stroke="#fff" strokeWidth={5} /><path d={`M2 -86L44 ${-72 + 5 * wave(t, 4, i)}L2 -54Z`} fill="#ffd27a" /></g>}</g>; })}
      <path d={sm(line)} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />
      <g transform={`translate(${X(run)} ${ry})`} opacity={Math.min(1, run * 1.2, (N - 1 - run) * 1.2 < 0 ? 0 : (N - 1 - run) * 1.2)}><circle r={34 + 6 * wave(t, 8)} fill="#fff" opacity={0.25} /><circle r={17} fill="#fff" /><circle r={9} fill="#e0567a" /><path d="M0 -30V-96" stroke="#fff" strokeWidth={4} /><rect x={-58} y={-150} width={116} height={54} rx={16} fill="#fff" />{seq(5, (i) => <rect key={i} x={-40 + i * 17} y={-110 - 24 * (0.5 + 0.5 * wave(t, 6, i * 0.17))} width={10} height={6 + 24 * (0.5 + 0.5 * wave(t, 6, i * 0.17))} rx={3} fill={mix('#e0567a', '#ff8a4a', i / 4)} />)}</g>
      <rect y={H - 72} width={W} height={72} fill="#2a1458" />{seq(25, (i) => <path key={i} d={`M${i * 80} ${H - 72}v${i % 4 ? 13 : 26}`} stroke="#fff" strokeWidth={4} opacity={0.6} />)}{seq(6, (i) => <rect key={i} x={i * 320 + 130} y={H - 36} width={64} height={9} rx={4} fill="#fff" opacity={0.35} />)}
    </Sv>
  );
};
