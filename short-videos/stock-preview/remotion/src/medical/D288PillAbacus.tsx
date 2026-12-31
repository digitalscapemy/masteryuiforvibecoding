import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kayu realistik: sempoa dengan manik kapsul merah putih; kumpulan manik meluncur bergilir pada setiap baris dan melantun sedikit. */
const r = mulberry32(288);
const GRN = Array.from({length: 60}, () => ({y: r() * H, a: 4 + r() * 16, p: r() * 6, w: 1 + r() * 4, o: 0.05 + r() * 0.16, d: r() > 0.5}));
const ROW = [[2, 6], [5, 1], [3, 7], [6, 2], [1, 5]]; // bilangan manik di kiri: keadaan A dan B
const NB = 8, BW = 100, X0 = 236, X1 = 1330, YS = [226, 366, 506, 646, 786];
const ease = (x: number) => {const k = Math.min(1, Math.max(0, x)); return k < 0.72 ? (k / 0.72) ** 1.7 : 1 - Math.sin(((k - 0.72) / 0.28) * Math.PI) * 0.035;};
export const D288PillAbacus: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#d9b98c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ecd2a6" /><stop offset="1" stopColor="#c39a66" /></linearGradient>
          <linearGradient id="wh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a86a3c" /><stop offset="0.25" stopColor="#8a4f28" /><stop offset="1" stopColor="#56290f" /></linearGradient>
          <linearGradient id="wv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a86a3c" /><stop offset="0.3" stopColor="#8a4f28" /><stop offset="1" stopColor="#56290f" /></linearGradient>
          <linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b6a3a" /><stop offset="0.35" stopColor="#fff2cc" /><stop offset="1" stopColor="#7a5a2c" /></linearGradient>
          <linearGradient id="re" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f07a70" /><stop offset="0.3" stopColor="#dd3a3f" /><stop offset="0.8" stopColor="#8f1426" /><stop offset="1" stopColor="#b83340" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.4" stopColor="#f7f1e6" /><stop offset="0.85" stopColor="#b9a88e" /><stop offset="1" stopColor="#dccfb8" /></linearGradient>
          <linearGradient id="gn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fcfb0" /><stop offset="0.3" stopColor="#2f9f7d" /><stop offset="0.8" stopColor="#0f5b48" /><stop offset="1" stopColor="#2a8468" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {GRN.map((g, i) => <path key={i} d={`M-20 ${g.y}` + Array.from({length: 17}, (_, k) => `L${(k + 1) * 122} ${(g.y + Math.sin(k * 0.6 + g.p) * g.a).toFixed(1)}`).join('')} stroke={g.d ? '#8a5c2e' : '#fff0cf'} strokeWidth={g.w} fill="none" opacity={g.o} />)}
        {[250, 560, 880].map((y) => <g key={y}><path d={`M0 ${y}H1920`} stroke="#7a4f26" strokeWidth={4} opacity={0.4} /><path d={`M0 ${y + 4}H1920`} stroke="#fff0cf" strokeWidth={2.5} opacity={0.45} /></g>)}
        <path d="M1500 0L1920 0V700L1200 1080H700Z" fill="#fff4d8" opacity={0.16} />
        {/* bayang bingkai */}
        <path d={`M150 120H1420V900H150ZM${X0} 170H${X1}V850H${X0}Z`} fillRule="evenodd" fill="#4a2a10" opacity={0.36} transform="translate(34 44)" />
        {YS.map((y, j) => {
          const nA = ROW[j][0], nB = ROW[j][1], ph = j * 0.085, a = ease((t - 0.04 - ph) / 0.09), b = ease((t - 0.54 - ph) / 0.09), k = a - b, L = X0 + 8, R = X1 - 8 - NB * BW;
          return (
            <g key={j}>
              <rect x={X0 - 20} y={y - 8 + 48} width={X1 - X0 + 40} height={14} fill="#4a2a10" opacity={0.22} transform="translate(26 0)" /><rect x={X0 - 20} y={y - 8} width={X1 - X0 + 40} height={16} fill="url(#rd)" />
              {Array.from({length: NB}, (_, i) => {
                const sA = i < nA ? 0 : 1, sB = i < nB ? 0 : 1, mv = sB - sA, ord = mv > 0 ? (nA - 1 - i) : 0, kk = Math.min(1, Math.max(0, k)); void ord;
                const x = L + i * BW + (sA + mv * kk) * (R - L), g = i % 2 === 0 ? 're' : j % 2 ? 'gn' : 're', roll = (mv * kk * (R - L)) / 46;
                return (
                  <g key={i}>
                    <rect x={x + 26} y={y - 6} width={BW - 6} height={92} rx={42} fill="#4a2a10" opacity={0.3} />
                    <g transform={`translate(${x + BW / 2} ${y})`}>
                      <path d="M0 -47H-6A44 47 0 0 0 -48 0A44 47 0 0 0 -6 47H0Z" fill={`url(#${g})`} /><path d="M0 -47H6A44 47 0 0 1 48 0A44 47 0 0 1 6 47H0Z" fill="url(#wt)" /><path d="M0 -47V47" stroke="#fff" strokeWidth={3} opacity={0.6} />
                      {Array.from({length: 7}, (_, q) => {const an = (q / 7) * TAU + roll, z = Math.cos(an); return z > 0.1 ? <path key={q} d={`M-30 ${Math.sin(an) * 40}H30`} stroke="#3a1a10" strokeWidth={2.6 * z} opacity={0.16} strokeLinecap="round" /> : null;})}
                      <path d="M-26 -27Q0 -33 26 -27" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.85} /><ellipse cx={-47} rx={4} ry={10} fill="#3a1a10" opacity={0.55} /><ellipse cx={47} rx={4} ry={10} fill="#3a1a10" opacity={0.4} />
                    </g>
                  </g>
                );
              })}
            </g>
          );
        })}
        {/* bingkai */}
        <rect x={150} y={96} width={1270} height={74} rx={16} fill="url(#wh)" /><rect x={150} y={850} width={1270} height={74} rx={16} fill="url(#wh)" /><rect x={150} y={96} width={86} height={828} rx={16} fill="url(#wv)" /><rect x={1330} y={96} width={90} height={828} rx={16} fill="url(#wv)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${250} ${106 + i * 7}C600 ${100 + i * 8} 900 ${114 + i * 6} 1320 ${106 + i * 7}M${250} ${860 + i * 7}C600 ${856 + i * 8} 1000 ${866 + i * 6} 1320 ${860 + i * 7}M${160 + i * 8} 180C${154 + i * 9} 400 ${168 + i * 7} 640 ${160 + i * 8} 840M${1340 + i * 8} 180C${1334 + i * 9} 400 ${1348 + i * 7} 640 ${1340 + i * 8} 840`} stroke={i % 2 ? '#3d1c09' : '#c98a55'} strokeWidth={2} fill="none" opacity={0.3} />)}
        <path d="M166 104H1404" stroke="#e0a878" strokeWidth={5} opacity={0.65} strokeLinecap="round" /><path d="M158 112V908" stroke="#e0a878" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
        {[[193, 133], [1375, 133], [193, 887], [1375, 887]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={17} fill="#c99a3f" /><circle cx={x - 3} cy={y - 4} r={12} fill="#f5d98a" /><path d={`M${x - 11} ${y - 5}L${x + 9} ${y + 4}`} stroke="#8a6420" strokeWidth={4} /></g>)}
        {YS.map((y) => [X0 - 8, X1 + 6].map((x) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx={7} ry={12} fill="#3d1c09" opacity={0.7} />))}
      </svg>
    </AbsoluteFill>
  );
};
