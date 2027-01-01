// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** sesumpah menukar warna mengikut kad tema | warna mengalir sepanjang badan | dahan | sisi | papercut | hijau, magenta | atas */
export const U0464ChameleonTheme: React.FC = () => {
  const t = useT();
  const C = ['#3fae6a', '#e0488b', '#f2a02c', '#3d86d8'], q = fr(t) * 4, n = Math.floor(q + 1e-6) % 4, f = q - Math.floor(q + 1e-6), cc = (u) => col(C[n], C[(n + 1) % 4], ss(0.45 + u * 0.35, 0.62 + u * 0.35, f)), eyeA = 30 * wave(t, 2);
  const cd = (i) => { const on = cl(1 - Math.abs(((q + 0.3 - i + 6) % 4) - 2) * 1.3 + 0.35); return <g key={i} transform={`translate(${640 + i * 330} ${330 - 26 * on}) rotate(${[-3, 2, -2, 3][i]}) scale(${1 + 0.07 * on})`}><rect x={-120} y={-150} width={240} height={300} rx={26} fill="#5a3b1e" opacity={0.22} transform="translate(12 18)" /><rect x={-120} y={-150} width={240} height={300} rx={26} fill="#fffdf8" /><rect x={-98} y={-128} width={196} height={130} rx={16} fill={C[i]} /><circle cx={52} cy={-84} r={20} fill="#fff" opacity={0.85} /><path d="M-98 2V-20L-40 -66L10 -24L44 -48L98 -6V2Z" fill="#fff" opacity={0.45} /><rect x={-98} y={28} width={130} height={18} rx={9} fill={C[i]} /><rect x={-98} y={60} width={180} height={12} rx={6} fill="#dccdb7" /><rect x={-98} y={84} width={150} height={12} rx={6} fill="#dccdb7" /><rect x={28} y={110} width={70} height={26} rx={13} fill={C[i]} /></g>; };
  const B = [[620, 742], [690, 690], [800, 640], [920, 618], [1040, 625], [1150, 660], [1230, 712]];
  return (
    <AbsoluteFill style={{background: '#f7ead8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bd" h c={`${cc(0).replace(/rgb\(|\)/g, '') && ''}#000,#000`} /></defs>
        <rect width={W} height={H} fill="#f7ead8" /><path d="M0 0H1920V90Q1500 150 960 96T0 130Z" fill="#efd9bd" />{[0, 1, 2, 3].map(cd)}
        <g fill="#5a3b1e" opacity={0.2} transform="translate(12 22)"><path d="M-20 900Q500 820 960 850T1940 800V850Q1400 900 960 905T-20 960Z" /></g><path d="M-20 900Q500 820 960 850T1940 800V850Q1400 900 960 905T-20 960Z" fill="#9a6236" /><path d="M-20 912Q500 836 960 866T1940 816" stroke="#b97d4a" strokeWidth={10} fill="none" />
        {[[120, 880, -1], [1660, 836, 1], [1800, 826, -1], [330, 850, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${4 * wave(t, 1, i / 4)}) scale(${s} 1)`}><path d="M0 0Q-50 -120 30 -210Q110 -120 0 0Z" fill="#2f7d55" /><path d="M0 0Q20 -110 30 -200" stroke="#57a87b" strokeWidth={6} fill="none" /></g>)}
        <g transform="translate(40 0)">{[[10, 18, '#5a3b1e', 0.22], [0, 0, null, 1]].map(([dx, dy, c, o], k) => <g key={k} transform={`translate(${dx} ${dy})`} opacity={o}>
          <path d="M1200 770Q1400 800 1400 680Q1390 590 1300 600Q1230 620 1250 680Q1270 720 1310 700Q1330 680 1312 662" fill="none" stroke={c ?? cc(1)} strokeWidth={46} strokeLinecap="round" />
          {[[820, 760, 800, 860], [1090, 770, 1130, 862]].map(([a, b, x, y], i) => <path key={i} d={`M${a} ${b}Q${a - 40} ${y - 30} ${x} ${y}`} stroke={c ?? sh(C[0], -0.3).replace(/.*/, cc(0.4 + i * 0.4))} strokeWidth={40} strokeLinecap="round" fill="none" />)}
          {c ? <path d="M560 760Q560 660 660 610Q660 560 720 590Q900 520 1100 590Q1250 660 1240 770Q1100 820 900 812Q700 820 560 760Z" fill={c} /> : A(12, (i) => <g key={i}><clipPath id={`b${i}`}><rect x={540 + i * 60} y={500} width={61} height={360} /></clipPath><path clipPath={`url(#b${i})`} d="M560 760Q560 660 660 610Q660 560 720 590Q900 520 1100 590Q1250 660 1240 770Q1100 820 900 812Q700 820 560 760Z" fill={cc(i / 12)} /></g>)}</g>)}
          {A(9, (i) => <path key={i} d={`M${760 + i * 50} ${574 - 22 * Math.sin(i / 8 * 3)}l20 -34l22 32Z`} fill={cc(0.3 + i * 0.07)} />)}{A(13, (i) => <circle key={i} cx={770 + (i * 73) % 420} cy={650 + (i * 41) % 110} r={12 + (i % 3) * 5} fill="#fff" opacity={0.28} />)}
          <path d="M566 766Q700 800 800 770" stroke="#fff" strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" /><circle cx={690} cy={680} r={46} fill="#fff" opacity={0.4} /><circle cx={690} cy={680} r={34} fill={cc(0.1)} /><circle cx={690 + 12 * Math.cos(eyeA / 20)} cy={680 + 12 * Math.sin(eyeA / 20)} r={13} fill="#20180f" /><circle cx={686 + 12 * Math.cos(eyeA / 20)} cy={675 + 12 * Math.sin(eyeA / 20)} r={4} fill="#fff" />
          {[[850, 782, 826, 862], [1120, 776, 1160, 858]].map(([a, b, x, y], i) => <g key={i}><path d={`M${a} ${b}Q${a + 30} ${y - 30} ${x} ${y}`} stroke={cc(0.45 + i * 0.4)} strokeWidth={42} strokeLinecap="round" fill="none" /><path d={`M${x - 26} ${y + 8}h50`} stroke={cc(0.45 + i * 0.4)} strokeWidth={26} strokeLinecap="round" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
