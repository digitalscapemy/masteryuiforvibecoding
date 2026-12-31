import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dakwat hitam putih: tiang telekomunikasi dan talian berayun dalam ribut, kilat kuning menyambar. */
const K = '#14161a', C = '#f3f1ea', Y = '#ffd21f';
const r0 = mulberry32(184);
const RAIN = Array.from({length: 170}, () => ({x: r0() * 2500, p: r0(), k: 4 + Math.floor(r0() * 4), l: 40 + r0() * 90, w: 1.5 + r0() * 3}));
const POLE: [number, number, number][] = [[1330, 960, 1], [760, 900, 0.58], [430, 868, 0.36], [240, 850, 0.23]];
const brush = (x: number, y: number, w: number, h: number, sd: number, n = 13) => { const q = mulberry32(sd), t: [number, number][] = [], b: [number, number][] = []; for (let i = 0; i <= n; i++) { const u = i / n, e = Math.sin(Math.PI * u) ** 0.5; t.push([x + w * u, y - h * e * (0.55 + q() * 0.6)]); b.push([x + w * u, y + h * e * (0.35 + q() * 0.6)]); } const f = (p: [number, number][]) => p.map((v, i) => (i ? `Q${((p[i - 1][0] + v[0]) / 2).toFixed(0)} ${(p[i - 1][1] - 6).toFixed(0)} ` : '') + `${v[0].toFixed(0)} ${v[1].toFixed(0)}`).join(''); return 'M' + f(t) + 'L' + f(b.reverse()) + 'Z'; };
const CLD = Array.from({length: 13}, (_, i) => ({x: (i * 367) % 2600, y: 40 + ((i * 83) % 300), w: 420 + r0() * 460, h: 60 + r0() * 90, sd: i + 40, o: 0.35 + r0() * 0.55}));
const bolt = (sd: number, x: number, y0: number, y1: number) => { const q = mulberry32(sd), n = 9, p = Array.from({length: n + 1}, (_, i) => [x + (q() - 0.5) * 130 * Math.sin((Math.PI * i) / n + 0.3) - i * 9, y0 + ((y1 - y0) * i) / n]); return {l: p.map((a) => a), d: 'M' + p.map(([a, b], i) => `${a - (n - i) * 1.5} ${b}`).join('L') + 'L' + p.slice().reverse().map(([a, b], i) => `${a + i * 1.7 + 3} ${b - 9}`).join('L') + 'Z'}; };
const BL = [bolt(3, 330, 120, 820), bolt(8, 1700, 90, 780)];

