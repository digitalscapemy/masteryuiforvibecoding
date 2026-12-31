import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Astrolab loyang gaya gravur: cincin berlapis, rete berbunga dan roda gigi berputar lawan arah. */
const CX = 1300, CY = 560;
const pol = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
const ticks = (n: number, r0: number, r1: number, big = 0, r2 = r1) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU; return `M${pol(r0, a)}L${pol(big && i % big === 0 ? r2 : r1, a)}`; }).join('');
const gear = (n: number, r: number, h: number) => { let d = ''; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, s = TAU / n; d += `${i ? 'L' : 'M'}${pol(r, a)}L${pol(r, a + s * 0.3)}L${pol(r + h, a + s * 0.42)}L${pol(r + h, a + s * 0.78)}L${pol(r, a + s * 0.9)}`; } return d + 'Z'; };
const ring = (r1: number, r0: number) => `M${r1} 0A${r1} ${r1} 0 1 1 ${-r1} 0A${r1} ${r1} 0 1 1 ${r1} 0ZM${r0} 0A${r0} ${r0} 0 1 0 ${-r0} 0A${r0} ${r0} 0 1 0 ${r0} 0Z`;
const flame = (r: number, a: number, l: number) => { const b = a + 0.1, c = a - 0.1; return `M${pol(r, b)}Q${pol(r + l * 0.55, a + 0.13)} ${pol(r + l, a)}Q${pol(r + l * 0.35, a - 0.02)} ${pol(r, c)}Z`; };
const VEL = (() => { const r = mulberry32(6); return Array.from({length: 130}, () => ({x: r() * W, y: r() * H, l: 60 + r() * 200, o: 0.05 + r() * 0.1})); })();
const DUST = (() => { const r = mulberry32(16); return Array.from({length: 44}, () => ({x: r() * W, y: r() * H, p: r(), s: 1 + r() * 2.4})); })();

