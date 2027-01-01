import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const ROWS = BM;
const key = new Set(CELLS.map(([i, j]) => `${i},${j}`));
/** Manik sempoa kayu meluncur pada rod membentuk 2028. */
export const N0718AbacusBeads: React.FC = () => {
  const t = useT();
  const k = (i: number, j: number) => { const T = md(t + 0.5), d = ((i * 3 + j * 5) % 13) / 13; return ss(0.02 + d * 0.16, 0.16 + d * 0.18, T) * (1 - ss(0.78 + d * 0.06, 0.9 + d * 0.08, T)); };
  return (
    <AbsoluteFill style={{background: '#d9b382'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="g" width="300" height="60" patternUnits="userSpaceOnUse"><rect width="300" height="60" fill="#e6c795" /><path d="M0 12Q90 4 160 14T300 12M0 34Q70 26 150 36T300 32M0 52Q120 46 300 54" stroke="#c99f66" strokeWidth="4" fill="none" /></pattern></defs>
<rect width={W} height={H} fill="url(#g)" />
<rect x={70} y={70} width={1780} height={920} rx={34} fill="#4a2a14" opacity={0.4} transform="translate(14 20)" /><path d="M104 70H1816Q1850 70 1850 104V956Q1850 990 1816 990H104Q70 990 70 956V104Q70 70 104 70ZM150 150V910H1770V150Z" fillRule="evenodd" fill="#7a3a1c" stroke="#2c140a" strokeWidth={9} />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${100 + i * 44} ${i % 2 ? 90 : 104}h${26 + (i % 3) * 8}M${100 + i * 44} ${i % 2 ? 950 : 966}h${26 + (i % 4) * 7}`} stroke="#b0623a" strokeWidth={6} strokeLinecap="round" />)}{[90, 1786].map((x) => Array.from({length: 16}, (_, i) => <path key={x + '-' + i} d={`M${x + (i % 2) * 18} ${170 + i * 46}v${24 + (i % 3) * 6}`} stroke="#b0623a" strokeWidth={6} strokeLinecap="round" />))}<rect x={150} y={150} width={1620} height={760} fill="#f4e4c0" opacity={0.55} />
{Array.from({length: 23}, (_, i) => { const x = 192 + i * 70; return <g key={i}><path d={`M${x} 150V910`} stroke="#2c140a" strokeWidth={15} /><path d={`M${x} 150V910`} stroke="#d9a860" strokeWidth={7} />{Array.from({length: 7}, (_, j) => { const on = key.has(`${i},${j}`), q = k(i, j), y = 224 + j * 102; return <g key={j} transform={`translate(${x} ${y})`}>{on ? <g transform={`rotate(0) scale(1)`}><path d="M-31 0L-20 -38H20L31 0L20 38H-20Z" fill="#2c140a" opacity={0.3} transform="translate(5 8)" /><path d="M-31 0L-20 -38H20L31 0L20 38H-20Z" fill={q > 0.5 ? '#d23a2a' : '#c98d4a'} stroke="#2c140a" strokeWidth={6} strokeLinejoin="round" transform={`scale(${Math.max(0.08, Math.abs(Math.cos(q * Math.PI)))} 1)`} /><path d="M-31 0H31M-13 -24H13M-15 16H15M-12 26H12" stroke={q > 0.5 ? '#ffc0a8' : '#f4dcae'} strokeWidth={4} opacity={Math.abs(Math.cos(q * Math.PI)) > 0.6 ? 0.8 : 0} /></g> : <g opacity={0.9}><path d="M-22 0L-14 -20H14L22 0L14 20H-14Z" fill="#c98d4a" stroke="#2c140a" strokeWidth={5} strokeLinejoin="round" transform={`translate(0 ${wave(t, 2, i * 0.07 + j * 0.11) * 15})`} /></g>}</g>; })}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
