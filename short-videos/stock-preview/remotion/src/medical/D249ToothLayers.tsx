import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Papercut berlapis: gigi terbelah menunjukkan enamel, dentin, pulpa; denyut saraf dan salur bergerak naik dari akar. */
const TOOTH = 'M-250 -300C-190 -372 -90 -330 0 -296C90 -330 190 -372 250 -300C318 -214 286 -60 250 40C226 120 232 260 196 380C180 440 128 440 112 380C92 290 74 190 0 190C-74 190 -92 290 -112 380C-128 440 -180 440 -196 380C-232 260 -226 120 -250 40C-286 -60 -318 -214 -250 -300Z';
const DENT = 'M-196 -236C-150 -290 -80 -260 0 -230C80 -260 150 -290 196 -236C244 -176 230 -50 204 40C184 120 190 250 164 350C156 384 142 384 134 350C116 260 94 140 0 140C-94 140 -116 260 -134 350C-142 384 -156 384 -164 350C-190 250 -184 120 -204 40C-230 -50 -244 -176 -196 -236Z';
const PULP = 'M-120 -150C-84 -186 -40 -140 0 -130C40 -140 84 -186 120 -150C152 -110 146 -20 160 60C172 130 168 230 156 330C150 344 146 344 144 330C136 230 122 96 50 64C20 52 -20 52 -50 64C-122 96 -136 230 -144 330C-146 344 -150 344 -156 330C-168 230 -172 130 -160 60C-146 -20 -152 -110 -120 -150Z';
const NV = (s: number, o: number) => `M${s * (150 + o * 0.3)} 640C${s * (150 + o * 0.3)} 520 ${s * (150 + o * 0.2)} 420 ${s * 150} 330C${s * (152 + o * 0.2)} 200 ${s * (140 + o * 0.5)} 90 ${s * (100 + o)} 10C${s * (84 + o)} -30 ${s * (92 + o * 0.7)} -70 ${s * (80 + o * 1.5)} -116`;
export const D249ToothLayers: React.FC = () => {
  const t = useT(), beat = Math.max(0, wave(t, 6)) ** 3;
  const Layer: React.FC<{d: string; c: string; k?: number; dx?: number; dy?: number}> = ({d, c, k = 1, dx = 7, dy = 11}) => <g transform={`scale(${k})`}><path d={d} fill="#5c2338" opacity={0.18} transform={`translate(${dx * 1.7} ${dy * 1.7})`} /><path d={d} fill="#5c2338" opacity={0.22} transform={`translate(${dx} ${dy})`} /><path d={d} fill={c} /><path d={d} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} /></g>;
  const GUM = [['#f7a8b4', 650, 26], ['#f0859a', 720, 34], ['#dd6484', 800, 30], ['#c04a72', 890, 26]] as const;
  return (
    <AbsoluteFill style={{background: '#f3e8f7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe3fa" /><stop offset="1" stopColor="#fbeef0" /></linearGradient><pattern id="gr" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M1 2h1.5M5 6h1.4" stroke="#6b3a55" strokeWidth={1} opacity={0.14} /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[430, 340, 250].map((q, i) => <g key={q}><circle cx={1268} cy={452} r={q + wave(t, 2, -i * 0.12) * 12} fill="#5c2338" opacity={0.1} /><circle cx={1260} cy={440} r={q + wave(t, 2, -i * 0.12) * 12} fill={['#e4d3f3', '#d6bfec', '#c8abe5'][i]} /></g>)}
        {[[180, 150, 1.1, 0], [760, 120, 0.8, 0.5], [420, 330, 0.7, 0.25]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 26} ${y}) scale(${s})`}>{[1, 0].map((k) => <path key={k} transform={k ? 'translate(5 9)' : ''} opacity={k ? 0.2 : 1} d="M-130 30C-150 -4 -104 -26 -80 -14C-66 -54 -4 -56 10 -20C40 -44 92 -24 88 6C118 4 130 30 112 30Z" fill={k ? '#5c2338' : '#fff'} />)}</g>)}
        {/* tulang + gusi belakang */}
        {GUM.slice(0, 2).map(([c, y, a], i) => <g key={i}><path d={`M-20 ${y}C300 ${y - a * 2} 700 ${y + a} 1000 ${y - 10}S1600 ${y - a} 1940 ${y + 10}V1100H-20Z`} fill="#5c2338" opacity={0.2} transform="translate(0 -10)" /><path d={`M-20 ${y}C300 ${y - a * 2} 700 ${y + a} 1000 ${y - 10}S1600 ${y - a} 1940 ${y + 10}V1100H-20Z`} fill={c} /></g>)}
        <g transform="translate(1260 530)">
          <g transform={`scale(${1 + beat * 0.006})`}><Layer d={TOOTH} c="#ffffff" /><Layer d={DENT} c="#ffe2a8" dx={5} dy={8} /><Layer d={DENT} c="#ffcf85" k={0.86} dx={5} dy={8} /></g>
          <Layer d={PULP} c="#f26d85" k={1 + beat * 0.03} dx={5} dy={8} />
          {/* saraf + salur */}
          {[-1, 1].map((s) => [['#ffd23f', 0, 3], ['#5a8dee', -22, 2], ['#c51f45', 22, 4]].map(([c, o, n], i) => <g key={`${s}${i}`} fill="none" strokeLinecap="round"><path d={NV(s, +o * 0.62)} stroke="#5c2338" strokeWidth={13} opacity={0.22} transform="translate(4 6)" /><path d={NV(s, +o * 0.62)} stroke={c as string} strokeWidth={12} /><path d={NV(s, +o * 0.62)} pathLength={600} stroke="#fff" strokeWidth={i ? 5 : 8} strokeDasharray={i ? '5 45' : '26 174'} strokeDashoffset={(i === 1 ? 1 : -1) * t * (i ? 50 * 12 : 200 * +n)} opacity={0.95} /></g>))}
          {Array.from({length: 9}, (_, i) => {const a = Math.PI + (i / 8) * Math.PI, k = 1 + beat * 0.5; return <path key={i} d={`M${Math.cos(a) * 60} ${-60 + Math.sin(a) * 60}l${Math.cos(a) * 30 * k} ${Math.sin(a) * 30 * k}`} stroke="#fff2b8" strokeWidth={7} strokeLinecap="round" opacity={0.35 + beat * 0.65} />;})}
          <path d="M-226 -250C-262 -190 -254 -110 -238 -50" stroke="#e8f0fb" strokeWidth={17} fill="none" strokeLinecap="round" />
        </g>
        {/* gusi hadapan dengan potongan lengkung supaya akar nampak */}
        {GUM.slice(2).map(([c, y, a], i) => {const w = 300 - i * 30, d = `M-20 ${y - 60}C300 ${y - a * 3} 640 ${y - 90} ${1260 - w - 40} ${y - 120}C${1260 - w} ${y - 128} ${1260 - w} ${y + 60} ${1260 - w * 0.6} ${y + 150}H${1260 + w * 0.6}C${1260 + w} ${y + 60} ${1260 + w} ${y - 128} ${1260 + w + 40} ${y - 120}C${1660} ${y - 100} 1800 ${y - 70} 1940 ${y - 60}V1100H-20Z`; return <g key={i}><path d={d} fill="#5c2338" opacity={0.22} transform="translate(0 -11)" /><path d={d} fill={c} /></g>;})}
        {Array.from({length: 16}, (_, i) => {const x = 60 + i * 60, y = 985 + ((i * 41) % 60); return <circle key={i} cx={x} cy={y} r={9 + (i % 3) * 5} fill="#d9668a" />;})}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
