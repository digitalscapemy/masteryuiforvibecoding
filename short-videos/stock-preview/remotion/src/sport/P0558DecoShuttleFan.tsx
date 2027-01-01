import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';
import {mod, clamp, rnd, arr, Grain, Svg, RG} from './bm';

export const P0558DecoShuttleFan: React.FC = () => {
  const t = useT(), G = 'url(#g)', N = 17, X = 960, Y = 800;
  return (
    <AbsoluteFill><Svg bg="#0c0b0d">
      <defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={1920} y2={1080}><stop offset={0} stopColor="#fbe7ac" /><stop offset={clamp(0.25 + 0.15 * wave(t, 1))} stopColor="#c48d2c" /><stop offset={clamp(0.5 + 0.18 * wave(t, 1))} stopColor="#fff3c9" /><stop offset={clamp(0.78 + 0.12 * wave(t, 1))} stopColor="#b57d20" /><stop offset={1} stopColor="#f2d48a" /></linearGradient><RG id="h" s={[[0, '#d9a441', 0.4], [1, '#d9a441', 0]]} /></defs>
      <rect width={W} height={H} fill="#0e0d10" /><circle cx={X} cy={Y} r={980} fill="url(#h)" />
      {arr(36, (i) => { const a = -90 + (i - 17.5) * 5.4, k = 0.5 + 0.5 * wave(t, 2, Math.abs(i - 17.5) / 18); return <path key={i} d="M0 -560V-1240" stroke={G} strokeWidth={i % 2 ? 3 : 9} opacity={0.25 + 0.75 * k} transform={`translate(${X} ${Y}) rotate(${a + 90})`} />; })}
      {[600, 626].map((r) => <path key={r} d={`M${X - r} ${Y}A${r} ${r} 0 0 1 ${X + r} ${Y}`} stroke={G} strokeWidth={r === 600 ? 11 : 4} fill="none" />)}
      {arr(N, (i) => { const a = (i - (N - 1) / 2) * 7.3, p = 1 + 0.018 * wave(t, 2, -Math.abs(i - 8) / 16); return <g key={i} transform={`translate(${X} ${Y + 30}) rotate(${a}) scale(${p})`}><path d="M-9 -150L-44 -500Q-36 -566 0 -576Q36 -566 44 -500L9 -150Z" fill={i % 2 ? '#17151a' : '#221d16'} stroke={G} strokeWidth={6} /><path d="M0 -150V-566" stroke={G} strokeWidth={6} />{arr(5, (j) => <path key={j} d={`M0 ${-420 - j * 26}L${-26 - j * 2} ${-446 - j * 26}M0 ${-420 - j * 26}L${26 + j * 2} ${-446 - j * 26}`} stroke={G} strokeWidth={3.4} />)}<path d="M-26 -330Q0 -346 26 -330M-20 -270Q0 -284 20 -270" stroke={G} strokeWidth={6} fill="none" /></g>; })}
      <path d={`M${X - 130} ${Y - 120}H${X + 130}L${X + 118} ${Y}A118 118 0 0 1 ${X - 118} ${Y}Z`} fill={G} /><path d={`M${X - 130} ${Y - 120}H${X + 130}V${Y - 86}H${X - 126}Z`} fill="#0e0d10" stroke={G} strokeWidth={6} /><path d={arr(7, (i) => `M${X - 90 + i * 30} ${Y - 70}V${Y + 60 + 30 * Math.sin(((i + 0.5) / 7) * Math.PI)}`).join('')} stroke="#0e0d10" strokeWidth={7} />
      {[0, 1].map((k) => <g key={k} transform={k ? 'translate(1920 0) scale(-1 1)' : undefined} stroke={G} fill="none" strokeWidth={8}><path d="M40 1040V40H520M70 1010V70H460M40 1040H640L700 980H820" /><path d="M110 110H230V150H150V230H110ZM110 970H230V930H150V850H110Z" strokeWidth={6} /><path d="M70 700L160 790L70 880M110 740L160 790L110 840" /><path d="M100 300V620M130 340V580M160 380V540" strokeWidth={6} /></g>)}<path d="M700 980H1220M760 1010H1160M820 1040H1100" stroke={G} strokeWidth={7} />
      {arr(20, (i) => { const q = rnd(i + 2), k = pulse(mod(t * 2), q(), 0.05); return <path key={i} d="M0 -26L3 -3L26 0L3 3L0 26L-3 3L-26 0L-3 -3Z" fill="#fff6d5" transform={`translate(${200 + q() * 1520} ${80 + q() * 560}) scale(${(k + 0.001).toFixed(3)})`} />; })}
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
