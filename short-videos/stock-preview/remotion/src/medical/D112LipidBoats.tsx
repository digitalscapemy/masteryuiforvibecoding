import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Buku cerita: bot tunda lipoprotein belayar di sungai darah dalam terowong arteri, mengutip butir lemak kuning. */
const river = (y: number, a: number, L: number, k: number, t: number, ph: number) => { let d = ''; for (let x = -20; x <= W + 20; x += 20) d += `${x > -20 ? 'L' : 'M'}${x} ${(y + Math.sin((x / L) * 6.283 - 6.283 * (k * t + ph)) * a + Math.sin((x / (L / 2)) * 6.283 - 6.283 * (k * 2 * t + ph)) * a * 0.3).toFixed(1)}`; return `${d}V${H + 20}H-20Z`; };
const Blob: React.FC<{r: number}> = ({r}) => <g><circle r={r} fill="#e9a72c" /><circle cx={-r * 0.1} cy={-r * 0.12} r={r * 0.84} fill="#ffd35c" /><ellipse cx={-r * 0.35} cy={-r * 0.42} rx={r * 0.26} ry={r * 0.17} fill="#fff4c9" transform="rotate(-30)" /></g>;
const Boat: React.FC<{c: string; d: string; load: number; t: number}> = ({c, d, load, t}) => (
  <g strokeLinejoin="round">
    {Array.from({length: load}, (_, i) => <g key={i} transform={`translate(${-128 + (i % 4) * 44} ${-58 - Math.floor(i / 4) * 36})`}><Blob r={25} /></g>)}
    <path d="M34 -56V-134H122V-56Z" fill="#fff3dd" stroke="#5a2437" strokeWidth={6} /><path d="M24 -134H134L122 -158H36Z" fill={c} stroke="#5a2437" strokeWidth={6} /><circle cx={78} cy={-98} r={19} fill="#8fd6dd" stroke="#5a2437" strokeWidth={6} />
    <rect x={48} y={-208} width={26} height={50} fill={d} stroke="#5a2437" strokeWidth={6} />
    {[0, 1, 2].map((i) => { const u = (i / 3 + t * 4) % 1; return <circle key={i} cx={61 - u * 74} cy={-222 - u * 74} r={9 + u * 20} fill="#fff" opacity={0.75 * (1 - u)} />; })}
    <path d="M-196 -40H196C190 18 150 52 104 56H-118C-162 52 -190 14 -196 -40Z" fill={c} stroke="#5a2437" strokeWidth={7} /><path d="M-192 -20H190L184 4H-184Z" fill="#fff3dd" /><path d="M-196 -40H196" stroke="#5a2437" strokeWidth={7} />
    <path d="M150 -40V-96M150 -96L188 -84L150 -70" stroke="#5a2437" strokeWidth={6} fill="#ff6d5a" />
  </g>
);
export const D112LipidBoats: React.FC = () => {
  const t = useT(), X = (o: number) => ((o + t) % 1) * (W + 640) - 320, bob = (x: number, L: number, k: number, ph: number) => Math.sin((x / L) * 6.283 - 6.283 * (k * t + ph));
  const x1 = X(0.55), x2 = X(0.08);
  return (
    <AbsoluteFill style={{background: '#ffe5d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6e6" /><stop offset="1" stopColor="#ffc9ae" /></linearGradient>
          <linearGradient id="r1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f58577" /><stop offset="1" stopColor="#e05a5a" /></linearGradient>
          <linearGradient id="r2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dd4a50" /><stop offset="1" stopColor="#b42a41" /></linearGradient>
          <linearGradient id="r3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ad233c" /><stop offset="1" stopColor="#74122d" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#far)" />
        {/* gelung arteri berlapis sebagai terowong jauh */}
        {[0, 1, 2, 3, 4].map((i) => { const s = 1 - i * 0.155; return <path key={i} d={`M${960 - 1050 * s} 700C${960 - 1050 * s} ${650 - 800 * s} ${960 + 1050 * s} ${650 - 800 * s} ${960 + 1050 * s} 700Z`} fill={['#f7a58f', '#fab49c', '#fdc5ac', '#ffd8c0', '#fff0dc'][i]} transform={`translate(0 ${wave(t, 1, i * 0.1) * 4})`} />; })}
        {[-1, 1].map((k) => [0, 1, 2].map((i) => <path key={`${k}${i}`} d={`M${960 + k * (760 - i * 165)} 640q${k * -34} -90 ${k * -84} -120`} stroke="#ee8a78" strokeWidth={9 - i * 2} fill="none" strokeLinecap="round" opacity={0.6} />))}
        <path d={river(628, 10, 480, 1, t, 0.2)} fill="url(#r1)" />
        {[0.1, 0.36, 0.62, 0.86].map((o, i) => { const x = ((o + t) % 1) * (W + 120) - 60; return <g key={i} transform={`translate(${x} ${640 + bob(x, 480, 1, 0.2) * 10})`}><Blob r={15 + i * 2} /></g>; })}
        <g transform={`translate(${x2} ${700 + bob(x2, 640, 2, 0) * 13}) rotate(${-Math.cos((x2 / 640) * 6.283 - 6.283 * 2 * t) * 3}) scale(0.72)`}><Boat c="#f0a13a" d="#fff3dd" load={8} t={t} /></g>
        <path d={river(728, 14, 640, 2, t, 0)} fill="url(#r2)" />
        {[0.02, 0.21, 0.44, 0.69, 0.9].map((o, i) => { const x = ((o + t) % 1) * (W + 160) - 80; return <g key={i} transform={`translate(${x} ${770 + (i % 2) * 34 + bob(x, 640, 2, 0) * 12}) rotate(${wave(t, 2, o) * 14})`}><ellipse rx={44} ry={24} fill="#8e1a33" /><ellipse cy={-4} rx={40} ry={19} fill="#ff8a7a" /><ellipse cy={-3} rx={19} ry={7} fill="#d8474e" /></g>; })}
        <g transform={`translate(${x1} ${858 + bob(x1, 960, 2, 0.4) * 17}) rotate(${-Math.cos((x1 / 960) * 6.283 - 6.283 * (2 * t + 0.4)) * 4}) scale(1.2)`}><Boat c="#1f9c98" d="#ff6d5a" load={6} t={t} />
          <path d="M-196 -36C-250 -30 -262 10 -300 24" stroke="#5a2437" strokeWidth={5} fill="none" /><g transform="translate(-318 26)"><Blob r={26} /></g></g>
        <path d={river(920, 17, 960, 2, t, 0.4)} fill="url(#r3)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = ((i / 7 + t * 2) % 1) * (W + 200) - 100; return <path key={i} d={`M${x - 46} ${980 + (i % 3) * 26}q46 -16 92 0`} stroke="#e8606a" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.5} />; })}
      </svg>
    </AbsoluteFill>
  );
};
