import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const Q = 104, r = mulberry32(15);
const CELL = Array.from({length: 9 * 13}, (_, i) => { const c = i % 13, w = Math.floor(i / 13); return {x: c * Q * 1.5 - 20, y: w * Q * 1.732 + (c % 2) * Q * 0.866 - 60, k: Math.floor(r() * 5), p: r()}; }).filter((c) => c.y < H + 100);
const hx = (q: number, dx = 0, dy = 0) => Array.from({length: 6}, (_, i) => [Math.cos((i / 6) * TAU) * q + dx, Math.sin((i / 6) * TAU) * q + dy]);
const pd = (p: number[][]) => 'M' + p.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + 'Z';
const IC = [<g key={0}><circle cy={-10} r={17} fill="none" stroke="#fff" strokeWidth={9} /><path d="M0 6V38M0 24H14M0 36H12" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>, <g key={1}>{[-24, 0, 24].map((x) => <circle key={x} cx={x} r={9} fill="#fff" />)}</g>, <path key={2} d="M0 -32L28 -20V4C28 22 12 32 0 38C-12 32 -28 22 -28 4V-20Z" fill="#fff" />, <g key={3}><path d="M-15 -6V-16a15 15 0 0 1 30 0V-6" fill="none" stroke="#fff" strokeWidth={8} /><rect x={-24} y={-6} width={48} height={36} rx={7} fill="#fff" /></g>, <path key={4} d="M-26 0L-8 18L28 -20" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />];
/** Sarang heksagon simpanan kata laluan: sel timbul bergelombang, penutup terbuka seperti iris mendedahkan ikon bercahaya. */
export const Y042HoneycombVault: React.FC = () => {
  const t = (useT() + 0.55) % 1;
  const cs = CELL.map((c) => { const d = Math.hypot(c.x - 520, c.y - 540), v = Math.max(0, wave(t, 1, -d / 1500 + 0.12)), o = v > 0.35 ? ((v - 0.35) / 0.65) ** 0.8 : 0; return {...c, o: d < 860 ? o : 0, z: 18 + 34 * Math.max(0, wave(t, 1, -d / 1500 + 0.12)) + 6 * wave(t, 2, c.p)}; });
  return (
    <AbsoluteFill style={{background: '#14100c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="in"><stop offset="0" stopColor="#ffe9a0" /><stop offset="0.6" stopColor="#ffb21e" /><stop offset="1" stopColor="#c46a08" /></radialGradient>
          <linearGradient id="tp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5d5349" /><stop offset="0.5" stopColor="#3a322b" /><stop offset="1" stopColor="#241e19" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffbf3a" stopOpacity="0.7" /><stop offset="1" stopColor="#ff9a1e" stopOpacity="0" /></radialGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0.45" stopColor="#0d0907" stopOpacity="0" /><stop offset="1" stopColor="#0d0907" stopOpacity="0.88" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#0d0907" />
        {cs.map((c, i) => {
          const q = Q - 7, top = hx(q, 0, -c.z), bot = hx(q, 0, 26), li = Math.max(0, 1 - Math.hypot(c.x - 520, c.y - 540) / 1100);
          return (
            <g key={i} transform={`translate(${c.x} ${c.y})`} strokeLinejoin="round">
              {[0, 1, 2].map((k) => <path key={k} d={pd([top[k], top[k + 1], bot[k + 1], bot[k]])} fill={['#15100c', '#2a2019', '#1b1410'][k]} />)}
              {c.o > 0 && [0, 1, 2].map((k) => <path key={k} d={pd([top[k], top[k + 1], bot[k + 1], bot[k]])} fill="#ff9a1e" opacity={0.3 * c.o} />)}
              <path d={pd(top)} fill="url(#tp)" stroke="#8a7a66" strokeWidth={2.5} strokeOpacity={0.35 + 0.5 * li} />
              <g transform={`translate(0 ${-c.z})`}>
                <path d={pd(hx(q * 0.76))} fill={c.o > 0 ? 'url(#in)' : '#1b1511'} stroke="#0d0907" strokeWidth={4} />
                {c.o > 0 && <g transform={`scale(${0.7 + 0.5 * c.o})`} opacity={Math.min(1, c.o * 2)}>{IC[c.k]}</g>}
                {c.o < 1 && hx(q * 0.74).map((p, k, A) => { const n = A[(k + 1) % 6], s = 1 - c.o, m = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2], ap = [m[0] * (1 - s) * 0.98, m[1] * (1 - s) * 0.98]; const tw = c.o * 0.5, ax = ap[0] * Math.cos(tw) - ap[1] * Math.sin(tw), ay = ap[0] * Math.sin(tw) + ap[1] * Math.cos(tw); return s > 0.03 && <path key={k} d={`M${p[0]} ${p[1]}L${n[0]} ${n[1]}L${ax} ${ay}Z`} fill={['#4b4138', '#3d342c', '#322a23', '#2b241e', '#3a3129', '#473d34'][k]} stroke="#1b1511" strokeWidth={2} />; })}
                {c.o < 0.4 && <circle r={11} fill={c.p > 0.8 ? '#ffb21e' : '#6b5d4e'} opacity={1 - c.o * 2.5} />}
              </g>
            </g>
          );
        })}
        {cs.filter((c) => c.o > 0.02).map((c, i) => <circle key={i} cx={c.x} cy={c.y - c.z} r={190} fill="url(#gl)" opacity={0.3 * c.o} />)}
        <rect width={W} height={H} fill="url(#dk)" />
      </svg>
    </AbsoluteFill>
  );
};
