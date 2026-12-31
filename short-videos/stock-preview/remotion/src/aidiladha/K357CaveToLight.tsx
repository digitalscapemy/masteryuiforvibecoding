import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = 11, K = 1.5, SH = 4, r = mulberry32(57);
/** 4 bentuk mulut gua berulang; zum tepat 4 lapis = satu kitaran. */
const mouth = Array.from({length: SH}, (_, k) => Array.from({length: 30}, (_, i) => { const a = (i / 30) * TAU, flat = Math.sin(a) > 0.55 ? 0.8 : 1; return [Math.cos(a) * (1 + (r() - 0.5) * 0.24) * 1.24, Math.sin(a) * (0.98 + (r() - 0.5) * 0.24) * flat] as const; }));
const col = (d: number, k: number) => { const A = [[250, 200, 120], [205, 110, 72], [104, 52, 86], [34, 28, 72], [12, 14, 40]], f = Math.min(3.999, d * 4), i = Math.floor(f), q = f - i; return `rgb(${A[i].map((v, j) => Math.round(Math.min(255, (v + (A[i + 1][j] - v) * q) * k))).join(',')})`; };
const drops = Array.from({length: SH}, () => Array.from({length: 4}, () => [r(), r(), r()]));
export const K357CaveToLight: React.FC = () => {
  const t = useT(), f = (t * SH) % 1, sh = Math.floor(t * SH + 1e-9), cx = 960 + wave(t, 1) * 14, cy = 520 + wave(t, 2) * 8;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k357s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd98c" /><stop offset="0.6" stopColor="#fff6da" /><stop offset="1" stopColor="#f3bf78" /></linearGradient><radialGradient id="k357g"><stop offset="0" stopColor="#fffbe8" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ffe6a8" stopOpacity="0.5" /><stop offset="1" stopColor="#ffb85c" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k357s)" />
      {/* pemandangan hujung gua */}
      <g transform={`translate(${cx} ${cy})`}><circle cy={-16} r={26} fill="#fffef4" /><path d="M-160 20Q-60 -8 0 12T160 6V90H-160Z" fill="#e9a765" /><path d="M-160 34Q-40 10 40 30T160 26V90H-160Z" fill="#cf8648" /><path d="M36 26V2M36 4q-14 -8 -20 2M36 4q14 -8 20 2M36 4q-6 -14 -14 -12M36 4q6 -14 14 -12" stroke="#5a6a3a" strokeWidth={3} fill="none" strokeLinecap="round" /></g>
      {/* lapisan: jauh dahulu */}
      {Array.from({length: N + 1}, (_, q) => { const i = q, s = 44 * Math.pow(K, i + f), id = (((i - sh) % SH) + SH) % SH, dep = Math.min(1, (i + f) / N), m = mouth[id], pt = m.map(([x, y]) => `${(cx + x * s).toFixed(1)} ${(cy + y * s).toFixed(1)}`).join('L'), op = i === 0 ? Math.min(1, f * 1.6) : 1; if (s > 2600) return null; return (
        <g key={i} opacity={op}><path d={`M-400 -400H2320V1480H-400ZM${pt}Z`} fillRule="evenodd" fill={col(dep, 1)} /><path d={`M${pt}Z`} fill="none" stroke={`hsl(${42} 96% ${86 - dep * 40}%)`} strokeWidth={s * 0.026} strokeOpacity={0.9 - dep * 0.72} strokeLinejoin="round" />
          {drops[id].map(([a, b, c], k) => { const an = -Math.PI / 2 + (a - 0.5) * 1.5, x = cx + Math.cos(an) * 1.22 * s, y = cy + Math.sin(an) * 0.96 * s; return <path key={k} d={`M${x - s * (0.05 + b * 0.05)} ${y - s * 0.16}L${x} ${y + s * (0.14 + c * 0.24)}L${x + s * (0.05 + b * 0.05)} ${y - s * 0.16}Z`} fill={col(dep, 0.86)} />; })}
          {[0, 1, 2].map((k) => { const x = cx + (k - 1) * 0.6 * s, y = cy + (0.84 + (k % 2) * 0.1) * s; return <ellipse key={k} cx={x} cy={y} rx={s * 0.17} ry={s * 0.05} fill={col(dep, 1.35)} opacity={0.5} />; })}</g>); })}
      <circle cx={cx} cy={cy} r={760} fill="url(#k357g)" opacity={0.62 + 0.08 * wave(t, 2)} />{Array.from({length: 10}, (_, i) => <path key={i} transform={`translate(${cx} ${cy}) rotate(${i * 36 + t * 36})`} d="M40 -5L1200 -70V70L40 5Z" fill="#fff0c4" opacity={0.06} />)}
      {Array.from({length: 40}, (_, i) => { const p = (t * 2 + i / 40) % 1, a = i * 2.4, d = 60 + p * p * 1100; return <circle key={i} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d * 0.7} r={1 + p * 5} fill="#ffe9b8" opacity={Math.sin(p * Math.PI) * 0.75} />; })}
    </svg>
  );
};
