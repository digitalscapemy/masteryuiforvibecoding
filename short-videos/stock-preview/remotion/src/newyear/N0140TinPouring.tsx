import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, wave} from '../lib';
import {Svg, clamp, hold, mix, mod, sm} from './kit0104';
/** Dakwat dan basuh: timah lebur dituang ke air, membeku jadi bentuk bercabang, wap naik. */
const BL = Array.from({length: 120}, (_, i) => { const a = (i / 120) * TAU; return [Math.cos(a), Math.sin(a), 1 + 0.34 * Math.sin(a * 5 + 1) + 0.22 * Math.sin(a * 8 + 2.3) + 0.12 * Math.sin(a * 13)]; });
export const N0140TinPouring: React.FC = () => {
  const t = useT(), I = '#1c2433', q = mod(t + 0.55), pour = hold(q, 0.04, 0.1, 0.34, 0.4), gr = sm(0.12, 0.5, q) * (1 - sm(0.93, 1, q)), set = sm(0.4, 0.58, q), tilt = -26 * hold(q, 0, 0.08, 0.36, 0.46), by = 760 + 70 * sm(0.34, 0.6, q), wv = (x: number) => 600 + 6 * Math.sin(x * 0.02 + TAU * t * 3) * (0.5 + pour * 1.6);
  const blob = (k: number, r: number) => BL.map(([c, s, m], i) => { const w = mix(1, m, set) + 0.05 * Math.sin(i * 0.5 + TAU * t * 4) * (1 - set) * pour; return `${i ? 'L' : 'M'}${(900 + c * r * w * 1.5 * k).toFixed(1)} ${(by + s * r * w * 0.82 * k).toFixed(1)}`; }).join('') + 'Z';
  return (
    <AbsoluteFill style={{background: '#f4f1ea'}}>
      <Svg>
        <defs><linearGradient id="tn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#b9c4d2" /><stop offset="0.6" stopColor="#eef2f7" /><stop offset="1" stopColor="#7d8a9c" /></linearGradient></defs>
        {[[420, 380, 330, '#c5d8e6'], [1100, 760, 470, '#b5cfe2'], [1560, 300, 260, '#e3dccb']].map(([x, y, r, c], i) => <ellipse key={i} cx={+x + 14 * wave(t, 1, i * 0.3)} cy={+y} rx={+r * 1.3} ry={+r} fill={String(c)} opacity={0.4} />)}
        {Array.from({length: 24}, (_, i) => <path key={i} d={`M${120 + i * 74} ${1006 + (i % 3) * 8}l${46 + (i % 4) * 12} -3`} stroke={I} strokeWidth={3} opacity={0.5} />)}
        <clipPath id="bw140"><path d="M420 520C440 820 620 980 900 980C1180 980 1360 820 1380 520Z" /></clipPath>
        <path d="M420 520C440 820 620 980 900 980C1180 980 1360 820 1380 520Z" fill="#ffffff" opacity={0.75} />
        <g clipPath="url(#bw140)"><path d={`M380 1000V600${Array.from({length: 53}, (_, i) => `L${380 + i * 20} ${wv(380 + i * 20).toFixed(1)}`).join('')}V1000Z`} fill="#7fb0d0" opacity={0.6} /><path d="M380 850Q900 960 1420 850V1000H380Z" fill="#3f7ba5" opacity={0.35} />
          {Array.from({length: 26}, (_, i) => { const u = mod(t * 2 + i * 0.137); return <circle key={i} cx={760 + ((i * 47) % 290) + 20 * Math.sin(u * 9 + i)} cy={by - u * (by - 606)} r={4 + (i % 4) * 3.4} fill="#fff" stroke={I} strokeWidth={2.4} opacity={gr * Math.sin(u * Math.PI) * (1 - set * 0.55)} />; })}
          {gr > 0.01 && <g opacity={clamp(gr * 6)}><path d={blob(1.06, 118 * gr)} fill={I} /><path d={blob(1, 118 * gr)} fill="url(#tn)" /><path d={blob(0.62, 118 * gr)} fill="none" stroke="#7d8a9c" strokeWidth={4} opacity={set} /><path d={blob(0.34, 118 * gr)} fill="#fff" opacity={0.75} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={900 + 230 * Math.cos(i * 1.9 + 0.5)} cy={by + 74 * Math.sin(i * 1.9 + 0.5) + 20} r={(8 + (i % 3) * 5) * set * gr} fill="url(#tn)" stroke={I} strokeWidth={4} />)}</g>}</g>
        <path d={`M${420} 606${Array.from({length: 49}, (_, i) => `L${424 + i * 19.8} ${wv(424 + i * 19.8).toFixed(1)}`).join('')}`} fill="none" stroke={I} strokeWidth={4} /><path d="M420 520C440 820 620 980 900 980C1180 980 1360 820 1380 520" fill="none" stroke={I} strokeWidth={11} strokeLinecap="round" /><path d="M396 520H1404" stroke={I} strokeWidth={13} strokeLinecap="round" /><path d="M500 590C530 760 610 860 700 905" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.9} /><path d="M700 980H1100L1130 1010H670Z" fill="#fff" stroke={I} strokeWidth={8} />
        {pour > 0.01 && <path d={`M${892 - 13 * pour} 318C${896 - 12 * pour} 430 ${898 - 9 * pour + 3 * wave(t, 9)} 520 ${900 - 8 * pour} ${by - 20}H${900 + 8 * pour}C${902 + 9 * pour + 3 * wave(t, 9)} 520 ${906 + 12 * pour} 430 ${910 + 13 * pour} 318Z`} fill="url(#tn)" stroke={I} strokeWidth={4.5} />}
        <g transform={`rotate(${tilt} 930 300)`}><path d="M930 214H1190C1190 330 1130 372 1060 372C990 372 940 336 930 262L896 236Z" fill="#4a5262" stroke={I} strokeWidth={9} strokeLinejoin="round" /><path d="M946 234H1172Q1170 262 1160 276H952Z" fill="url(#tn)" stroke={I} strokeWidth={4} /><path d="M1180 236L1700 150" stroke={I} strokeWidth={34} strokeLinecap="round" /><path d="M1196 232L1690 150" stroke="#b98a5a" strokeWidth={17} strokeLinecap="round" /><path d="M1010 356Q1080 372 1130 330" stroke="#8a94a6" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
        {[0, 1, 2, 3].map((i) => { const k = sm(0.14, 0.3, q) * (1 - sm(0.72, 0.95, q)); return <path key={i} d={Array.from({length: 26}, (_, j) => `${j ? 'L' : 'M'}${640 + i * 170 + Math.sin(j * 0.36 - TAU * (t * 3 + i * 0.27)) * (8 + j * 2.6)} ${570 - j * 15 * k}`).join('')} stroke="#8fa0b5" strokeWidth={13 - i} fill="none" strokeLinecap="round" opacity={0.42 * k} />; })}
      </Svg>
    </AbsoluteFill>
  );
};