const Gear: React.FC<{x: number; y: number; n: number; r: number; a: number; sp: number}> = ({x, y, n, r, a, sp}) => (
  <g transform={`translate(${x} ${y})`}><circle cx={9} cy={13} r={r + 12} fill="#02061a" opacity={0.5} /><g transform={`rotate(${a})`}><path d={gear(n, r, 17)} fill="url(#rg)" stroke="#3b2108" strokeWidth={2.5} />
    <path d={ring(r - 10, r - 26)} fill="#5e3a10" opacity={0.6} fillRule="evenodd" /><path d={ticks(n * 2, r - 12, r - 24)} stroke="#ffe7a8" strokeWidth={2} />
    {Array.from({length: sp}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / sp})`} d={`M${r * 0.26} ${-r * 0.09}C${r * 0.4} ${-r * 0.36} ${r * 0.6} ${-r * 0.36} ${r * 0.72} ${-r * 0.2}C${r * 0.76} 0 ${r * 0.76} 0 ${r * 0.72} ${r * 0.2}C${r * 0.6} ${r * 0.36} ${r * 0.4} ${r * 0.36} ${r * 0.26} ${r * 0.09}Z`} fill="#0b1740" stroke="#3b2108" strokeWidth={2.5} />)}
    <circle r={r * 0.2} fill="url(#rg)" stroke="#3b2108" strokeWidth={3} /><circle r={r * 0.09} fill="#3b2108" /></g></g>
);

export const M010AstrolabeGears: React.FC = () => {
  const t = useT();
  const sh = 24 + 10 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#0a1233'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.4" r="0.85"><stop offset="0" stopColor="#24387f" /><stop offset="0.55" stopColor="#111d4d" /><stop offset="1" stopColor="#060b22" /></radialGradient>
          <linearGradient id="br" gradientUnits="userSpaceOnUse" x1="-420" y1="-420" x2="420" y2="420"><stop offset="0" stopColor="#fff0b9" /><stop offset="0.35" stopColor="#dba746" /><stop offset="0.6" stopColor="#a66f22" /><stop offset="0.8" stopColor="#e3b457" /><stop offset="1" stopColor="#6c420f" /></linearGradient>
          <radialGradient id="pl"><stop offset="0" stopColor="#c69037" /><stop offset="0.7" stopColor="#9c6820" /><stop offset="1" stopColor="#6c420f" /></radialGradient>
          <linearGradient id="swp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff7d8" stopOpacity="0" /><stop offset="0.5" stopColor="#fff7d8" stopOpacity="0.5" /><stop offset="1" stopColor="#fff7d8" stopOpacity="0" /></linearGradient>
          <radialGradient id="rg" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="170"><stop offset="0" stopColor="#fff0b9" /><stop offset="0.45" stopColor="#c08a35" /><stop offset="0.8" stopColor="#ecc26a" /><stop offset="1" stopColor="#8d5b1a" /></radialGradient>
          <clipPath id="disc"><circle r={446} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {VEL.map((v, i) => <path key={i} d={`M${v.x} ${v.y}q${v.l / 2} ${-14} ${v.l} 6`} stroke="#8fa6ff" strokeWidth={2} fill="none" opacity={v.o} />)}
        <Gear x={836} y={918} n={30} r={150} a={t * 72} sp={5} /><Gear x={1010} y={176} n={18} r={86} a={-t * 60 + 8} sp={6} /><Gear x={596} y={1050} n={18} r={86} a={-t * 120} sp={3} />
        <g transform={`translate(${CX} ${CY})`}>
          <circle cx={sh} cy={34} r={468} fill="#01040f" opacity={0.55} />
          {/* singgahsana + gelang */}
          <g><circle cy={-556} r={44} fill="none" stroke="url(#br)" strokeWidth={15} /><path d="M-150 -430C-130 -480 -80 -470 -60 -506C-40 -540 40 -540 60 -506C80 -470 130 -480 150 -430Z" fill="url(#br)" stroke="#3b2108" strokeWidth={3} /><path d="M-84 -452C-60 -490 -30 -462 0 -504C30 -462 60 -490 84 -452" stroke="#3b2108" strokeWidth={5} fill="none" /><circle cy={-478} r={9} fill="#3b2108" /></g>
          <circle r={462} fill="url(#br)" stroke="#3b2108" strokeWidth={3} />
          <g transform={`rotate(${-t * 30})`}><path d={ticks(180, 452, 436, 5, 424)} stroke="#3b2108" strokeWidth={2.4} />{Array.from({length: 36}, (_, i) => <path key={i} transform={`rotate(${i * 10 + 5})`} d="M412 0l8 -7l8 7l-8 7Z" fill="#3b2108" />)}<circle r={404} fill="none" stroke="#3b2108" strokeWidth={3} /></g>
          <circle r={396} fill="url(#pl)" stroke="#ffe7a8" strokeWidth={3} />
          {/* plat: lengkung almukantar */}
          <g clipPath="url(#disc)" fill="none" stroke="#2f1a05" strokeWidth={2.2} opacity={0.75}>
            {Array.from({length: 13}, (_, i) => <circle key={i} cy={-96 - i * 5 + 70 * (i / 13)} r={30 + i * 25} />)}
            {Array.from({length: 11}, (_, i) => { const x = (i - 5) * 66; return <path key={i} d={`M0 -150Q${x * 1.4} 60 ${x * 1.25} 392`} />; })}
            <circle r={150} strokeWidth={4} /><circle r={262} strokeWidth={4} /><path d="M-396 0H396M0 -396V396" strokeWidth={4} />
          </g>
          <path d={ticks(96, 394, 380)} stroke="#2f1a05" strokeWidth={2} />
          {/* rete */}
          <g transform={`translate(7 11) rotate(${t * 360})`} opacity={0.38}><path d={ring(372, 344)} fillRule="evenodd" /><path d={ring(210, 184)} transform="translate(0 -128)" fillRule="evenodd" /></g>
          <g transform={`rotate(${t * 360})`} stroke="#3b2108" strokeWidth={2.4} strokeLinejoin="round">
            <path d={ring(372, 344)} fill="url(#br)" fillRule="evenodd" /><path d={ticks(120, 366, 352)} strokeWidth={1.6} />
            <path d="M-346 -9H346V9H-346Z" fill="url(#br)" /><path d="M-9 60H9V346H-9Z" fill="url(#br)" />
            <path d={ring(210, 180)} transform="translate(0 -128)" fill="url(#br)" fillRule="evenodd" /><g transform="translate(0 -128)"><path d={ticks(72, 205, 192, 6, 184)} strokeWidth={1.6} /></g>
            {[0.35, 0.8, 1.25, 1.9, 2.35, 2.8].map((a, i) => <path key={i} d={flame(344, a, -(92 + (i % 3) * 30))} fill="url(#br)" />)}
            {[3.5, 4.05, 5.35, 5.9].map((a, i) => <path key={i} d={flame(344, a, -(58 + (i % 2) * 22))} fill="url(#br)" />)}
            {[-1, 1].map((k) => <path key={k} d={`M${k * 10} 200C${k * 90} 190 ${k * 130} 130 ${k * 90} 90C${k * 66} 70 ${k * 40} 92 ${k * 54} 112C${k * 66} 124 ${k * 78} 112 ${k * 74} 104C${k * 96} 140 ${k * 60} 176 ${k * 10} 182Z`} fill="url(#br)" />)}
            {[30, 78, 126, 210, 258, 306].map((a, i) => <path key={i} transform={`translate(0 -128) rotate(${a})`} d={`M208 -10Q236 -16 ${262 + (i % 2) * 14} 6Q236 8 208 12Z`} fill="url(#br)" />)}
          </g>
          {/* alidade */}
          <g transform={`rotate(${-t * 360 - 34})`}><path d="M-424 -13L-60 -17C-30 -44 30 -44 60 -17L424 -13L440 0L424 13L60 17C30 44 -30 44 -60 17L-424 13L-440 0Z" fill="#01040f" opacity={0.4} transform="translate(6 9)" /><path d="M-424 -13L-60 -17C-30 -44 30 -44 60 -17L424 -13L440 0L424 13L60 17C30 44 -30 44 -60 17L-424 13L-440 0Z" fill="url(#br)" stroke="#3b2108" strokeWidth={2.6} /><path d="M-410 0H-66M66 0H410" stroke="#3b2108" strokeWidth={2} />{[-340, 340].map((x) => <rect key={x} x={x - 9} y={-30} width={18} height={60} fill="url(#br)" stroke="#3b2108" strokeWidth={2.4} />)}</g>
          <g transform={`rotate(${t * 90})`}><path d="M0 -32L9 -9L32 0L9 9L0 32L-9 9L-32 0L-9 -9Z" fill="#fff0b9" stroke="#3b2108" strokeWidth={3} /></g><circle r={8} fill="#3b2108" />
          <g clipPath="url(#disc)"><rect x={-900 + ((t * 2) % 1) * 1900 - 150} y={-560} width={260} height={1120} transform="rotate(24)" fill="url(#swp)" opacity={0.5} /></g>
        </g>
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, 1, d.p) * 20} cy={d.y + wave(t, 1, d.p + 0.3) * 16} r={d.s} fill="#ffe7a8" opacity={0.3 + 0.3 * wave(t, 2, d.p * 5)} />)}
      </svg>
    </AbsoluteFill>
  );
};