export const Y184StormPole: React.FC = () => {
  const t = useT();
  const fl = (c: number) => { const d = t - c; return d < 0 || d > 0.1 ? 0 : d < 0.012 ? 1 : d < 0.024 ? 0.25 : d < 0.036 ? 1 : Math.max(0, 1 - (d - 0.036) / 0.064); };
  const f1 = fl(0.22), f2 = fl(0.63), F = Math.max(f1, f2), sw = wave(t, 2) * 1.1 + wave(t, 5, 0.2) * 0.4;
  const arm = (i: number, a: number, k: number): [number, number] => { const [x, y, s] = POLE[i], r = ((sw * (0.6 + i * 0.12)) * Math.PI) / 180, lx = a * s, ly = -(720 - k * 92) * s; return [x + lx * Math.cos(r) - ly * Math.sin(r), y + lx * Math.sin(r) + ly * Math.cos(r)]; };
  const wire = (p: [number, number], q: [number, number], s: number, ph: number, w: number, k: string) => { const g = wave(t, 3, ph) * 26 * s + wave(t, 7, ph * 2) * 7 * s; return <path key={k} d={`M${p.map((v) => v.toFixed(1)).join(' ')}Q${((p[0] + q[0]) / 2 + g * 0.8).toFixed(1)} ${((p[1] + q[1]) / 2 + 95 * s + g).toFixed(1)} ${q.map((v) => v.toFixed(1)).join(' ')}`} fill="none" stroke={K} strokeWidth={w} strokeLinecap="round" />; };
  const slots = [[-150, 0], [-70, 0], [70, 0], [150, 0], [-110, 1], [110, 1]];
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5e6269" /><stop offset=".6" stopColor="#c9c8c2" /><stop offset="1" stopColor={C} /></linearGradient><radialGradient id="yg"><stop offset="0" stopColor={Y} stopOpacity=".85" /><stop offset="1" stopColor={Y} stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" /><rect width={W} height={H} fill="#fff" opacity={F * 0.6} />
        {[[f1, 330, 480], [f2, 1700, 440]].map(([o, x, y], i) => <circle key={i} cx={x} cy={y} r={620} fill="url(#yg)" opacity={o * 0.8} />)}
        {CLD.map((c, i) => { const x = ((c.x + t * 2600) % 2600) - 700; return <g key={i} transform={`translate(${x} 0)`}><path d={brush(0, c.y, c.w, c.h, c.sd)} fill={K} opacity={c.o * Math.min(1, (x + 700) / 220, (1900 - x) / 220)} />{[0, 1, 2].map((k) => <path key={k} d={brush(c.w * 0.1 + k * 40, c.y + c.h * (0.7 + k * 0.32), c.w * (0.7 - k * 0.12), 7, c.sd + k + 70, 7)} fill={K} opacity={c.o * 0.6 * Math.min(1, (x + 700) / 220, (1900 - x) / 220)} />)}</g>; })}
        {BL.map((b, i) => { const o = i ? f2 : f1; return o > 0.03 && <g key={i} opacity={o}><path d={b.d} fill={Y} stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d={b.d} fill={Y} /><path d={`M${b.l[4].join(' ')}l${i ? -90 : 110} 70l${i ? 20 : -30} 46l${i ? -80 : 90} 74`} fill="none" stroke={K} strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" /><path d={`M${b.l[4].join(' ')}l${i ? -90 : 110} 70l${i ? 20 : -30} 46l${i ? -80 : 90} 74`} fill="none" stroke={Y} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" /></g>; })}
        {/* bukit, rumah */}
        <path d="M0 830C200 790 420 800 640 832C900 866 1200 790 1500 812C1700 826 1820 800 1920 806V1080H0Z" fill="#6d7076" /><path d={brush(-40, 846, 2000, 26, 91, 40)} fill={K} />
        <g transform="translate(1640 806)"><path d="M-90 40V-40L-10 -110L74 -40V40Z" fill={C} stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d="M-112 -30L-10 -126L96 -30L78 -20L-10 -96L-94 -20Z" fill={K} /><rect x={-54} y={-26} width={40} height={40} fill={Y} stroke={K} strokeWidth={6} opacity={wave(t, 9) > 0.5 && t > 0.62 && t < 0.86 ? 0.2 : 1} /><rect x={16} y={-22} width={32} height={62} fill={K} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${52 - i * 4} ${-34 + i * 11}l18 -3`} stroke={K} strokeWidth={3} />)}</g>
        <path d="M0 900C300 860 700 930 1100 900C1500 870 1700 930 1920 890V1080H0Z" fill={K} />
        {/* wayar antara tiang (belakang ke depan) + keluar kanan */}
        {POLE.slice(0, -1).map((_, i) => slots.map(([a, k], j) => wire(arm(i, a, k), arm(i + 1, a, k), POLE[i][2] * 0.8, i * 0.13 + j * 0.05, 5.4 * POLE[i][2] + 1.4, `w${i}${j}`))).reverse()}
        {slots.map(([a, k], j) => { const p = arm(0, a, k); return wire(p, [2160, p[1] - 150 + a * 0.5], 1.5, 0.3 + j * 0.05, 7.5, `r${j}`); })}
        {/* tiang */}
        {POLE.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${sw * (0.6 + i * 0.12)})`}><path d="M-19 30L-12 -790L12 -796L20 30Z" fill={K} /><path d="M-3 20L-5 -760" stroke="#8c8f95" strokeWidth={4} strokeDasharray="60 22 18 30" /><path d="M-182 -712L180 -722L181 -700L-181 -690ZM-140 -620L138 -628L139 -608L-139 -600Z" fill={K} /><path d="M-90 -696L-6 -600M90 -700L6 -604" stroke={K} strokeWidth={9} />{slots.map(([a, k], j) => <g key={j} transform={`translate(${a} ${-(720 - k * 92)})`}><path d="M-10 10V-8Q0 -20 10 -8V10Z" fill={C} stroke={K} strokeWidth={6} /></g>)}<path d="M18 -540H66V-440H18Z" fill={K} /><path d="M28 -528H56M28 -512H56M28 -496H56" stroke={C} strokeWidth={4} /></g>).reverse()}
        {/* percikan pada tiang selepas kilat */}
        {f2 > 0.02 && <g transform={`translate(${arm(0, 150, 0).join(' ')})`} opacity={f2}>{Array.from({length: 9}, (_, i) => <path key={i} transform={`rotate(${i * 40})`} d="M16 0L58 -5L50 6L94 0" stroke={i % 2 ? Y : K} strokeWidth={8} fill="none" strokeLinejoin="round" />)}</g>}
        {Array.from({length: 60}, (_, i) => { const x = i * 33, h = 46 + (i * 29) % 60, s = 28 + wave(t, 4, -i * 0.05) * 18; return <path key={i} d={`M${x - 6} 1084Q${x} ${1040 - h * 0.5} ${x + s} ${1010 - h * 0.8}Q${x + 12} ${1040 - h * 0.4} ${x + 9} 1084Z`} fill={i % 4 ? K : '#4b4e54'} />; })}
        {RAIN.map((r, i) => { const u = (t * r.k + r.p) % 1; return <path key={i} d={`M${(r.x - u * 520).toFixed(1)} ${(u * 1300 - 130).toFixed(1)}l${-r.l * 0.4} ${r.l}`} stroke={i % 3 ? K : '#fff'} strokeWidth={r.w} strokeLinecap="round" opacity={0.42} />; })}
      </svg>
    </AbsoluteFill>
  );
};
