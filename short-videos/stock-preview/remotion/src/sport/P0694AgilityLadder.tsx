import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, lerp, seq, Sv} from './P0601StartCorral';

const X0 = 250, CW = 205, N = 7, YA = 430, YB = 670, IN = (YA + YB) / 2;
/** corak Icky Shuffle: [kotak, kaki, x, y] setiap kiraan; petak bergerak ke kanan, lantai bergulung */
const SEQ: [number, number, number, number][] = [[0, 0, 0.5, 500], [0, 1, 0.5, 600], [0, 0, 0.55, 340], [1, 1, 0.5, 600], [1, 0, 0.5, 500], [1, 1, 0.55, 760]];
/** Tangga ketangkasan dari atas; sepasang kasut menari corak langkah. */
export const P0694AgilityLadder: React.FC = () => {
  const t = useT(), CYC = 8, bt = t * CYC * 6, pos = (foot: number) => { const ev: {b: number; x: number; y: number}[] = []; const base = Math.floor(bt / 6); for (let k = base - 1; k <= base + 1; k++) SEQ.forEach((q, i) => { if (q[1] === foot) ev.push({b: k * 6 + i, x: k * 2 + q[0] + q[2], y: q[3]}); }); let i = ev.length - 1; while (i > 0 && ev[i].b > bt) i--; const a = ev[i], n = ev[i + 1] ?? a, u = clamp((bt - (n.b - 1)) / 1), k = ease(u), sh = (t * CYC * 2); return {x: X0 + CW * (2.3 + lerp(a.x, n.x, k) - sh), y: lerp(a.y, n.y, k), h: Math.sin(Math.PI * u), on: 1 - clamp((bt - a.b) / 1.2)}; };
  const A = pos(0), B = pos(1), off = fr(t * CYC * 2) * CW;
  const Top = ({c, d, m}: {c: string; d: string; m: number}) => <g transform={`scale(1 ${m})`}><path d="M-96 -6C-98 -40 -66 -48 -30 -42C0 -36 20 -46 54 -50C98 -52 122 -24 120 4C118 34 88 48 50 44C14 40 -10 32 -36 38C-70 44 -94 28 -96 -6Z" fill="#fff" /><path d="M-86 -4C-88 -30 -62 -38 -30 -33C0 -27 22 -36 54 -40C90 -42 110 -20 108 4C106 27 82 38 50 34C16 30 -10 22 -36 28C-64 33 -84 22 -86 -4Z" fill={c} /><path d="M-76 -4C-76 -24 -56 -27 -36 -23C-16 -19 -10 -14 -10 0C-10 12 -18 16 -38 18C-60 20 -76 14 -76 -4Z" fill="#20303a" /><path d="M-66 -3C-66 -17 -52 -19 -38 -16C-24 -13 -20 -10 -20 0C-20 8 -26 10 -40 11C-56 12 -66 8 -66 -3Z" fill="#e9f0e6" />{seq(4, (i) => <path key={i} d={`M${6 + i * 15} -20L${8 + i * 15} 18`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />)}<path d="M78 -38C98 -32 110 -14 108 4C106 22 92 32 76 35C88 12 88 -14 78 -38Z" fill={d} /></g>;
  return (
    <Sv bg="#4fa65a">
      <g transform={`translate(${-fr(t * CYC) * CW * 2} 0)`}>{seq(8, (i) => <rect key={i} x={i * CW * 2} width={CW} height={H} fill="#5bb366" />)}{seq(90, (i) => <path key={i} d={`M${fr(i * 0.618) * 410 + Math.floor(i / 15) * 410} ${fr((i % 15) * 0.377) * H}l6 -15l6 15`} stroke="#3d8a49" strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>
      <rect y={110} width={W} height={16} fill="#fff" opacity={0.9} /><rect y={954} width={W} height={16} fill="#fff" opacity={0.9} />
      {/* kon tepi */}
      {seq(8, (i) => { const x = i * CW * 2 - fr(t * CYC) * CW * 2; return [200, 880].map((y) => <g key={`${i}${y}`}><circle cx={x + 8} cy={y + 12} r={34} fill="#23552d" opacity={0.35} /><circle cx={x} cy={y} r={34} fill="#ff8a2b" /><circle cx={x} cy={y} r={23} fill="#ffb05e" /><circle cx={x} cy={y} r={12} fill="#4fa65a" /></g>); })}
      {/* tangga */}
      <g transform="translate(9 14)" opacity={0.3}><path d={`M0 ${YA}H${W}M0 ${YB}H${W}`} stroke="#14381c" strokeWidth={13} />{seq(N + 5, (i) => <path key={i} d={`M${X0 + (i - 1) * CW - off} ${YA}V${YB}`} stroke="#14381c" strokeWidth={22} />)}</g>
      {seq(N + 5, (i) => { const x = X0 + (i - 1) * CW - off, fl = [A, B].reduce((s, q) => s + (q.x > x && q.x < x + CW && q.y > YA && q.y < YB ? q.on : 0), 0); return <rect key={i} x={x} y={YA} width={CW} height={YB - YA} fill="#fff27a" opacity={0.12 + 0.55 * Math.min(1, fl)} />; })}
      <path d={`M0 ${YA}H${W}M0 ${YB}H${W}`} stroke="#22313a" strokeWidth={13} />{seq(N + 5, (i) => { const x = X0 + (i - 1) * CW - off; return <g key={i}><rect x={x - 12} y={YA - 12} width={24} height={YB - YA + 24} rx={8} fill="#ffdb2b" /><rect x={x - 12} y={YA - 12} width={8} height={YB - YA + 24} rx={4} fill="#fff3a8" /></g>; })}
      {/* tapak: jejak nombor langkah sebagai titik */}
      {[A, B].map((q, k) => <g key={k}>{q.on > 0 && <ellipse cx={q.x + 8} cy={q.y} rx={110 + 70 * (1 - q.on)} ry={54 + 50 * (1 - q.on)} fill="none" stroke="#fff" strokeWidth={9 * q.on} opacity={q.on} />}<g transform={`translate(${q.x + 10 + 34 * q.h} ${q.y + 12 + 50 * q.h}) scale(${1.02 + 0.1 * q.h})`} opacity={0.34 - 0.14 * q.h}><path d="M-96 -6C-98 -40 -66 -48 -30 -42C0 -36 20 -46 54 -50C98 -52 122 -24 120 4C118 34 88 48 50 44C14 40 -10 32 -36 38C-70 44 -94 28 -96 -6Z" fill="#14381c" /></g></g>)}
      {[{q: A, m: 1}, {q: B, m: -1}].sort((a, b) => a.q.h - b.q.h).map(({q, m}) => <g key={m} transform={`translate(${q.x} ${q.y - 14 * q.h}) rotate(${m * -4 * q.h}) scale(${1.05 + 0.17 * q.h})`}><Top c={m > 0 ? '#ff5f6d' : '#ff5f6d'} d="#c93646" m={m} /></g>)}
      {/* petunjuk corak di bawah */}
      <g transform="translate(960 1022)">{seq(6, (i) => { const on = Math.floor(bt) % 6 === i; return <circle key={i} cx={(i - 2.5) * 54} r={on ? 17 : 11} fill={on ? '#ffdb2b' : '#fff'} opacity={on ? 1 : 0.65} />; })}</g>
      <path d={`M0 ${IN}`} opacity={wave(t, 1) * 0 + TAU * 0} />
    </Sv>
  );
};
