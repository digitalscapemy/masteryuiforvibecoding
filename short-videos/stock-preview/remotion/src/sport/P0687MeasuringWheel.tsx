import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, seq, sm, Sv} from './P0601StartCorral';

/** Roda ukur laluan bergolek sendiri; tanda cat muncul setiap jarak tetap. */
export const P0687MeasuringWheel: React.FC = () => {
  const t = useT(), R = 210, GAP = 960, N = 4, sc = t * GAP * N, wx = 960, gy = 862, rot = (sc / (GAP / 2)) * 180, rot2 = rot; void rot2;
  const par = (k: number, el: React.ReactNode, lp: number) => <g transform={`translate(${-fr((sc * k) / lp) * lp} 0)`}>{seq(Math.ceil(W / lp) + 2, (i) => <g key={i} transform={`translate(${i * lp} 0)`}>{el}</g>)}</g>;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#8fd0ea'], [0.7, '#e6f6ee']]} /><G id="rd" s={[[0, '#5d6878'], [1, '#3b4452']]} /><G id="yl" a={[0, 0, 1, 1]} s={[[0, '#ffe066'], [0.6, '#f5b81c'], [1, '#c98708']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={360} cy={220} r={78} fill="#fff7d2" /><circle cx={360} cy={220} r={120 + 6 * wave(t, 1)} fill="#fff7d2" opacity={0.4} />
      {par(0.25, <><path d={sm([[0, 560], [160, 440], [330, 520], [520, 400], [740, 520], [960, 560]]) + 'V800H0Z'} fill="#a9d8c0" /></>, 960)}
      {par(0.5, <>{[90, 330, 610, 830].map((x, i) => <g key={i} transform={`translate(${x} 700) scale(${0.8 + (i % 2) * 0.3})`}><rect x={-7} y={-60} width={14} height={66} fill="#8a6a4e" /><ellipse cy={-130} rx={58} ry={88} fill={i % 2 ? '#4fae82' : '#62bd90'} /><ellipse cx={16} cy={-124} rx={38} ry={74} fill="#2f8a66" opacity={0.25} /></g>)}<path d="M0 690H960V800H0Z" fill="#7cc79d" /></>, 960)}
      <rect y={720} width={W} height={60} fill="#dfe6ea" /><rect y={720} width={W} height={10} fill="#fff" /><rect y={776} width={W} height={304} fill="url(#rd)" />
      {par(1, <>{[0, 320, 640].map((x) => <g key={x}><path d={`M${x + 40} 728h14v-96h-14Z`} fill="#f2f5f7" /><path d={`M${x + 54} 636l62 ${18}l-62 20Z`} fill={x === 320 ? '#2f86b5' : '#f0603f'} /></g>)}{seq(8, (i) => <path key={i} d={`M${i * 120} 1006h66l-10 16h-66Z`} fill="#fff" opacity={0.75} />)}{seq(20, (i) => <circle key={i} cx={fr(i * 0.618) * 960} cy={800 + fr(i * 0.377) * 260} r={3} fill="#8b97a8" opacity={0.6} />)}</>, 960)}
      {/* tanda cat biru: muncul selepas roda melaluinya */}
      {seq(5, (i) => { const k = Math.floor(sc / (GAP / 2)) + i - 3, x = k * (GAP / 2) - sc + wx, age = clamp((wx - x) / 90); return age > 0 ? <g key={i}><path d={`M${x - 30} ${gy + 14}h60l${16 * 1} 62h-60Z`} fill="#37c0ea" opacity={0.95} transform={`translate(0 0)`} clipPath={undefined} style={{transformOrigin: `${x}px ${gy + 14}px`, transform: `scaleY(${ease(age)})`}} /><path d={`M${x + 64} ${gy + 30}l26 14l-16 14`} stroke="#37c0ea" strokeWidth={9} fill="none" strokeLinecap="round" opacity={age} />{age < 1 && seq(6, (q) => <circle key={q} cx={x + 20 + (q - 2.5) * 26 * age} cy={gy + 10 - 60 * age * (1 - age) * (2 + q % 3)} r={6 * (1 - age)} fill="#37c0ea" />)}</g> : null; })}
      <ellipse cx={wx + 20} cy={gy + 8} rx={250} ry={17} fill="#1c232d" opacity={0.45} />
      {/* pemegang */}
      <g transform={`translate(0 ${3 * Math.sin(TAU * 16 * t)})`}><path d={`M${wx} ${gy - R}L${wx - 430} 210`} stroke="#2b3440" strokeWidth={26} strokeLinecap="round" /><path d={`M${wx - 6} ${gy - R - 8}L${wx - 430} 202`} stroke="#8fa0b3" strokeWidth={8} strokeLinecap="round" /><path d={`M${wx - 424} 222L${wx - 500} 152Q${wx - 522} 130 ${wx - 548} 138`} stroke="#e2452f" strokeWidth={36} fill="none" strokeLinecap="round" />
        <g transform={`translate(${wx - 176} ${gy - R - 246 + 30}) rotate(48.5)`}><rect x={-76} y={-46} width={152} height={92} rx={16} fill="#2b3440" /><rect x={-62} y={-32} width={124} height={64} rx={7} fill="#dff3e6" />{seq(5, (i) => { const k = Math.floor(fr((sc / 240) * [1, 0.5, 0.25, 0.25, 0.25][4 - i]) * 4); return <g key={i}><rect x={-54 + i * 22} y={-25} width={18} height={50} rx={3} fill="#fff" stroke="#9db8ab" strokeWidth={2} />{seq(4, (q) => <rect key={q} x={-50 + i * 22} y={15 - q * 11} width={10} height={7} fill={q <= k ? '#2f8a66' : '#dfe9e3'} />)}</g>; })}</g></g>
      {/* roda */}
      <g transform={`translate(${wx} ${gy - R + 6}) rotate(${rot})`}><circle r={R} fill="#1f262f" /><circle r={R - 20} fill="url(#yl)" />{seq(5, (i) => <path key={i} d={`M${Math.cos(i / 5 * TAU + 0.3) * 62} ${Math.sin(i / 5 * TAU + 0.3) * 62}L${Math.cos(i / 5 * TAU + 0.18) * (R - 46)} ${Math.sin(i / 5 * TAU + 0.18) * (R - 46)}A${R - 46} ${R - 46} 0 0 1 ${Math.cos((i + 1) / 5 * TAU - 0.18) * (R - 46)} ${Math.sin((i + 1) / 5 * TAU - 0.18) * (R - 46)}L${Math.cos((i + 1) / 5 * TAU - 0.3) * 62} ${Math.sin((i + 1) / 5 * TAU - 0.3) * 62}Z`} fill="#cfe6e2" stroke="#b67c08" strokeWidth={5} strokeLinejoin="round" />)}{seq(40, (i) => <path key={i} d={`M0 ${-R + 3}v13`} stroke="#4b5766" strokeWidth={7} transform={`rotate(${i * 9})`} />)}<path d={`M0 ${-R + 26}L16 ${-R + 54}H-16Z`} fill="#e2452f" /></g>
      <path d={`M${wx - 26} ${gy - R + 6}L${wx - 30} ${gy - R - 22}H${wx + 20}L${wx + 26} ${gy - R + 6}Z`} fill="#2b3440" /><circle cx={wx} cy={gy - R + 6} r={38} fill="#2b3440" /><circle cx={wx} cy={gy - R + 6} r={17} fill="#dfe6ea" />
      <rect y={1074} width={W} height={6} fill="#222a34" />
    </Sv>
  );
};
