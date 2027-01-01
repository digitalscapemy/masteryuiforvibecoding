// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** bilah pelayan mengembang seperti akordion | bilah merenggang dan merapat | pentas | tiga suku | gradien 3D | merah, emas | atas */
export const U0523BladeAccordion: React.FC = () => {
  const t = (useT() + 0.2) % 1;
  const N = 13, e = 0.5 - 0.5 * Math.cos(TAU * t * 2), a = 1160 * (0.52 + 0.48 * e), X = (i) => 960 + ((i - (N - 1) / 2) / (N - 1)) * a * (1 + 0.0) - 60, an = (i) => 0.34 + 0.5 * e;
  return (
    <AbsoluteFill style={{background: '#1a0507'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.5" cy="0.45" r="0.75" c="#7a1016,#3a080c,#140305" /><LG id="f" h c="#ff5a4a,#c31b20,#7a0c12" /><LG id="s" h c="#5a080d,#a8151b,#3a0508" /><LG id="g" c="#fff0b0,#e0a63a,#8a5a14" /><LG id="tp" h c="#ff9a86,#d9302c" /><LG id="fl" c="#4a0a0e,#140305" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 840H1920V1080H0Z" fill="url(#fl)" /><ellipse cx={960} cy={880} rx={820} ry={70} fill="#ff5a4a" opacity={0.12} />
        {A(N, (i) => { const x = X(i), w = 46, dx = 96 * Math.cos(1.15 - an(i) * 0.6), dy = 40, y0 = 300, h = 540, b = 14 * Math.sin(TAU * (t * 2 - i / 13)); return <g key={i} transform={`translate(0 ${b})`}><g opacity={0.22} transform={`translate(0 ${2 * (y0 + h) - 2 * b}) scale(1 -1)`}><path d={`M${x} ${y0 + 360}h${w}V${y0 + h}h${-w}Z`} fill="#c31b20" /></g><path d={`M${x + w} ${y0}L${x + w + dx} ${y0 - dy}V${y0 + h - dy - 10}L${x + w} ${y0 + h}Z`} fill="url(#s)" />{A(5, (j) => <path key={j} d={`M${x + w + dx * 0.2} ${y0 + 80 + j * 84 - dy * 0.2}L${x + w + dx * 0.82} ${y0 + 80 + j * 84 - dy * 0.82}v44L${x + w + dx * 0.2} ${y0 + 124 + j * 84 - dy * 0.2}Z`} fill="#2a0406" opacity={0.6} />)}<path d={`M${x} ${y0}L${x + dx} ${y0 - dy}H${x + w + dx}L${x + w} ${y0}Z`} fill="url(#tp)" /><rect x={x} y={y0} width={w} height={h} rx={5} fill="url(#f)" /><rect x={x + 9} y={y0 + 24} width={w - 18} height={86} rx={9} fill="url(#g)" /><rect x={x + 15} y={y0 + 34} width={w - 30} height={66} rx={6} fill="#5a080d" />{A(9, (j) => <rect key={j} x={x + 11} y={y0 + 140 + j * 26} width={w - 22} height={11} rx={4} fill="#3a0508" opacity={0.8} />)}{[0, 1, 2].map((j) => <circle key={j} cx={x + w / 2} cy={y0 + 400 + j * 30} r={7} fill={['#7dffb0', '#ffd76a', '#ffffff'][j]} opacity={0.35 + 0.65 * pulse(fr(t * 2 - i / 13 + j * 0.06), 0.5, 0.14)} />)}<rect x={x + 9} y={y0 + h - 44} width={w - 18} height={14} rx={5} fill="url(#g)" /><path d={`M${x + 5} ${y0 + 8}V${y0 + h - 10}`} stroke="#ffb0a0" strokeWidth={3} opacity={0.6} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
