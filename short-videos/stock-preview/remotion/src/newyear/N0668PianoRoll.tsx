import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const YR = [2, 0, 2, 8];
const GX = 60, GY = 46, TOP = 7;
const NT = CELLS.map(([i, j, n]) => [i as number, j as number, n as number]).sort((a, b) => a[1] - b[1]);
const RUN = (() => { const o: number[][] = []; for (let n = 0; n < 4; n++) for (let j = 0; j < 7; j++) { let i = 0; const row = BM[YR[n]][j]; while (i < 5) { if (row[i] === '1') { let k = i; while (k < 5 && row[k] === '1') k++; o.push([n * 6 + i, j, k - i, n]); i = k; } else i++; } } return o; })();
const C = ['#ff5fa2', '#ffb83d', '#3de0d0', '#9a7bff'];
const PER = 1240, KY = 860;
/** Not piano roll jatuh membentuk 2028 lalu menekan kekunci. */
export const N0668PianoRoll: React.FC = () => {
  const t = useT();
  const off = t * PER, K = Array.from({length: 31}, () => -1);
  const draw = [-1, 0, 1, 2].flatMap((p) => RUN.map(([i, j, l, n]) => { const y = 180 + (j - 0) * 84 + p * PER + off - PER * 0; return {x: 240 + i * GX, y, w: l * GX - 7, n, i, l, h: 76}; })).filter((q) => q.y > -120 && q.y < KY + 20);
  draw.forEach((q) => { if (q.y + q.h > KY && q.y < KY) for (let k = 0; k < q.l; k++) K[q.i + k + 4] = q.n; });
  return (
    <AbsoluteFill style={{background: '#120c24'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0e0920" /><stop offset="1" stopColor="#2a1a52" /></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity="0.5" /></linearGradient><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfc8e0" /><stop offset="0.2" stopColor="#fff" /><stop offset="1" stopColor="#e4deee" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 33}, (_, i) => <rect key={i} x={i * GX} y={0} width={GX} height={KY} fill={[1, 3, 6, 8, 10].includes(i % 12) ? '#000' : '#fff'} opacity={[1, 3, 6, 8, 10].includes(i % 12) ? 0.22 : 0.025} />)}{Array.from({length: 17}, (_, i) => <path key={i} d={`M0 ${md(i * 62 + off, 62 * 20) * 1}H1920`} stroke="#b9a6ff" strokeWidth={i % 4 ? 2 : 4} opacity={0.14} />)}
{draw.map((q, i) => { const near = cl((q.y - KY + 240) / 240); return <g key={i}><rect x={q.x - 7} y={q.y - 7} width={q.w + 14} height={q.h + 14} rx={18} fill={C[q.n]} opacity={0.2 + near * 0.15} /><rect x={q.x} y={q.y} width={q.w} height={q.h} rx={12} fill={C[q.n]} /><rect x={q.x + 8} y={q.y + 8} width={q.w - 16} height={11} rx={5} fill="#fff" opacity={0.55} /><rect x={q.x} y={q.y + q.h - 26} width={q.w} height={26} rx={12} fill="#000" opacity={0.15} /></g>; })}
{K.map((c, i) => c >= 0 && <g key={i}><path d={`M${i * GX} ${KY}l-16 -330h92l-16 330z`} fill={C[c]} opacity={0.26} />{[0, 1, 2].map((q) => { const u = md(t * 20 + q / 3 + i * 0.37); return <circle key={q} cx={i * GX + 30 + Math.sin(i * 3 + q * 2) * 40 * u} cy={KY - u * 150} r={8 * (1 - u) + 2} fill="#fff" opacity={1 - u} />; })}</g>)}
<rect y={KY - 4} width={W} height={230} fill="#1a1030" /><rect y={KY - 6} width={W} height={10} fill="#e0485a" />{Array.from({length: 33}, (_, i) => { const p = K[i] >= 0; return <g key={i}><rect x={i * GX + 2} y={KY + 4 + (p ? 8 : 0)} width={GX - 4} height={220} rx={7} fill="url(#k)" />{p && <rect x={i * GX + 2} y={KY + 12} width={GX - 4} height={220} rx={7} fill={C[K[i]]} opacity={0.75} />}</g>; })}{Array.from({length: 33}, (_, i) => [0, 1, 3, 4, 5].includes(i % 7) && <g key={i}><rect x={i * GX + 42} y={KY + 4} width={36} height={126} rx={6} fill="#120c20" /><rect x={i * GX + 48} y={KY + 6} width={24} height={106} rx={5} fill="#3a2f55" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
