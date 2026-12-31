import {H, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * v * (v * (v * 6 - 15) + 10); }, N = 96;
/** Semua bentuk = N titik: tepi luar kemudian tepi dalam, supaya morph licin. */
type P = [number, number]; const half = N / 2;
const band = (f: (u: number) => [number, number, number]) => { const o: P[] = [], i: P[] = []; for (let k = 0; k < half; k++) { const u = k / (half - 1), [x, y, w] = f(u), [x2, y2] = f(Math.min(1, u + 0.004)), [x0, y0] = f(Math.max(0, u - 0.004)), dx = x2 - x0, dy = y2 - y0, l = Math.hypot(dx, dy) || 1; o.push([x - (dy / l) * w, y + (dx / l) * w]); i.push([x + (dy / l) * w, y - (dx / l) * w]); } return [...o, ...i.reverse()]; };
const CRES = band((u) => { const a = 0.62 + u * (TAU - 1.24); return [Math.cos(a) * 205, Math.sin(a) * 205, 92 * Math.sin(u * Math.PI) ** 0.8]; });
const HORN = band((u) => { const a = 0.4 + u * 7.6, R = 262 * (1 - u * 0.78); return [Math.cos(a) * R + 20, Math.sin(a) * R, 74 * (1 - u * 0.84)]; });
const LEAF = band((u) => [-250 + u * 500, -Math.sin(u * Math.PI) * 60 + 40, 150 * Math.sin(u * Math.PI) ** 0.9]);
const WAVE = band((u) => [-300 + u * 600, Math.sin(u * TAU) * 110, 62 * Math.sin(u * Math.PI) ** 0.5]);
const SH = [CRES, HORN, LEAF, WAVE], BG = ['#f6ecd6', '#f3b04a', '#f6ecd6', '#e9d8b8'], FG = ['#1f5f4c', '#7a2f1c', '#2f8a5a', '#1f4f86'];
const mix = (a: string, b: string, q: number) => { const h = (s: string, i: number) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16); return `rgb(${[0, 1, 2].map((i) => Math.round(h(a, i) + (h(b, i) - h(a, i)) * q)).join(',')})`; };
export const K379HornCrescentMorph: React.FC = () => {
  const t = useT(), f = t * 4, k = Math.floor(f) % 4, n = (k + 1) % 4, q = S((f - Math.floor(f) - 0.34) / 0.6), A = SH[k], B = SH[n], rot = Math.sin(q * Math.PI) * 24 + wave(t, 1) * 5, d = 'M' + A.map((p, i) => `${(p[0] + (B[i][0] - p[0]) * q).toFixed(1)} ${(p[1] + (B[i][1] - p[1]) * q).toFixed(1)}`).join('L') + 'Z', bg = mix(BG[k], BG[n], q), fg = mix(FG[k], FG[n], q), ex = (i: number) => (k === i ? 1 - S(q * 2) : 0) + (n === i ? S(q * 2 - 1) : 0);
  const cells = [[0, 0], [0, 1], [0, 2], [3, 0], [3, 1], [3, 2]];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={bg} />
      {/* jubin Bauhaus tepi kiri dan kanan, berputar suku pusingan setiap babak */}
      {cells.map(([c, rw], i) => { const x = c ? 1560 : 0, y = rw * 360, a = (k + q + i) * 90, sh = i % 3, cl = [['#1f5f4c', '#f3b04a'], ['#e2603c', '#f6ecd6'], ['#1f4f86', '#f3b04a'], ['#e2603c', '#1f5f4c'], ['#1f5f4c', '#f6ecd6'], ['#f3b04a', '#7a2f1c']][i]; return (
        <g key={i} transform={`translate(${x + 180} ${y + 180})`}><rect x={-180} y={-180} width={360} height={360} fill={cl[0]} /><g transform={`rotate(${a})`}>{sh === 0 && <><path d="M-180 -180H180A360 360 0 0 1 -180 180Z" fill={cl[1]} /><path d="M-180 -180H0A180 180 0 0 1 -180 0Z" fill={cl[0]} /></>}{sh === 1 && <><path d="M0 -180A180 180 0 0 1 0 180Z" fill={cl[1]} /><circle cx={-90} r={60} fill={cl[1]} /></>}{sh === 2 && <>{[0, 1, 2].map((j) => <path key={j} d={`M${-180 + j * 120} -180h60v360h-60Z`} fill={cl[1]} />)}<circle r={96} fill={cl[0]} /><circle r={52} fill={cl[1]} /></>}</g></g>); })}
      <circle cx={960} cy={540} r={448 + 8 * wave(t, 4)} fill="#fff" opacity={0.42} /><circle cx={960} cy={540} r={448} fill="none" stroke={fg} strokeOpacity={0.25} strokeWidth={4} strokeDasharray="2 16" strokeLinecap="round" transform={`rotate(${t * 90} 960 540)`} />
      <g transform={`translate(960 540) rotate(${rot}) scale(${1 - Math.sin(q * Math.PI) * 0.14})`}><path d={d} transform="translate(16 24)" fill={fg} opacity={0.16} strokeLinejoin="round" /><path d={d} fill={fg} stroke={fg} strokeWidth={10} strokeLinejoin="round" />
        {/* butiran khas setiap bentuk */}
        <g opacity={ex(0)}><path transform={`translate(160 0) scale(${ex(0)}) rotate(${wave(t, 2) * 10})`} d="M0 -88Q12 -12 88 0Q12 12 0 88Q-12 12 -88 0Q-12 -12 0 -88Z" fill="#f3b04a" /></g>
        <g opacity={ex(1)} stroke="#f3b04a" strokeWidth={9} strokeLinecap="round">{Array.from({length: 13}, (_, i) => { const u = 0.05 + i * 0.062, a = 0.4 + u * 7.6, R = 262 * (1 - u * 0.78), w = 60 * (1 - u * 0.84); return <path key={i} d={`M${Math.cos(a) * (R - w) + 20} ${Math.sin(a) * (R - w)}L${Math.cos(a) * (R + w) + 20} ${Math.sin(a) * (R + w)}`} />; })}</g>
        <g opacity={ex(2)} stroke="#cfe6a8" strokeWidth={9} fill="none" strokeLinecap="round"><path d="M-230 36Q0 -60 236 36" />{[-140, -70, 0, 70, 140].map((x) => <path key={x} d={`M${x} ${-10 + (x * x) / 1100}l44 -64M${x} ${-10 + (x * x) / 1100}l54 62`} />)}</g>
        <g opacity={ex(3)} stroke="#a9d0f0" strokeWidth={9} fill="none" strokeLinecap="round"><path d="M-250 26Q-150 100 -60 40T120 -90T262 -30" /><path d="M-200 10Q-140 60 -80 20" /></g></g>
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={894 + i * 44} cy={1034} r={i === (q > 0.5 ? n : k) ? 12 : 7} fill={fg} opacity={0.7} />)}
    </svg>
  );
};
