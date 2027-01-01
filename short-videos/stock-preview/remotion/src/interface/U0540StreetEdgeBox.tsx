// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const BD = A(13, (i) => { const r = mulberry32(i + 19); return [i * 160 - 60, 130 + r() * 90 + 40, 330 + r() * 380, r()]; }), RN = A(150, (i) => { const r = mulberry32(i + 200); return [r(), r(), 2 + Math.floor(r() * 3), r()]; });

/** kotak pelayan tiang di jalan hujan | hujan, lampu kelip, pantulan | jalan malam | rendah | cat minyak gradien | biru, ambar | kiri */
export const U0540StreetEdgeBox: React.FC = () => {
  const t = useT();
  const X = 1290;
  return (
    <AbsoluteFill style={{background: '#0c1a2e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#0b1830,#1b3556,#3f5f7f,#c98a4a" /><LG id="rd" c="#3a4a5f,#14233a,#0a1424" /><RG id="am" c="#ffcf7acc,#ffb04a55,#ff9a2a00" /><RG id="cy" c="#5fd6ffaa,#5fd6ff00" /><LG id="bx" h c="#9fb0bf,#dfe7ec,#7f909f" /><LG id="pl" h c="#1b2634,#5a6b7d,#131c28" /><pattern id="br" width="280" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)"><path d="M0 12Q140 2 280 14M0 30Q140 38 280 28" stroke="#fff" strokeWidth="7" opacity=".04" fill="none" /></pattern></defs>
        <rect width={W} height={760} fill="url(#sk)" />{BD.map(([x, w, h, a], i) => <g key={i}><rect x={x} y={760 - h} width={w} height={h} fill={i % 2 ? '#14263f' : '#1b3150'} />{A(Math.floor(h / 46) * 3, (j) => { const r = mulberry32(i * 50 + j)(); return r > 0.45 ? <rect key={j} x={x + 22 + (j % 3) * (w / 3.4)} y={760 - h + 22 + Math.floor(j / 3) * 46} width={20} height={24} fill={r > 0.8 ? '#8fd6f2' : '#ffc873'} opacity={0.35 + 0.35 * r + (r > 0.9 ? 0.2 * wave(t, 2, r * 9) : 0)} /> : null; })}</g>)}
        {A(16, (i) => { const r = mulberry32(i + 77); return <circle key={i} cx={r() * W} cy={600 + r() * 130} r={14 + r() * 30} fill={['#ffb45c', '#ff6f4f', '#8fd6f2'][i % 3]} opacity={0.22 + 0.08 * wave(t, 1, r())} />; })}
        <path d="M0 740H1920V1080H0Z" fill="url(#rd)" />{A(26, (i) => { const r = mulberry32(i + 120), x = r() * W, y = 770 + r() * 270, w = 50 + r() * 190; return <path key={i} d={`M${x + 8 * wave(t, 2, r())} ${y}h${w}`} stroke={['#ffb45c', '#8fd6f2', '#ff8a5c'][i % 3]} strokeWidth={5 + r() * 8} strokeLinecap="round" opacity={0.16 + 0.1 * wave(t, 2, r())} />; })}
        <ellipse cx={X - 180} cy={920} rx={420} ry={110} fill="url(#am)" opacity={0.6} /><path d={`M${X - 26} 1000H${X + 26}V1080H${X - 26}Z`} fill="#0a1424" opacity={0.6} />
        <path d={`M${X - 20} -20H${X + 20}V1000H${X - 20}Z`} fill="url(#pl)" /><path d={`M${X - 46} 980H${X + 46}V1012H${X - 46}Z`} fill="#243244" /><path d={`M${X} 120Q${X - 60} 70 ${X - 190} 84`} stroke="#3a4a5c" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M${X - 290} 74H${X - 170}L${X - 184} 110H${X - 300}Z`} fill="#3a4a5c" /><path d={`M${X - 294} 112H${X - 188}L${X + 60} 900H${X - 560}Z`} fill="#ffcf7a" opacity={0.1} /><circle cx={X - 242} cy={118} r={260} fill="url(#am)" opacity={0.9} /><ellipse cx={X - 242} cy={113} rx={54} ry={12} fill="#fff3d0" />
        <g transform={`translate(${X} 430)`}><circle r={300} fill="url(#cy)" opacity={0.5 + 0.15 * wave(t, 2)} /><path d="M-130 -150L-20 -150M-130 150L-20 150" stroke="#243244" strokeWidth={22} /><rect x={-190} y={-190} width={250} height={380} rx={20} fill="url(#bx)" /><path d="M-204 -196H74L58 -216H-188Z" fill="#dfe7ec" /><rect x={-168} y={-164} width={206} height={200} rx={12} fill="#1d2b3c" />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-154} y={-150 + i * 46} width={178} height={36} rx={7} fill="#2f4256" />{A(5, (j) => <rect key={j} x={-144 + j * 14} y={-142 + i * 46} width={7} height={20} rx={3} fill="#59708a" />)}{[0, 1, 2].map((j) => <circle key={j} cx={-44 + j * 24} cy={-132 + i * 46} r={7} fill={['#6fffb0', '#5fd6ff', '#ffc24a'][j]} opacity={0.3 + 0.7 * Math.max(0, wave(t, 3 + ((i + j) % 3), i * 0.27 + j * 0.4))} />)}</g>)}{A(6, (i) => <path key={i} d={`M-160 ${66 + i * 19}H30`} stroke="#5a6b7d" strokeWidth={7} strokeLinecap="round" />)}<path d="M-120 -216V-300M10 -216V-280" stroke="#dfe7ec" strokeWidth={11} strokeLinecap="round" />{[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <path key={i} d={`M${-120 - 30 - u * 90} ${-330 - u * 40}Q-120 ${-380 - u * 90} ${-120 + 30 + u * 90} ${-330 - u * 40}`} stroke="#5fd6ff" strokeWidth={8} fill="none" opacity={0.9 * (1 - u) * Math.min(1, u * 8)} strokeLinecap="round" />; })}<path d="M-60 190Q-60 300 -14 330" stroke="#243244" strokeWidth={15} fill="none" /></g>
        {RN.map(([x, p, s, a], i) => { const u = fr(p + t * s * 4), l = 40 + a * 60; return <path key={i} d={`M${x * 2100 - 60 - u * 120} ${-90 + u * 1200}l${-l * 0.1} ${l}`} stroke="#cfe6f5" strokeWidth={1.6 + a * 2.2} opacity={0.16 + a * 0.22} />; })}{A(20, (i) => { const r = mulberry32(i + 400), u = fr(r() + t * 4); return <ellipse key={i} cx={r() * W} cy={800 + r() * 260} rx={6 + 36 * u} ry={2 + 9 * u} fill="none" stroke="#cfe6f5" strokeWidth={3} opacity={0.5 * (1 - u)} />; })}<rect width={W} height={H} fill="url(#br)" />
      </svg>
    </AbsoluteFill>
  );
};
