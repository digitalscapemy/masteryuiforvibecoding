import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Blok bandar isometrik putih: bangunan tenggelam beralun meninggalkan lot kosong bertanda, kemudian timbul semula. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const iso = (x: number, y: number, z: number) => [960 + (x - y) * 0.866, 500 + (x + y) * 0.5 - z] as const;
/** kotak isometrik: x,y tapak, z aras, w,d,h saiz; c = [atas, kiri, kanan] */
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z = 0, w, d, h, c}) => <g>
  <path d={pth([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} />
  <path d={pth([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} />
  <path d={pth([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} />
</g>;
const GP = 132, N = 9, S = 100;
const LT = many(12, N * N, (r, i) => ({i: i % N, j: Math.floor(i / N), h: 60 + Math.pow(r(), 1.7) * 250, k: Math.floor(r() * 4), p: r(), a: r() > 0.82, t: r()}));
const PA = [['#ffffff', '#d9d0f0', '#b3a6dc'], ['#f3eeff', '#cabfe8', '#a294d0'], ['#e6dcff', '#b8a8e6', '#8f7cc9'], ['#ffffff', '#e0daf3', '#beb3e2']], AC = ['#d9ff5a', '#a9d92e', '#83b01c'];

export const W280VacantLots: React.FC = () => {
  const t = useT();
  const dn = (b: typeof LT[number]) => { const d = (b.i + b.j) / (2 * N - 2); return ss(0.2, 0.92, wave(t, 1, -d * 0.55 + b.p * 0.09 + 0.05) * 0.5 + 0.5) * (b.p > 0.16 ? 1 : 0.25); };
  return (
    <AbsoluteFill style={{background: '#6d55b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#8a72d6', '#5a43a5 .6', '#3f2d80')}{G('gl', '#fff 0 .25', '#fff 1 0')}{G('vg', '#1f1450 .55 0', '#1f1450 1 .55')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={960} cy={420} rx={1000} ry={600} fill="url(#gl)" />
        <path d={pth([iso(-GP * 4.62, -GP * 4.62, 0), iso(GP * 4.62, -GP * 4.62, 0), iso(GP * 4.62, GP * 4.62, 0), iso(-GP * 4.62, GP * 4.62, 0)])} fill="#4a3796" /><path d={pth([iso(-GP * 4.62, GP * 4.62, 0), iso(GP * 4.62, GP * 4.62, 0), iso(GP * 4.62, GP * 4.62, -26), iso(-GP * 4.62, GP * 4.62, -26)])} fill="#33246e" /><path d={pth([iso(GP * 4.62, -GP * 4.62, 0), iso(GP * 4.62, GP * 4.62, 0), iso(GP * 4.62, GP * 4.62, -26), iso(GP * 4.62, -GP * 4.62, -26)])} fill="#2a1c60" />
        {seq(N - 1).map((i) => { const a = (i - 3.5) * GP; return <g key={i}><path d={pth([iso(a, -GP * 4.6, 0), iso(a, GP * 4.6, 0)], false)} stroke="#cfc4f0" strokeWidth={2.6} strokeDasharray="13 13" strokeDashoffset={-fr(t * 6) * 26 * (i % 2 ? 1 : -1)} opacity={0.5} /><path d={pth([iso(-GP * 4.6, a, 0), iso(GP * 4.6, a, 0)], false)} stroke="#cfc4f0" strokeWidth={2.6} strokeDasharray="13 13" strokeDashoffset={-fr(t * 6) * 26 * (i % 2 ? -1 : 1)} opacity={0.5} /></g>; })}
        {[...LT].sort((a, b) => a.i + a.j - b.i - b.j).map((b) => { const x = (b.i - 4) * GP - S / 2, y = (b.j - 4) * GP - S / 2, d = dn(b), h = b.h * (1 - d), c = b.a ? AC : PA[b.k], v = ss(0.72, 0.98, d), fl = Math.floor(h / 26); return <g key={`${b.i}-${b.j}`}>
          <path d={pth([iso(x, y, 0), iso(x + S, y, 0), iso(x + S, y + S, 0), iso(x, y + S, 0)])} fill={mix('#6d55b8', '#36257a', v)} />{v > 0.02 && <g opacity={v}><path d={pth([iso(x + 9, y + 9, 0), iso(x + S - 9, y + 9, 0), iso(x + S - 9, y + S - 9, 0), iso(x + 9, y + S - 9, 0)])} fill="none" stroke="#d9ff5a" strokeWidth={4} strokeDasharray="13 9" /><path d={pth([iso(x + 32, y + 32, 0), iso(x + S - 32, y + S - 32, 0)], false) + pth([iso(x + S - 32, y + 32, 0), iso(x + 32, y + S - 32, 0)], false)} stroke="#d9ff5a" strokeWidth={5} strokeLinecap="round" /></g>}
          {h > 3 && <g><Box x={x} y={y} w={S} d={S} h={h} c={c} />{seq(fl).map((q) => <g key={q}><path d={pth([iso(x + 13, y + S, 14 + q * 26), iso(x + S - 13, y + S, 14 + q * 26)], false)} stroke={b.a ? '#6b9414' : '#8f7cc9'} strokeWidth={6} strokeDasharray="13 8" opacity={0.65} /><path d={pth([iso(x + S, y + 13, 14 + q * 26), iso(x + S, y + S - 13, 14 + q * 26)], false)} stroke={b.a ? '#4f7010' : '#6d58b0'} strokeWidth={6} strokeDasharray="13 8" opacity={0.7} /></g>)}{b.t > 0.55 ? <Box x={x + 22} y={y + 22} z={h} w={42} d={42} h={14} c={c} /> : <path d={pth([iso(x + 12, y + 12, h), iso(x + S - 12, y + 12, h), iso(x + S - 12, y + S - 12, h), iso(x + 12, y + S - 12, h)])} fill="none" stroke={c[1]} strokeWidth={4} />}</g>}
        </g>; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
