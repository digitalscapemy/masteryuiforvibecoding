import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const YR = [2, 0, 2, 8];
const P = 12, CC = [['#ff5d7a', '#c93a58'], ['#ffd24a', '#d9a428'], ['#4fe0c8', '#2ba896'], ['#7b9bff', '#4f6bd0'], ['#ff9a4a', '#cf6f28']];
const Can = ({x, y, k}: any) => <g transform={`translate(${x} ${y})`}><rect x={6} y={0} width={48} height={6} fill="#cfd8e8" /><rect x={0} y={6} width={60} height={84} fill={CC[k % 5][0]} /><rect x={42} y={6} width={18} height={84} fill={CC[k % 5][1]} /><rect x={0} y={36} width={60} height={24} fill="#fff" /><rect x={24} y={42} width={12} height={12} fill={CC[(k + 2) % 5][0]} /><rect x={6} y={90} width={48} height={6} fill="#8b97b8" /></g>;
/** Mesin layan diri piksel menjatuhkan tin, angka 2028 pada butang besar. */
export const N0704VendingPixels: React.FC = () => {
  const t = useT();
  const k = Math.floor(t * 120), s4 = md(t * 4), n = Math.floor(t * 4) % 4, dr = s4 > 0.25 ? Math.min(1, ((s4 - 0.25) / 0.3) ** 2) : 0, fy = Math.round((252 + (n % 2) * 0 + dr * 560) / 12) * 12, col = [0, 2, 3, 1][n], sl = s4 > 0.62 ? Math.round(ss(0.62, 0.9, s4) * 30) * 12 : 0;
  return (
    <AbsoluteFill style={{background: '#101735'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<g shapeRendering="crispEdges"><rect width={W} height={H} fill="#101735" />{['#141d44', '#182352', '#1c2a62'].map((c, i) => <rect key={i} y={i * 260 + 120} width={W} height={900} fill={c} />)}
{Array.from({length: 20}, (_, i) => Array.from({length: 12}, (_, j) => <rect key={i + '-' + j} x={i * 108 - 20 + (j % 2) * 54} y={j * 72 + 60} width={102} height={66} fill={(i * 3 + j * 5) % 7 ? '#1a2554' : '#22306a'} />))}<rect y={924} width={W} height={160} fill="#0c1129" /><rect y={924} width={W} height={12} fill="#2f3f80" />{Array.from({length: 20}, (_, i) => <rect key={i} x={(i * 211) % 1900} y={948 + (i * 36) % 120} width={60} height={6} fill="#1c2a62" />)}
<rect x={276} y={96} width={1368} height={840} fill="#050818" /><rect x={264} y={84} width={1368} height={828} fill="#e0405e" /><rect x={264} y={84} width={1368} height={24} fill="#ff7a8e" /><rect x={1596} y={84} width={36} height={828} fill="#a82844" /><rect x={312} y={912} width={72} height={24} fill="#050818" /><rect x={1512} y={912} width={72} height={24} fill="#050818" />
<rect x={312} y={144} width={600} height={720} fill="#0c1129" /><rect x={324} y={156} width={576} height={540} fill="#bfe8ff" /><rect x={324} y={156} width={576} height={24} fill="#fff" />
{[0, 1, 2, 3].map((r) => <g key={r}>{[0, 1, 2, 3, 4, 5].map((c) => !(r === 0 && c === col && s4 > 0.25) && <Can key={c} x={342 + c * 92} y={192 + r * 128} k={c + r * 2} />)}<rect x={324} y={288 + r * 128} width={576} height={12} fill="#6b7fb0" />{[0, 1, 2, 3, 4, 5].map((c) => <rect key={c} x={360 + c * 92} y={300 + r * 128} width={24} height={12} fill="#ffd24a" />)}</g>)}
<rect x={360} y={732} width={504} height={96} fill="#050818" /><rect x={372} y={744} width={480} height={72} fill="#1c2a62" />{s4 > 0.25 && dr < 0.96 && <Can x={342 + col * 92} y={fy - 60} k={col} />}{dr >= 0.96 && <g transform={`translate(${342 + col * 92 + 96} ${738}) rotate(90)`}><Can x={0} y={0} k={col} /></g>}
<rect x={960} y={144} width={600} height={432} fill="#0c1129" /><rect x={972} y={156} width={576} height={408} fill="#12204a" />{YR.map((d, q) => { const pr = n === q && s4 < 0.25; return <g key={q} transform={`translate(${984 + q * 138} ${192 + (pr ? 12 : 0)})`}>{!pr && <rect x={6} y={18} width={132} height={318} fill="#050818" />}<rect width={132} height={324} fill={pr ? '#fff' : CC[q][1]} /><rect width={132} height={306} fill={pr ? '#fff6c0' : CC[q][0]} />{BM[d].flatMap((r, j) => r.split('').map((c, i) => c === '1' && <rect key={i + '-' + j} x={6 + i * 24} y={48 + j * 30} width={24.5} height={30.5} fill={q === 1 ? '#3a2408' : pr ? CC[q][1] : '#fff'} />))}</g>; })}
<rect x={960} y={624} width={600} height={240} fill="#a82844" /><rect x={984} y={648} width={264} height={84} fill="#0c1129" />{Array.from({length: 9}, (_, i) => <rect key={i} x={996 + i * 26} y={678} width={18} height={24} fill={(Math.floor(k / 5) + i) % 4 ? '#1f5a48' : '#4fffb0'} />)}<rect x={1296} y={648} width={96} height={180} fill="#cfd8e8" /><rect x={1332} y={672} width={24} height={108} fill="#0c1129" /><rect x={1440} y={648} width={84} height={84} fill="#ffd24a" /><rect x={1464} y={672} width={36} height={36} fill="#d9a428" /><rect x={984} y={768} width={264} height={60} fill="#7a1c34" />
{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((i) => <rect key={i} x={300 + i * 74} y={96} width={24} height={24} fill={(Math.floor(k / 5) + i) % 3 ? '#fff6c0' : '#ff9a4a'} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
