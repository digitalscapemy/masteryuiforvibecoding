import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Blueprint: badan kereta di barisan pemasangan bergerak satu stesen, robot mengimpal, kemudian barisan terhenti gelap. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(337), G = 760, L = '#e6f2ff', LB = '#8fc1ff';
const SPK = Array.from({length: 22}, () => ({a: r() * TAU, v: 40 + r() * 130, p: r()}));
const Car: React.FC<{w: number}> = ({w}) => <g fill="none" stroke={L} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 0H-262A62 62 0 0 1 -138 0H138A62 62 0 0 1 262 0H292C304 -6 306 -44 300 -66C292 -90 240 -104 176 -112C130 -152 80 -190 20 -194H-90C-150 -190 -190 -150 -218 -112C-262 -106 -292 -92 -298 -60C-302 -30 -302 -8 -290 0Z" fill="#0f4a9a" /><path d="M-180 -112C-160 -150 -130 -172 -90 -174H-30V-112ZM-10 -112V-174H16C60 -172 104 -146 140 -112Z" /><path d="M-20 -174V-6M-128 -30L-120 -110M150 -20L146 -108" strokeWidth={3} /><path d="M-66 -86H-40M44 -86H70" /><path d="M-296 -66H-262M264 -76L298 -62" strokeWidth={4} />
  {[-200, 200].map((x) => <g key={x} transform={`translate(${x} 2)`}><circle r={52} fill="#0b3b80" /><circle r={32} strokeWidth={4} /><g transform={`rotate(${w})`}>{[0, 72, 144, 216, 288].map((q) => <path key={q} d="M0 -10V-30" transform={`rotate(${q})`} strokeWidth={4} />)}</g><circle r={9} strokeWidth={4} /></g>)}
  <g stroke={LB} strokeWidth={2} strokeDasharray="14 7 3 7"><path d="M-330 -56H330M0 -230V60M-200 -90V80M200 -90V80" opacity={0.7} /></g></g>;
const Arm: React.FC<{x: number; w: number; t: number; m: number}> = ({x, w, t, m}) => { const a = -24 + w * 16 + w * 4 * wave(t, 6, m), b = 118 + (1 - w) * 24 + w * 6 * wave(t, 6, m + 0.2), A = (a * TAU) / 360, S = A + (b * TAU) / 360, x1 = Math.sin(A) * 230, y1 = -Math.cos(A) * 230, tx = x1 + Math.sin(S) * 215, ty = y1 - Math.cos(S) * 215; return <g transform={`translate(${x} 380) scale(1 -1)`} stroke={L} strokeWidth={5} fill="#0f4a9a" strokeLinejoin="round" strokeLinecap="round"><path d="M-70 120H70L48 40H-48Z" transform="translate(0 0)" /><g><path d={`M-26 0L${x1 - 18} ${y1}L${x1 + 18} ${y1}L26 0Z`} /><path d={`M${x1} ${y1 - 18}L${tx} ${ty - 9}V${ty + 9}L${x1} ${y1 + 18}Z`} /><circle r={36} /><circle r={16} /><circle cx={x1} cy={y1} r={27} /><circle cx={x1} cy={y1} r={11} /><circle cx={tx} cy={ty} r={14} /><path d={`M${tx} ${ty}l14 -36`} strokeWidth={9} /></g>
  {w > 0.4 && SPK.map((s, i) => { const q = (t * 12 + s.p) % 1; return <path key={i} d={`M${tx + 14 + Math.cos(s.a) * s.v * q} ${ty - 36 + Math.sin(s.a) * s.v * q}l${Math.cos(s.a) * 16} ${Math.sin(s.a) * 16}`} stroke="#ffe27a" strokeWidth={4} opacity={(1 - q) * (w - 0.4) * 1.6} />; })}{w > 0.4 && <circle cx={tx + 14} cy={ty - 38} r={16 + 5 * wave(t, 30)} fill="#fff6c8" stroke="none" opacity={(w - 0.4) * 1.5} />}</g>; };
export const W337CarLine: React.FC = () => {
  const t = useT(), mv = ss(t / 0.24), wk = ss((t - 0.25) / 0.05) * (1 - ss((t - 0.52) / 0.06)), halt = ss((t - 0.56) / 0.05) * (1 - ss((t - 0.93) / 0.06));
  return (
    <AbsoluteFill style={{background: '#0d4490'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b337" cx=".5" cy=".55" r=".75"><stop offset="0" stopColor="#1a5fbd" /><stop offset="1" stopColor="#0a3372" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b337)" />{Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 0V1080`} stroke="#9fcbff" strokeWidth={i % 5 ? 1 : 2.4} opacity={0.17} />)}{Array.from({length: 28}, (_, i) => <path key={i} d={`M0 ${i * 40}H1920`} stroke="#9fcbff" strokeWidth={i % 5 ? 1 : 2.4} opacity={0.17} />)}
      <g transform="translate(0 0)"><path d="M0 268H1920M0 300H1920" stroke={L} strokeWidth={5} />{Array.from({length: 33}, (_, i) => <path key={i} d={`M${i * 60} 300L${i * 60 + 30} 268L${i * 60 + 60} 300`} stroke={LB} strokeWidth={3} fill="none" />)}</g>
      <Arm x={440} w={wk} t={t} m={0} /><Arm x={1200} w={wk} t={t} m={0.4} />
      {/* sawat */}
      <rect x={-20} y={872} width={1960} height={52} fill="#0b3b80" stroke={L} strokeWidth={5} />{Array.from({length: 27}, (_, i) => <g key={i} transform={`translate(${i * 76 + 10} 898) rotate(${mv * 360})`}><circle r={17} fill="none" stroke={L} strokeWidth={4} /><path d="M-10 0H10" stroke={LB} strokeWidth={4} /></g>)}{[120, 500, 880, 1260, 1640].map((x) => <path key={x} d={`M${x} 924L${x - 30} 1010H${x + 90}L${x + 60} 924`} fill="none" stroke={L} strokeWidth={5} />)}<path d="M0 1010H1920" stroke={L} strokeWidth={5} />
      {[-1, 0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * G + mv * G - 300} 800)`}><Car w={mv * 360} /><path d="M-120 72V20M120 72V20M-160 72H160" stroke={L} strokeWidth={5} /></g>)}
      {/* lampu status */}
      {[820, 1580].map((x, i) => <g key={x}><path d={`M${x} 300V360`} stroke={L} strokeWidth={5} /><circle cx={x} cy={384} r={24} fill={halt > 0.5 ? '#ff5b55' : wk > 0.5 ? '#ffe27a' : '#0b3b80'} stroke={L} strokeWidth={5} /><circle cx={x} cy={384} r={60} fill="#ff5b55" opacity={halt * (0.28 + 0.2 * wave(t, 8, i * 0.5))} /></g>)}
      <rect width={W} height={H} fill="#041634" opacity={halt * 0.36} />
      <g stroke={L} strokeWidth={3} fill="none" opacity={0.7}><path d="M100 1046H860M100 1032V1060M860 1032V1060M100 1046l18 -8v16zM860 1046l-18 -8v16z" /></g><path d="M24 24H1896V1056H24Z" fill="none" stroke={L} strokeWidth={4} opacity={0.55} />
    </svg></AbsoluteFill>
  );
};
