import React, {useMemo} from 'react';
import {clamp, f1, H, Lg, mix, mod, mulberry32, poly, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Low-poly: puncak salji bersegi, teres batu bertingkat dengan pokok aprikot musim luruh, rumah batu; awan melintas, daun gugur. */
type T3 = {p: number[][]; c: string};
export const K455HunzaTerraces: React.FC = () => {
  const t = useT();
  const M = useMemo(() => {
    const r = mulberry32(23), out: T3[] = [], ridge = (x: number, b: number, pk: number[][]) => Math.min(b, ...pk.map(([px, py, s]) => py + Math.abs(x - px) * s));
    const layer = (y1: number, pk: number[][], nx: number, ny: number, f: (h: number, lt: number, x: number, y: number) => string) => {
      const g: number[][][] = []; for (let j = 0; j <= ny; j++) { g.push([]); for (let i = 0; i <= nx; i++) { const x = (i / nx) * (W + 80) - 40 + (i && i < nx ? (r() - 0.5) * 34 : 0), top = ridge(x, y1, pk) + (r() - 0.5) * 22, k = j / ny; g[j].push([x + (j ? (r() - 0.5) * 30 : 0), top + (y1 - top) * k + (j && j < ny ? (r() - 0.5) * 26 : 0), (r() - 0.5) * 2]); } }
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const [a, b, c, d] = [g[j][i], g[j][i + 1], g[j + 1][i], g[j + 1][i + 1]]; for (const q of (i + j) % 2 ? [[a, b, c], [b, d, c]] : [[a, b, d], [a, d, c]]) { const mx = (q[0][0] + q[1][0] + q[2][0]) / 3, my = (q[0][1] + q[1][1] + q[2][1]) / 3, near = pk.reduce((m, v) => (Math.abs(v[0] - mx) < Math.abs(m[0] - mx) ? v : m)), lt = clamp((mx < near[0] ? 0.78 : 0.3) + q[0][2] * 0.2); out.push({p: q, c: f((my - near[1]) / (y1 - near[1] + 1), lt, mx, my)}); } }
    };
    layer(640, [[330, 190, 0.86], [820, 70, 0.95], [1230, 230, 0.8], [1640, 120, 0.9], [2000, 260, 0.9]], 34, 7, (h, l) => (h < 0.42 + 0.1 * l ? mix('#a9b8e0', '#ffffff', l) : mix('#4f4a80', '#a08fc0', l)));
    layer(760, [[120, 420, 0.5], [640, 520, 0.45], [1120, 470, 0.5], [1560, 430, 0.45], [1900, 500, 0.5]], 28, 5, (h, l) => mix(mix('#5a3f66', '#8a5a4a', h), mix('#b9826a', '#e0a878', h), l));
    return out;
  }, []);
  const TE = [700, 770, 846, 930, 1022], ty = (k: number, x: number) => TE[k] + 22 * Math.sin(x / 260 + k * 1.3) + 9 * Math.sin(x / 110 + k * 2);
  const tr = useMemo(() => { const r = mulberry32(5), o: {x: number; k: number; s: number; f: {p: number[][]; c: string}[]; ph: number}[] = []; TE.slice(0, 4).forEach((_, k) => { for (let x = 40 + r() * 60; x < W; x += 100 + r() * 110 + k * 22) { if (k === 1 && x > 1080 && x < 1560) continue; const pal = r() > 0.3 ? ['#f08a2c', '#f7b03c', '#d9611f', '#fbc95a'] : ['#f2c84b', '#dca52f', '#fbe07a', '#c98a22'], n = 8, f = times(n * 2, (i) => { const a = (Math.floor(i / 2) / n) * 6.283, b = a + 6.283 / n, R = 46, w = i % 2; return {p: w ? [[0, 0], [R * 0.6 * Math.cos(a), R * 0.55 * Math.sin(a)], [R * 0.6 * Math.cos(b), R * 0.55 * Math.sin(b)]] : [[R * 0.6 * Math.cos(a), R * 0.55 * Math.sin(a)], [R * Math.cos(a + 0.3), R * 0.92 * Math.sin(a + 0.3)], [R * 0.6 * Math.cos(b), R * 0.55 * Math.sin(b)]], c: pal[Math.floor(r() * 4)]}; }); o.push({x, k, s: 0.74 + k * 0.2 + r() * 0.2, f, ph: r()}); } }); return o; }, []);
  return (
    <Svg bg="#8fb4e0">
      <defs><Lg id="sk" s={[[0, '#6f9fd8'], [0.5, '#b8cdea'], [0.8, '#f7dcc0']]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {M.map((q, i) => <path key={i} d={poly(q.p)} fill={q.c} stroke={q.c} strokeWidth={1} />)}
      {times(5, (i) => { const x = mod(i * 520 + t * 2600, 2600) - 340, y = 250 + ((i * 83) % 190); return <g key={i} transform={`translate(${f1(x)} ${y}) scale(${1 + (i % 3) * 0.24})`} opacity={0.92}><path d="M-130 20L-84 -14L-20 -34L10 20Z" fill="#ffffff" /><path d="M-20 -34L56 -30L110 0L10 20Z" fill="#eef1fb" /><path d="M110 0L150 20H10Z" fill="#d9def2" /><path d="M-130 20L-60 38L10 20ZM10 20L80 36L150 20Z" fill="#c9cfe8" /></g>; })}
      {TE.map((_, k) => {
        const n = 25, X = (i: number) => (i / (n - 1)) * W;
        return (
          <g key={k}>
            {times(n - 1, (i) => { const a = X(i), b = X(i + 1), y0 = ty(k, a), y1 = ty(k, b), g = [['#a9b04a', '#c2bf57'], ['#96a83f', '#b5b84e'], ['#839c3a', '#a3ae48'], ['#6f8f36', '#94a544'], ['#5a7d30', '#7f983c']][k]; return <g key={i}><path d={poly([[a - 0.6, y0], [b + 0.6, y1], [b + 0.6, y1 + 34 + k * 6]])} fill={g[i % 2]} /><path d={poly([[a - 0.6, y0], [b + 0.6, y1 + 34 + k * 6], [a - 0.6, y0 + 34 + k * 6]])} fill={g[(i + 1) % 2]} /><path d={poly([[a - 0.6, y0 + 34 + k * 6], [b + 0.6, y1 + 34 + k * 6], [b + 0.6, y1 + 130], [a - 0.6, y0 + 130]])} fill={['#8d7f86', '#a3949a', '#786c76'][(i * 7 + k) % 3]} /></g>; })}
            {k === 1 && [[1140, 1.0], [1290, 1.25], [1440, 0.95]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${f1(ty(1, x) + 26)}) scale(${s})`}><path d="M-56 0V-70H20V0Z" fill="#c9b0a0" /><path d="M20 0V-70L58 -82V-14Z" fill="#8f7a80" /><path d="M-66 -70L-22 -86H64L24 -68Z" fill="#6b4f4a" /><path d="M-36 0V-38H-14V0Z" fill="#4a3038" /><rect x={-4} y={-52} width={16} height={18} fill="#ffd98a" opacity={0.7 + 0.25 * wave(t, 2, i * 0.3)} /></g>)}
            {tr.filter((q) => q.k === k).map((q, i) => <g key={i} transform={`translate(${f1(q.x)} ${f1(ty(k, q.x) + 20)}) scale(${f1(q.s * 100) / 100})`}><path d="M-5 0L-3 -56L4 -56L7 0Z" fill="#5a3a34" /><g transform={`translate(0 -88) rotate(${f1(2.6 * wave(t, 1, q.ph))})`}>{q.f.map((v, m) => <path key={m} d={poly(v.p)} fill={v.c} stroke={v.c} strokeWidth={0.8} />)}</g></g>)}
          </g>
        );
      })}
      {times(26, (i) => { const u = mod(i / 26 + t * (1 + (i % 2))), x = 40 + ((i * 317) % 1860) - u * 120 + 34 * wave(t, 1 + (i % 2), i * 0.3), y = 620 + u * 480; return <path key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(i * 50 + 360 * t * (1 + (i % 2)))})`} d="M0 -9L7 0L0 9L-7 0Z" fill={i % 2 ? '#f7b03c' : '#e8702a'} opacity={Math.min(1, u * 8, (1 - u) * 8)} />; })}
      <Vig c="#2a1c3a" o={0.36} />
    </Svg>
  );
};
