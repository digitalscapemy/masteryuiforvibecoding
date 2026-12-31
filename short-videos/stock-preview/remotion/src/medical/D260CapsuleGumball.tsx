import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Pixel art: mesin gula-gula bola berisi kapsul ubat dalam lorong malam; tombol berpusing, kapsul jatuh ke dulang. */
const U = 12, r = mulberry32(260);
const R: React.FC<{x: number; y: number; w: number; h: number; c: string; o?: number}> = ({x, y, w, h, c, o}) => <rect x={x * U} y={y * U} width={w * U + 0.4} height={h * U + 0.4} fill={c} opacity={o} />;
const CC = ['#ff4d6d', '#4cc9f0', '#ffd166', '#80ed99', '#c77dff'];
const PL: {x: number; y: number; c: number; v: boolean}[] = [];
for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) {const x = -18 + i * 4 + (j % 2) * 2, y = 14 - j * 3; if (Math.hypot(x + 1.5, y - 1) < 16.5 && y > -11 + Math.abs(x) * 0.2) PL.push({x, y, c: Math.floor(r() * 5), v: r() > 0.5});}
const Cap: React.FC<{x: number; y: number; c: number; v?: boolean}> = ({x, y, c, v}) => v ? <g><R x={x + 0.5} y={y} w={2} h={4} c={CC[c]} /><R x={x} y={y + 0.5} w={3} h={1.5} c={CC[c]} /><R x={x} y={y + 2} w={3} h={1.5} c="#fff" /><R x={x + 0.5} y={y + 2} w={2} h={2} c="#fff" /><R x={x + 0.5} y={y + 0.5} w={0.5} h={1} c="#fff" o={0.7} /></g> : <g><R x={x} y={y + 0.5} w={4} h={2} c={CC[c]} /><R x={x + 0.5} y={y} w={1.5} h={3} c={CC[c]} /><R x={x + 2} y={y + 0.5} w={2} h={2} c="#fff" /><R x={x + 2} y={y} w={1.5} h={3} c="#fff" /><R x={x + 0.5} y={y + 0.5} w={1} h={0.5} c="#fff" o={0.7} /></g>;
const STAR = Array.from({length: 40}, () => ({x: Math.floor(r() * 160), y: Math.floor(r() * 40), p: Math.floor(r() * 5)}));
export const D260CapsuleGumball: React.FC = () => {
  const t = useT(), f = Math.floor(t * 120 + 0.5) % 120, c = f % 40, CX = 58, drop = c; // 3 kitaran
  const knob = c < 12 ? c / 12 : 1, id = Math.floor(f / 40);
  const shake = c > 3 && c < 14 ? (c % 2 ? 0.5 : -0.5) : 0;
  const fy = drop < 14 ? -1 : drop < 22 ? 63 + (drop - 14) * 1.35 : 73.5;
  const cs = Math.cos((knob * Math.PI) / 1), sn = Math.sin(knob * Math.PI);
  return (
    <AbsoluteFill style={{background: '#12103a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} shapeRendering="crispEdges">
        {['#12103a', '#1a174f', '#241f66', '#30297c'].map((k, i) => <R key={k} x={0} y={i * 18} w={160} h={30} c={k} />)}
        {STAR.map((s, i) => <R key={i} x={s.x} y={s.y} w={1} h={1} c="#cfd6ff" o={(Math.floor(f / 6) + s.p) % 5 ? 0.8 : 0.2} />)}
        {/* bangunan */}
        {[[0, 30, 22], [22, 18, 20], [84, 24, 18], [102, 12, 24], [126, 28, 16], [142, 16, 20]].map(([x, y, w], i) => <g key={i}><R x={x} y={y} w={w} h={70} c={i % 2 ? '#1d1a4a' : '#221e57'} />{Array.from({length: 14}, (_, k) => {const wx = x + 3 + (k % 3) * 6, wy = y + 4 + Math.floor(k / 3) * 7; return wx + 3 < x + w ? <R key={k} x={wx} y={wy} w={3} h={3} c={(k * 7 + i * 3 + (Math.floor(f / 20) + k) % 6 * (k % 5 === 0 ? 1 : 0)) % 4 ? '#2c2868' : '#ffcf6b'} /> : null;})}</g>)}
        <R x={0} y={78} w={160} h={12} c="#3d3568" /><R x={0} y={78} w={160} h={1} c="#5b5094" />{Array.from({length: 12}, (_, i) => <R key={i} x={i * 14 + ((i * 5) % 4)} y={82 + (i % 3) * 2} w={5} h={0.5} c="#5b5094" />)}
        {/* papan palang */}
        <R x={118} y={36} w={22} h={22} c="#0b0a26" /><R x={119} y={37} w={20} h={20} c="#0f3b36" />{[[126, 40, 6, 14], [122, 44, 14, 6]].map(([x, y, w, h], i) => <R key={i} x={x} y={y} w={w} h={h} c={Math.floor(f / 10) % 2 ? '#3dffb0' : '#22c98a'} />)}<R x={128} y={58} w={2} h={20} c="#0b0a26" />
        <R x={112} y={78} w={34} h={2} c="#22c98a" o={0.25} />
        {/* mesin */}
        <g transform={`translate(${shake * U} 0)`}>
          <R x={CX - 22} y={78} w={44} h={3} c="#0b0a26" o={0.5} />
          {/* kubah */}
          {Array.from({length: 37}, (_, j) => {const y = -18 + j, w = Math.round(Math.sqrt(Math.max(0, 19.5 ** 2 - y * y))); return w ? <g key={j}><R x={CX - w} y={29 + y} w={w * 2} h={1} c="#8fd0ff" o={0.28} /><R x={CX - w} y={29 + y} w={1} h={1} c="#dff3ff" /><R x={CX + w - 1} y={29 + y} w={1} h={1} c="#6fa8e0" /></g> : null;})}
          {PL.map((p, i) => <Cap key={i} x={CX + p.x + (c > 3 && c < 16 ? ((i + c) % 3) - 1 : 0) * 0.5} y={27 + p.y + (c > 3 && c < 16 ? ((i * 3 + c) % 2) * -0.5 : 0)} c={p.c} v={p.v} />)}
          <R x={CX - 13} y={16} w={2} h={7} c="#fff" o={0.9} /><R x={CX - 11} y={13} w={5} h={2} c="#fff" o={0.9} /><R x={CX - 13} y={25} w={2} h={2} c="#fff" o={0.9} />
          <R x={CX - 8} y={7} w={16} h={3} c="#e63950" /><R x={CX - 5} y={5} w={10} h={2} c="#ff6b7d" /><R x={CX - 2} y={3} w={4} h={2} c="#ffd166" />
          {/* badan */}
          <R x={CX - 18} y={46} w={36} h={4} c="#ff6b7d" /><R x={CX - 16} y={50} w={32} h={26} c="#e63950" /><R x={CX + 10} y={50} w={6} h={26} c="#b3223a" /><R x={CX - 16} y={50} w={2} h={26} c="#ff8a98" /><R x={CX - 20} y={76} w={40} h={3} c="#ff6b7d" /><R x={CX - 20} y={78} w={40} h={1} c="#b3223a" />
          {/* tombol */}
          {Array.from({length: 13}, (_, j) => {const y = j - 6, w = Math.round(Math.sqrt(Math.max(0, 6.5 ** 2 - y * y))); return <R key={j} x={CX - w} y={56 + y} w={w * 2} h={1} c="#ffe08a" />;})}
          {Array.from({length: 11}, (_, k) => {const q = k - 5; return <R key={k} x={CX - 1 + Math.round(cs * q)} y={55 + Math.round(sn * q)} w={2} h={2} c="#c98316" />;})}<R x={CX - 1} y={55} w={2} h={2} c="#fff" />
          {/* dulang */}
          <R x={CX - 9} y={65} w={18} h={11} c="#5c1024" /><R x={CX - 8} y={66} w={16} h={10} c="#2b0712" />
          {fy > 0 && <Cap x={CX - 2} y={Math.min(72.5, Math.round(fy))} c={(id * 2) % 5} />}
          <R x={CX - 10} y={75} w={20} h={2} c="#ffd166" />
          {c > 22 && c < 34 && [[-13, 66], [12, 65], [-12, 72], [11, 71]].map(([x, y], i) => <g key={i}><R x={CX + x} y={y} w={1} h={3} c="#fff6c4" /><R x={CX + x - 1} y={y + 1} w={3} h={1} c="#fff6c4" /></g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
