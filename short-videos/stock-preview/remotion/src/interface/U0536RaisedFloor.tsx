// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Unjuran isometrik: x ke kanan-bawah, y ke kiri-bawah, z ke atas. m = matriks satah (x: muka kiri, y: muka kanan, t: atas). */
const mkIso = (ox: number, oy: number, s = 1) => {
  const a = 0.866 * s, b = 0.5 * s, p = (x: number, y: number, z = 0) => [ox + (x - y) * a, oy + (x + y) * b - z * s];
  const m = (k: string, x: number, y: number, z = 0) => `matrix(${(k === 'y' ? [a, -b, 0, s] : k === 'x' ? [a, b, 0, s] : [a, b, -a, b]).join()},${p(x, y, z).join()})`;
  const Box: any = ({x = 0, y = 0, z = 0, w, d, h, c, t, l, r, st, sw = 1.5, o}: any) => <g opacity={o} stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round">
    <path d={pts([p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={l ?? sh(c, -0.16)} />
    <path d={pts([p(x + w, y + d, z), p(x + w, y, z), p(x + w, y, z + h), p(x + w, y + d, z + h)])} fill={r ?? sh(c, -0.36)} />
    <path d={pts([p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={t ?? sh(c, 0.12)} /></g>;
  return {p, m, Box};
};

/** jubin lantai terangkat mendedahkan dulang kabel | jubin naik, denyut dalam kabel | bilik pelayan | keratan isometrik | isometrik | kelabu, sian | atas */
export const U0536RaisedFloor: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const I = mkIso(1110, 330, 0.86), {p, m, Box} = I, S = 120, N = 6, lift = hump(t, 0.1, 0.3, 0.7, 0.9), op = [[2, 3], [3, 3], [3, 4]], iO = (i, j) => op.findIndex((o) => o[0] === i && o[1] === j);
  const L = N * S, cb = [['#ff9a3d', 0.15], ['#2fd0e8', 0.3], ['#2fd0e8', 0.42], ['#8f7bff', 0.56], ['#3fe09a', 0.7], ['#2fd0e8', 0.84]];
  return (
    <AbsoluteFill style={{background: '#e6ecf0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.56" cy="0.45" r="0.8" c="#ffffff,#e6ecf0,#c3cfd8" /></defs><rect width={W} height={H} fill="url(#bg)" />
        <path d={pts([p(0, 0, -130), p(L, 0, -130), p(L, L, -130), p(0, L, -130)])} fill="#46535f" />
        <path d={pts([p(0, L, -130), p(L, L, -130), p(L, L, 0), p(0, L, 0)])} fill="#2b3640" /><path d={pts([p(L, 0, -130), p(L, L, -130), p(L, L, 0), p(L, 0, 0)])} fill="#1f2830" />
        {cb.map(([c, u], i) => <g key={i}><path d={pts([p(L, u * L, -66), p(0, u * L, -66)], false)} stroke={sh(c, -0.5)} strokeWidth={20} /><path d={pts([p(L, u * L, -64), p(0, u * L, -64)], false)} stroke={c} strokeWidth={12} /><path d={pts([p(L, u * L, -64), p(0, u * L, -64)], false)} stroke="#fff" strokeWidth={8} strokeDasharray="36 174" strokeDashoffset={(i % 2 ? 1 : -1) * 210 * 3 * t} /></g>)}
        <g transform={m('x', 0, L, 0)}>{cb.slice(0, 5).map(([c], i) => <g key={i}><rect x={0} y={58 + i * 12 - 8} width={L} height={9} fill={c} /><path d={`M0 ${58 + i * 12 - 3.5}H${L}`} stroke="#fff" strokeWidth={5} strokeDasharray="30 150" strokeDashoffset={(i % 2 ? 1 : -1) * 180 * 3 * t} opacity={0.9} /></g>)}{A(N + 1, (i) => <rect key={i} x={i * S - 6} y={0} width={12} height={130} fill="#8d9ba8" />)}<rect y={122} width={L} height={8} fill="#1b232b" /></g><g transform={m('y', L, L, 0)}>{A(N + 1, (i) => <rect key={i} x={i * S - 6} y={0} width={12} height={130} fill="#6f7d8a" />)}{cb.map(([c, u], i) => <circle key={i} cx={L - u * L} cy={68} r={12} fill={c} />)}<rect y={122} width={L} height={8} fill="#161d24" /></g>
        {A(N * N, (q) => { const i = q % N, j = Math.floor(q / N), o = iO(i, j); return o >= 0 ? <g key={q}>{[[0, 0, S, 0], [0, 0, 0, S]].map(([a, b, c, d], k) => <path key={k} d={pts([p(i * S + a, j * S + b, -3), p(i * S + c, j * S + d, -3)], false)} stroke="#8d9ba8" strokeWidth={7} />)}<path d={pts([p(i * S, j * S), p(i * S + S, j * S), p(i * S + S, j * S + S), p(i * S, j * S + S)])} fill="#2fd0e8" opacity={0.12} /></g> : <g key={q}><path d={pts([p(i * S + 2, j * S + 2), p(i * S + S - 2, j * S + 2), p(i * S + S - 2, j * S + S - 2), p(i * S + 2, j * S + S - 2)])} fill={(i + j) % 2 ? '#dfe6ec' : '#edf2f5'} stroke="#b3c0cb" strokeWidth={3} />{(i * 5 + j * 3) % 7 === 0 && A(16, (k) => { const [x, y] = p(i * S + 24 + (k % 4) * 24, j * S + 24 + Math.floor(k / 4) * 24); return <ellipse key={k} cx={x} cy={y} rx={6} ry={3.5} fill="#8d9ba8" />; })}</g>; })}
        {[[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]].map(([i], k) => <g key={k}><Box x={i * S + 40} y={8} w={104} d={100} h={250} c="#39454f" /><g transform={m('x', i * S + 40, 108, 250)}>{A(8, (r) => <g key={r}><rect x={8} y={10 + r * 29} width={88} height={22} rx={3} fill="#222b33" />{[0, 1, 2].map((d) => <circle key={d} cx={66 + d * 11} cy={21 + r * 29} r={3.5} fill={['#3fe09a', '#2fd0e8', '#ffb454'][d]} opacity={wave(t, 3 + ((r + d + k) % 4), r * 0.3 + d * 0.2) > -0.2 ? 1 : 0.2} />)}</g>)}</g></g>)}
        {op.map(([i, j], k) => { const z = lift * (300 + k * 50), c = 8 * lift * wave(t, 1, k / 3); return <g key={k}><path d={pts([p(i * S, j * S), p(i * S + S, j * S), p(i * S + S, j * S + S), p(i * S, j * S + S)])} fill="#2b3640" opacity={0.18 * lift} /><Box x={i * S + 2} y={j * S + 2} z={z + c - 10} w={S - 4} d={S - 4} h={12} c="#cfd9e1" t={(i + j) % 2 ? '#e7edf2' : '#f5f8fa'} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
