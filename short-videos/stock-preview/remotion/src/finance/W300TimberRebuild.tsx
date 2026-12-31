import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Fajar di bukit: rangka kayu rumah baru didirikan sebatang demi sebatang, dinding dan bumbung dipasang dengan harapan. */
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
const iso = (x: number, y: number, z: number) => [1220 + (x - y) * 0.86, 770 + (x + y) * 0.4 - z] as const;
/** kotak isometrik: x,y tapak, z aras, w,d,h saiz; c = [atas, kiri, kanan] */
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z = 0, w, d, h, c}) => <g>
  <path d={pth([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} />
  <path d={pth([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} />
  <path d={pth([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} />
</g>;
type V = [number, number, number];

const A = 230, B = 170, Hh = 210, RH = 160;
type BM = {a: V; b: V; w: number; o: number; y: number};
const BMS: BM[] = (() => { const o: BM[] = [], add = (a: V, b: V, w: number, k: number) => o.push({a, b, w, o: k, y: a[0] + a[1] + b[0] + b[1]}); const xs = seq(6).map((i) => -A + i * A * 0.4), ys = seq(5).map((i) => -B + i * B * 0.5);
  xs.forEach((x, i) => { add([x, -B, 0], [x, -B, Hh], 13, 0.02 + i * 0.03); add([x, B, 0], [x, B, Hh], 14, 0.1 + i * 0.03); }); ys.slice(1, 4).forEach((y, i) => { add([-A, y, 0], [-A, y, Hh], 13, 0.06 + i * 0.03); add([A, y, 0], [A, y, Hh], 14, 0.14 + i * 0.03); });
  add([-A, -B, Hh], [A, -B, Hh], 15, 0.3); add([-A, -B, Hh], [-A, B, Hh], 15, 0.32); add([-A, B, Hh], [A, B, Hh], 16, 0.35); add([A, -B, Hh], [A, B, Hh], 16, 0.37); add([-A, B, 100], [A, B, 100], 10, 0.4); add([A, -B, 100], [A, B, 100], 10, 0.42);
  xs.forEach((x, i) => { add([x, -B - 24, Hh - 14], [x, 0, Hh + RH], 12, 0.46 + i * 0.03); add([x, B + 24, Hh - 14], [x, 0, Hh + RH], 13, 0.5 + i * 0.03); }); add([-A - 14, 0, Hh + RH], [A + 14, 0, Hh + RH], 16, 0.68); return o.sort((p, q) => p.y - q.y || p.a[2] - q.a[2]); })();
const GR = many(5, 170, (r) => ({x: r() * W, y: 830 + Math.pow(r(), 0.8) * 260, h: 14 + r() * 40, p: r(), c: ['#5f8f5a', '#7fae66', '#3f6f52', '#c9c06a'][Math.floor(r() * 4)]}));
const BD = many(8, 6, (r) => ({p: r() * 0.2, y: 180 + r() * 130, s: 0.6 + r() * 0.5, q: r()}));

export const W300TimberRebuild: React.FC = () => {
  const t = useT();
  const T = fr(t + 0.45), bd = Math.min(1, T / 0.5), un = ss(0.84, 0.99, T), pr = (o: number) => ss(o * 1.12, o * 1.12 + 0.1, bd) * (1 - ss((1 - o) * 0.72, (1 - o) * 0.72 + 0.28, un)), wl = ss(0.5, 0.62, T) - ss(0.8, 0.87, T), rf = ss(0.57, 0.7, T) - ss(0.79, 0.86, T), sun = 640 - 40 * Math.sin(Math.PI * T);
  const pl = (p: V[]) => pth(p.map((q) => iso(...q)));
  return (
    <AbsoluteFill style={{background: '#8fb8dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#5f8fc8', '#a9c4e0 .35', '#ffd2b0 .72', '#ffb98a')}{G('sn', '#fff8dc', '#ffe0a0 .22 .9', '#ffc480 .5 .3', '#ffc480 1 0')}{L('gr', 1, '#8fbf72', '#3f7050')}{L('m1', 1, '#8f8fc0', '#e8b8b0')}{G('sd', '#23402e 0 .45', '#23402e 1 0')}{G('gl', '#ffd97a 0 .9', '#ffd97a 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={560} cy={sun} r={560} fill="url(#sn)" /><g transform={`translate(560 ${sun})`}>{seq(14).map((i) => <path key={i} transform={`rotate(${-180 + i * 13.8 + wave(t, 1, i * 0.13) * 2})`} d="M90 -5L980 -34V34L90 5Z" fill="#fff0c0" opacity={0.1 + 0.06 * wave(t, 1, i * 0.23)} />)}</g>
        {[[240, 170, 1], [900, 120, 0.8], [1660, 220, 1.05]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 40} ${y}) scale(${s})`} d="M-190 30Q-210 -8 -140 -8Q-120 -58 -40 -42Q0 -78 60 -38Q130 -48 140 -4Q200 -4 186 30Z" fill="#fff" opacity={0.7} />)}
        <path d="M0 700L240 560L430 650L700 500L960 660L1240 540L1500 650L1740 560L1920 640V900H0Z" fill="url(#m1)" opacity={0.8} /><path d="M0 760Q400 660 860 740T1920 700V1080H0Z" fill="#7fae8a" /><path d="M0 850Q600 760 1200 800T1920 790V1080H0Z" fill="url(#gr)" />
        {BD.map((b, i) => { const u = fr(b.p + t), f = wave(t, 11, b.q) * 14; return <path key={i} transform={`translate(${-80 + u * 2080} ${b.y + wave(t, 1, b.q) * 24}) scale(${b.s})`} d={`M-34 ${-f}Q-16 -11 0 0Q16 -11 34 ${-f}Q16 -3 0 8Q-16 -3 -34 ${-f}Z`} fill="#3f4a78" />; })}
        <ellipse cx={1290} cy={820} rx={520} ry={150} fill="url(#sd)" /><Box x={-A - 26} y={-B - 26} z={-24} w={A * 2 + 52} d={B * 2 + 52} h={24} c={['#d9d4cc', '#aaa59c', '#8f8a82']} /><path d={pl([[-A, -B, 0.5], [A, -B, 0.5], [A, B, 0.5], [-A, B, 0.5]])} fill="#e8c690" />{seq(9).map((i) => <path key={i} d={pth([iso(-A + 25 + i * 52, -B, 1), iso(-A + 25 + i * 52, B, 1)], false)} stroke="#b98a52" strokeWidth={3} opacity={0.6} />)}
        {wl > 0.01 && <circle cx={iso(0, 0, 100)[0]} cy={iso(0, 0, 100)[1]} r={250} fill="url(#gl)" opacity={wl * 0.7} />}
        {BMS.map((b, i) => { const p = pr(b.o); if (p < 0.01) return null; const dz = (1 - p) * 190, a = iso(b.a[0], b.a[1], b.a[2] + dz), c = iso(b.b[0], b.b[1], b.b[2] + dz); return <g key={i} opacity={Math.min(1, p * 2.4)} strokeLinecap="butt"><path d={`M${a[0]} ${a[1]}L${c[0]} ${c[1]}`} stroke="#8a5a2c" strokeWidth={b.w} /><path d={`M${a[0] - 2} ${a[1] - 1}L${c[0] - 2} ${c[1] - 1}`} stroke="#e0a860" strokeWidth={b.w * 0.62} /><path d={`M${a[0] - b.w * 0.24} ${a[1]}L${c[0] - b.w * 0.24} ${c[1]}`} stroke="#ffdca0" strokeWidth={b.w * 0.2} /></g>; })}
        {wl > 0.01 && <g><path d={pl([[-A, B, 0], [-A + A * 2 * wl, B, 0], [-A + A * 2 * wl, B, Hh], [-A, B, Hh]])} fill="#fff6e8" /><path d={pl([[A, B, 0], [A, B - B * 2 * wl, 0], [A, B - B * 2 * wl, Hh], [A, B, Hh]])} fill="#e3c9b8" />{wl > 0.97 && <g><path d={pl([[A, B, Hh], [A, -B, Hh], [A, 0, Hh + RH - 8]])} fill="#e3c9b8" opacity={rf} />{[-170, 90].map((x) => <path key={x} d={pl([[x, B + 1, 66], [x + 86, B + 1, 66], [x + 86, B + 1, 156], [x, B + 1, 156]])} fill="#ffd97a" stroke="#fff" strokeWidth={7} />)}<path d={pl([[-34, B + 1, 0], [34, B + 1, 0], [34, B + 1, 142], [-34, B + 1, 142]])} fill="#4f8a8a" stroke="#fff" strokeWidth={6} />{[-110, 40].map((y) => <path key={y} d={pl([[A + 1, y, 66], [A + 1, y + 74, 66], [A + 1, y + 74, 156], [A + 1, y, 156]])} fill="#ffc85a" stroke="#fff" strokeWidth={6} />)}</g>}</g>}
        {rf > 0.01 && <g>{[0, 1, 2, 3, 4, 5].map((i) => { const v = ss(i / 7, (i + 1.6) / 7.6, rf); if (v < 0.01) return null; const k0 = i / 6, k1 = (i + 1) / 6, y = (k: number) => (B + 34) * (1 - k), z = (k: number) => Hh - 22 + (RH + 26) * k + (1 - v) * 120; return <path key={i} d={pl([[-A - 28, y(k0), z(k0)], [A + 28, y(k0), z(k0)], [A + 28, y(k1), z(k1)], [-A - 28, y(k1), z(k1)]])} fill={i % 2 ? '#d9694a' : '#e27a58'} stroke="#c2563a" strokeWidth={2.5} opacity={Math.min(1, v * 2)} />; })}</g>}
        <g transform="translate(1660 900)">{[2, 1, 0].map((i) => <g key={i} transform={`translate(${i * 10} ${-i * 20})`}><path d="M-120 0L70 -52L150 -26L-40 28Z" fill={i % 2 ? '#e8b870' : '#f0c888'} /><path d="M-40 28L150 -26V-10L-40 44Z" fill="#b07a3c" /><path d="M-120 0L-40 28V44L-120 16Z" fill="#8a5a2c" /></g>)}</g><g transform="translate(800 900)"><path d="M-60 0V-64H50V0Z" fill="#c9583f" /><path d="M-60 -64Q-60 -84 -40 -84H30Q50 -84 50 -64Z" fill="#a8412c" /><path d="M-30 -84v-20h50v20" stroke="#5a2a1c" strokeWidth={9} fill="none" /><rect x={-14} y={-52} width={20} height={16} fill="#ffd97a" /><path d="M66 0L120 -92" stroke="#e0a860" strokeWidth={12} strokeLinecap="round" /><path d="M96 -104l44 24l10 -16l-44 -26z" fill="#5a6470" /></g>
        {GR.map((g, i) => { if (g.y < 935 && g.x > 780 && g.x < 1720) return null; const b = wave(t, 2, -g.x / 1500 + g.p * 0.1) * 9; return <path key={i} d={`M${g.x - 4} ${g.y}Q${g.x} ${g.y - g.h * 0.5} ${g.x + b} ${g.y - g.h}Q${g.x + 5} ${g.y - g.h * 0.5} ${g.x + 5} ${g.y}Z`} fill={g.c} />; })}
      </svg>
    </AbsoluteFill>
  );
};
