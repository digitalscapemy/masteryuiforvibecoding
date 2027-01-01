import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Malam tundra: rusa kutub ternakan mengais salji mencari liken di bawah aurora. */
const SN = R(4, 130, (r) => [r() * W, r(), 1 + Math.floor(r() * 2), 2 + r() * 4, r()]);
const ST = R(5, 120, (r) => [r() * W, r() * 560, 1 + r() * 2.4, r()]);
export const G0083ReindeerLichen: React.FC = () => {
  const t = useT(), dig = wave(t, 8) * gate(t * 2, 0.05, 0.15, 0.6, 0.72), dn = gate(t * 2, 0.1, 0.3, 0.62, 0.85);
  const ant = (s: number, c: string) => <g transform={`scale(${s} 1)`}><path d={tube([0, 0, 50, -50, 64, -130, 30, -210, 70, -270], [13, 12, 11, 9, 3])} fill={c} /><path d={tube([54, -60, 110, -60, 150, -96], [9, 8, 3])} fill={c} /><path d={tube([62, -130, 116, -150, 138, -196], [8, 7, 3])} fill={c} /><path d={tube([36, -206, -6, -240, -14, -284], [8, 7, 3])} fill={c} /></g>;
  const deer = (x: number, y: number, s: number, f: number, h: number, c: string, d: string, lt: string, act: number) => <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}><ellipse cy={8} rx={250} ry={18} fill="#0a1a33" opacity={0.45} />
    {[[-150, 1], [110, 1]].map(([X], i) => <path key={i} d={tube([X, -190, X - 8, -90, X + 2, 0], [34, 15, 15])} fill={mix(c, '#0a1428', 0.4)} />)}<path d={tube([-190, -190, -206, -100, -190, 0], [46, 17, 16])} fill={c} /><path d={tube([150, -200, 168 + act * 20, -110, 176 + act * 54, -6], [34, 16, 16])} fill={c} /><path d={`M-214 8h46l-6 -22h-32zM${150 + act * 54} 8h52l-8 -22h-36z`} fill="#14182a" />
    <path d={sm([-230, -270, -160, -312, -20, -306, 110, -320, 190, -290, 200, -210, 150, -150, 30, -130, -120, -132, -210, -170])} fill={c} /><path d={sm([-210, -170, -80, -134, 60, -138, 150, -166, 40, -180, -100, -180])} fill={lt} opacity={0.75} /><path d={sm([-226, -262, -262, -250, -256, -216, -224, -224])} fill={lt} />
    <g transform={`rotate(${h} 160 -270)`}><path d={sm([120, -310, 190, -360, 250, -392, 290, -340, 250, -260, 190, -190, 140, -210])} fill={lt} /><path d={hairs([190, -190, 240, -250, 270, -300], 24, 46, 3, 0, false)} stroke={lt} strokeWidth={7} strokeLinecap="round" fill="none" /><g transform="translate(262 -408)">{ant(-0.9, mix(d, '#0a1428', 0.3))}{ant(0.9, d)}</g><path d={sm([226, -420, 290, -428, 340, -384, 390, -336, 394, -306, 360, -298, 306, -322, 256, -336])} fill={c} /><path d={sm([362, -344, 396, -330, 398, -306, 366, -298])} fill={lt} /><path d={sm([250, -410, 196, -424, 166, -400, 200, -384, 244, -386])} fill={c} /><circle cx={314} cy={-384} r={8} fill="#0a0f1c" /><circle cx={317} cy={-387} r={3} fill="#fff" /><circle cx={388} cy={-322} r={7} fill="#1a1420" /></g></g>;
  return (
    <AbsoluteFill style={{background: '#0b1b3a'}}><Svg>
      <defs>{lg('s', [[0, '#071230'], [0.6, '#15406b'], [1, '#3f7f96']])}{lg('au', [[0, '#3fe0a0', 0], [0.6, '#5ff0b0', 0.6], [1, '#9ffce0', 0]])}{lg('a2', [[0, '#9a6af0', 0], [0.6, '#6fb0f0', 0.45], [1, '#5ff0b0', 0]])}{lg('sn', [[0, '#a9d9e2'], [1, '#4f86ae']])}</defs><rect width={W} height={H} fill="url(#s)" />
      {ST.map(([x, y, r, q], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.5 + 0.5 * wave(t, 3, q)} />)}
      {[0, 1].map((b) => Array.from({length: 64}, (_, i) => { const u = i / 63, x = u * 2100 - 90, f = (v: number) => 420 - b * 90 + Math.sin(v * 7 + b * 2 + 0.6 * Math.sin(t * TAU + v * 4)) * 90, h = 260 + 130 * wave(t, 2, u * 2.2 + b * 0.3) + b * 60; return <path key={b + '-' + i} d={`M${x} ${f(u) - h}H${x + 36}V${f(u + 1 / 63)}L${x} ${f(u)}Z`} fill={b ? 'url(#a2)' : 'url(#au)'} opacity={0.5 + 0.4 * wave(t, 3, u * 3)} />; }))}
      <path d="M0 720L260 560L440 650L720 520L1000 670L1300 540L1560 660L1800 580L1920 640V1080H0Z" fill="#2a5a82" /><path d="M260 560L320 592L280 620L230 600L190 604ZM720 520L800 564L750 590L700 566L640 560ZM1300 540L1380 580L1320 610L1270 580L1230 574Z" fill="#c9eef0" opacity={0.8} />
      <path d="M0 800C400 750 900 800 1300 770S1800 760 1920 780V1080H0Z" fill="url(#sn)" />{deer(470, 846, 0.5, 1, 48, '#4f5a72', '#8a7a6a', '#a9b9c9', 0)}{deer(760, 836, 0.42, -1, 4, '#5f6a80', '#8a7a6a', '#b9c6d2', 0)}
      <path d="M0 900C500 850 1000 910 1920 860V1080H0Z" fill="#8fc6d9" />{deer(1260, 980, 1.2, 1, 14 + dn * 44, '#6b5f66', '#c9a983', '#d9d3cc', dig)}
      <path d="M0 1010C300 980 900 1040 1400 1004S1800 1000 1920 1010V1080H0Z" fill="#dff4f5" />{R(7, 26, (r, i) => { const x = 1330 + r() * 420, y = 1000 + r() * 40; return <path key={i} d={`M${x} ${y}q-10 -14 -20 -12M${x} ${y}q0 -20 4 -28M${x} ${y}q10 -14 22 -14`} stroke={i % 2 ? '#a9c9a0' : '#e0e6c0'} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      {R(8, 30, (r, i) => { const u = (t * 8 + r()) % 1, v = r(); return <circle key={i} cx={1480 - u * (150 + v * 220)} cy={980 - Math.sin(u * Math.PI) * (50 + r() * 130)} r={(5 + v * 10) * (1 - u * 0.5)} fill="#fff" opacity={(1 - u) * gate(t * 2, 0.05, 0.15, 0.6, 0.7)} />; })}
      {SN.map(([x, p, k, r, q], i) => <circle key={i} cx={x + wave(t, k, q) * 30} cy={((t * k + p) % 1) * 1140 - 30} r={r} fill="#fff" opacity={0.8} />)}
    </Svg></AbsoluteFill>
  );
};
