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
const P = 12;
const FROG = ['..WW..WW..', '.WKW..WKW.', '.GGGGGGGG.', 'GGGGGGGGGG', 'GKGGGGGGKG', 'GGKKKKKKGG', '.LLLLLLLL.', 'GGLLLLLLGG', 'GG.GGGG.GG'];
const JUMP = ['..WW..WW..', '.WKW..WKW.', 'GGGGGGGGGG', 'GGGGGGGGGG', '.GKKKKKKG.', '.LLLLLLLL.', 'GGLLLLLLGG', 'G.GG..GG.G', 'G.G....G.G', '..G....G..'];
const COL: any = {G: '#5fdb52', K: '#16213c', W: '#ffffff', L: '#d5f58c'};
const Spr = ({m}: {m: string[]}) => <>{m.flatMap((r, j) => r.split('').map((c, i) => c !== '.' && <rect key={i + '-' + j} x={i * P} y={j * P} width={P + 0.5} height={P + 0.5} fill={COL[c]} />))}</>;
const PAD = [0, 1, 2, 3].map((n) => ({x: 348 + n * 408, y: 684 + (n % 2) * 48}));
const ell = Array.from({length: 11}, (_, j) => { const v = (j - 5) / 5.5, w = Math.round(14 * Math.sqrt(1 - v * v)); return [-w, j - 5, w * 2]; });
const sn = (v: number) => Math.round(v / P) * P;
/** Katak piksel melompat di atas empat daun teratai bertanda 2028. */
export const N0619FrogPads: React.FC = () => {
  const t = useT();
  const f = md(Math.floor(t * 120) / 120), seq = [0, 1, 2, 3, 2, 1], q = f * 6, a = Math.floor(q), v = q - a, A = PAD[seq[a]], B = PAD[seq[(a + 1) % 6]], j = ss(0.35, 0.95, v), up = Math.sin(Math.PI * j) * 330, air = j > 0.02 && j < 0.98;
  const fx = sn(A.x + (B.x - A.x) * j), fy = sn(A.y + (B.y - A.y) * j - up) - 108, k = Math.floor(f * 20);
  return (
    <AbsoluteFill style={{background: '#1b2a4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<g shapeRendering="crispEdges"><rect width={W} height={H} fill="#1b2a4a" />{['#20345c', '#27477a', '#2f6a8f', '#3a8fa0'].map((c, i) => <rect key={i} y={120 + i * 108} width={W} height={900} fill={c} />)}
<g fill="#ffe27a">{[4, 2, 1, 1, 0, 0, 0, 0, 0, 1, 1, 2, 4].map((q, i) => <rect key={i} x={1560 + 12 * q} y={72 + i * 12} width={12 * (13 - q * 2)} height={12.5} />)}</g>
{Array.from({length: 40}, (_, i) => (i + k) % 9 > 0 && <rect key={i} x={sn((i * 389) % 1920)} y={sn((i * 149) % 420)} width={i % 5 ? 6 : 12} height={i % 5 ? 6 : 12} fill="#fff" opacity={0.8} />)}
{Array.from({length: 54}, (_, i) => { const h = 6 + ((i * 7) % 9) + (i % 6 === 0 ? 8 : 0), s = (k + i) % 10 < 5 ? 0 : 12; return <g key={i}><rect x={i * 36} y={540 - h * 12} width={12} height={h * 12} fill={i % 2 ? '#1e5c4f' : '#267360'} />{i % 6 === 0 && <rect x={i * 36 - 6 + s / 2} y={540 - h * 12 - 48} width={24} height={60} fill="#8a4a3a" />}</g>; })}
<rect y={540} width={W} height={540} fill="#2456a0" />{Array.from({length: 60}, (_, i) => <rect key={i} x={sn(md((i * 431) + (i % 2 ? 1 : -1) * f * 1920, 2100) - 120)} y={564 + sn((i * 97) % 500)} width={60 + (i % 3) * 36} height={12} fill={i % 3 ? '#2f6cc0' : '#4b93dd'} />)}
{Array.from({length: 9}, (_, i) => <rect key={i} x={1560 - Math.abs(4 - i) * 6 + ((k + i) % 2) * 12} y={564 + i * 24} width={48 + Math.abs(4 - i) * 12} height={12} fill="#ffe27a" opacity={0.7} />)}
{PAD.map((p, n) => { const land = (seq[(a + 1) % 6] === n && j > 0.97) || (seq[a] === n && v < 0.12), d = land ? 12 : 0, bob = (Math.floor(k / 5) + n) % 2 ? 12 : 0; return <g key={n} transform={`translate(${p.x} ${p.y + d + bob})`}>{land && <><rect x={-216} y={48} width={432} height={12} fill="#9fd4ff" /><rect x={-252} y={0} width={24} height={12} fill="#9fd4ff" /><rect x={228} y={0} width={24} height={12} fill="#9fd4ff" /></>}{ell.map(([x, y, w], i) => <rect key={i} x={x * P} y={y * P + 36} width={w * P} height={12.5} fill="#123a6a" />)}{ell.map(([x, y, w], i) => <rect key={i} x={x * P} y={y * P + 12} width={w * P} height={12.5} fill="#1f8a4c" />)}{ell.map(([x, y, w], i) => <rect key={i} x={x * P} y={y * P} width={w * P} height={12.5} fill={i < 2 ? '#7be06a' : '#3fbf5a'} />)}</g>; })}
{YR.map((d, n) => <g key={n} transform={`translate(${PAD[n].x - 60} ${PAD[n].y + 96 + ((Math.floor(k / 5) + n) % 2 ? 12 : 0)})`}>{BM[d].flatMap((r, jj) => r.split('').map((c, i) => c === '1' && <g key={i + '' + jj}><rect x={i * 24} y={jj * 24 + 8} width={24.5} height={24.5} fill="#7a1f5c" /><rect x={i * 24} y={jj * 24} width={24.5} height={24.5} fill={jj < 2 ? '#ffb0dc' : '#ff5fb8'} /></g>))}</g>)}
<g transform={`translate(${fx - 60} ${fy})`}><Spr m={air ? JUMP : FROG} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
