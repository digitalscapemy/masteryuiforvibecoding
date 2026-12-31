import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kedai dobi malam raya: enam mesin basuh berpusing dengan baju warna-warni dan buih, 3D lembut pastel. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(3941);
const CL = [['#ff8f8a', '#ffc65c', '#ffffff', '#6fc3b4'], ['#8f7fd8', '#ffb3cf', '#ffe9a8', '#5fa8e0'], ['#4fb39a', '#fff3d8', '#ff9f6a', '#e0607a'], ['#ffd166', '#5f8fe0', '#ff9fb0', '#ffffff'], ['#e8705c', '#8fd0c0', '#fff0c8', '#a88fe0'], ['#5fb0e8', '#ffcf5c', '#ff8fa8', '#7fd0a8']];
const BL = N(6, () => N(4, () => N(9, () => 0.72 + r() * 0.5)));
const BU = N(6, () => N(16, () => ({x: (r() - 0.5) * 200, p: r(), s: 5 + r() * 13, k: 1 + Math.floor(r() * 2)})));
const Machine: React.FC<{x: number; y: number; i: number; t: number}> = ({x, y, i, t}) => {
  const k = [3, -4, 5, -3, 4, -5][i], a = t * TAU * k, sh = wave(t, 20, i * 0.17) * 1.1, sl = wave(t, 3, i * 0.2) * 7;
  return (
    <g transform={`translate(${x + sh} ${y})`}><ellipse cx={12} cy={196} rx={196} ry={18} fill="#6f8fc4" opacity={0.35} />
      <rect x={-184} y={-214} width={368} height={404} rx={42} fill="url(#bd)" /><rect x={-184} y={-214} width={368} height={404} rx={42} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} /><rect x={-164} y={-194} width={328} height={70} rx={24} fill="#dfe9fb" /><rect x={-146} y={-180} width={108} height={42} rx={14} fill="#fff" /><path d="M-124 -159H-60" stroke="#b9cdf0" strokeWidth={7} strokeLinecap="round" />
      <g transform={`translate(20 -159) rotate(${(a * 180) / Math.PI})`}><circle r={22} fill={CL[i][0]} /><path d="M0 -4V-16" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>{N(3, (q) => <circle key={q} cx={74 + q * 32} cy={-159} r={10} fill={CL[i][(q + 1) % 4] === '#ffffff' ? '#8fd0c0' : CL[i][(q + 1) % 4]} opacity={0.5 + 0.5 * wave(t, 3, q / 3 + i * 0.13)} />)}
      <circle cx={5} cy={40} r={142} fill="#8fa8d4" opacity={0.42} /><circle cy={34} r={140} fill="url(#rg)" /><circle cy={34} r={118} fill="#3f5a94" /><clipPath id={`d${i}`}><circle cy={34} r={114} /></clipPath>
      <g clipPath={`url(#d${i})`}><rect x={-120} y={-86} width={240} height={240} fill="#4a6cb0" /><g transform={`translate(0 34) rotate(${(a * 180) / Math.PI})`}>{N(12, (q) => <circle key={q} cx={Math.cos(q / 12 * TAU) * 100} cy={Math.sin(q / 12 * TAU) * 100} r={6} fill="#2f4a84" />)}
        {CL[i].map((c, q) => { const an = q * (TAU / 4), bl = BL[i][q], pts = N(9, (z) => { const b = (z / 9) * TAU, R = 56 * bl[z] * (1 + 0.16 * wave(t, 4, z * 0.17 + q * 0.3)); return [Math.cos(an) * 48 + Math.cos(b) * R, Math.sin(an) * 48 + Math.sin(b) * R]; }); const d = pts.map((p, z) => { const n = pts[(z + 1) % 9], m = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2], l = pts[(z + 8) % 9], s = [(l[0] + p[0]) / 2, (l[1] + p[1]) / 2]; return `${z ? '' : `M${s[0]} ${s[1]}`}Q${p[0]} ${p[1]} ${m[0]} ${m[1]}`; }).join('') + 'Z'; return <g key={q}><path d={d} fill={c} /><path d={`M${pts[0][0]} ${pts[0][1]}Q${Math.cos(an) * 48} ${Math.sin(an) * 48} ${pts[4][0]} ${pts[4][1]}M${pts[2][0]} ${pts[2][1]}Q${Math.cos(an) * 40} ${Math.sin(an) * 40} ${pts[6][0]} ${pts[6][1]}`} stroke="#2f3f70" strokeWidth={5} opacity={0.17} fill="none" />{q === 0 && <path transform={`translate(${Math.cos(an) * 48} ${Math.sin(an) * 48}) scale(0.2)`} d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff" />}{q === 1 && N(4, (z) => <circle key={z} cx={Math.cos(an) * 48 + Math.cos(z * 1.57) * 21} cy={Math.sin(an) * 48 + Math.sin(z * 1.57) * 21} r={6} fill="#fff" opacity={0.85} />)}</g>; })}</g>
        <path d={`M-120 ${76 + sl}Q-60 ${54 - sl} 0 ${74 + sl}T120 ${76 - sl}V160H-120Z`} fill="#a8dcf8" opacity={0.55} /><path d={`M-120 ${76 + sl}Q-60 ${54 - sl} 0 ${74 + sl}T120 ${76 - sl}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.85} />
        {BU[i].map((b, q) => { const u = (t * b.k * 2 + b.p) % 1; return <circle key={q} cx={b.x + Math.sin(u * 9 + q) * 9} cy={140 - u * 86} r={b.s * Math.min(1, u * 4)} fill="#fff" opacity={0.75 * Math.min(1, (1 - u) * 4)} />; })}</g>
      <path d="M-86 -28A104 104 0 0 1 -14 -66" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.75} /><circle cx={78} cy={98} r={9} fill="#fff" opacity={0.6} /><rect x={118} y={10} width={26} height={54} rx={12} fill="#fff" /><rect x={118} y={40} width={26} height={24} rx={11} fill="#c3d4f2" /></g>
  );
};
export const M394Laundromat: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cfe0fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6effe" /><stop offset="1" stopColor="#b6cdf6" /></linearGradient><linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d3e0f6" /></linearGradient><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c9d8f2" /><stop offset="1" stopColor="#93abd8" /></linearGradient><linearGradient id="cr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset="1" stopColor="#ffc24a" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{N(7, (i) => <rect key={i} x={i * 290 - 60} width={145} height={860} fill="#fff" opacity={0.2} />)}
        {/* ampaian lembut + bulan */}
        <path d={`M-20 90Q480 ${196 + wave(t, 1) * 8} 960 96T1940 90`} stroke="#93abd8" strokeWidth={7} fill="none" />
        {[[190, 134, 0], [370, 148, 1], [560, 146, 2], [1370, 60, 1], [1560, 52, 0], [1750, 66, 2]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.17) * 7})`}><path d={k === 0 ? 'M-26 0H26L64 34L46 58L32 46V118H-32V46L-46 58L-64 34Z' : k === 1 ? 'M-40 0H40L46 126H10L0 44L-10 126H-46Z' : 'M-54 0H54V96Q0 116 -54 96Z'} fill={['#ff9f9a', '#6fc3b4', '#ffd166', '#a88fe0', '#ffb3cf', '#5fa8e0'][i]} stroke={['#ff9f9a', '#6fc3b4', '#ffd166', '#a88fe0', '#ffb3cf', '#5fa8e0'][i]} strokeWidth={14} strokeLinejoin="round" /><rect x={-22} y={-15} width={9} height={27} rx={4} fill="#fff" /><rect x={13} y={-15} width={9} height={27} rx={4} fill="#fff" /></g>)}
        <g transform={`translate(960 ${196 + wave(t, 1) * 7}) rotate(${wave(t, 1, 0.2) * 5})`}><path d="M0 -104V-66" stroke="#93abd8" strokeWidth={6} /><path transform="rotate(-20) scale(0.74)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="url(#cr)" stroke="url(#cr)" strokeWidth={13} strokeLinejoin="round" /></g>
        <rect y={940} width={W} height={150} fill="#93b2ea" /><rect y={940} width={W} height={12} fill="#c9dafa" />{N(13, (i) => <path key={i} d={`M${960 + (i - 6) * 150} 952L${960 + (i - 6) * 230} 1090`} stroke="#7a9cd8" strokeWidth={5} />)}
        <g transform="translate(0 246) scale(1)">{N(6, (i) => null)}</g>
        {N(5, (i) => <Machine key={i} x={230 + i * 365} y={742} i={i} t={t} />)}
        {/* bakul + buih lepas */}
        <g transform="translate(70 1030)"><path d="M-90 -80H90L70 40H-70Z" fill="#ffb3cf" /><path d={N(5, (i) => `M${-64 + i * 32} -58l${-4 + i * 2} 74`).join('')} stroke="#ff8fb4" strokeWidth={11} strokeLinecap="round" /><path d="M-78 -84C-60 -130 -10 -120 0 -100C20 -134 70 -120 78 -84Z" fill="#fff" /><rect x={-98} y={-94} width={196} height={22} rx={11} fill="#ff8fb4" /></g>
        {N(22, (i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1, x = 100 + ((i * 331) % 1720) + Math.sin(u * 8 + i) * 34, y = 900 - u * 760, s = 12 + (i % 5) * 7; return <g key={i} opacity={Math.min(1, u * 5) * Math.min(1, (1 - u) * 4)}><circle cx={x} cy={y} r={s} fill="#fff" opacity={0.28} /><circle cx={x} cy={y} r={s} fill="none" stroke="#fff" strokeWidth={3} /><circle cx={x - s * 0.35} cy={y - s * 0.35} r={s * 0.22} fill="#fff" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
