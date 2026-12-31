import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const CX = 960, CY = 540, N = 12;
const pol = (a: number, q: number) => `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`;
const HUE = [[214, 40, 74], [32, 72, 190], [245, 176, 46], [26, 132, 112], [122, 48, 160], [232, 96, 40]];
/** Roset kaca berwarna daripada dua belas kunci: cahaya berpusing perlahan menembusi kaca, lubang kunci emas di tengah. */
export const Y021GlassRosette: React.FC = () => {
  const t = useT();
  const G: React.FC<{d: string; h: number; a: number; q: number; w?: number}> = ({d, h, a, q, w = 8}) => { const L = 0.62 + 0.38 * Math.cos(a - TAU * t) * (q > 200 ? 1 : 0.5) + 0.1 * wave(t, 2, q / 300 + a), [r, g, b] = HUE[h % 6]; const f = (v: number) => Math.round(Math.min(255, v * (0.55 + L * 0.75) + 60 * Math.max(0, L - 0.55))); return <path d={d} fill={`rgb(${f(r)},${f(g)},${f(b)})`} stroke="#120d14" strokeWidth={w} strokeLinejoin="round" />; };
  const sec = (a0: number, a1: number, q0: number, q1: number) => `M${pol(a0, q0)}L${pol(a0, q1)}A${q1} ${q1} 0 0 1 ${pol(a1, q1)}L${pol(a1, q0)}A${q0} ${q0} 0 0 0 ${pol(a0, q0)}Z`;
  return (
    <AbsoluteFill style={{background: '#0d0a12'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffdb8a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffdb8a" stopOpacity="0" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b3440" /><stop offset="1" stopColor="#17131c" /></linearGradient>
          <radialGradient id="kk"><stop offset="0" stopColor="#fffbe2" /><stop offset="1" stopColor="#ffd466" /></radialGradient>
          <radialGradient id="tx" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#fff" stopOpacity="0.2" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#st)" />
        {Array.from({length: 40}, (_, i) => <rect key={i} x={(i % 8) * 250 - (Math.floor(i / 8) % 2) * 125} y={Math.floor(i / 8) * 216} width={244} height={210} rx={8} fill="none" stroke="#0c0910" strokeWidth={6} />)}
        <circle cx={CX} cy={CY} r={900} fill="url(#gl)" opacity={0.28} />
        {/* pantulan warna di dinding */}
        {[0, 1, 2, 3, 4, 5].map((i) => { const a = TAU * (i / 6 + t), [r, g, b] = HUE[i]; return <ellipse key={i} cx={CX + Math.cos(a) * 760} cy={CY + Math.sin(a) * 420} rx={150} ry={90} fill={`rgb(${r},${g},${b})`} opacity={0.12} transform={`rotate(${(a * 180) / Math.PI} ${CX + Math.cos(a) * 760} ${CY + Math.sin(a) * 420})`} />; })}
        <g transform={`translate(${CX} ${CY})`}>
          <circle r={520} fill="#1d1722" /><circle r={516} fill="none" stroke="#5d5264" strokeWidth={10} />
          {Array.from({length: N * 2}, (_, i) => { const a = (i / (N * 2)) * TAU; return <G key={i} d={sec(a, a + TAU / (N * 2), 430, 496)} h={i % 2 ? 1 : 2} a={a} q={460} />; })}
          {Array.from({length: N}, (_, i) => {
            const a = (i / N) * TAU, d = TAU / N;
            return (
              <g key={i}>
                <G d={sec(a - d / 2, a, 178, 430)} h={1} a={a - d / 4} q={300} /><G d={sec(a, a + d / 2, 178, 430)} h={i % 2 ? 4 : 0} a={a + d / 4} q={300} />
                <g transform={`rotate(${(a * 180) / Math.PI})`}>
                  <G d="M178 -11H318V11H262V38H242V11H226V30H206V11H178Z" h={2} a={a} q={250} />
                  <G d="M318 0C318 -58 412 -62 418 0C412 62 318 58 318 0Z" h={2} a={a} q={360} /><circle cx={370} r={22} fill="#0d0a12" /><G d="M370 -20A20 20 0 1 1 369.9 -20Z" h={i % 2 ? 0 : 3} a={a} q={370} w={5} />
                </g>
              </g>
            );
          })}
          {Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU; return <G key={i} d={sec(a, a + TAU / 24, 124, 178)} h={i % 2 ? 3 : 5} a={a} q={150} />; })}
          <circle r={122} fill="#7a1226" stroke="#120d14" strokeWidth={9} />{Array.from({length: 8}, (_, i) => <G key={i} d={sec((i / 8) * TAU, ((i + 1) / 8) * TAU, 62, 118)} h={i % 2 ? 0 : 4} a={(i / 8) * TAU} q={90} w={6} />)}
          <circle r={260} fill="url(#gl)" opacity={0.5 + 0.25 * wave(t, 2)} /><circle r={64} fill="#1a0f14" /><circle r={64} fill="none" stroke="#ffd466" strokeWidth={6} />
          <path d="M-13 -4L-22 40H22L13 -4A24 24 0 1 0 -13 -4Z" fill="url(#kk)" />
          <circle r={516} fill="url(#tx)" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
