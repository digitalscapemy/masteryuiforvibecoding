import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isometrik: segmen rangkaian sebagai pulau; jambatan angkat naik mengasingkan pulau merah yang dijangkiti. */
const P = (x: number, y: number, z = 0): [number, number] => [1010 + (x - y) * 0.866, 560 + (x + y) * 0.5 - z];
const s = (p: number[][]) => p.map((q) => P(q[0], q[1], q[2] ?? 0).map((v) => v.toFixed(1)).join(',')).join(' ');
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const mix = (a: string, b: string, k: number) => '#' + [0, 1, 2].map((i) => { const p = (c: string) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return Math.round(p(a) + (p(b) - p(a)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0'); }).join('');
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: string}> = ({x, y, z, w, d, h, c}) => <g><polygon points={s([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={mix(c, '#0b2a44', 0.22)} /><polygon points={s([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} fill={mix(c, '#0b2a44', 0.4)} /><polygon points={s([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={mix(c, '#ffffff', 0.12)} /></g>;
// pulau: x, y, separuh saiz
const IS = [[-330, -330, 135], [330, -330, 135], [-330, 330, 135], [330, 330, 150]] as const, BAD = 3;
const blob = (cx: number, cy: number, r: number, z: number, sd: number) => { const q = mulberry32(sd); return Array.from({length: 30}, (_, i) => { const a = (i / 30) * TAU, d = r * (1.22 + 0.12 * Math.sin(a * 3 + sd) + q() * 0.04); return [cx + Math.cos(a) * d, cy + Math.sin(a) * d, z]; }); };

export const Y195SegmentIslands: React.FC = () => {
  const t = useT();
  const inf = ss(0.12, 0.24, t) - ss(0.78, 0.9, t), lift = ss(0.2, 0.34, t) - ss(0.84, 0.97, t);
  const isl = (i: number) => {
    const [x, y, r] = IS[i], b = i === BAD ? inf : 0, g = mix('#8fd06a', '#d9584f', b), sv = mix('#ffffff', '#ff8a7f', b);
    return <g key={i}><polygon points={s(blob(x, y, r + 26, -34, i + 2))} fill="#bff1ec" opacity={0.5 + 0.2 * wave(t, 2, i * 0.3)} /><polygon points={s(blob(x, y, r + 9, -34, i + 2))} fill="#e9d29a" />{(() => { const T = blob(x, y, r, 0, i + 2), B = blob(x, y, r, -34, i + 2); return <g>{T.map((p, k) => { const n = (k + 1) % 30; return (p[0] - x) + (p[1] - y) + (T[n][0] - x) + (T[n][1] - y) > 0 ? <polygon key={k} points={s([p, T[n], B[n], B[k]])} fill={mix('#c99a5e', '#7a3a34', b * 0.7)} stroke={mix('#c99a5e', '#7a3a34', b * 0.7)} strokeWidth={1} /> : null; })}<polygon points={s(T)} fill={g} /></g>; })()}
      {[[-70, -60], [10, -80], [-90, 24]].map(([dx, dy], k) => { const c = P(x + dx - 30, y + dy - 10); return <g key={k} transform={`translate(${c[0]} ${c[1]}) rotate(${wave(t, 1, k * 0.2 + i * 0.3) * 2})`}><path d="M-5 0V-28H5V0Z" fill="#7a5230" /><path d="M0 -92L30 -22H-30Z" fill={mix('#3f9a5c', '#8a3a36', b)} /><path d="M0 -92L30 -22H4Z" fill="#0b2a44" opacity={0.18} /></g>; })}
      {[[-34, -44, 92], [30, 0, 124], [-44, 40, 74]].map(([dx, dy, h], k) => <g key={k}><Box x={x + dx} y={y + dy} z={0} w={58} d={58} h={h} c={sv} />{Array.from({length: Math.floor(h / 26)}, (_, m) => <g key={m}><polygon points={s([[x + dx + 7, y + dy + 58.5, 9 + m * 26], [x + dx + 51, y + dy + 58.5, 9 + m * 26], [x + dx + 51, y + dy + 58.5, 25 + m * 26], [x + dx + 7, y + dy + 58.5, 25 + m * 26]])} fill="#25476a" /><polygon points={s([[x + dx + 34, y + dy + 59, 13 + m * 26], [x + dx + 46, y + dy + 59, 13 + m * 26], [x + dx + 46, y + dy + 59, 21 + m * 26], [x + dx + 34, y + dy + 59, 21 + m * 26]])} fill={mix('#6bffb0', '#ff4d3f', b)} opacity={0.35 + 0.65 * Math.max(0, wave(t, 3 + ((k + m) % 3), k * 0.3 + m * 0.2 + i * 0.1))} /></g>)}</g>)}
      {b > 0.02 && [0, 1, 2].map((k) => { const u = (t * 5 + k / 3) % 1, c = P(x + 58, y + 28, 124); return <ellipse key={k} cx={c[0]} cy={c[1]} rx={16 + u * 130} ry={(16 + u * 130) * 0.57} fill="none" stroke="#ff4d3f" strokeWidth={8 * (1 - u)} opacity={b * (1 - u)} />; })}</g>;
  };
  // jambatan sepanjang paksi: a = [pulau, pulau, paksi]
  const deck = (x: number, y: number, ax: 'x' | 'y', L: number, dir: number, a: number, k: string) => { const c = Math.cos(a) * L * dir, h = Math.sin(a) * L, w = 27, p = (u: number, v: number, dz = 0) => (ax === 'x' ? [x + c * u, y + v, h * u + dz] : [x + v, y + c * u, h * u + dz]); return <g key={k}><polygon points={s([p(0, -w, -9), p(1, -w, -9), p(1, w, -9), p(0, w, -9)])} fill="#8a5c34" /><polygon points={s([p(0, w), p(1, w), p(1, w, -11), p(0, w, -11)])} fill="#a87440" /><polygon points={s([p(0, -w), p(1, -w), p(1, w), p(0, w)])} fill="#e2b47c" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${P(...(p((i + 0.5) / 7, -w) as [number, number, number])).join(' ')}L${P(...(p((i + 0.5) / 7, w) as [number, number, number])).join(' ')}`} stroke="#a87440" strokeWidth={3.4} />)}{[-w, w].map((v) => <path key={v} d={`M${P(...(p(0, v, 20) as [number, number, number])).join(' ')}L${P(...(p(1, v, 20) as [number, number, number])).join(' ')}`} stroke="#fff6e2" strokeWidth={5} strokeLinecap="round" />)}</g>; };
  const pk = (ax: 'x' | 'y', o: number, stop: number, k: number, p: number) => { const u = (t * 3 + p) % 1, d = k % 2 ? 1 - u : u, v = -170 + d * 340, x = ax === 'x' ? v : o + (k % 2 ? 9 : -11), y = ax === 'x' ? o + (k % 2 ? 9 : -11) : v; return <g key={`${ax}${o}${k}`} opacity={Math.min(1, u * 9, (1 - u) * 9) * (1 - stop)}><Box x={x - 9} y={y - 9} z={1 + Math.abs(wave(t, 12, p)) * 7} w={18} d={18} h={18} c={k % 2 ? '#ffcf4a' : '#4aa3ff'} /></g>; };
  const cut = Math.min(1, lift * 4 + inf * 2);
  return (
    <AbsoluteFill style={{background: '#3fb8c4'}}>
      <svg viewBox="-60 -56 2040 1147.5" width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6fd8d6" /><stop offset="1" stopColor="#1f86ad" /></linearGradient></defs>
        <rect x={-100} y={-100} width={2200} height={1300} fill="url(#bg)" />
        {Array.from({length: 40}, (_, i) => { const x = (i * 337) % W, y = (i * 191) % H, k = wave(t, 1 + (i % 2), i * 0.17); return <path key={i} d={`M${x + k * 16} ${y}q22 -11 44 0t44 0`} stroke="#d9fbf6" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.35 + 0.25 * k} />; })}
        {isl(0)}
        {deck(-178, -330, 'x', 356, 1, 0, 'a')}{[0, 1].map((k) => pk('x', -330, 0, k, k * 0.5))}
        {deck(-330, -178, 'y', 356, 1, 0, 'b')}{[0, 1].map((k) => pk('y', -330, 0, k, k * 0.5 + 0.2))}
        {isl(1)}{isl(2)}
        {/* jambatan ke pulau dijangkiti: dua daun yang terangkat */}
        {deck(330, -178, 'y', 172, 1, lift * 1.15, 'c1')}{deck(330, 166, 'y', 172, -1, lift * 1.15, 'c2')}{[0, 1].map((k) => pk('y', 330, cut, k, k * 0.5 + 0.1))}
        {deck(-178, 330, 'x', 172, 1, lift * 1.15, 'd1')}{deck(166, 330, 'x', 172, -1, lift * 1.15, 'd2')}{[0, 1].map((k) => pk('x', 330, cut, k, k * 0.5 + 0.35))}
        {isl(3)}
        {/* perisai pada pulau selamat */}
        {[0, 1, 2].map((i) => { const c = P(IS[i][0] + 40, IS[i][1] + 10, 210 + wave(t, 2, i * 0.2) * 7), k = lift; return <g key={i} transform={`translate(${c[0]} ${c[1]}) scale(${k})`}><path d="M0 -40C16 -28 28 -25 42 -25C44 12 26 36 0 48C-26 36 -44 12 -42 -25C-28 -25 -16 -28 0 -40Z" fill="#2fbf83" stroke="#fff" strokeWidth={7} strokeLinejoin="round" /><path d="M-16 3L-4 16L18 -12" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; })}
        {inf > 0.02 && (() => { const c = P(IS[3][0] + 40, IS[3][1] + 10, 236 + wave(t, 2) * 7); return <g transform={`translate(${c[0]} ${c[1]}) scale(${inf})`}><path d="M0 -42L46 38H-46Z" fill="#ff4d3f" stroke="#fff" strokeWidth={8} strokeLinejoin="round" /><path d="M0 -14V12" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><circle cy={26} r={5} fill="#fff" /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
