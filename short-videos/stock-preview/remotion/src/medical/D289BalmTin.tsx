import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Art Deco: tin balsem herba dari atas; penutup emas berpusing dan menggelongsor buka, balsem hijau berkilat, wap mentol berlingkar geometri. */
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
export const D289BalmTin: React.FC = () => {
  const t = useT(), c = (t + 0.42) % 1, op = sm(0.06, 0.34, c) * (1 - sm(0.7, 0.96, c)), CX = 720, CY = 540, rot = (sm(0.06, 0.34, c) + sm(0.7, 0.96, c) * 1) * 180;
  const fan = (R: number, n: number) => Array.from({length: n}, (_, i) => <path key={i} d={`M0 0L${Math.cos(Math.PI + (i / n) * Math.PI) * R} ${Math.sin(Math.PI + (i / n) * Math.PI) * R}A${R} ${R} 0 0 1 ${Math.cos(Math.PI + ((i + 1) / n) * Math.PI) * R} ${Math.sin(Math.PI + ((i + 1) / n) * Math.PI) * R}Z`} fill={i % 2 ? '#0f4a3a' : 'url(#go)'} />);
  const leaf = 'M0 0C-34 -40 -34 -104 0 -150C34 -104 34 -40 0 0Z';
  return (
    <AbsoluteFill style={{background: '#0a2c24'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.35" stopColor="#e2b04a" /><stop offset="0.6" stopColor="#a8741c" /><stop offset="0.8" stopColor="#f5d98a" /><stop offset="1" stopColor="#a8741c" /></linearGradient>
          <radialGradient id="bg" cx="0.38" cy="0.5" r="0.85"><stop offset="0" stopColor="#1c6350" /><stop offset="0.6" stopColor="#0d3a2f" /><stop offset="1" stopColor="#051a15" /></radialGradient>
          <radialGradient id="ba" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#dff5c0" /><stop offset="0.5" stopColor="#9fcf86" /><stop offset="1" stopColor="#4f8a58" /></radialGradient>
          <radialGradient id="ld" cx="0.38" cy="0.32" r="0.85"><stop offset="0" stopColor="#1f7a60" /><stop offset="1" stopColor="#0a3b2e" /></radialGradient>
          <pattern id="sc" width="120" height="60" patternUnits="userSpaceOnUse">{[[60, 60], [0, 30], [120, 30], [60, 0], [0, 90], [120, 90]].map(([x, y], i) => <g key={i} fill="none" stroke="#c9973a" strokeWidth={1.6} opacity={0.5}>{[58, 44, 30, 16].map((q) => <path key={q} d={`M${x - q} ${y}A${q} ${q} 0 0 1 ${x + q} ${y}`} />)}</g>)}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#sc)" opacity={0.55} />
        {/* panel deco sudut */}
        {[[0, 0, 0], [W, 0, 90], [W, H, 180], [0, H, 270]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} stroke="url(#go)" fill="none"><path d="M40 330V40H330M64 290V64H290M88 250V88H250" stroke="#d9a63f" strokeWidth={6} /><path d="M88 88L170 170" stroke="#d9a63f" strokeWidth={6} /><circle cx={182} cy={182} r={13} fill="#f5d98a" stroke="none" /></g>)}
        {/* sinar emas berputar */}
        <g transform={`translate(${CX} ${CY}) rotate(${t * 30})`}>{Array.from({length: 36}, (_, i) => <path key={i} d={`M0 ${-(i % 3 ? 470 : 500)}V${-(i % 3 ? 440 : 420)}`} stroke="#e2b04a" strokeWidth={i % 3 ? 4 : 9} transform={`rotate(${i * 10})`} strokeLinecap="round" opacity={0.85} />)}</g>
        {/* tin */}
        <circle cx={CX + 26} cy={CY + 34} r={372} fill="#03110d" opacity={0.5} /><g transform={`translate(${CX} ${CY})`}>
          <circle r={370} fill="url(#go)" /><circle r={346} fill="#7a5312" /><circle r={336} fill="url(#go)" /><circle r={318} fill="#2c5a38" /><circle r={310} fill="url(#ba)" />
          {/* corak pusar atas balsem */}
          {Array.from({length: 6}, (_, i) => <path key={i} d="M0 0C60 -30 120 -20 160 40C190 100 170 180 100 230" transform={`rotate(${i * 60 + wave(t, 1) * 8})`} stroke="#e8f8cf" strokeWidth={15 - i} fill="none" opacity={0.34} strokeLinecap="round" />)}
          <ellipse cx={-96} cy={-130} rx={120} ry={46} fill="#fff" opacity={0.45} transform="rotate(-34 -96 -130)" /><ellipse cx={100 + wave(t, 1) * 20} cy={150} rx={70} ry={20} fill="#fff" opacity={0.25} transform="rotate(-34 100 150)" />
          <circle r={310} fill="none" stroke="#2c5a38" strokeWidth={14} opacity={0.35} />
        </g>
        {/* wap mentol berlingkar */}
        {[0, 1, 2, 3, 4].map((i) => {const x0 = CX - 190 + i * 95, u = (t * 2 + i * 0.2) % 1; return <g key={i} opacity={op}><path d={'M' + Array.from({length: 40}, (_, k) => {const v = k / 39, a = v * 9 - TAU * 2 * t + i; return `${(x0 + Math.sin(a) * (10 + v * 46)).toFixed(1)} ${(CY + 60 - v * 560).toFixed(1)}`;}).join('L')} stroke="#d8fbe6" strokeWidth={11} fill="none" strokeLinecap="round" strokeDasharray="150 90 40 80" strokeDashoffset={-t * 360 * 3} opacity={0.5} /><path d="M0 0C-16 -20 -16 -48 0 -66C16 -48 16 -20 0 0Z" transform={`translate(${x0 + Math.sin(u * 7 + i) * 50} ${CY - u * 480}) rotate(${u * 200 + i * 40}) scale(${Math.sin(u * Math.PI) * 0.8})`} fill="#a4e8bf" opacity={0.9} /></g>;})}
        {/* penutup */}
        <g transform={`translate(${CX + op * 700} ${CY + op * 60})`}>
          <circle cx={16 + op * 24} cy={22 + op * 30} r={384} fill="#03110d" opacity={0.42} />
          <g transform={`rotate(${rot})`}>
            <circle r={384} fill="url(#go)" transform={`rotate(${-rot})`} />{Array.from({length: 72}, (_, i) => <path key={i} d="M0 -382V-362" stroke="#7a5312" strokeWidth={6} transform={`rotate(${i * 5})`} opacity={0.55} />)}
            <circle r={352} fill="url(#ld)" /><circle r={340} fill="none" stroke="#e2b04a" strokeWidth={7} /><circle r={322} fill="none" stroke="#e2b04a" strokeWidth={2.5} />
            {[0, 180].map((a) => <g key={a} transform={`rotate(${a}) translate(0 -176)`}><g transform="translate(0 40)">{fan(136, 9)}</g><path d={'M-136 40A136 136 0 0 1 136 40'} fill="none" stroke="#f5d98a" strokeWidth={6} /></g>)}
            {[-1, 1].map((s) => <g key={s}>{[0, 1, 2].map((k) => <path key={k} d={`M${s * (190 + k * 34)} ${-70 + k * 16}V${70 - k * 16}`} stroke="#e2b04a" strokeWidth={9} strokeLinecap="round" />)}</g>)}
            <circle r={132} fill="#0a3b2e" stroke="#f5d98a" strokeWidth={8} />{Array.from({length: 6}, (_, i) => <g key={i} transform={`rotate(${i * 60}) scale(0.76)`}><path d={leaf} fill="url(#go)" /><path d="M0 -14V-130" stroke="#0a3b2e" strokeWidth={5} /></g>)}<circle r={20} fill="#f5d98a" />
          </g>
          <path d="M-250 -196A318 318 0 0 1 -60 -312" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.4} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
