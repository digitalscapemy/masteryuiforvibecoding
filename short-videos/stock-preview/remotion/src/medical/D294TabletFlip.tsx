import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Op-art: grid tablet bulat berbalik mengikut gelombang; muka biru bertukar koral, tepi tablet kelihatan semasa berbalik. */
const S = 120, NX = 17, NY = 10, D = 48;
const G = Array.from({length: NX * NY}, (_, k) => {const i = k % NX, j = Math.floor(k / NX); return {x: i * S, y: j * S, i, j, a: [45, 135][(i + j) % 2]};});
const sm = (x: number) => {const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k);};
export const D294TabletFlip: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f7ecd9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.2" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#14264f" stopOpacity="0.16" /></linearGradient></defs>
        <rect width={W} height={H} fill="#f7ecd9" />
        {G.map((g, k) => (g.i + g.j) % 2 ? <rect key={k} x={g.x - S / 2} y={g.y - S / 2} width={S} height={S} fill="#efdcbf" /> : null)}
        {G.map((g, k) => {
          // gelombang dari pusat bergerak: dua balikan setiap loop
          const d = Math.hypot(g.x - 960, (g.y - 540) * 1.15) / 1500, u = (((2 * t - d + 1.3) % 1) + 1) % 1, half = Math.floor(2 * t - d + 10.3) % 2, e = sm(u / 0.42), ang = e * Math.PI, c = Math.cos(ang), s = Math.sin(ang);
          const face = (half + (c < 0 ? 1 : 0)) % 2, A = face ? '#ff6b57' : '#1f4fa3', B = face ? '#ffd9c9' : '#cfe0ff', ed = face ? '#c43f33' : '#12326e', w = Math.max(0.02, Math.abs(c)), th = 17 * s, lift = s * 16;
          return (
            <g key={k} transform={`translate(${g.x} ${g.y})`}>
              <ellipse cx={8 + lift} cy={11 + lift * 1.3} rx={D * (1 - s * 0.1)} ry={D * Math.max(0.3, w)} fill="#14264f" opacity={0.24} transform={`rotate(${g.a} ${8 + lift} ${11 + lift})`} />
              <g transform={`rotate(${g.a}) scale(${1 + s * 0.12})`}>
                <path d={`M${-D} ${-th / 2}A${D} ${D * w} 0 0 1 ${D} ${-th / 2}V${th / 2}A${D} ${D * w} 0 0 1 ${-D} ${th / 2}Z`} fill={ed} />
                <g transform={`translate(0 ${-th / 2 * Math.sign(c || 1)}) scale(1 ${w})`}><circle r={D} fill={ed} /><circle r={D - 3} fill={A} /><circle r={D * 0.7} fill="none" stroke={B} strokeWidth={5} />{face ? <path d="M-22 0H22M0 -22V22" stroke={B} strokeWidth={11} strokeLinecap="round" transform="rotate(-45)" /> : <path d="M-24 0H24" stroke={B} strokeWidth={12} strokeLinecap="round" />}<path d={`M${-D * 0.66} ${-D * 0.5}A${D * 0.84} ${D * 0.84} 0 0 1 ${-D * 0.1} ${-D * 0.84}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} /></g>
              </g>
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
