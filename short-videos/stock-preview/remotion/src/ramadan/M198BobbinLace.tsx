import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Renda gelendong: 16 gelendong kayu bertukar tempat dengan jiran (ganjil/genap); selepas 16 rentak susunan terbalik, warna simetri jadi loop bersambung. Renda siap mengalir naik. */
const N = 16, CX = 1240, FELL = 470, HW = 216, P = 360, LC = '#fff8ea', RB = 505;
const ORD = (() => { const o = [Array.from({length: N}, (_, i) => i)]; for (let b = 0; b < N; b++) { const c = [...o[b]]; for (let i = b % 2; i + 1 < N; i += 2) [c[i], c[i + 1]] = [c[i + 1], c[i]]; o.push(c); } return o.map((c) => { const p = Array(N).fill(0); c.forEach((id, i) => { p[id] = i; }); return p as number[]; }); })();
const BC = ['#c98a4c', '#8a4a26', '#e0b070', '#6b3a20'], SP = ['#e2475f', '#3fb8a8', '#f0b63c', '#7aa7e8'];
const VEL = (() => { const r = mulberry32(3); return Array.from({length: 320}, () => ({x: r() * W, y: r() * H, a: 60 + r() * 60, l: 10 + r() * 26, o: 0.04 + r() * 0.09, c: r() > 0.5})); })();
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };

