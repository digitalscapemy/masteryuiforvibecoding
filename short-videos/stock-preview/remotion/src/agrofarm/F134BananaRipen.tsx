import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lukisan krayon: sikat pisang di cangkuk, warna masak menyapu dari hijau ke kuning bertompok lalu hijau semula. Ruang teks kiri. */
const lerp = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const css = (c: number[], o = 1) => `rgba(${c.map((v) => Math.round(v)).join(',')},${o})`;
const sm = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const G = [96, 152, 62], Y = [250, 206, 48];
type Ban = {a: number; L: number; w: number; z: number; x: number; y: number; b: number; id: number};
const BAN: Ban[] = [
  {a: 58, L: 430, w: 52, z: 0, x: 34, y: 26, b: -1, id: 1}, {a: 118, L: 430, w: 52, z: 0, x: -34, y: 26, b: 1, id: 2}, {a: 72, L: 450, w: 54, z: 0, x: 20, y: 34, b: -1, id: 3}, {a: 104, L: 450, w: 54, z: 0, x: -20, y: 34, b: 1, id: 4},
  {a: 48, L: 470, w: 60, z: 1, x: 40, y: 50, b: -1, id: 5}, {a: 132, L: 470, w: 60, z: 1, x: -40, y: 50, b: 1, id: 6}, {a: 66, L: 500, w: 62, z: 1, x: 24, y: 62, b: -1, id: 7}, {a: 113, L: 500, w: 62, z: 1, x: -24, y: 62, b: 1, id: 8}, {a: 88, L: 510, w: 64, z: 1, x: 0, y: 68, b: -0.55, id: 9},
];
const shape = (b: Ban) => { // tulang belakang melengkung
  const N = 26, C: number[][] = [], A = (b.a / 180) * Math.PI; let x = 0, y = 0; for (let i = 0; i <= N; i++) { const u = i / N, a = A - b.b * 0.62 + b.b * 1.5 * u * u * 0.9; C.push([x, y, a]); x += (Math.cos(a) * b.L) / N; y += (Math.sin(a) * b.L) / N; }
  const w = (u: number) => b.w * (u < 0.16 ? 0.3 + (u / 0.16) ** 1.5 * 0.55 : u > 0.86 ? 0.2 + 0.72 * Math.sqrt(Math.max(0, (1 - u) / 0.14)) : 0.85 + 0.15 * Math.sin(((u - 0.16) / 0.7) * Math.PI));
  const e = (k: number) => C.map(([p, q, a], i) => [p - Math.sin(a) * w(i / N) * k, q + Math.cos(a) * w(i / N) * k]); const o = e(1), n = e(-1), s = (p: number[][]) => p.map((v) => v.map((q) => q.toFixed(1)).join(' ')).join('L');
  return {d: `M${s(o)}L${s([...n].reverse())}Z`, C, e, w, s};
};
const SH = BAN.map(shape);
const HATCH = BAN.map((b, k) => { const r = mulberry32(k + 5), S = SH[k]; return Array.from({length: 150}, () => { const i = 2 + Math.floor(r() * 21), v = (r() - 0.5) * 1.8, [x, y, a] = S.C[i], ww = S.w(i / 26), l = 16 + r() * 34; return {x: x - Math.sin(a) * ww * v, y: y + Math.cos(a) * ww * v, dx: Math.cos(a + (r() - 0.5) * 0.4) * l, dy: Math.sin(a + (r() - 0.5) * 0.4) * l, u: i / 26, v, r: r(), w: 3 + r() * 5}; }); });

