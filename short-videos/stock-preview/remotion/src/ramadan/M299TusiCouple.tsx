import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan hitam: pasangan Tusi, bulatan kecil bergolek di dalam bulatan dua kali ganda dan setiap titik bergerak lurus pada garis pusat. */
const CX = 1190, CY = 500, R = 380;
const rn = mulberry32(120);
const SM = Array.from({length: 34}, () => ({x: rn() * W, y: rn() * 900, r: 90 + rn() * 260, a: rn() * 180, o: 0.02 + rn() * 0.045}));
const GRIT = Array.from({length: 900}, () => ({x: rn() * W, y: rn() * 940, s: 0.6 + rn() * 1.4, o: 0.05 + rn() * 0.16}));
const FALL = Array.from({length: 40}, () => ({a: rn(), p: rn(), k: 1 + Math.floor(rn() * 2), s: 1.2 + rn() * 2.4, d: (rn() - 0.5) * 60}));
const CW = '#f4f7ee', CY1 = '#ffe07a', CP = '#ff9fb0', CB = '#9fdcff';
/** garisan kapur: dua lapis dengan putus-putus halus supaya berbutir */
const Ck: React.FC<{d: string; c?: string; w?: number; o?: number; k?: number}> = ({d, c = CW, w = 6, o = 0.9, k = 1}) => <g fill="none" stroke={c} strokeLinecap="butt" strokeLinejoin="round"><path d={d} strokeWidth={w} opacity={o * 0.55} /><path d={d} strokeWidth={w * 0.62} opacity={o * 0.75} strokeDasharray={`${3.1 * k} 1.4 ${7.3 * k} 0.9 ${1.7 * k} 1.9`} transform="translate(0.8 -0.6)" /><path d={d} strokeWidth={w * 1.35} opacity={o * 0.28} strokeDasharray={`${1.3 * k} 3.2 ${2.3 * k} 4.1`} transform="translate(-0.8 0.9)" /></g>;
const circ = (x: number, y: number, r: number) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}`;

export const M299TusiCouple: React.FC = () => {
  const t = useT(), a = TAU * t, r = R / 2, sx = CX + r * Math.cos(a), sy = CY + r * Math.sin(a);
  const M = 8, dots = Array.from({length: M}, (_, i) => { const b = (i * Math.PI) / M, k = R * Math.cos(a - b); return {b, x: CX + k * Math.cos(b), y: CY + k * Math.sin(b), k}; });
  const col = [CY1, CW, CP, CW, CB, CW, CP, CW];
  return (
    <AbsoluteFill style={{background: '#1f3d33'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.42" r="0.8"><stop offset="0" stopColor="#2f5a4b" /><stop offset="0.7" stopColor="#21443a" /><stop offset="1" stopColor="#132a24" /></radialGradient>
          <radialGradient id="sm"><stop offset="0" stopColor="#e9f3ea" /><stop offset="1" stopColor="#e9f3ea" stopOpacity="0" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9a468" /><stop offset="0.3" stopColor="#a9713a" /><stop offset="1" stopColor="#5c3515" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{SM.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.r * 1.7} ry={s.r * 0.6} transform={`rotate(${s.a} ${s.x} ${s.y})`} fill="url(#sm)" opacity={s.o * 1.5} />)}{GRIT.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill="#eef6ee" opacity={g.o} />)}
        {/* lukisan sampingan pudar: sabit, bintang, orbit elips */}
        <g opacity={0.6}><Ck d="M330 190A92 92 0 1 0 330 352A74 74 0 1 1 330 190Z" c={CY1} w={5} /><Ck d="M420 236L432 262L460 264L438 282L446 310L420 294L395 310L402 282L380 264L408 262Z" c={CW} w={4} /></g>
        <g opacity={0.5}><Ck d="M160 800C160 740 560 740 560 800C560 860 160 860 160 800Z" w={4} /><Ck d={circ(300, 800, 24)} c={CY1} w={5} /><Ck d={circ(300 + 60 + 200 * Math.cos(a), 800 + 45 * Math.sin(a), 11)} c={CB} w={6} /></g>
        {/* tapak: garis pusat, bulatan besar bertanda */}
        {dots.map((d, i) => <Ck key={i} d={`M${CX - R * Math.cos(d.b)} ${CY - R * Math.sin(d.b)}L${CX + R * Math.cos(d.b)} ${CY + R * Math.sin(d.b)}`} c={col[i]} w={2.6} o={0.45} k={2} />)}
        <Ck d={circ(CX, CY, R)} w={8} />{Array.from({length: 48}, (_, i) => { const b = (i * TAU) / 48, q = i % 3 ? 14 : 26; return <Ck key={i} d={`M${CX + (R + 8) * Math.cos(b)} ${CY + (R + 8) * Math.sin(b)}L${CX + (R + q) * Math.cos(b)} ${CY + (R + q) * Math.sin(b)}`} w={3.4} o={0.7} />; })}
        {/* bintang yang disambung oleh titik */}
        <Ck d={'M' + [...dots, ...dots].filter((_, i) => i % 3 === 0 || true).slice(0, 8).map((d) => `${d.x} ${d.y}`).join('L') + 'Z'} c={CB} w={3.4} o={0.6} k={2} />
        {/* bulatan kecil bergolek + jejari */}
        <circle cx={sx} cy={sy} r={r} fill="#eef6ee" opacity={0.07} /><Ck d={circ(sx, sy, r)} c={CY1} w={7} />
        {dots.map((d, i) => <Ck key={i} d={`M${sx} ${sy}L${d.x} ${d.y}`} c={CY1} w={2.4} o={0.5} />)}<Ck d={circ(sx, sy, 9)} c={CY1} w={7} /><Ck d={`M${CX} ${CY}L${sx} ${sy}`} c={CW} w={3} o={0.5} k={2} /><Ck d={circ(CX, CY, 8)} w={7} />
        {/* titik di garis pusat dengan kesan sapuan */}
        {dots.map((d, i) => { const v = -R * Math.sin(a - d.b) * 0.09; return <g key={i}><path d={`M${d.x} ${d.y}L${d.x - v * Math.cos(d.b)} ${d.y - v * Math.sin(d.b)}`} stroke={col[i]} strokeWidth={17} strokeLinecap="round" opacity={0.2} /><circle cx={d.x} cy={d.y} r={15} fill={col[i]} opacity={0.92} /><circle cx={d.x + 1} cy={d.y - 1} r={11} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="2 3" opacity={0.6} /></g>; })}
        {/* titik sentuh dan debu kapur jatuh */}
        <Ck d={circ(CX + R * Math.cos(a), CY + R * Math.sin(a), 20)} c={CP} w={5} />
        {FALL.map((f, i) => { const u = (t * f.k + f.p) % 1, b = TAU * f.a; return <circle key={i} cx={CX + R * Math.cos(b) + f.d * u + wave(t, 1, f.p) * 5} cy={CY + R * Math.sin(b) + u * u * 260} r={f.s} fill="#f4f7ee" opacity={0.5 * Math.sin(Math.PI * u)} />; })}
        {/* rak kayu, kapur dan pemadam */}
        <rect y={962} width={W} height={118} fill="url(#wd)" /><rect y={958} width={W} height={9} fill="#f0c890" opacity={0.75} /><path d="M0 1004C500 996 1300 1012 1920 1000M0 1044C600 1052 1200 1036 1920 1048" stroke="#4a2a10" strokeWidth={3} fill="none" opacity={0.5} />
        {[[640, CW], [790, CY1], [930, CP], [1064, CB]].map(([x, c], i) => <g key={i} transform={`translate(${x} ${952 - i % 2 * 2}) rotate(${i * 3 - 5})`}><rect x={-54} y={-11} width={i % 2 ? 84 : 112} height={24} rx={9} fill="#2a1606" opacity={0.4} transform="translate(5 9)" /><rect x={-54} y={-11} width={i % 2 ? 84 : 112} height={24} rx={9} fill={c as string} /><rect x={-50} y={5} width={i % 2 ? 76 : 104} height={7} rx={3} fill="#000" opacity={0.13} /></g>)}
        <g transform="translate(300 916)"><rect x={-116} y={4} width={240} height={52} rx={6} fill="#2a1606" opacity={0.4} /><rect x={-120} y={-34} width={240} height={46} rx={9} fill="#c98a4a" /><rect x={-120} y={-34} width={240} height={11} rx={5} fill="#f0c890" /><rect x={-118} y={10} width={236} height={34} fill="#4a5a58" /><rect x={-118} y={30} width={236} height={14} fill="#dfe9e0" opacity={0.75} /></g>
      </svg>
    </AbsoluteFill>
  );
};
