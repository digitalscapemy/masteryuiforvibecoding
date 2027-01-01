import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const VX = 960, VY = 430, N = 3;
const r = mulberry32(661);
const CITY = Array.from({length: 44}, (_, i) => [i * 46 - 30, 30 + r() * 120, 30 + r() * 24, r()]);
/** Papan tanda lebuh raya bertulis 2028 menghampiri di atas lalu lintas lampu malam. */
export const N0661GantrySign: React.FC = () => {
  const t = useT();
  const pj = (x: number, y: number, z: number) => [VX + x / z, VY + y / z];
  const gan = Array.from({length: N}, (_, k) => { const u = md(t * 2 + k / N - 0.11), z = 0.45 * (8 / 0.45) ** (1 - u); return {z, u, k}; }).sort((a, b) => b.z - a.z);
  const cars = Array.from({length: 16}, (_, i) => { const dir = i % 2, u = md(t * (dir ? 4 : 1) + i * 0.173), z = 0.5 * 16 ** (1 - (dir ? u : (i % 4 > 1 ? u : 1 - u))); return {x: dir ? -(330 + (i % 3) * 260) : 200 + (i % 4) * 190, z, dir, i}; }).sort((a, b) => b.z - a.z);
  return (
    <AbsoluteFill style={{background: '#0c1430'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1030" /><stop offset="0.75" stopColor="#3a3478" /><stop offset="1" stopColor="#d9718a" /></linearGradient><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3a5c" /><stop offset="1" stopColor="#12162c" /></linearGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff8a7a" /><stop offset="0.3" stopColor="#ff3b3b" stopOpacity="0.8" /><stop offset="1" stopColor="#ff3b3b" stopOpacity="0" /></radialGradient><radialGradient id="wh"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor="#ffeec0" stopOpacity="0.8" /><stop offset="1" stopColor="#ffeec0" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={VY + 10} fill="url(#g)" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 331) % 1920} cy={(i * 97) % 300} r={1.5 + (i % 3) * 0.8} fill="#fff" opacity={0.6 + 0.4 * wave(t, 3, i * 0.17)} />)}
{CITY.map(([x, h, w, p], i) => <g key={i}><rect x={x} y={VY - h} width={w} height={h + 4} fill={i % 2 ? '#1a1c48' : '#232458'} />{[0, 1, 2, 3].map((k) => 14 + k * 22 < h && <rect key={k} x={x + 8 + (k % 2) * 12} y={VY - h + 10 + k * 22} width={6} height={9} fill="#ffd98a" opacity={0.4 + 0.5 * p} />)}</g>)}
<rect y={VY} width={W} height={H - VY} fill="#151a34" /><path d={`M${VX - 8} ${VY}L-900 ${H}H2820L${VX + 8} ${VY}Z`} fill="url(#r)" /><path d={`M${VX - 2} ${VY}L900 ${H}H1020L${VX + 2} ${VY}Z`} fill="#5d6488" />
{[-880, -610, 400, 670].map((x) => Array.from({length: 9}, (_, i) => { const u = md(t * 12 + i / 9), z = 0.4 * 25 ** (1 - u), z2 = z * 1.16, a = pj(x, 650, z), b = pj(x, 650, z2), w = 8 / z; return <path key={x + '-' + i} d={`M${a[0] - w} ${a[1]}L${b[0] - w / 1.16} ${b[1]}H${b[0] + w / 1.16}L${a[0] + w} ${a[1]}Z`} fill="#fff" opacity={0.85} />; }))}
{[-1150, 950].map((x) => <path key={x} d={`M${VX} ${VY}L${VX + x / 0.4} ${VY + 650 / 0.4}h60Z`} fill="#ffd24a" />)}
{gan.filter((q) => q.z > 2.2).concat(gan.filter((q) => q.z <= 2.2)).map(({z, k}) => { const s = 1 / z, [x, y] = pj(0, 0, 1); const o = cl((8 - z) * 1.5) ; return <g key={k} transform={`translate(${VX} ${VY}) scale(${s})`} opacity={o * cl((z - 0.45) * 9)}><path d="M-1330 650V-560M1130 650V-560" stroke="#7f88ad" strokeWidth={40} /><path d="M-1330 -540H1130M-1330 -470H1130" stroke="#7f88ad" strokeWidth={17} /><path d={Array.from({length: 25}, (_, i) => `M${-1330 + i * 100} ${i % 2 ? -540 : -470}L${-1230 + i * 100} ${i % 2 ? -470 : -540}`).join('')} stroke="#66709a" strokeWidth={10} />
  <rect x={-620} y={-620} width={1040} height={350} rx={30} fill="#fff" /><rect x={-604} y={-604} width={1008} height={318} rx={22} fill="#0f8a5a" />{YR.map((d, n) => <g key={n} transform={`translate(${-560 + n * 168} -560) scale(1.28 1.44)`}><path d={BF[d]} fillRule="evenodd" fill="#fff" /></g>)}<path d="M270 -330V-500L210 -440M270 -500L330 -440" stroke="#fff" strokeWidth={36} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  <rect x={560} y={-600} width={440} height={310} rx={26} fill="#fff" /><rect x={575} y={-585} width={410} height={280} rx={18} fill="#2a5fc0" /><path d="M620 -520h200M620 -450h260M620 -380h150" stroke="#fff" strokeWidth={30} strokeLinecap="round" /></g>; })}
{cars.map(({x, z, dir, i}) => { const s = 1 / z, [cx, cy] = pj(x, 560, z), o = cl((8 - z) * 1.2) * cl((z - 0.5) * 6); return <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`} opacity={o}><path d="M-84 70V-10Q-74 -70 -50 -76H50Q74 -70 84 -10V70Z" fill="#0c1024" /><path d="M-56 -16L-44 -62H44L56 -16Z" fill={dir ? '#2c3560' : '#3c2a48'} />{[-62, 62].map((q) => <g key={q}><circle cx={q} cy={12} r={dir ? 74 : 52} fill={dir ? 'url(#wh)' : 'url(#rd)'} /><ellipse cx={q} cy={120} rx={22} ry={60} fill={dir ? '#ffeec0' : '#ff3b3b'} opacity={0.14} /></g>)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