export const F134BananaRipen: React.FC = () => {
  const t = useT(), sw = wave(t, 1) * 3.4, CX = 1300, r = mulberry32(2);
  /** kemasakan 0..1 di kedudukan u: masak dari hujung ke tangkai */
  const ripe = (u: number, id: number) => { const q = (((t + 0.33 - id * 0.012 - (1 - u) * 0.09) % 1) + 1) % 1; return sm(0.1, 0.38, q) * (1 - sm(0.72, 0.96, q)); };
  return (
    <AbsoluteFill style={{background: '#f4ead6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{SH.map((s, i) => <clipPath key={i} id={`c${i}`}><path d={s.d} /></clipPath>)}{BAN.map((b, i) => { const p = SH[i].C[26]; return <linearGradient key={i} id={`g${i}`} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={p[0]} y2={p[1]}>{[0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => <stop key={u} offset={u} stopColor={css(lerp(G, Y, ripe(u, b.id)))} />)}</linearGradient>; })}
          <pattern id="pp" width="240" height="240" patternUnits="userSpaceOnUse">{Array.from({length: 260}, (_, i) => <circle key={i} cx={(i * 97.3) % 240} cy={(i * 57.7) % 240} r={0.8 + ((i * 7) % 5) * 0.4} fill={i % 3 ? '#fff' : '#8a6f4a'} opacity={i % 3 ? 0.55 : 0.14} />)}</pattern></defs>
        <rect width={W} height={H} fill="#f4ead6" />
        {/* latar krayon: jalur lorek biru dan merah jambu */}
        {Array.from({length: 170}, (_, i) => { const x = 640 + r() * 1360, y = 60 + r() * 960, d = Math.hypot((x - 1310) / 640, (y - 540) / 480); return d < 1.02 ? <path key={i} d={`M${x - 90} ${y + 40}q${90} ${-50 + r() * 14} ${180} ${-84 + r() * 20}`} stroke={['#8cc7cf', '#6fb3c4', '#a9d8d4', '#f2a89a'][Math.floor(r() * 4)]} strokeWidth={12 + r() * 16} strokeLinecap="round" fill="none" opacity={0.42} /> : null; })}
        {Array.from({length: 56}, (_, i) => <path key={i} d={`M${740 + i * 20} ${1000 + r() * 22}l${26 + r() * 40} ${-r() * 12}`} stroke={i % 2 ? '#d98a5c' : '#b8683f'} strokeWidth={9 + r() * 7} strokeLinecap="round" opacity={0.5} />)}
        {/* cangkuk + tali */}
        <path d={`M${CX} -20V92`} stroke="#5a4a44" strokeWidth={10} strokeLinecap="round" /><path d={`M${CX} 84C${CX + 4} 130 ${CX + 56} 128 ${CX + 50} 168C${CX + 44} 208 ${CX - 20} 208 ${CX - 26} 168`} stroke="#5a4a44" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${CX + 3} 92C${CX + 10} 128 ${CX + 54} 132 ${CX + 48} 166`} stroke="#b7aaa0" strokeWidth={4} fill="none" strokeLinecap="round" />
        <g transform={`translate(${CX + 14} 196) rotate(${sw})`}>
          <path d="M-14 -16C-26 20 -46 40 -62 76L66 78C46 44 24 18 14 -16Z" fill="#6f7a3a" stroke="#40471f" strokeWidth={6} strokeLinejoin="round" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${-10 + i * 1.6} -8Q${-30 + i * 5} 30 ${-52 + i * 8.6} 70`} stroke={i % 2 ? '#a3ab5c' : '#4f5a28'} strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" />)}
          {BAN.map((b, i) => { const S = SH[i], dk = b.z ? 1 : 0.78; return (
            <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${wave(t, 1, 0.12 + b.a / 700) * 1.8})`}>
              <path d={S.d} fill="#3c2a1c" transform="translate(9 12)" opacity={0.22} /><path d={S.d} fill={`url(#g${i})`} />
              <g clipPath={`url(#c${i})`}>
                {HATCH[i].map((h, k) => { const p = ripe(h.u, b.id), base = lerp(G, Y, p), c = h.v * b.b > 0.25 ? lerp(base, [150, 92, 24], 0.42) : h.r > 0.6 ? lerp(base, [255, 250, 200], 0.55) : lerp(base, [60, 110, 40], 0.26 * (1 - p) + 0.05); return <path key={k} d={`M${h.x} ${h.y}l${h.dx} ${h.dy}`} stroke={css(c)} strokeWidth={h.w} strokeLinecap="round" opacity={0.55} />; })}
                {HATCH[i].slice(0, 22).map((h, k) => { const p = sm(0.55, 1, ripe(h.u, b.id)); return <ellipse key={k} cx={h.x} cy={h.y} rx={(3 + h.r * 8) * p} ry={(2 + h.r * 4) * p} transform={`rotate(${b.a} ${h.x} ${h.y})`} fill="#7a4a1e" opacity={0.62} />; })}
                {!b.z && <path d={S.d} fill="#3c2a1c" opacity={1 - dk} />}
              </g>
              <path d={`M${S.s(S.e(0.24 * b.b))}`} stroke={css(lerp([64, 108, 40], [178, 120, 24], ripe(0.5, b.id)))} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />
              <path d={S.d} fill="none" stroke="#4a3520" strokeWidth={6.5} strokeLinejoin="round" opacity={0.9} /><path d={S.d} fill="none" stroke="#4a3520" strokeWidth={2.6} strokeDasharray="60 14 30 9" transform="translate(3 -3)" opacity={0.45} />
              <circle cx={S.C[26][0]} cy={S.C[26][1]} r={11} fill="#4a3520" />
            </g>); })}
          <path d="M-58 68C-30 92 34 92 62 70C52 104 -46 104 -58 68Z" fill="#59642e" stroke="#40471f" strokeWidth={5} />
        </g>
        <rect width={W} height={H} fill="url(#pp)" />
        {Array.from({length: 3}, (_, i) => { const a = TAU * (t + i / 3), x = CX + Math.cos(a) * 420, y = 470 + Math.sin(a * 2) * 130; return <g key={i} transform={`translate(${x} ${y}) rotate(${-Math.sin(a) * 40})`}><path d={`M0 0C-10 ${-20 * Math.abs(wave(t, 25, i / 3)) - 6} -22 -18 -16 -4ZM0 0C10 ${-20 * Math.abs(wave(t, 25, i / 3)) - 6} 22 -18 16 -4Z`} fill="#fff" stroke="#4a3520" strokeWidth={3} /><ellipse rx={12} ry={8} fill="#f2b33a" stroke="#4a3520" strokeWidth={3.4} /><path d="M-3 -7V7M4 -7V7" stroke="#4a3520" strokeWidth={3.4} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