/** Satu tempoh corak renda setinggi P, lebar ±HW. */
const LaceTile: React.FC = () => {
  const mesh: string[] = []; for (let j = 0; j < 20; j++) for (let i = -11; i < 11; i++) { const x = i * 18 + (j % 2) * 9 + 4, y = j * 18; if (Math.abs(x) > 176 || (Math.hypot(x, y - 180) < 122)) continue; mesh.push(`M${x} ${y}l9 9l-9 9l-9 -9Z`); }
  return (
    <g fill="none" stroke={LC} strokeLinecap="round" strokeLinejoin="round">
      <path d={mesh.join('')} strokeWidth={2.1} opacity={0.85} />
      <g transform="translate(0 180)"><circle r={120} strokeWidth={6} /><circle r={108} strokeWidth={2.2} />
        {Array.from({length: 8}, (_, i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 -26C-26 -46 -24 -80 0 -100C24 -80 26 -46 0 -26Z" fill={LC} fillOpacity={0.9} strokeWidth={3} /><path d="M0 -36V-88M-7 -48L7 -56M-9 -62L9 -70M-7 -76L6 -82" stroke="#33407e" strokeOpacity={0.45} strokeWidth={2} /><path d="M41 -99L30 -72L22 -54M41 -99C30 -98 20 -100 10 -106M41 -99C46 -88 54 -80 62 -76" strokeWidth={2.4} /></g>)}
        <circle r={24} strokeWidth={5} /><path d="M-24 0H24M0 -24V24M-17 -17L17 17M17 -17L-17 17" strokeWidth={2.2} /></g>
      {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d={`M182 0V${P}`} strokeWidth={6} /><path d={`M192 0V${P}`} strokeWidth={2.2} />
        {[0, 1, 2, 3, 4, 5].map((k) => <g key={k} transform={`translate(194 ${k * 60})`}><path d="M0 2C44 -2 44 62 0 58" strokeWidth={6} /><path d="M0 14C24 12 24 48 0 46M0 30H34M0 20L29 14M0 40L29 46" strokeWidth={2.3} /><circle cx={40} cy={16} r={4.5} strokeWidth={2} /><circle cx={43} cy={30} r={4.5} strokeWidth={2} /><circle cx={40} cy={44} r={4.5} strokeWidth={2} /></g>)}
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M150 ${k * 90 + 20}l14 25l-14 25l-14 -25Z`} fill={LC} strokeWidth={2} />)}</g>)}
    </g>);
};

export const M198BobbinLace: React.FC = () => {
  const t = useT(), k = t * N, b = Math.min(N - 1, Math.floor(k + 1e-6)), u = k - b, e = sm((u - 0.12) / 0.76), sh = (t * P * 2) % P;
  const pos = Array.from({length: N}, (_, id) => { const p0 = ORD[b][id], p1 = ORD[b + 1][id], p = p0 + (p1 - p0) * e, lift = p1 === p0 ? 0 : (p1 > p0 ? 1 : -1) * Math.sin(Math.PI * e); const a = (-56 + (112 * p) / (N - 1)) * (Math.PI / 180), fx = CX + (-HW + 24) + ((2 * HW - 48) * p) / (N - 1), r = RB * 0.62 + (Math.round(p0) % 2 ? 26 : 0) * (1 - e) + (Math.round(p1) % 2 ? 26 : 0) * e; return {id, a, fx, lift, x: fx + Math.sin(a) * r, y: FELL + 20 + Math.cos(a) * r * 0.86 - Math.max(0, lift) * 16}; }).sort((q, w) => q.lift - w.lift);
  return (
    <AbsoluteFill style={{background: '#232c66'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.4" r="0.85"><stop offset="0" stopColor="#4654a8" /><stop offset="0.55" stopColor="#2a3479" /><stop offset="1" stopColor="#141a42" /></radialGradient>
          <linearGradient id="hl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#1a0a04" stopOpacity="0.5" /></linearGradient>
          <radialGradient id="pn" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff7d0" /><stop offset="0.5" stopColor="#f0bf4a" /><stop offset="1" stopColor="#8a5c14" /></radialGradient>
          <clipPath id="up"><rect x={CX - 300} y={-40} width={600} height={FELL + 40} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{VEL.map((v, i) => <path key={i} transform={`translate(${v.x} ${v.y}) rotate(${v.a})`} d={`M0 0h${v.l}`} stroke={v.c ? '#a9b6ff' : '#060a24'} strokeWidth={3} strokeOpacity={v.o} strokeLinecap="round" />)}
        {/* renda siap + bayang */}
        <g clipPath="url(#up)">{[0, 1].map((s) => <g key={s} opacity={s ? 1 : 0.4} transform={s ? undefined : 'translate(9 12)'} style={s ? undefined : {filter: 'brightness(0)'}}>{[-1, 0, 1, 2].map((q) => <g key={q} transform={`translate(${CX} ${q * P - sh})`}><LaceTile /></g>)}</g>)}
          {/* jarum pentul ikut renda */}
          {[-1, 0, 1, 2].flatMap((q) => [0, 1, 2, 3, 4, 5].flatMap((j) => [-1, 1].map((s) => { const y = q * P - sh + j * 60 + 30, o = sm((FELL - y) / 40) * sm((y - 60) / 200); return o > 0 ? <g key={`${q}${j}${s}`} transform={`translate(${CX + s * 232} ${y})`} opacity={o}><path d="M0 0L18 22" stroke="#060a24" strokeOpacity={0.5} strokeWidth={5} /><circle r={8.5} fill="url(#pn)" /></g> : null; })))}</g>
        {/* benang ke gelendong */}
        {pos.map((p) => <g key={p.id} fill="none"><path d={`M${p.fx} ${FELL - 4}Q${p.fx + 6} ${FELL + 90} ${p.x + 8} ${p.y + 12}`} stroke="#060a24" strokeOpacity={0.4} strokeWidth={3.4} /><path d={`M${p.fx} ${FELL - 6}Q${p.fx} ${FELL + 76} ${p.x} ${p.y}`} stroke={LC} strokeWidth={3} /></g>)}
        {Array.from({length: 15}, (_, i) => { const x = CX - HW + 24 + ((2 * HW - 48) * (i + 0.5)) / 15; return <g key={i} transform={`translate(${x} ${FELL + 2})`}><circle cx={5} cy={7} r={7} fill="#060a24" opacity={0.5} /><circle r={7.5} fill="url(#pn)" /></g>; })}
        {pos.map((p) => { const c = BC[Math.min(p.id, N - 1 - p.id) % 4], up = Math.max(0, p.lift), s = 1 + up * 0.12; return (
          <g key={p.id}><g transform={`translate(${p.x + 14 + up * 22} ${p.y + 18 + up * 26}) rotate(${(-p.a * 180) / Math.PI})`} opacity={0.42}><path d="M-9 0H9V60C20 84 20 120 9 142C14 168 10 190 0 200C-10 190 -14 168 -9 142C-20 120 -20 84 -9 60Z" fill="#060a24" /></g>
            <g transform={`translate(${p.x} ${p.y}) rotate(${(-p.a * 180) / Math.PI + p.lift * 5}) scale(${s})`}>
              <path d="M-11 -4H11V6H-11Z" fill={c} /><path d="M-7 6H7V58H-7Z" fill={c} /><path d="M-10 10C-15 24 -15 40 -10 54H10C15 40 15 24 10 10Z" fill={LC} />{[16, 23, 30, 37, 44, 50].map((y) => <path key={y} d={`M-12 ${y}Q0 ${y + 4} 12 ${y}`} stroke="#b9ab8c" strokeWidth={1.8} fill="none" />)}
              <path d="M-12 56H12V66C22 84 21 116 10 136L13 146H-13L-10 136C-21 116 -22 84 -12 66Z" fill={c} /><path d="M-12 146C-14 166 -11 178 0 186C11 178 14 166 12 146Z" fill={c} /><path d="M-12 -4H12V6H7V56H12V66C22 84 21 116 10 136L13 146C14 166 11 178 0 186C-11 178 -14 166 -12 146L-10 136C-21 116 -22 84 -12 66V56Z" fill="url(#hl)" /><path d="M-17 88H17M-18 98H18M-12 143H12" stroke="#2a1206" strokeWidth={2.4} opacity={0.6} />
              <path d="M0 184V194" stroke="#d9d9e8" strokeWidth={2.5} /><circle cy={202} r={9} fill={SP[Math.min(p.id, N - 1 - p.id) % 4]} /><circle cx={-3} cy={199} r={2.8} fill="#fff" opacity={0.9} />
            </g></g>); })}
        {/* gelendong simpanan + kusyen pin kiri bawah */}
        <g transform="translate(250 900)"><ellipse cx={12} cy={22} rx={122} ry={88} fill="#060a24" opacity={0.45} /><path d="M0 -84C70 -84 118 -46 118 4C118 54 66 84 0 84S-118 54 -118 4C-118 -46 -70 -84 0 -84Z" fill="#b5304c" />{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a}) `} d="M0 -80Q14 0 0 80" stroke="#7a1830" strokeWidth={5} fill="none" />)}<path d="M-88 -30C-74 -58 -40 -70 -14 -72" stroke="#ff9db0" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.6} />{[[-60, -10], [-24, -40], [14, -14], [54, -34], [40, 26], [-14, 30], [-66, 32], [78, 8]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0 0L10 12" stroke="#5a1024" strokeWidth={4} /><circle r={8.5} fill={i % 3 ? 'url(#pn)' : SP[i % 4]} /><circle cx={-2.5} cy={-3} r={2.4} fill="#fff" opacity={0.6 + 0.35 * wave(t, 2, i / 8)} /></g>)}</g>
        <g opacity={0}><circle r={TAU} /></g>
      </svg>
    </AbsoluteFill>
  );
};
