import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Kepingan sabak: biri-biri Herdwick disusun daripada batu, kepingan longgar dan kembali rapat. */
type P = {d: string; x: number; y: number; q: number; z: number};
const stones = (s: number, x0: number, y0: number, x1: number, y1: number, h0: number, l0: number): P[] => { const r = R(s, 6000, (q) => q()); let k = 0; const o: P[] = []; for (let y = y0; y < y1;) { const h = h0 * (0.7 + r[k++ % 6000] * 0.7); for (let x = x0 - r[k++ % 6000] * l0; x < x1;) { const w = l0 * (0.5 + r[k++ % 6000] * 1.1), j = () => (r[k++ % 6000] - 0.5) * h * 0.3; o.push({d: `M${x + 3} ${y + 2 + j()}L${x + w * 0.5} ${y + 1 + j() * 0.5}L${x + w - 3} ${y + 3 + j()}L${x + w - 2 + j() * 0.4} ${y + h - 3}L${x + w * 0.4} ${y + h - 1}L${x + 4 + j() * 0.4} ${y + h - 3 + j() * 0.5}Z`, x: x + w / 2, y: y + h / 2, q: r[k++ % 6000], z: r[k++ % 6000]}); x += w; } y += h; } return o; };
const INP = (x: number, y: number, p: number[]) => { let c = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if ((p[i + 1] > y) !== (p[j + 1] > y) && x < ((p[j] - p[i]) * (y - p[i + 1])) / (p[j + 1] - p[i + 1]) + p[i]) c = !c; return c; };
const BD = [-360, -250, -320, -370, -180, -424, 0, -430, 150, -420, 250, -350, 270, -220, 220, -130, 60, -90, -140, -86, -300, -120, -360, -180], HD = [200, -400, 250, -470, 330, -480, 400, -420, 440, -330, 440, -280, 390, -256, 320, -290, 240, -300];
const B = stones(4, -370, -440, 280, -70, 27, 74).filter((p) => INP(p.x, p.y, BD)), HH = stones(7, 190, -490, 450, -240, 17, 44).filter((p) => INP(p.x, p.y, HD));
const WALL = stones(11, -40, 830, 1960, 1090, 40, 130);
const HL = [[610, 120, '#8fa0aa'], [680, 90, '#73868f'], [750, 60, '#5c7069']] as const;
export const G0047HerdwickSlate: React.FC = () => {
  const t = useT(), lo = 0.5 - 0.5 * Math.cos(t * TAU), SL = ['#8d99a3', '#6f7c88', '#a5adb0', '#5a6670', '#7d8a86'], BR = ['#4a4644', '#5a5350', '#3a3838'];
  const tile = (p: P, cs: string[], cx: number, cy: number, k: number, i: number) => { const u = lo * k * (0.3 + p.q * 0.7) * (0.7 + 0.3 * wave(t, 2, p.z)); return <g key={i} transform={`translate(${((p.x - cx) * 0.22 * u + (p.z - 0.5) * 16 * u).toFixed(1)} ${((p.y - cy) * 0.26 * u - 14 * u).toFixed(1)}) rotate(${((p.z - 0.5) * 26 * u).toFixed(2)} ${p.x.toFixed(0)} ${p.y.toFixed(0)})`}><path d={p.d} fill="#1d262b" opacity={0.35} transform="translate(5 7)" /><path d={p.d} fill={mix(cs[Math.floor(p.q * cs.length)], '#ffffff', p.z * 0.14)} /><path d={p.d.split('L').slice(0, 3).join('L')} stroke="#fff" strokeWidth={2.5} opacity={0.45} fill="none" /></g>; };
  return (
    <AbsoluteFill style={{background: '#cfd9da'}}><Svg>
      <defs>{lg('s', [[0, '#aebfc6'], [0.6, '#e3e8e2'], [1, '#d6dccb']])}</defs><rect width={W} height={H} fill="url(#s)" />
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(${((t + i / 3) % 1) * 2800 - 440} ${120 + i * 100})`} d="M-280 10L-180 -18L-60 -10L40 -34L160 -8L290 6L180 22L-120 26Z" fill="#fff" opacity={0.6} />)}
      {HL.map(([y, a, c], i) => <g key={i}><path d={`M0 ${y}L${180 + i * 60} ${y - a}L${420 - i * 40} ${y - a * 0.3}L${700 + i * 80} ${y - a * 1.5}L${980} ${y - a * 0.2}L${1260 - i * 90} ${y - a * 1.2}L${1560} ${y - a * 0.4}L${1760} ${y - a}L1920 ${y - a * 0.5}V1080H0Z`} fill={c} /><path d={`M${700 + i * 80} ${y - a * 1.5}L980 ${y - a * 0.2}L900 ${y + 40}L${760 + i * 60} ${y}ZM${1260 - i * 90} ${y - a * 1.2}L1560 ${y - a * 0.4}L1400 ${y + 30}Z`} fill="#22343a" opacity={0.16} /></g>)}
      <path d="M560 812Q960 770 1340 812L1260 850H640Z" fill="#a9c3cb" />
      <path d="M0 810C400 790 900 830 1920 800V1080H0Z" fill="#6f8a4f" />
      {WALL.filter((p) => p.y > 905).map((p, i) => tile(p, SL, p.x, p.y, 0.12, i))}<path d="M0 892C500 870 1200 900 1920 884L1920 916C1200 930 500 900 0 920Z" fill="#7fa04f" />{R(5, 50, (r, i) => { const x = r() * W; return <path key={i} d={`M${x} ${908}q${wave(t, 2, x / 900) * 5} -16 ${-6 + wave(t, 2, x / 900) * 8} -34m10 34q4 -14 ${8 + wave(t, 2, x / 900) * 8} -28`} stroke="#4f6f35" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      <g transform="translate(700 896) scale(1.25)"><ellipse cx={-40} cy={4} rx={330} ry={18} fill="#22343a" opacity={0.3} />
        {[[-270, 0], [-190, 1], [110, 0], [180, 1]].map(([x, f], i) => <g key={i}>{[0, 1, 2, 3, 4].map((j) => <path key={j} transform={`translate(${Math.sin(i * 3 + j * 2) * 10 * lo} ${-lo * (4 - j) * 3})`} d={`M${x - 20 + j} ${-130 + j * 26}l${40 - j} ${j % 2 ? 2 : -2}l-2 23l${-36} 2Z`} fill={mix(f ? '#8a8f90' : '#c9cccb', '#4a5258', j * 0.08)} stroke="#2f3a40" strokeWidth={2} />)}</g>)}
        {B.map((p, i) => tile(p, SL, -40, -250, 1, i))}
        <g transform={`rotate(${wave(t, 1, 0.2) * 2} 230 -340)`}>{HH.map((p, i) => tile(p, ['#eceeea', '#dfe2de', '#f6f6f2'], 320, -370, 0.7, i))}<path d="M248 -440L190 -452L150 -420L186 -400L244 -410Z" fill="#dfe2de" stroke="#8d9698" strokeWidth={4} /><circle cx={346} cy={-404} r={10} fill="#1d262b" /><path d="M424 -310l14 -4M392 -272q20 2 34 -8" stroke="#1d262b" strokeWidth={6} strokeLinecap="round" fill="none" /></g>
      </g>
    </Svg></AbsoluteFill>
  );
};
