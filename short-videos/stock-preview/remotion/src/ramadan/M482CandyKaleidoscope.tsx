import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaleidoskop gula-gula raya: satu baji dicermin 12 kali, gula-gula mengalir dan berpusing di dalamnya. */
const N = 6, A = Math.PI / N;
const PAL = ['#ff3f7f', '#ffb21f', '#17b7a6', '#7b4be0', '#ff7a3a', '#3f9bff', '#ffffff'];
type It = {q: number; r: number; dr: number; s: number; k: number; c: string; c2: string; sp: number; p: number; w: number};
const IT: It[] = (() => { const r = mulberry32(64); return Array.from({length: 46}, (_, i) => { const c = Math.floor(r() * 6); return {q: r(), r: 210 + (i / 46) * 1000 + r() * 40, dr: 26 + r() * 46, s: 0.75 + r() * 0.75, k: i % 7, c: PAL[c], c2: PAL[(c + 2 + Math.floor(r() * 3)) % 7], sp: (r() > 0.5 ? 1 : -1) * (1 + Math.floor(r() * 2)), p: r(), w: 1 + Math.floor(r() * 2)}; }); })();
const star = (R: number, q: number, n: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const Candy: React.FC<{k: number; c: string; c2: string}> = ({k, c, c2}) => {
  const gl = <ellipse cx={-16} cy={-20} rx={15} ry={8} transform="rotate(-35 -16 -20)" fill="#fff" opacity={0.75} />;
  if (k === 0) return <g><path d="M-44 0L-92 -34L-82 0L-92 34ZM44 0L92 -34L82 0L92 34Z" fill={c2} /><circle r={48} fill={c} /><path d="M0 -48A48 48 0 0 1 34 34A60 60 0 0 0 0 -48ZM-48 0A48 48 0 0 1 -14 -46A70 70 0 0 0 -20 44A48 48 0 0 1 -48 0Z" fill={c2} opacity={0.85} />{gl}</g>;
  if (k === 1) return <g><circle r={54} fill={c} />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C10 -26 30 -40 27 -47A54 54 0 0 1 47 -27C30 -20 16 -10 0 0Z" fill={c2} />)}<circle r={54} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} />{gl}</g>;
  if (k === 2) return <g><path d={star(56, 0.55, 5)} fill={c} stroke={c} strokeWidth={14} strokeLinejoin="round" /><path d={star(34, 0.55, 5)} fill={c2} opacity={0.6} stroke={c2} strokeWidth={6} strokeLinejoin="round" />{gl}</g>;
  if (k === 3) return <g><path d="M10 -52A54 54 0 1 0 50 28A43 43 0 1 1 10 -52Z" fill={c} stroke={c} strokeWidth={8} strokeLinejoin="round" /><path d="M-34 -22Q-46 8 -24 30" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} /></g>;
  if (k === 4) return <g><rect x={-46} y={-30} width={92} height={60} rx={30} fill={c} /><path d="M0 -30H16A30 30 0 0 1 16 30H0Z" fill={c2} /><rect x={-34} y={-20} width={50} height={11} rx={5} fill="#fff" opacity={0.7} /></g>;
  if (k === 5) return <g><path d="M-40 -40H40V40H-40Z" fill={c} stroke={c} strokeWidth={16} strokeLinejoin="round" /><path d="M-40 -14H40M-40 14H40" stroke={c2} strokeWidth={13} opacity={0.85} />{gl}</g>;
  return <g><circle r={40} fill={c2} /><circle r={18} fill="#2a0f3f" opacity={0.55} /><circle r={29} fill="none" stroke={c} strokeWidth={9} strokeDasharray="7 8" />{gl}</g>;
};

export const M482CandyKaleidoscope: React.FC = () => {
  const t = useT(), HL = 1240;
  const wedge = `M0 0L${HL} 0L${HL * Math.cos(A)} ${HL * Math.sin(A)}Z`;
  return (
    <AbsoluteFill style={{background: '#35104f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={0} cy={0} r={1150}><stop offset="0" stopColor="#ffe6f2" /><stop offset=".3" stopColor="#ff9ec7" /><stop offset=".6" stopColor="#8a3fb8" /><stop offset="1" stopColor="#2a0c48" /></radialGradient>
          <linearGradient id="mr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".3" /><stop offset=".14" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#2a0c48" stopOpacity=".2" /></linearGradient>
          <clipPath id="wd"><path d={wedge} stroke="#000" strokeWidth={2} /></clipPath>
          <g id="sec"><g clipPath="url(#wd)">
            <rect x={-10} y={-10} width={HL + 20} height={760} fill="url(#bg)" />
            {[250, 450, 660, 880, 1090].map((r, i) => <path key={r} d={`M${r + 18 * wave(t, 1, i * 0.2)} -20Q${r * 1.02 + 60} ${r * 0.24} ${r * 0.84} ${r * 0.58}`} stroke={PAL[(i * 2) % 6]} strokeWidth={26} fill="none" opacity={0.6} />)}
            {IT.map((c, i) => { const a = A * (0.5 + 0.62 * Math.sin(TAU * (c.w * t + c.q))), r = c.r + c.dr * wave(t, c.w, c.p); return <g key={i} transform={`translate(${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}) rotate(${(360 * (c.sp * t + c.p)).toFixed(1)}) scale(${(c.s * (0.62 + c.r / 1500)).toFixed(3)})`}><g transform="translate(5 8)" opacity={0.22}><circle r={36} fill="#1c0630" /></g><Candy k={c.k} c={c.c} c2={c.c2} /></g>; })}
            <rect x={0} y={0} width={HL} height={620} fill="url(#mr)" />
          </g></g>
          <radialGradient id="ce"><stop offset="0" stopColor="#fffdf6" /><stop offset=".72" stopColor="#fff3f8" /><stop offset="1" stopColor="#ffd3e6" /></radialGradient>
          <radialGradient id="vg"><stop offset=".6" stopColor="#1b0532" stopOpacity="0" /><stop offset="1" stopColor="#1b0532" stopOpacity=".6" /></radialGradient>
        </defs>
        <g transform={`translate(960 540) rotate(${60 * t})`}>
          {Array.from({length: N}, (_, i) => <g key={i} transform={`rotate(${i * 60})`}><use href="#sec" /><use href="#sec" transform="scale(1 -1)" /></g>)}
        </g>
        <g transform="translate(960 540)">
          <g transform={`rotate(${-60 * t})`}><path d={star(262, 0.84, 12)} fill="#7b4be0" /><path d={star(244, 0.86, 12)} fill="#ffb21f" />{Array.from({length: 12}, (_, i) => <circle key={i} transform={`rotate(${i * 30 + 15})`} cx={222} r={9} fill={i % 2 ? '#ff3f7f' : '#17b7a6'} />)}</g>
          <circle r={204} fill="url(#ce)" stroke="#fff" strokeWidth={8} />
        </g>
        <ellipse cx={960} cy={540} rx={1240} ry={860} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
