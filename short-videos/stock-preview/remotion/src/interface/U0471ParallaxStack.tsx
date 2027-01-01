// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** lapisan hutan dalam bingkai tetingkap | lapisan menatal berlainan laju | tetingkap | depan | papercut | hijau, pic | atas */
export const U0471ParallaxStack: React.FC = () => {
  const t = useT();
  const C = ['#f2b79a', '#d99a86', '#8fae94', '#5d9079', '#37705f', '#1f4f47'];
  const lay = (i, y, a, n, sp) => { const x = -fr(t * sp) * 1920; const f = (u) => y + a * Math.sin(TAU * u * n) + a * 0.45 * Math.sin(TAU * u * (n * 2 + 1) + i); const p = [0, 1].map((k) => A(33, (j) => [x + k * 1920 + j * 60, f(j / 32)])).flat(); return <g key={i}><g fill="#16302b" opacity={0.2} transform="translate(0 -9)"><path d={pts([...p, [x + 3840, 1100], [x, 1100]])} /></g><path d={pts([...p, [x + 3840, 1100], [x, 1100]])} fill={C[i]} />
    {i > 1 && [0, 1].map((k) => A(11 - i, (j) => { const r = mulberry32(i * 20 + j), u = (j + 0.2 + r() * 0.6) / (11 - i), px = x + k * 1920 + u * 1920, h = (90 + r() * 70) * (0.6 + i * 0.32); return px < -200 || px > 2100 ? null : <g key={`${k}${j}`} transform={`translate(${px} ${f(u) + 8})`}><rect x={-h * 0.035} y={-h * 0.2} width={h * 0.07} height={h * 0.22} fill={C[i]} />{[0, 1, 2].map((q) => <path key={q} d={`M0 ${-h * (1 - q * 0.26)}L${h * (0.17 + q * 0.06)} ${-h * (0.56 - q * 0.2)}H${-h * (0.17 + q * 0.06)}Z`} fill={C[i]} />)}</g>; }))}
    {i === 4 && [0, 1].map((k) => { const px = x + k * 1920 + 620, yy = f(620 / 1920); return <g key={k} transform={`translate(${px} ${yy + 6}) scale(1.2)`} fill="#f2d2b0"><path d="M-60 -90Q0 -108 46 -92L70 -150L92 -156L112 -138L92 -126L72 -70Q60 -50 52 -48L56 0H44L34 -46H-30L-40 0H-52L-50 -50Q-74 -60 -60 -90Z" /><path d="M78 -154Q60 -190 84 -214M72 -184L52 -196M90 -156Q106 -188 92 -214M98 -184L118 -192" stroke="#f2d2b0" strokeWidth={5} fill="none" /></g>; })}</g>; };
  return (
    <AbsoluteFill style={{background: '#f8d9c0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><clipPath id="w"><rect x={170} y={170} width={1580} height={800} rx={0} /></clipPath><LG id="sk" c="#fde3c8,#f9c8a6" /></defs>
        <rect width={W} height={H} fill="#e9eef0" /><rect x={170} y={80} width={1580} height={900} rx={30} fill="#3b5a55" opacity={0.25} transform="translate(0 26)" /><rect x={160} y={70} width={1600} height={920} rx={34} fill="#fffdf8" />
        {['#f2876b', '#f5c25c', '#7fb88f'].map((c, i) => <circle key={c} cx={214 + i * 44} cy={120} r={14} fill={c} />)}<rect x={370} y={98} width={900} height={44} rx={22} fill="#ebe6da" /><rect x={392} y={114} width={300} height={12} rx={6} fill="#c7bfae" /><rect x={1640} y={108} width={60} height={10} rx={5} fill="#c7bfae" /><rect x={1640} y={126} width={60} height={10} rx={5} fill="#c7bfae" />
        <g clipPath="url(#w)"><rect x={160} y={170} width={1600} height={810} fill="url(#sk)" /><circle cx={1260} cy={360} r={104} fill="#fff6e6" /><circle cx={1260} cy={360} r={150} fill="#fff6e6" opacity={0.35} />{[0, 1, 2].map((i) => <g key={i} fill="#fff6ea" transform={`translate(${fr(0.2 + i / 3 - t) * 2200 - 140} ${260 + i * 56})`}><path d="M-80 20a24 24 0 0 1 10 -46a46 46 0 0 1 84 -8a34 34 0 0 1 50 54Z" /></g>)}
          {lay(0, 560, 60, 2, 1)}{lay(1, 640, 50, 3, 1)}{lay(2, 720, 34, 2, 2)}{lay(3, 800, 34, 3, 3)}{lay(4, 890, 26, 2, 4)}{lay(5, 990, 22, 3, 6)}</g>
      </svg>
    </AbsoluteFill>
  );
};
