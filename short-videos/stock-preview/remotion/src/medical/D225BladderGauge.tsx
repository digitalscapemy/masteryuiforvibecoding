import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Minimal: pundi kencing sebagai tangki lutsinar yang terisi dari dua ureter, kemudian mengosongkan diri; dail di tepi mengikut paras. */
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
export const D225BladderGauge: React.FC = () => {
  const t = useT(), c = (t + 0.5) % 1, lv = sm(0.02, 0.62, c) * (1 - sm(0.7, 0.97, c)), out = sm(0.68, 0.73, c) * (1 - sm(0.92, 0.97, c)), inn = 1 - sm(0.6, 0.66, c) + sm(0.97, 1, c);
  const k = 0.9 + lv * 0.16, top = 250 - lv * 410;
  const BL = 'M-250 -90C-250 -210 -140 -250 0 -250C140 -250 250 -210 250 -90C250 60 130 170 66 226C44 246 40 262 40 290H-40C-40 262 -44 246 -66 226C-130 170 -250 60 -250 -90Z';
  const surf = (a: number, ph: number) => 'M-300 400V' + top + Array.from({length: 31}, (_, i) => {const x = -300 + i * 20; return `L${x} ${(top + (wave(t, 4, x / 420 + ph) * 9 + wave(t, 3, -x / 260) * 6) * a).toFixed(1)}`;}).join('') + 'V400Z';
  const UR = (s: number) => `M${s * 430} -470C${s * 400} -360 ${s * 330} -270 ${s * 206} ${-196 * k}`;
  const A = -210 + lv * 240;
  return (
    <AbsoluteFill style={{background: '#fdf4dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#fbe3b0" /></linearGradient>
          <linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd95a" /><stop offset="1" stopColor="#f0a01e" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.95" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.45" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#b07d1c" stopOpacity="0.35" /><stop offset="1" stopColor="#b07d1c" stopOpacity="0" /></radialGradient>
          <clipPath id="c"><path d={BL} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1290} cy={520} r={500} fill="#fff" opacity={0.5} />
        <ellipse cx={1290} cy={1000} rx={330} ry={26} fill="url(#sh)" />
        <g transform="translate(1290 520)">
          {[-1, 1].map((s) => <g key={s} fill="none" strokeLinecap="round"><path d={UR(s)} stroke="#3f8fc4" strokeWidth={50} /><path d={UR(s)} stroke="#e9f6ff" strokeWidth={36} /><path d={UR(s)} pathLength={300} stroke="#f5b52e" strokeWidth={20} strokeDasharray="16 34" strokeDashoffset={-t * 50 * 14} opacity={Math.min(1, inn)} /></g>)}
          <g transform={`scale(${k})`}>
            <path d={BL} fill="#3f8fc4" stroke="#3f8fc4" strokeWidth={30} strokeLinejoin="round" /><path d={BL} fill="#e4f3fc" />
            <g clipPath="url(#c)">
              <path d={surf(1, 0.3)} fill="#ffe693" transform="translate(0 -12)" /><path d={surf(1, 0)} fill="url(#wa)" />
              {Array.from({length: 12}, (_, i) => {const u = (t * 3 + i / 12) % 1, y = 260 - u * (260 - top); return <circle key={i} cx={-170 + ((i * 71) % 340)} cy={y} r={(5 + (i % 4) * 4) * Math.sin(u * Math.PI) * Math.min(1, lv * 4)} fill="#fff6cf" opacity={0.8} />;})}
              {[-1, 1].map((s) => {const u = (t * 14 + (s > 0 ? 0.5 : 0)) % 1; return <circle key={s} cx={s * (196 - u * 40)} cy={-190 + u * u * Math.max(20, top + 190)} r={13 * Math.min(1, inn)} fill="#f5b52e" />;})}
            </g>
            <path d="M-206 -80C-206 -160 -150 -200 -80 -212" stroke="url(#gl)" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M-198 -26C-190 0 -180 20 -168 40" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.8} />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${[118, 176, 206, 214, 196][i]} ${150 - i * 74}h${-40}`} stroke="#3f8fc4" strokeWidth={8} strokeLinecap="round" opacity={0.75} />)}
          </g>
          {/* injap & aliran keluar */}
          <rect x={-16 * out} y={262} width={32 * out} height={210} rx={10} fill="#f5b52e" />
          {out > 0.05 && Array.from({length: 7}, (_, i) => {const u = (t * 10 + i / 7) % 1; return <circle key={i} cx={(i - 3) * 13 * u} cy={400 + u * 90} r={8 * out * (1 - u * 0.5)} fill="#ffd95a" />;})}
          {[-1, 1].map((s) => <rect key={s} x={s > 0 ? 4 + out * 22 : -74 - out * 22} y={258} width={70} height={52} rx={22} fill="#2f6f9f" />)}
          <path d="M-46 316V372M46 316V372" stroke="#3f8fc4" strokeWidth={15} strokeLinecap="round" />
          {/* dail */}
          <g transform="translate(410 120)"><circle r={104} fill="#fff" stroke="#2f6f9f" strokeWidth={12} />{Array.from({length: 9}, (_, i) => <path key={i} d="M0 -84V-66" transform={`rotate(${-120 + i * 30})`} stroke={i > 6 ? '#ef6a4d' : '#3f8fc4'} strokeWidth={8} strokeLinecap="round" />)}<g transform={`rotate(${A + 90})`}><path d="M0 14L0 -62" stroke="#2f4f66" strokeWidth={11} strokeLinecap="round" /></g><circle r={15} fill="#2f4f66" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
