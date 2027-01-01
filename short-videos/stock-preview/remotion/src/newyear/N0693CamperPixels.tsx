import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const P = 12, sn = (v: number) => Math.round(v / P) * P;
const V = ['.....RRRRRRRRRRRRRRRRRR......', '....BBBBBBBBBBBBBBBBBBB......', '...WWWWWWWWWWWWWWWWWWWWW.....', '..WWWWWWWWWWWWWWWWWWWWWWW....', '..WGGGGWGGGGWGGGGWWGGGGGW....', '..WGLGGWGLGGWGLGGWWGLGGGGW...', '..WGGGGWGGGGWGGGGWWGGGGGGW...', '..WWWWWWWWWWWWWWWWWWWWWWWWW..', '.OOOOOOOOOOOOOOOOOOOOOOOOOOO.', '.OOOOOOOOOOOOOOOOOOOOOOOOOYO.', '.OOOOOOOOOOOODOOOOOOOOOOOOYO.', '.OOOKKKKOOOOODOOOOOOKKKKOOOO.', '.SSKKKKKKSSSSSSSSSSKKKKKKSSS.', '...KKKKKK..........KKKKKK....', '....KKKK............KKKK.....'];
const CO: any = {W: '#fff3dc', G: '#5fc6dc', L: '#dff8ff', O: '#ff7a4a', D: '#c94f2c', Y: '#ffe27a', K: '#1a1230', S: '#8a93b0', R: '#8a5a34', B: '#3f8f6a'};
const hill = (a: number, b: number, k: number) => Array.from({length: 160}, (_, i) => Math.round(a + b * Math.sin((i / 160) * TAU * k) + b * 0.5 * Math.sin((i / 160) * TAU * (k * 2 + 1) + 1)));
const H1 = hill(16, 7, 2), H2 = hill(9, 4, 3);
/** Van perkhemahan piksel di jalan tanpa penghujung melepasi papan batu bertanda 2028. */
export const N0693CamperPixels: React.FC = () => {
  const t = useT();
  const f = md(t), k = Math.floor(f * 40);
  return (
    <AbsoluteFill style={{background: '#2b1c4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<g shapeRendering="crispEdges">{['#2b1c4a', '#4a2560', '#7a2f6e', '#b8406a', '#e8625a', '#ff9450', '#ffc25a'].map((c, i) => <rect key={i} y={i * 96} width={W} height={800} fill={c} />)}
{Array.from({length: 11}, (_, j) => { const v = j - 5, w = Math.round(Math.sqrt(36 - v * v)); return <rect key={j} x={1320 - w * 24} y={420 + v * 24} width={w * 48} height={24.5} fill={j > 6 && j % 2 ? '#ff9450' : '#fff0a8'} />; })}{Array.from({length: 40}, (_, i) => (k + i) % 9 > 0 && <rect key={i} x={sn((i * 397) % 1920)} y={sn((i * 71) % 260)} width={6} height={6} fill="#fff" />)}
{H1.concat(H1).map((h, i) => <rect key={i} x={i * 24 - sn(f * 3840)} y={720 - h * 12} width={24.5} height={h * 12 + 90} fill="#6a2f74" />)}{H2.concat(H2).map((h, i) => { const x = i * 24 - md(sn(f * 7680), 3840); return x > -40 && x < 1940 && <g key={i}><rect x={x} y={744 - h * 12} width={24.5} height={h * 12 + 90} fill="#3c2058" />{i % 9 === 0 && <><rect x={x + 6} y={744 - h * 12 - 36} width={12} height={40} fill="#20123a" />{[0, 1, 2].map((q) => <rect key={q} x={x + 12 - (q + 1) * 12} y={744 - h * 12 - 84 + q * 24} width={(q + 1) * 24} height={24.5} fill="#20123a" />)}</>}</g>; })}
<rect y={756} width={W} height={330} fill="#2c8f6a" /><rect y={756} width={W} height={12} fill="#4fb880" /><rect y={852} width={W} height={168} fill="#3a3a58" /><rect y={852} width={W} height={12} fill="#fff3dc" /><rect y={1008} width={W} height={12} fill="#fff3dc" />{Array.from({length: 14}, (_, i) => <rect key={i} x={md(i * 192 - sn(f * 192 * 60), 2688) - 200} y={930} width={96} height={12} fill="#ffd24a" />)}{Array.from({length: 24}, (_, i) => <rect key={i} x={md(i * 120 - sn(f * 2880 * 4), 2880) - 200} y={780 + (i % 4) * 12} width={12} height={24} fill={i % 3 ? '#4fb880' : '#ffd24a'} />)}
{[0, 1].map((q) => { const x = md(q * 2880 - sn(f * 5760 * 2) + 1500 + 700, 5760) - 1500; return x > -1400 && x < 1960 && <g key={q} transform={`translate(${sn(x)} 348)`}><rect x={96} y={300} width={36} height={190} fill="#6b4226" /><rect x={780} y={300} width={36} height={190} fill="#6b4226" /><rect x={-12} y={-12} width={936} height={324} fill="#20123a" /><rect width={912} height={300} fill="#fff3dc" /><rect x={24} y={24} width={864} height={252} fill="#2f7fb8" />{CELLS.map(([i, j, n], z) => <rect key={z} x={42 + (i as number) * 36} y={36 + (j as number) * 33} width={36.5} height={33.5} fill={(n as number) % 2 ? '#ffd24a' : '#fff'} />)}</g>; })}
<g transform={`translate(420 ${696 + (k % 4 < 2 ? 0 : 6)})`}>{V.flatMap((r, j) => r.split('').map((c, i) => c !== '.' && <rect key={i + '-' + j} x={i * 14} y={j * 14} width={14.5} height={14.5} fill={CO[c]} />))}{[6, 22].map((x) => <g key={x}><rect x={x * 14 - (k % 2) * 14} y={12 * 14 + (k % 2) * 14} width={14} height={14} fill="#c9cfe4" /><rect x={x * 14 - 14 + (k % 2) * 14} y={13 * 14 - (k % 2) * 14} width={14} height={14} fill="#8a93b0" /></g>)}</g>{[0, 1, 2].map((i) => <rect key={i} x={390 - ((k + i * 3) % 9) * 18} y={864 - ((k + i * 3) % 9) * 6} width={24} height={24} fill="#fff3dc" opacity={0.7 - ((k + i * 3) % 9) * 0.07} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
