import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lubang benam isometrik menelan rumah di tengah blok perumahan; rumah tenggelam, tanah runtuh kemudian pulih. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const iso = (x: number, y: number, z: number) => [760 + (x - y) * 0.866, 560 + (x + y) * 0.5 - z] as const;
/** kotak isometrik: x,y tapak, z aras, w,d,h saiz; c = [atas, kiri, kanan] */
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z = 0, w, d, h, c}) => <g>
  <path d={pth([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} />
  <path d={pth([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} />
  <path d={pth([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} />
</g>;
const ED = many(7, 26, (r) => 0.86 + r() * 0.26), RK = many(5, 22, (r) => ({a: r() * TAU, p: r(), s: 6 + r() * 15, r: 0.86 + r() * 0.12, k: 2 + Math.floor(r() * 2)}));
const hole = (R: number, z: number) => ED.map((e, i) => { const a = i / 26 * TAU; return iso(Math.cos(a) * R * e, Math.sin(a) * R * e, z); });
const Hs: React.FC<{x: number; y: number; z?: number; s?: number; c: string[][]; tl?: number}> = ({x, y, z = 0, s = 1, c}) => { const w = 78 * s, h = 92 * s, rh = 66 * s, o = 12 * s; return <g><Box x={x - w} y={y - w} z={z} w={w * 2} d={w * 2} h={h} c={['#fff', c[0][0], c[0][1]]} />
  {[-0.5, 0.42].map((k) => <path key={k} d={pth([iso(x + k * w - 20 * s, y + w, z + 34 * s), iso(x + k * w + 20 * s, y + w, z + 34 * s), iso(x + k * w + 20 * s, y + w, z + 72 * s), iso(x + k * w - 20 * s, y + w, z + 72 * s)])} fill="#ffe08a" stroke="#fff" strokeWidth={4} />)}<path d={pth([iso(x + w, y + 24 * s, z), iso(x + w, y - 18 * s, z), iso(x + w, y - 18 * s, z + 66 * s), iso(x + w, y + 24 * s, z + 66 * s)])} fill="#5a3a4a" />
  <path d={pth([iso(x - w, y + w, z + h), iso(x + w, y + w, z + h), iso(x + w, y, z + h + rh), iso(x - w, y, z + h + rh)].map((p) => p))} fill="none" />
  <path d={pth([iso(x + w, y + w, z + h), iso(x + w, y - w, z + h), iso(x + w, y, z + h + rh)])} fill={c[0][1]} /><path d={pth([iso(x - w - o, y + w + o, z + h - 6), iso(x + w + o, y + w + o, z + h - 6), iso(x + w + o, y, z + h + rh), iso(x - w - o, y, z + h + rh)])} fill={c[1][0]} /><path d={pth([iso(x - w - o, y - w - o, z + h - 6), iso(x + w + o, y - w - o, z + h - 6), iso(x + w + o, y, z + h + rh), iso(x - w - o, y, z + h + rh)])} fill={c[1][1]} /></g>; };
const Tr: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => { const [a, b] = iso(x, y, 0); return <g><ellipse cx={a} cy={b} rx={26} ry={12} fill="#2f6a3a" opacity={0.4} /><rect x={a - 5} y={b - 26} width={10} height={26} fill="#8a5a3a" /><g transform={`translate(${wave(t, 1, x / 300) * 2} 0)`}><circle cx={a} cy={b - 54} r={33} fill="#3f9a5a" /><circle cx={a - 9} cy={b - 63} r={18} fill="#6fc47a" /></g></g>; };

export const W260SinkholeHouse: React.FC = () => {
  const t = useT();
  const dn = ss(0.12, 0.42, t) - ss(0.68, 0.92, t), op = ss(0.04, 0.2, t) - ss(0.88, 0.985, t), R = 200 * op, sh = (ss(0.02, 0.08, t) - ss(0.4, 0.48, t)) * wave(t, 26) * 3;
  return (
    <AbsoluteFill style={{background: '#bfe3c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#e3f4d9', '#a9d9c4')}{G('dk', '#120a0c', '#2a1614 .6', '#5a3222')}<clipPath id="hc"><path d={op > 0.01 ? pth(hole(R, 0)) + `M0 -900H1920V${0}H0Z` : 'M0 0Z'} /></clipPath><clipPath id="up"><path d={`M0 -400H1920V560H0Z${pth(hole(Math.max(1, R), 0))}`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><g transform={`translate(${sh} ${sh * 0.6})`}>
        <Box x={-520} y={-520} z={-70} w={1040} d={1040} h={70} c={['#8fcf7a', '#8a5a3a', '#6b422a']} /><path d={pth([iso(-520, 520, -22), iso(520, 520, -22), iso(520, 520, -34), iso(-520, 520, -34)])} fill="#b07a4a" />
        {[[-520, 250, 1040, 90], [250, -520, 90, 1040]].map(([x, y, w, d], i) => <path key={i} d={pth([iso(x, y, 0), iso(x + w, y, 0), iso(x + w, y + d, 0), iso(x, y + d, 0)])} fill="#5f6a78" />)}{seq(13).map((i) => <g key={i}><path d={pth([iso(-510 + i * 80, 292, 0), iso(-470 + i * 80, 292, 0), iso(-470 + i * 80, 298, 0), iso(-510 + i * 80, 298, 0)])} fill="#fff" /><path d={pth([iso(292, -510 + i * 80, 0), iso(298, -510 + i * 80, 0), iso(298, -470 + i * 80, 0), iso(292, -470 + i * 80, 0)])} fill="#fff" /></g>)}
        <Hs x={-370} y={-370} c={[['#fff0d9', '#e0c49c'], ['#4f8fc4', '#2f6a9a']]} s={0.86} /><Hs x={0} y={-390} c={[['#ffe0d0', '#e0b09c'], ['#6a5aa8', '#4a3f80']]} s={0.86} /><Tr x={-190} y={-420} t={t} /><Hs x={430} y={-390} c={[['#e6f3f5', '#b3cdd6'], ['#e0913a', '#b06a20']]} s={0.86} />
        <Hs x={-400} y={20} c={[['#eaf7e0', '#bcd6ac'], ['#c9564a', '#963a30']]} s={0.86} /><Tr x={-470} y={170} t={t} /><Tr x={180} y={-250} t={t} />
        {op > 0.01 && <g><path d={pth(hole(R + 16, 0))} fill="#6b4a2c" /><path d={pth(hole(R, 0))} fill="url(#dk)" />{[0.88, 0.76, 0.64].map((k, i) => <path key={k} d={pth(hole(R * k, -26 - i * 34))} fill={['#4a281c', '#341b16', '#1c0e0e'][i]} />)}</g>}
        <g clipPath={dn > 0.02 ? 'url(#hs)' : undefined}><g transform={`rotate(${dn * 9} 760 560)`}><Hs x={0} y={0} z={-dn * 215} s={1.06} c={[['#fff6e6', '#e6cdb0'], ['#e2503f', '#a9352a']]} /></g></g><clipPath id="hs"><path d={`M0 -900H1920V560H${iso(R, 0, 0)[0] + 60}L${hole(R, 0).filter((_, i) => i <= 14 || i > 24).map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}L0 560Z`} /></clipPath>
        {op > 0.3 && RK.map((r, i) => { const u = fr(r.p + t * r.k * 2), [x, y] = iso(Math.cos(r.a) * R * r.r, Math.sin(r.a) * R * r.r, -u * u * 130); return <path key={i} transform={`translate(${x} ${y}) rotate(${u * 200}) scale(${(1 - u) * op})`} d={`M${-r.s} 0L0 ${-r.s}L${r.s} ${r.s * 0.3}L0 ${r.s * 0.8}Z`} fill={i % 2 ? '#8a5a3a' : '#6fae5a'} />; })}
        {seq(7).map((i) => { const a = i * 0.9 + 0.3, l = 120 * op, p = seq(5).map((k) => { const q = R * 1.02 + k * l / 4, b = a + (k % 2 ? 0.05 : -0.04); return iso(Math.cos(b) * q, Math.sin(b) * q, 0); }); return op > 0.05 ? <path key={i} d={pth(p, false)} stroke="#4a2c1c" strokeWidth={6} fill="none" /> : null; })}
        <Hs x={0} y={420} c={[['#fdeee0', '#dcbfa0'], ['#3f9a8a', '#2a6f64']]} s={0.86} /><Hs x={-370} y={420} c={[['#f3e6f5', '#cdb6d6'], ['#d9a03a', '#a87420']]} s={0.86} /><Tr x={-190} y={430} t={t} /><Hs x={430} y={-60} c={[['#fff', '#cfd6dc'], ['#c9564a', '#963a30']]} s={0.86} /><Tr x={440} y={130} t={t} /><Hs x={430} y={420} c={[['#ffeccf', '#e0c090'], ['#4f8fc4', '#2f6a9a']]} s={0.86} />
        {(() => { const u = fr(t * 2), [x, y] = iso(-500 + u * 1000, 300, 0), o = ss(0, 0.06, u) * (1 - ss(0.94, 1, u)); void x; void y; return <g opacity={o}><Box x={-520 + u * 960} y={302} z={4} w={56} d={26} h={16} c={['#ffd45a', '#e0a82f', '#b8821e']} /><Box x={-508 + u * 960} y={305} z={20} w={30} d={20} h={12} c={['#ffe9a0', '#5a7a8a', '#4a6674']} /></g>; })()}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
