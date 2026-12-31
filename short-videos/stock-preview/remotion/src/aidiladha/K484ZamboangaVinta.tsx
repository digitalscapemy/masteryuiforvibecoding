import React, {useMemo} from 'react';
import {f1, H, lit, mod, mulberry32, Svg, times, useT, W, wave} from './K401CounterchangeCamels';

/** Kolaj potongan kertas: vinta bercadik dengan layar jalur terang meluncur di laut cetek; pantulan warna potongan mendatar. */
const SAIL = [['#e8412f', '#ffd21f', '#1f8f5a', '#2457a8', '#ffffff', '#f27a1f'], ['#7a3fa0', '#ffd21f', '#e8412f', '#ffffff', '#17a0a8', '#f27a1f'], ['#1f8f5a', '#ffffff', '#f27a1f', '#e8412f', '#ffd21f', '#2457a8'], ['#2457a8', '#17c0b8', '#ffd21f', '#f2559a', '#ffffff', '#e8412f']];
const tear = (r: () => number, p: [number, number][], j: number) => { let d = ''; p.forEach((a, i) => { const b = p[(i + 1) % p.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 34)); for (let k = 0; k < n; k++) { const u = k / n; d += `${d ? 'L' : 'M'}${f1(a[0] + (b[0] - a[0]) * u + (k ? (r() - 0.5) * j : 0))} ${f1(a[1] + (b[1] - a[1]) * u + (k ? (r() - 0.5) * j : 0))}`; } }); return d + 'Z'; };
const Vinta: React.FC<{k: number; t: number; ph: number}> = ({k, t, ph}) => {
  const c = SAIL[k % 4], b = 12 * wave(t, 1, ph), n = 6;
  // layar segi empat condong: kiri bawah (-30,-60) kanan atas
  const P = (u: number, v: number): [number, number] => [-128 + u * 262 + v * 34 + Math.sin(u * Math.PI) * b * v, -70 - v * 320 - u * 70 + Math.sin(v * Math.PI) * 16 * (1 - u) + Math.sin(u * Math.PI) * -b * 0.6];
  return (
    <g>
      <path d="M-196 22L-250 60H240L196 22" fill="none" stroke="#3a2a2a" strokeWidth={8} /><rect x={-262} y={52} width={516} height={13} rx={6} fill="#e2b45a" /><path d="M-216 -4C-120 40 120 40 232 -26L206 8C150 54 -140 54 -190 20Z" fill="#8a4a2a" /><path d="M-216 -4C-120 40 120 40 232 -26" stroke="#ffd21f" strokeWidth={9} fill="none" />{times(7, (i) => <path key={i} d={`M${-130 + i * 40} 30l13 -13l13 13l-13 13z`} fill={['#e8412f', '#ffffff', '#17a0a8'][i % 3]} />)}
      <path d="M-12 14L20 -412" stroke="#3a2a2a" strokeWidth={11} strokeLinecap="round" />
      <path d={`M${[P(0, 0), P(0.5, 0), P(1, 0), P(1, 0.5), P(1, 1), P(0.5, 1), P(0, 1), P(0, 0.5)].map((p) => p.map(f1).join(' ')).join('L')}Z`} fill="#2a2a3a" opacity={0.2} transform="translate(14 14)" />
      {times(n, (i) => { const u0 = i / n, u1 = (i + 1) / n + 0.004; return <path key={i} d={'M' + [...times(6, (m) => P(u0, m / 5)), ...times(6, (m) => P(u1, 1 - m / 5))].map((p) => p.map(f1).join(' ')).join('L') + 'Z'} fill={c[i]} />; })}
      <path d={`M${P(-0.04, 1).map(f1).join(' ')}L${P(1.04, 1).map(f1).join(' ')}M${P(-0.04, 0).map(f1).join(' ')}L${P(1.04, 0).map(f1).join(' ')}`} stroke="#3a2a2a" strokeWidth={10} strokeLinecap="round" /><path d={`M${P(1, 0).map(f1).join(' ')}L190 6`} stroke="#3a2a2a" strokeWidth={4} />
      <path d={`M20 -412Q50 ${f1(-424 + 8 * wave(t, 3, ph))} 84 ${f1(-406 + 8 * wave(t, 3, ph + 0.2))}L22 -384Z`} fill={c[0]} />
    </g>
  );
};
export const K484ZamboangaVinta: React.FC = () => {
  const t = useT();
  const G = useMemo(() => { const r = mulberry32(42); return {
    sky: times(6, (i) => ({d: tear(r, [[-30, i * 84 - 30], [W + 30, i * 84 - 30 + (r() - 0.5) * 40], [W + 30, i * 84 + 90], [-30, i * 84 + 90 + (r() - 0.5) * 30]], 16), c: ['#8fd0ec', '#a6dcef', '#bfe7f0', '#d6f0ee', '#ecf5e2', '#fdf3cf'][i]})),
    sea: times(8, (i) => ({d: tear(r, [[-120, 500 + i * 74], [W + 120, 496 + i * 74 + (r() - 0.5) * 20], [W + 120, 700 + i * 74], [-120, 700 + i * 74]], 20), c: ['#2f9fb8', '#37acc0', '#45bcc8', '#57cad0', '#74d8d6', '#97e4da', '#c2efde', '#f2e6bd'][i]})),
    isl: [tear(r, [[-40, 510], [-40, 400], [120, 350], [300, 380], [420, 440], [560, 510]], 14), tear(r, [[1380, 510], [1520, 430], [1660, 380], [1960, 400], [1960, 510]], 14)],
    cl: times(4, () => tear(r, [[-150, 30], [-110, -20], [-40, -46], [40, -36], [110, -14], [160, 30]], 20)), pal: times(9, (i) => ({x: i < 5 ? 40 + i * 88 : 1560 + (i - 5) * 96, h: 90 + r() * 60})),
  }; }, []);
  const V = [{y: 596, s: 0.5, k: 2, p: 0.1, d: 1}, {y: 616, s: 0.56, k: 3, p: 0.6, d: 1}, {y: 730, s: 0.92, k: 1, p: 0.34, d: 1}, {y: 760, s: 0.98, k: 0, p: 0.86, d: 1}];
  return (
    <Svg bg="#bfe7f0">
      {G.sky.map((q, i) => <g key={i}><path d={q.d} fill="#2f5a6b" opacity={0.14} transform="translate(0 6)" /><path d={q.d} fill={q.c} /></g>)}
      <g transform={`translate(1500 200) rotate(${f1(t * 30)})`}>{times(12, (i) => <path key={i} transform={`rotate(${i * 30})`} d="M-20 -104L0 -168L20 -104Z" fill="#ffd21f" />)}</g><circle cx={1505} cy={207} r={92} fill="#7a5a1a" opacity={0.2} /><circle cx={1500} cy={200} r={92} fill="#f79a2a" />
      {G.cl.map((d, i) => { const x = mod(i * 620 + t * 2480, 2480) - 290; return <g key={i} transform={`translate(${f1(x)} ${130 + (i % 2) * 110})`}><path d={d} fill="#2f5a6b" opacity={0.18} transform="translate(6 9)" /><path d={d} fill="#ffffff" /></g>; })}
      {G.isl.map((d, i) => <g key={i}><path d={d} fill="#1f4a4a" opacity={0.2} transform="translate(6 -5)" /><path d={d} fill={i ? '#3f9a6a' : '#2f8a5f'} /></g>)}
      {G.pal.map((p, i) => <g key={i} transform={`translate(${f1(p.x)} 500)`}><path d={`M-5 0L2 ${-p.h}L9 ${-p.h}L7 0Z`} fill="#7a4a2a" />{times(6, (k) => <path key={k} transform={`translate(5 ${f1(-p.h)}) rotate(${f1(-170 + k * 32 + 5 * wave(t, 1, i * 0.13 + k * 0.05))})`} d="M0 -5L34 -14L62 4L34 5L0 6Z" fill={k % 2 ? '#1f7a4a' : '#5fb84a'} />)}</g>)}
      {G.sea.slice(0, 3).map((q, i) => <g key={i} transform={`translate(${f1(24 * wave(t, 1, i * 0.2))} 0)`}><path d={q.d} fill="#0f4a5a" opacity={0.2} transform="translate(0 -7)" /><path d={q.d} fill={q.c} /></g>)}
      {V.map((v, i) => { const x = mod(v.p + t) * 2560 - 320, back = i < 2; return (
        <g key={i}>
          {i === 2 && G.sea.slice(3, 5).map((q, m) => <g key={m} transform={`translate(${f1(30 * wave(t, 1, 0.5 + m * 0.2))} 0)`}><path d={q.d} fill="#0f4a5a" opacity={0.18} transform="translate(0 -7)" /><path d={q.d} fill={q.c} /></g>)}
          {/* pantulan jalur warna */}
          {times(6, (m) => <g key={m} transform={`translate(${f1(x + 12 * wave(t, 3, m * 0.17 + i * 0.2))} ${f1(v.y + (78 + m * 25) * v.s)})`} opacity={0.6 - m * 0.08}>{times(6, (c) => <rect key={c} x={f1((-128 + c * 44 + m * 3) * v.s)} width={f1(42 * v.s)} height={f1(12 * v.s)} fill={SAIL[v.k][c]} />)}</g>)}
          <g transform={`translate(${f1(x)} ${f1(v.y + 7 * wave(t, 2, i * 0.27))}) rotate(${f1(1.8 * wave(t, 2, i * 0.27 + 0.2))}) scale(${v.s})`}><Vinta k={v.k} t={t} ph={i * 0.23} /></g>
          <path d={`M${f1(x - 250 * v.s)} ${f1(v.y + 66 * v.s)}l${f1(-90 * v.s)} ${f1(-8 * v.s)}l${f1(-130 * v.s)} ${f1(14 * v.s)}l${f1(220 * v.s)} ${f1(6 * v.s)}z`} fill="#ffffff" opacity={back ? 0.7 : 0.9} />
        </g>); })}
      {G.sea.slice(5).map((q, i) => <g key={i} transform={`translate(${f1((34 + i * 6) * wave(t, 1, i * 0.23 + 0.1))} ${f1(10 * wave(t, 1, i * 0.23 + 0.35))})`}><path d={q.d} fill="#0f4a5a" opacity={0.17} transform="translate(0 -8)" /><path d={q.d} fill={q.c} /></g>)}
      {[[260, 1010, '#f2559a'], [700, 1046, '#f27a1f'], [1240, 1020, '#7a3fa0'], [1680, 1050, '#e8412f']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${f1((y as number) + 3 * wave(t, 1, i * 0.2))}) rotate(${i * 20})`}>{times(5, (k) => <path key={k} transform={`rotate(${k * 72})`} d="M-9 0L0 -38L9 0Z" fill={k % 2 ? lit(c as string, 0.2) : (c as string)} />)}<circle r={9} fill="#ffe9a8" /></g>)}
    </Svg>
  );
};
