import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const P = 12;
const SP = ['.....Y.....', '....YYY....', '....YYY....', 'YYYYYYYYYYY', '.YKYYYYYKY.', '..YYYKYYY..', '..PYYYYYP..', '..YYYYYYY..', '.YYY...YYY.', '.YY.....YY.'];
const PAL = [{Y: '#ffd94a', P: '#ff9a6b'}, {Y: '#7df0e0', P: '#ff9ad0'}, {Y: '#ff8fc0', P: '#fff0a0'}] as any[];
const sn = (v: number) => Math.round(v / P) * P;
const MO = Array.from({length: 34}, (_, j) => Array.from({length: 64}, (_, i) => { const x = i - 32, y = j - 2; const a = x * x / (30 * 30) + y * y / (27 * 27) < 1, b = x * x / (25 * 25) + (y + 11) ** 2 / (22 * 22) < 1; return a && !b && y > -1 ? [i, j, b] : null; })).flat().filter(Boolean) as any[];
/** Watak bintang piksel melantun pada trampolin bulan sabit di angkasa. */
export const N0638StarTrampoline: React.FC = () => {
  const t = useT();
  const f = Math.floor(md(t) * 120) / 120, k = Math.floor(f * 20);
  return (
    <AbsoluteFill style={{background: '#0e1230'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<g shapeRendering="crispEdges"><rect width={W} height={H} fill="#0e1230" />{['#151a45', '#1e2260', '#2b2a7a'].map((c, i) => <rect key={i} y={480 + i * 204} width={W} height={700} fill={c} />)}
{Array.from({length: 90}, (_, i) => (k + i * 3) % 11 > 1 && <rect key={i} x={sn((i * 397) % 1920)} y={sn((i * 211) % 1080)} width={i % 6 ? 6 : 12} height={i % 6 ? 6 : 12} fill={['#fff', '#9fb4ff', '#ffd9f0'][i % 3]} />)}
{[[260, 240, 9, '#ff7a5c', '#d9503c'], [1640, 190, 12, '#57b7ff', '#2f7fd0']].map(([x, y, R, a, b]: any, n) => <g key={n}>{Array.from({length: R * 2 + 1}, (_, j) => { const v = j - R, w = Math.round(Math.sqrt(R * R - v * v + R * 0.6)); return <g key={j}><rect x={x - w * P} y={y + v * P} width={w * 2 * P} height={P + 0.5} fill={(j + 2) % 6 < 2 ? b : a} /><rect x={x + (w - 3) * P} y={y + v * P} width={3 * P} height={P + 0.5} fill={b} /></g>; })}{n === 1 && <rect x={x - 18 * P} y={y} width={36 * P} height={P} fill="#ffe9a8" />}</g>)}
{MO.map(([i, j], q) => <rect key={q} x={960 + (i - 32) * P * 1.5} y={640 + j * P} width={P * 1.5 + 0.5} height={P + 0.5} fill={j > 24 ? '#d9a93c' : j > 18 ? '#f2c95a' : '#ffe794'} />)}
{[[-16, 20, 4], [10, 23, 5], [-4, 25, 3], [22, 15, 3]].map(([i, j, w], q) => <rect key={q} x={960 + i * P * 1.5} y={640 + j * P} width={w * P} height={P * 2} fill="#d9a93c" />)}
{(() => { const B = [0, 1, 2].map((n) => { const v = md(f * 4 + n / 3); return {n, v, x: 960 + (n - 1) * 270, h: 4 * v * (1 - v), hit: v < 0.08 || v > 0.94}; }); return <>{Array.from({length: 72}, (_, i) => { const x = 528 + i * 12, d = Math.max(...B.map((b) => (b.hit ? Math.max(0, 1 - Math.abs(x - b.x) / 130) : 0))); return <rect key={i} x={x} y={sn(716 + d * 48)} width={12.5} height={12} fill={i % 6 === 0 ? '#ff5c8a' : '#ff8fb0'} />; })}{[516, 1392].map((x) => <rect key={x} x={x} y={692} width={24} height={60} fill="#7d8cff" />)}
  {B.map((b) => { const y = sn(700 - 120 - b.h * 430 + (b.hit ? 36 : 0)), fl = Math.floor(b.v * 4) % 2; return <g key={b.n} transform={`translate(${b.x - 5.5 * P * 1.0} ${y})`}>{SP.flatMap((r, j) => r.split('').map((c, i) => c !== '.' && <rect key={i + '-' + j} x={(fl ? 10 - i : i) * P} y={j * P} width={P + 0.5} height={P + 0.5} fill={c === 'K' ? '#2a1c50' : PAL[b.n][c]} />))}{b.v > 0.1 && b.v < 0.45 && [0, 1, 2].map((i) => <rect key={i} x={(2 + i * 3) * P} y={(12 + ((k + i) % 3)) * P} width={P} height={P} fill="#fff" />)}</g>; })}</>; })()}</g>
      </svg>
    </AbsoluteFill>
  );
};
