// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** rak petak menerima sampul permintaan | sampul terbang masuk petak | pejabat pos lama | depan | kolaj vintaj | kertas, merah | kiri */
export const U0535PigeonholeDesk: React.FC = () => {
  const t = useT();
  const X = 980, Y = 150, cw = 190, ch2 = 150, NX = 4, NY = 4, SL = [[1, 1], [3, 0], [0, 2], [2, 3], [3, 2], [0, 0], [2, 1], [1, 3]];
  const env = (c) => <g><rect x={-62} y={-40} width={124} height={80} rx={4} fill="#4a3318" opacity={0.25} transform="translate(5 8)" /><rect x={-62} y={-40} width={124} height={80} rx={4} fill={c} /><path d="M-62 -38L0 12L62 -38" stroke="#9a7f52" strokeWidth={4} fill="none" /><path d="M-62 40L-14 2M62 40L14 2" stroke="#9a7f52" strokeWidth={3} opacity={0.6} /><circle cy={8} r={13} fill="#b5382a" /></g>;
  return (
    <AbsoluteFill style={{background: '#e8d8b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="ht" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="5.5" cy="5.5" r="2.2" fill="#3a2a17" opacity=".24" /></pattern><pattern id="pp" width="170" height="170" patternUnits="userSpaceOnUse">{A(44, (i) => <path key={i} d={`M${(i * 61) % 170} ${(i * 43) % 170}l${9 - i % 9} ${i % 4}`} stroke="#7a5f34" strokeWidth="1.3" opacity=".25" />)}</pattern><LG id="wd" c="#9a5f35,#73411f" /></defs>
        <rect width={W} height={H} fill="#e8d8b8" /><path d="M0 0H1920V420L0 620Z" fill="#dcc79c" /><circle cx={420} cy={360} r={300} fill="#b5382a" opacity={0.9} /><circle cx={420} cy={360} r={300} fill="url(#ht)" /><path d="M0 860L1920 800V1080H0Z" fill="#3f6a66" /><path d="M0 860L1920 800V1080H0Z" fill="url(#ht)" />
        <path d={`M${X - 50} ${Y - 50}H${X + NX * cw + 50}V1000H${X - 50}Z`} fill="#fff6e2" stroke="#fff6e2" strokeWidth={24} strokeLinejoin="round" /><path d={`M${X - 50} ${Y - 30}H${X + NX * cw + 50}V1000H${X - 50}Z`} fill="url(#wd)" /><path d={`M${X - 70} ${Y - 62}H${X + NX * cw + 70}V${Y - 22}H${X - 70}Z`} fill="#b57945" /><path d={`M${X + 120} ${Y - 62}Q${X + cw * 2} ${Y - 130} ${X + NX * cw - 120} ${Y - 62}Z`} fill="#b57945" />
        {A(NX * NY, (i) => { const x = i % NX, y = Math.floor(i / NX), j = SL.findIndex((s) => s[0] === x && s[1] === y), q = j < 0 ? 0 : fr(t - j / 8 - 0.34), g = j < 0 ? 0 : Math.exp(-q * 9), r = mulberry32(i + 3), n = 1 + Math.floor(r() * 4); return <g key={i} transform={`translate(${X + x * cw + 8} ${Y + y * ch2 + 8})`}><rect width={cw - 16} height={ch2 - 16} fill={col('#3d2211', '#e0a24a', 0.55 * g)} /><path d={`M0 0H${cw - 16}V26H0Z`} fill="#241207" opacity={0.6} />{A(n + (j >= 0 ? 1 : 0), (k) => <g key={k} opacity={j >= 0 && k === n ? 1 - ss(0.9, 1, q) : 1}><rect x={18 + r() * 14} y={ch2 - 32 - k * 13} width={118 + r() * 16} height={10} fill={['#fff3d6', '#f0dcb0', '#e9c98a', '#dfe5dc'][(i + k) % 4]} /></g>)}<rect x={cw / 2 - 30} y={ch2 - 22} width={44} height={12} rx={3} fill="#e0b95c" /></g>; })}
        <path d={`M${X - 90} 790H${X + NX * cw + 90}V840H${X - 90}Z`} fill="#b57945" /><path d={`M${X - 30} 840H${X + NX * cw + 30}V1000H${X - 30}Z`} fill="#7f4a25" />{[0, 1].map((i) => <g key={i}><rect x={X + 10 + i * 390} y={866} width={350} height={104} rx={8} fill="none" stroke="#b57945" strokeWidth={6} /><circle cx={X + 185 + i * 390} cy={918} r={14} fill="#e0b95c" /></g>)}
        {SL.map(([x, y], j) => { const q = fr(t - j / 8), u = cl(q / 0.34), e = u * u * (3 - 2 * u), x1 = X + x * cw + cw / 2, y1 = Y + y * ch2 + ch2 / 2 + 10, x0 = -120, y0 = 300 + ((j * 137) % 420), px = mx(x0, x1, e), py = mx(y0, y1, e) - 260 * Math.sin(Math.PI * e) * (j % 2 ? 1 : 0.5); return u < 1 ? <g key={j} transform={`translate(${px} ${py}) rotate(${(1 - e) * (j % 2 ? -50 : 40) + 14 * Math.sin(u * 9) * (1 - e)}) scale(${1.15 - 0.3 * e})`} opacity={Math.min(1, (1 - u) * 12)}>{env(['#fff3d6', '#f0dcb0', '#dfe5dc'][j % 3])}{[0, 1, 2].map((k) => <path key={k} d={`M${-84 - k * 8} ${-20 + k * 20}h${-60 + k * 10}`} stroke="#3a2a17" strokeWidth={4} opacity={0.35 * (1 - e)} />)}</g> : null; })}
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
