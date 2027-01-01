// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** pelayan tidur lalu bangun | nafas, buih tidur, lampu menyala bangun | bilik malam | depan | kartun rata | nila, kuning | kanan */
export const U0549NightcapServer: React.FC = () => {
  const t = useT();
  const wk = ss(0.5, 0.56, t) - ss(0.9, 0.97, t), sl = 1 - wk, br = wave(t, 3) * sl, hop = (Math.abs(Math.sin(Math.PI * cl((t - 0.52) / 0.24) * 3)) * 34 * (1 - cl((t - 0.52) / 0.26))), X = 640, Y = 800, q = (a, b) => col(a, b, wk);
  return (
    <AbsoluteFill style={{background: '#232352'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="gw" c="#ffe9a0aa,#ffe9a000" /></defs><rect width={W} height={H} fill={q('#232352', '#35358a')} /><g opacity={0.5}>{A(13, (i) => <rect key={i} x={i * 160} width={80} height={H} fill={q('#282860', '#3d3d99')} />)}</g><rect y={900} width={W} height={180} fill="#3b2f5f" /><path d="M0 900H1920" stroke="#57478a" strokeWidth={12} />
        <g transform="translate(1120 150)"><rect x={-22} y={-22} width={404} height={424} rx={24} fill="#57478a" /><rect width={360} height={380} rx={10} fill="#12123a" />{A(16, (i) => { const r = mulberry32(i + 5); return <circle key={i} cx={20 + r() * 320} cy={20 + r() * 340} r={2 + r() * 3} fill="#fff" opacity={0.5 + 0.5 * wave(t, 2, r())} />; })}<circle cx={240} cy={120} r={56} fill="#ffe9a0" /><circle cx={264} cy={102} r={50} fill="#12123a" /><path d="M180 0V380M0 190H360" stroke="#57478a" strokeWidth={14} /></g>
        <ellipse cx={X} cy={918} rx={420} ry={34} fill="#171738" opacity={0.6} /><path d={`M${X - 400} 720Q${X - 410} 560 ${X - 360} 560H${X - 330}V920H${X - 400}Z`} fill="#8a5a46" /><path d={`M${X + 390} 760H${X + 430}V920H${X + 390}Z`} fill="#8a5a46" /><rect x={X - 390} y={800} width={810} height={90} rx={22} fill="#f0e8ff" /><rect x={X - 390} y={846} width={810} height={44} fill="#8a5a46" />
        <circle cx={X} cy={600} r={420} fill="url(#gw)" opacity={wk * 0.8} />
        <path d={`M${X - 300} 800Q${X - 330} 690 ${X - 200} 690H${X - 60}Q${X + 10} 700 ${X - 10} 800Z`} fill="#fff" />
        <g transform={`translate(${X} ${Y - hop}) rotate(${-9 * sl}) scale(${1 - 0.012 * br} ${1 + 0.025 * br})`}><rect x={-170} y={-430} width={340} height={430} rx={46} fill={q('#8f8bd8', '#b9b4ff')} /><rect x={-170} y={-430} width={70} height={430} rx={40} fill="#fff" opacity={0.15} />{[0, 1, 2].map((i) => <g key={i}><rect x={-140} y={-396 + i * 122} width={280} height={96} rx={22} fill="#2f2c6b" />{A(5, (j) => <rect key={j} x={-116 + j * 22} y={-374 + i * 122} width={12} height={52} rx={5} fill="#5f5ab5" />)}{[0, 1, 2].map((j) => { const on = wk * cl((t - 0.52 - (i * 3 + j) * 0.012) * 30), c = ['#5fffa0', '#ffd84a', '#5fd6ff'][j]; return <g key={j}><circle cx={28 + j * 38} cy={-348 + i * 122} r={22} fill={c} opacity={0.25 * on} /><circle cx={28 + j * 38} cy={-348 + i * 122} r={12} fill={col('#4a4690', c, Math.max(on * (0.7 + 0.3 * wave(t, 10, j * 0.3)), j === 0 && i === 0 ? 0.35 * (0.5 + 0.5 * wave(t, 3)) : 0))} /></g>; })}</g>)}
          <g transform={`translate(0 -424) rotate(${4 * wave(t, 3)})`}><path d={`M-176 14Q-150 -150 10 -176Q150 -180 ${236 + 10 * wave(t, 3)} ${-20 + 90 * sl - 60 * wk * Math.abs(wave(t, 6))}Q150 -70 176 14Z`} fill="#4a7be0" /><path d="M-112 -70Q0 -130 96 -128M-60 -128Q30 -160 130 -118" stroke="#ffd84a" strokeWidth={20} fill="none" opacity={0.9} strokeLinecap="round" /><rect x={-190} y={-6} width={380} height={48} rx={24} fill="#fff" /><circle cx={240 + 10 * wave(t, 3)} cy={-10 + 90 * sl - 60 * wk * Math.abs(wave(t, 6))} r={34} fill="#fff" /></g></g>
        <path d={`M${X - 390} 890V${792 + 60 * wk}Q${X - 240} ${742 + 8 * br + 90 * wk} ${X - 60} ${764 + 70 * wk}T${X + 240} ${752 + 6 * br + 80 * wk}T${X + 420} ${800 + 40 * wk}V890Z`} fill="#e0578f" /><path d={`M${X - 390} ${820 + 50 * wk}Q${X - 200} ${772 + 8 * br + 80 * wk} ${X - 20} ${792 + 62 * wk}T${X + 420} ${824 + 34 * wk}`} stroke="#ff8fb8" strokeWidth={13} fill="none" strokeDasharray="4 30" strokeLinecap="round" />
        {[0, 1, 2].map((i) => { const u = fr(t * 3 + i / 3), s = 0.4 + u * 1.3; return <g key={i} transform={`translate(${X + 220 + u * 200 + 20 * Math.sin(u * 8)} ${380 - u * 240}) scale(${s})`} opacity={sl * Math.sin(Math.PI * u)}><circle r={30} fill="#8fb8ff" fillOpacity={0.3} stroke="#cfe0ff" strokeWidth={6} /><path d="M-16 -12A20 20 0 0 1 -4 -20" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
        {wk > 0.02 && A(10, (i) => { const b = Math.PI * (1.08 + i * 0.094), r = 400 + 26 * wave(t, 8, i / 2); return <path key={i} d={`M${X + r * Math.cos(b)} ${610 + r * Math.sin(b)}L${X + (r + 56) * Math.cos(b)} ${610 + (r + 56) * Math.sin(b)}`} stroke="#ffe15c" strokeWidth={15} strokeLinecap="round" opacity={wk} />; })}
      </svg>
    </AbsoluteFill>
  );
};
