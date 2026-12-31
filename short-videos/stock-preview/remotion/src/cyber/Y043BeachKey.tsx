import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(66);
const GR = Array.from({length: 420}, () => [r() * W, r() * H, 0.8 + r() * 1.8, r() > 0.5 ? '#fff4d8' : '#a9824e']);
const SH = Array.from({length: 15}, () => ({x: r() * W, y: 90 + r() * 430, s: 0.5 + r() * 0.7, a: r() * 360, k: Math.floor(r() * 3)})).filter((s) => s.x < 480 || s.x > 1430 || s.y < 200);
const edge = (y: number, t: number, amp: number, sd: number) => Array.from({length: 49}, (_, i) => { const x = i * 40; return [x, y + Math.sin(x / 210 + sd) * amp + Math.sin(x / 96 + sd * 2.3 + 0.6 * Math.sin(TAU * t)) * amp * 0.42 + Math.sin(x / 41 + sd * 5) * amp * 0.14]; });
const lin = (p: number[][]) => p.map((v) => `${v[0]} ${v[1].toFixed(1)}`).join('L');
const KEY = 'M560 430A130 130 0 1 1 815 392H1330V500H1286V458H1244V524H1196V458H810A130 130 0 0 1 560 430ZM690 382A52 52 0 1 0 690.1 382Z';
/** Jejak kunci di pasir dari udara: ombak naik memadamnya, surut meninggalkan pasir licin, kemudian jejak muncul semula. */
export const Y043BeachKey: React.FC = () => {
  const t = useT(), u = (t + 0.01) % 1;
  // garis air: rehat 850, naik ke 250, surut
  const up = ss(0.12, 0.38, u) * (1 - ss(0.44, 0.76, u)), y = 860 - 600 * up + 10 * wave(t, 2), wet = Math.min(y, u >= 0.38 ? 860 - 600 * (1 - ss(0.62, 0.98, u)) : y);
  const pr = u < 0.38 ? 1 : ss(0.8, 0.985, u), E1 = edge(y, t, 34, 0.6), E2 = edge(y + 90 + 26 * wave(t, 1), t, 40, 2.1), E3 = edge(y + 210 + 34 * wave(t, 1, 0.3), t, 46, 4.2), EW = edge(wet - 16, t, 30, 0.6);
  return (
    <AbsoluteFill style={{background: '#ecd09a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e0b0" /><stop offset="1" stopColor="#dfba7c" /></linearGradient>
          <linearGradient id="wt" gradientUnits="userSpaceOnUse" x1="0" y1={y - 30} x2="0" y2={y + 760}><stop offset="0" stopColor="#c9f5ea" stopOpacity="0.72" /><stop offset="0.14" stopColor="#6fdccf" stopOpacity="0.86" /><stop offset="0.4" stopColor="#22b3bb" stopOpacity="0.96" /><stop offset="1" stopColor="#0b7f9e" /></linearGradient>
          <pattern id="fm" width="190" height="130" patternUnits="userSpaceOnUse"><path d="M10 30q30 -24 60 0t50 6q26 -18 60 2M30 80q22 -20 48 -4t60 -4M6 116q40 -16 70 0t80 -8" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.5" /></pattern>
          <clipPath id="dry"><path d={`M0 0H${W}V${E1[48][1]}L${lin([...E1].reverse())}L0 0Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sd)" />
        {Array.from({length: 15}, (_, i) => <path key={i} d={`M-20 ${30 + i * 62}Q480 ${4 + i * 62 + (i % 3) * 14} 960 ${34 + i * 62}T1940 ${26 + i * 62}`} fill="none" stroke={i % 2 ? '#fff2cf' : '#c49b5e'} strokeWidth={7} opacity={0.28} />)}
        {GR.map(([x, yy, q, c], i) => <circle key={i} cx={x as number} cy={yy as number} r={q as number} fill={c as string} opacity={0.6} />)}
        {SH.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${s.s})`}><ellipse cx={5} cy={8} rx={30} ry={22} fill="#8f6a3a" opacity={0.3} />{s.k === 0 ? <><path d="M0 26C-40 10 -38 -30 0 -32C38 -30 40 10 0 26Z" fill="#fbe6da" />{[-24, -12, 0, 12, 24].map((x) => <path key={x} d={`M0 24L${x} -26`} stroke="#e0a58f" strokeWidth={3.5} />)}</> : s.k === 1 ? <path d="M0 -34L9 -10L34 -10L14 6L21 32L0 16L-21 32L-14 6L-34 -10L-9 -10Z" fill="#f08a5a" stroke="#f08a5a" strokeWidth={9} strokeLinejoin="round" /> : <><ellipse rx={24} ry={17} fill="#d9d2c4" /><ellipse cx={-6} cy={-5} rx={10} ry={5} fill="#fff" opacity={0.7} /></>}</g>)}
        {/* pasir basah */}
        <path d={`M${lin(EW)}L${W} ${H}L0 ${H}Z`} fill="#b98a52" opacity={0.52} /><path d={`M${lin(EW)}`} fill="none" stroke="#fff6de" strokeWidth={4} opacity={0.5} />
        {/* jejak kunci */}
        <g opacity={pr} transform="rotate(-7 960 420) translate(0 -20)"><path d={KEY} fillRule="evenodd" fill="#fff4d6" transform="translate(7 9)" /><path d={KEY} fillRule="evenodd" fill="#8a6233" transform="translate(-4 -5)" /><path d={KEY} fillRule="evenodd" fill="#b98a4c" /><path d="M620 330A98 98 0 0 1 770 350M830 412H1310" fill="none" stroke="#a97d45" strokeWidth={7} opacity={0.6} strokeLinecap="round" /></g>
        {/* air */}
        <path d={`M${lin(E1)}L${W} ${H}L0 ${H}Z`} fill="#8f6a3a" opacity={0.28} transform="translate(0 -12)" /><path d={`M${lin(E1)}L${W} ${H}L0 ${H}Z`} fill="url(#wt)" />
        <path d={`M${lin(E1)}L${lin(E1.map((p, i) => [p[0], p[1] + 34 + 16 * Math.sin(i * 1.3) + 10 * Math.sin(i * 2.9)]).reverse())}Z`} fill="#fff" opacity={0.95} />
        <path d={`M${lin(E2)}L${lin(E2.map((p, i) => [p[0], p[1] + 12 + 11 * Math.sin(i * 1.7)]).reverse())}Z`} fill="#fff" opacity={0.7} /><path d={`M${lin(E3)}L${lin(E3.map((p, i) => [p[0], p[1] + 9 + 8 * Math.sin(i * 2.1)]).reverse())}Z`} fill="#fff" opacity={0.5} />
        <g><path d={`M${lin(E1)}L${W} ${H}L0 ${H}Z`} fill="url(#fm)" opacity={0.75} /></g>
        {Array.from({length: 40}, (_, i) => { const [x, yy] = E1[(i * 7) % 49]; return <circle key={i} cx={x + ((i * 13) % 30)} cy={yy + 52 + ((i * 29) % 50)} r={4 + (i % 4) * 2.5} fill="#fff" opacity={0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
