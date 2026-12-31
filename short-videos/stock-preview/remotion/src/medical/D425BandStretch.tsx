import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kinetik abstrak: gelang rintangan berlapis meregang antara dua pemegang, gelombang tegangan bergerak. Ruang teks tengah. */
const N = 34, hex = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`;
const band = (t: number, k: number, y0: number, amp: number, ph: number, sp: number) => { const u = k / (N - 1) - 0.5, st = 0.62 + 0.38 * wave(t, 1, ph); let d = ''; for (let i = 0; i <= 48; i++) { const s = i / 48, x = -60 + s * (W + 120), e = Math.sin(Math.PI * s), nar = 1 - 0.72 * st * e, y = y0 + Math.sin(TAU * (s * 1 + ph)) * amp * (1 - st * 0.55) + Math.sin(TAU * (s * 2 - t + ph)) * 26 * e * (1.25 - st) + u * sp * nar + Math.sin(TAU * (s * 1.5 + u * 0.5 + t)) * 9 * e; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; } return d; };
const Grip: React.FC<{x: number; y: number; f: number; c: string}> = ({x, y, f, c}) => <g transform={`translate(${x} ${y}) scale(${f} 1)`}><path d="M-10 -130C-90 -130 -150 -70 -150 0C-150 70 -90 130 -10 130" stroke="#1b0b3a" strokeWidth={34} fill="none" opacity={0.35} transform="translate(8 14)" strokeLinecap="round" /><path d="M-10 -130C-90 -130 -150 -70 -150 0C-150 70 -90 130 -10 130" stroke="#efe7ff" strokeWidth={22} fill="none" strokeLinecap="round" /><rect x={-34} y={-140} width={58} height={280} rx={28} fill={c} />{[-100, -68, -36, -4, 28, 60, 92].map((q) => <rect key={q} x={-28} y={q} width={46} height={12} rx={6} fill="#1b0b3a" opacity={0.22} />)}<rect x={-26} y={-120} width={11} height={240} rx={5} fill="#fff" opacity={0.4} /></g>;
export const D425BandStretch: React.FC = () => {
  const t = useT(), p = wave(t, 1) * 46;
  const sets = [{y: 270, a: 90, ph: 0, sp: 190, A: [124, 58, 237], B: [217, 70, 239]}, {y: 800, a: 90, ph: 0.5, sp: 190, A: [163, 230, 53], B: [250, 204, 21]}] as const;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.5" cy="0.5" r="0.8"><stop offset="0" stopColor="#5b2bb5" /><stop offset="0.55" stopColor="#3b1782" /><stop offset="1" stopColor="#1e0a4a" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 12}, (_, i) => <circle key={i} cx={960} cy={540} r={(((i + t * 2) % 12) / 12) * 1150} fill="none" stroke="#c4b5fd" strokeWidth={2.5} opacity={0.14 * Math.sin(Math.PI * ((i + t * 2) % 12) / 12)} />)}
      {sets.map((s, j) => <g key={j}><path d={band(t, 17, s.y + 60, s.a, s.ph, s.sp)} stroke="#12052e" strokeWidth={96} fill="none" opacity={0.3} />{Array.from({length: N}, (_, k) => { const u = k / (N - 1), sh = 0.5 + 0.5 * Math.sin(TAU * (u * 1.5 + t + s.ph)); return <path key={k} d={band(t, k, s.y, s.a, s.ph, s.sp)} stroke={hex(s.A as unknown as number[], s.B as unknown as number[], sh)} strokeWidth={6.4} fill="none" />; })}{[5, 12, 26].map((k) => <path key={k} d={band(t, k, s.y - 1, s.a, s.ph, s.sp)} stroke="#fff" strokeWidth={2.6} fill="none" pathLength={1} strokeDasharray="0.16 0.34" strokeDashoffset={-t} opacity={0.75} />)}</g>)}
      <Grip x={150 + p} y={270 + Math.sin(TAU * 0.09) * 0 + 34} f={1} c="#a3e635" /><Grip x={1770 - p} y={270 - 30} f={-1} c="#a3e635" /><Grip x={150 - p} y={800 - 34} f={1} c="#d946ef" /><Grip x={1770 + p} y={800 + 30} f={-1} c="#d946ef" />
    </svg></AbsoluteFill>
  );
};
