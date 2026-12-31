import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); }, r = mulberry32(80);
const N = 40, rim = Array.from({length: N}, (_, i) => { const a = (i / N) * TAU; return [Math.cos(a), Math.sin(a), 1 + (r() - 0.5) * 0.09] as const; });
/** Kristal: cincin kon menghala ke pusat; setiap satu tiga muka. */
const cr = Array.from({length: 4}, (_, k) => Array.from({length: 30 - k * 6}, (_, i, a = 30 - k * 6) => ({a: ((i + (r() - 0.5) * 0.6) / a) * TAU, R: 236 - k * 52, L: 66 + r() * 44, w: 24 + r() * 13, h: 268 + k * 9 + r() * 22, p: r(), k}))).flat();
const chips = Array.from({length: 26}, () => [r() * TAU, 0.5 + r(), r()]), facets = Array.from({length: 34}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 270; return [Math.cos(a) * d, Math.sin(a) * d, 26 + r() * 46, r() * 360, r()]; });
export const K380GeodeHeart: React.FC = () => {
  const t = useT(), o = S(0.62 + 0.62 * wave(t, 1, 0.2)), sep = 40 + o * 285, tilt = o * 9;
  const Half: React.FC<{s: number}> = ({s}) => { const lit = 0.3 + o * 0.7, vis = o; return (
    <g transform={`translate(${s * sep} 0) rotate(${s * tilt})`}><ellipse cx={0} cy={350} rx={300} ry={30} fill="#000" opacity={0.5} />
      {/* kulit luar: tebal, dilihat dari tepi */}
      <g transform={`scale(${0.62 + vis * 0.38} 1)`}><path d={'M' + rim.map(([x, y, q]) => `${(x * 330 * q + s * 46 * (1 - vis * 0.4)).toFixed(1)} ${(y * 330 * q).toFixed(1)}`).join('L') + 'Z'} fill="#3a3a44" />{facets.map(([x, y, w, a, k], i) => <path key={i} transform={`translate(${x + s * 40} ${y}) rotate(${a})`} d={`M${-w} ${w * 0.2}L${-w * 0.2} ${-w * 0.7}L${w} ${-w * 0.1}L${w * 0.2} ${w * 0.7}Z`} fill={k > 0.5 ? '#565662' : '#2a2a33'} opacity={0.75} />)}
        <g opacity={S(vis * 3)}><path d={'M' + rim.map(([x, y, q]) => `${(x * 316 * q).toFixed(1)} ${(y * 316 * q).toFixed(1)}`).join('L') + 'Z'} fill="#6a6a78" /><path d={'M' + rim.map(([x, y, q]) => `${(x * 294 * q).toFixed(1)} ${(y * 294 * q).toFixed(1)}`).join('L') + 'Z'} fill="#e6dcf2" /><path d={'M' + rim.map(([x, y, q]) => `${(x * 278 * q).toFixed(1)} ${(y * 278 * q).toFixed(1)}`).join('L') + 'Z'} fill="#9a7ad0" /><path d={'M' + rim.map(([x, y, q]) => `${(x * 262 * q).toFixed(1)} ${(y * 262 * q).toFixed(1)}`).join('L') + 'Z'} fill="#3c1c6e" />
          {cr.map((c, i) => { const x = Math.cos(c.a) * c.R, y = Math.sin(c.a) * c.R, ix = -Math.cos(c.a), iy = -Math.sin(c.a), px = -iy, py = ix, tx = x + ix * c.L, ty = y + iy * c.L, tw = Math.max(0, wave(t, 3, c.p)) ** 3, l = 34 + c.k * 9 + lit * 16 + (Math.cos(c.a - 2.3) * 8); return <g key={i}><path d={`M${x + px * c.w} ${y + py * c.w}L${x + ix * c.L * 0.55 + px * c.w * 0.8} ${y + iy * c.L * 0.55 + py * c.w * 0.8}L${tx} ${ty}L${x} ${y}Z`} fill={`hsl(${c.h} 62% ${l + 15 + tw * 18}%)`} /><path d={`M${x - px * c.w} ${y - py * c.w}L${x + ix * c.L * 0.55 - px * c.w * 0.8} ${y + iy * c.L * 0.55 - py * c.w * 0.8}L${tx} ${ty}L${x} ${y}Z`} fill={`hsl(${c.h} 58% ${l - 7 + tw * 10}%)`} /></g>; })}
          <circle r={210} fill="url(#k380g)" opacity={lit * (0.75 + 0.2 * wave(t, 2))} />{cr.filter((_, i) => i % 6 === 0).map((c, i) => { const g = Math.max(0, wave(t, 3, c.p)) ** 5; return <path key={i} transform={`translate(${Math.cos(c.a) * (c.R - c.L)} ${Math.sin(c.a) * (c.R - c.L)}) scale(${g * 1.7})`} d="M0 -26L4 -4L26 0L4 4L0 26L-4 4L-26 0L-4 -4Z" fill="#fff" />; })}</g></g>
    </g>); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k380b" cx="0.5" cy="0.5" r="0.8"><stop offset="0" stopColor="#3a2a5c" /><stop offset="0.5" stopColor="#1a1430" /><stop offset="1" stopColor="#0a0814" /></radialGradient><radialGradient id="k380g"><stop offset="0" stopColor="#fff4ff" stopOpacity="0.95" /><stop offset="0.4" stopColor="#d9a8ff" stopOpacity="0.5" /><stop offset="1" stopColor="#a86aff" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k380b)" /><circle cx={960} cy={580} r={820} fill="url(#k380g)" opacity={0.12 + o * 0.22} />{o > 0.02 && Array.from({length: 18}, (_, i) => <path key={i} transform={`translate(960 590) rotate(${i * 20 + t * 20})`} d="M20 -3L1100 -60V60L20 3Z" fill="#e6c9ff" opacity={o * 0.055} />)}
      <path d="M0 920Q960 880 1920 920V1080H0Z" fill="#0d0a1a" /><path d="M0 920Q960 880 1920 920" stroke="#6a4aa8" strokeOpacity={0.4} strokeWidth={4} fill="none" />
      <g transform="translate(960 590)"><Half s={-1} /><Half s={1} /><circle r={200} fill="url(#k380g)" opacity={Math.max(0, 1 - Math.abs(o - 0.25) * 4) * 0.8} />{chips.map(([a, d, k], i) => { const p = (t * 2 + k) % 1; return <path key={i} transform={`translate(${Math.cos(a) * d * 260 * (0.4 + p * 0.8)} ${Math.sin(a) * d * 200 - p * 170}) rotate(${p * 360 + i * 40}) scale(${Math.sin(p * Math.PI) * o * (0.5 + k * 0.6)})`} d="M0 -18L8 0L0 18L-8 0Z" fill="#e3c4ff" />; })}</g>
    </svg>
  );
};
