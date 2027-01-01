// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** bidai pintar mengawal cahaya bilik | bilah condong, jalur cahaya bergerak | bilik tidur | depan | gradien cahaya | kuning, lavender | kanan */
export const U0429BlindsSlider: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * t), N = 15, x0 = 180, y0 = 130, w = 560, sh0 = 42, th = 40 * (1 - k) + 5;
  return (
    <AbsoluteFill style={{background: '#b9a6d9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wl" h c="#cdbbe8,#b39dd6,#9a83c4" /><LG id="sk" c="#ffe9a8,#ffcf7a,#ffb37a" /><LG id="sl" c="#fdf8ff,#cbb9e6" /><LG id="lt" h c="#fff0b8dd,#fff0b800" /><LG id="fl" c="#8f76b8,#6f589c" /></defs>
        <rect width={W} height={H} fill="url(#wl)" /><rect width={W} height={H} fill="#2c1d55" opacity={0.3 * (1 - k)} /><rect y={900} width={W} height={180} fill="url(#fl)" /><rect y={886} width={W} height={16} fill="#e9def8" opacity={0.7} />
        {A(N, (i) => { const y = 180 + i * 46, g = 40 * k; return <path key={i} d={`M850 ${y}L1700 ${y + 190}V${y + 190 + g * 1.25}L850 ${y + g}Z`} fill="url(#lt)" opacity={0.85 * k} />; })}
        <rect x={x0 - 34} y={y0 - 34} width={w + 68} height={N * sh0 + 88} rx={14} fill="#f7f1ff" /><rect x={x0} y={y0} width={w} height={N * sh0 + 20} fill="url(#sk)" /><circle cx={x0 + 380} cy={y0 + 210} r={80} fill="#fffbe2" /><path d={`M${x0} ${y0 + 470}Q${x0 + 150} ${y0 + 380} ${x0 + 300} ${y0 + 460}T${x0 + w} ${y0 + 440}V${y0 + N * sh0 + 20}H${x0}Z`} fill="#d98a8f" /><path d={`M${x0} ${y0 + 550}Q${x0 + 200} ${y0 + 480} ${x0 + 380} ${y0 + 550}T${x0 + w} ${y0 + 530}V${y0 + N * sh0 + 20}H${x0}Z`} fill="#a8668a" />
        {A(N, (i) => { const y = y0 + 22 + i * sh0; return <g key={i}><rect x={x0 - 6} y={y - th / 2 + 4} width={w + 12} height={th} rx={Math.min(6, th / 2)} fill="#5a4388" opacity={0.25} /><rect x={x0 - 6} y={y - th / 2} width={w + 12} height={th} rx={Math.min(6, th / 2)} fill="url(#sl)" /></g>; })}
        {[0.18, 0.82].map((f) => <path key={f} d={`M${x0 + w * f} ${y0}V${y0 + N * sh0 + 10}`} stroke="#a794c8" strokeWidth={4} />)}<rect x={x0 - 12} y={y0 - 12} width={w + 24} height={34} rx={8} fill="#fff" /><rect x={x0 - 54} y={y0 + N * sh0 + 40} width={w + 108} height={26} rx={8} fill="#fff" />
        <g transform="translate(880 560)"><rect x={-46} y={-190} width={92} height={380} rx={46} fill="#6f589c" opacity={0.3} transform="translate(8 14)" /><rect x={-46} y={-190} width={92} height={380} rx={46} fill="#fbf7ff" /><rect x={-10} y={-140} width={20} height={280} rx={10} fill="#d9cbee" /><rect x={-10} y={140 - 280 * k} width={20} height={280 * k} rx={10} fill="#ffc44d" /><circle cy={140 - 280 * k} r={32} fill="#fff" stroke="#ffc44d" strokeWidth={8} /></g>
        <g><rect x={1180} y={760} width={760} height={170} rx={40} fill="#f5edff" /><rect x={1180} y={820} width={760} height={130} rx={20} fill={col('#8d78bd', '#b9a1e6', k)} /><rect x={1220} y={690} width={230} height={110} rx={44} fill="#fff" /><path d="M1180 950V990M1880 950V990" stroke="#5a4388" strokeWidth={22} /></g>
      </svg>
    </AbsoluteFill>
  );
};
