// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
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

/** menara papan litar kecil bertindan | lampu beralun, kipas kecil berputar | meja | tiga suku | wireframe warna | hijau, ungu | kanan */
export const U0541BoardTower: React.FC = () => {
  const t = useT();
  const I = mkIso(1180, 760, 1.15), {p, m, Box} = I, N = 7, w = 250, d = 170, gp = 84, bt = 5 * wave(t, 1);
  const C = ['#4dffb0', '#9f7bff'];
  return (
    <AbsoluteFill style={{background: '#120b26'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.6" cy="0.5" r="0.75" c="#33206b,#1b1040,#0e081f" /></defs><rect width={W} height={H} fill="url(#bg)" />{A(15, (i) => <path key={i} d={pts([p(-500 + i * 90, -420, -40), p(-500 + i * 90, 700, -40)], false) + pts([p(-500, -420 + i * 80, -40), p(760, -420 + i * 80, -40)], false)} stroke="#9f7bff" strokeWidth={2} opacity={0.16} />)}
        <ellipse cx={p(w / 2, d / 2, -40)[0]} cy={p(w / 2, d / 2, -40)[1]} rx={330} ry={170} fill="#4dffb0" opacity={0.06 + 0.03 * wave(t, 2)} />
        {A(N, (i) => { const z = i * gp + bt, c = C[i % 2], g = pulse(fr(t * 2 - i / N), 0.5, 0.16), P2 = (x, y, h = 0) => p(x, y, z + h); const ln = (a, sw = 3, o = 1) => <path d={pts(a)} fill="none" stroke={c} strokeWidth={sw} opacity={o} strokeLinejoin="round" />; return <g key={i}>
          {i > 0 && [[10, 10], [w - 10, 10], [10, d - 10], [w - 10, d - 10]].map(([x, y], k) => <path key={k} d={pts([p(x, y, z - gp + 6), P2(x, y)], false)} stroke="#ffd25c" strokeWidth={7} opacity={0.9} />)}
          <path d={pts([P2(0, 0), P2(w, 0), P2(w, d), P2(0, d)])} fill={col('#1b1040', c, 0.1 + 0.16 * g)} fillOpacity={0.94} stroke={c} strokeWidth={5} strokeLinejoin="round" /><path d={pts([P2(0, d), P2(w, d), P2(w, 0), P2(w, 0, -7), P2(w, d, -7), P2(0, d, -7)])} fill="#1b1040" stroke={c} strokeWidth={3} strokeLinejoin="round" />
          <Box x={70} y={50} z={z} w={54} d={54} h={9} t="#2a1a58" l="#2a1a58" r="#2a1a58" st={c} sw={3} /><Box x={150} y={40} z={z} w={34} d={24} h={6} t="#2a1a58" l="#2a1a58" r="#2a1a58" st={c} sw={2.5} /><Box x={196} y={88} z={z} w={54} d={34} h={28} t="#2a1a58" l="#2a1a58" r="#2a1a58" st={c} sw={3} /><Box x={196} y={130} z={z} w={54} d={34} h={28} t="#2a1a58" l="#2a1a58" r="#2a1a58" st={c} sw={3} />{A(12, (k) => { const [x, y] = P2(30 + k * 12, 16); return <circle key={k} cx={x} cy={y} r={3} fill={c} />; })}{[0, 1, 2].map((k) => <path key={k} d={pts([P2(20, 70 + k * 22), P2(50, 70 + k * 22), P2(66, 60 + k * 16)], false)} stroke={c} strokeWidth={2.5} fill="none" opacity={0.7} />)}
          <g transform={m('y', w, d, z)}>{[0, 1].map((k) => <rect key={k} x={10 + k * 42} y={-22} width={22} height={16} fill="#120b26" stroke={c} strokeWidth={2.5} />)}</g>{[0, 1, 2].map((k) => { const [x, y] = P2(20 + k * 22, d - 14, 2); return <g key={k}><circle cx={x} cy={y} r={15} fill={['#4dffb0', '#ffd25c', '#ff6fb0'][k]} opacity={0.3 * g} /><circle cx={x} cy={y} r={6} fill={['#4dffb0', '#ffd25c', '#ff6fb0'][k]} opacity={0.25 + 0.75 * g} /></g>; })}
          {i === N - 1 && (() => { const [x, y] = P2(97, 77, 16); return <g transform={`translate(${x} ${y}) scale(1 .577)`}><circle r={44} fill="#120b26" stroke={c} strokeWidth={5} /><g transform={`rotate(${360 * t * 6})`}>{A(7, (k) => <path key={k} d="M0 0Q26 -8 30 -34Q6 -38 0 0Z" fill={c} opacity={0.8} transform={`rotate(${k * 51.43})`} />)}</g><circle r={10} fill="#ffd25c" /></g>; })()}</g>; })}
        <path d={`M${p(w, d / 2, 10 + bt).join(' ')}C${1560} ${740 + bt} 1560 ${960} 1960 940`} stroke="#9f7bff" strokeWidth={12} fill="none" /><path d={`M${p(w, d / 2, 10 + bt).join(' ')}C${1560} ${740 + bt} 1560 ${960} 1960 940`} stroke="#fff" strokeWidth={5} fill="none" strokeDasharray="20 60" strokeDashoffset={-80 * 8 * t} strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
