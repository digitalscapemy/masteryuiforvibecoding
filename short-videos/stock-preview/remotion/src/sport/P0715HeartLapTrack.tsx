import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, fr, G, mix, pl, seq, Sv} from './P0601StartCorral';

/** titik pada hati dengan jarak o keluar; sekata mengikut panjang lengkok */
const RAW = seq(400, (i) => { const a = (i / 400) * TAU, x = 16 * Math.sin(a) ** 3, y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); return [960 + x * 30, 480 - y * 29]; });
const LEN = (() => { const l = [0]; RAW.forEach((p, i) => { const q = RAW[(i + 1) % 400]; l.push(l[i] + Math.hypot(q[0] - p[0], q[1] - p[1])); }); return l; })();
const PT = seq(300, (i) => { const d = (i / 300) * LEN[400]; let k = 0; while (LEN[k + 1] < d) k++; const f = (d - LEN[k]) / (LEN[k + 1] - LEN[k]), a = RAW[k], b = RAW[(k + 1) % 400]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; });
const SMT = (n: number) => PT.map((_, i) => { let x = 0, y = 0; for (let k = -n; k <= n; k++) { const p = PT[(i + k + 300) % 300]; x += p[0]; y += p[1]; } return [x / (2 * n + 1), y / (2 * n + 1)]; });
const BASE = SMT(13), NOR = BASE.map((_, i) => { const a = BASE[(i + 298) % 300], b = BASE[(i + 2) % 300], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; });
const P = (u: number, o0: number) => { const o = o0 - 84; const q = fr(u) * 300, k = Math.floor(q), f = q - k, a = BASE[k], b = BASE[(k + 1) % 300], n = NOR[k]; return [a[0] + (b[0] - a[0]) * f + n[0] * o, a[1] + (b[1] - a[1]) * f + n[1] * o]; };
const ring = (o: number) => pl(seq(200, (i) => P(i / 200, o))), LW = 21, r = mulberry32(691), TR = seq(80, () => [r() * W, r() * H, 20 + r() * 26, r()]).filter(([x, y]) => BASE.every((b) => Math.hypot(b[0] - x, b[1] - y) > 110) && (Math.abs(x - 960) > 430 || y > 960 || y < 60));
/** Balapan hati dari atas; cahaya mengelilingi lorong untuk larian amal. */
export const P0715HeartLapTrack: React.FC = () => {
  const t = useT(), bt = Math.max(0, wave(t, 5)) ** 3;
  return (
    <Sv>
      <defs><G id="g" a={[0, 0, 1, 1]} s={[[0, '#7cc77d'], [1, '#4b9f63']]} /><G id="in" r s={[[0, '#a6e39a'], [1, '#6fbe78']]} /></defs>
      <rect width={W} height={H} fill="url(#g)" />{seq(24, (i) => <rect key={i} x={i * 80} width={40} height={H} fill="#fff" opacity={0.05} />)}
      <path d={ring(4 * LW + 26)} fill="#3d7f50" opacity={0.3} transform="translate(12 16)" /><path d={ring(4 * LW + 22)} fill="#f2ead8" /><path d={ring(4 * LW + 5)} fill="#d4553d" /><path d={ring(0)} fill="#c94a35" opacity={0.25} />
      {seq(5, (i) => <path key={i} d={ring(i * LW)} fill="none" stroke="#fff3ea" strokeWidth={i % 4 ? 3.4 : 5} />)}<path d={ring(-4)} fill="url(#in)" stroke="#f2ead8" strokeWidth={9} />
      {seq(3, (i) => { const q = fr(t * 5 / 1 * 1 - i * 0.12), s = 0.25 + 0.55 * q; return <g key={i} transform={`translate(960 470) scale(${s}) translate(-960 -470)`}><path d={ring(-4)} fill="none" stroke="#fff" strokeWidth={9} opacity={(1 - q) * 0.45} /></g>; })}
      {seq(12, (m) => { const l = m % 4, st = fr(t * (l % 2 ? 1 : 1) + l * 0.06 + Math.floor(m / 4) / 3), n = 26; return seq(n, (i) => { const k = i / n, a = st - k * 0.11, A = P(a, l * LW + 3), B = P(a, (l + 1) * LW - 3), D = P(a - 0.0046, (l + 1) * LW - 3), E = P(a - 0.0046, l * LW + 3); return <path key={`${m}${i}`} d={pl([A, B, D, E])} fill={mix('#fffbe0', ['#ffd84d', '#ff9ec4', '#ffffff', '#ffd84d'][l], clamp(k * 1.5))} opacity={(1 - k) ** 1.3 * 0.95} />; }); })}
      {/* garis mula */}
      {seq(8, (i) => { const a = P(0.5 + (i % 2) * 0.006, Math.floor(i / 2) * LW), b = P(0.5 + (i % 2) * 0.006, (Math.floor(i / 2) + 1) * LW), c = P(0.506 + (i % 2) * 0.006, (Math.floor(i / 2) + 1) * LW), d = P(0.506 + (i % 2) * 0.006, Math.floor(i / 2) * LW); return <path key={i} d={pl([a, b, c, d])} fill={(i + Math.floor(i / 2)) % 2 ? '#1f2a33' : '#fff'} />; })}
      {/* bendera keliling */}
      {seq(26, (i) => { const p = P(i / 26 + 0.02, 4 * LW + 56), w = 5 * wave(t, 3, i * 0.17); return <g key={i}><path d={`M${p[0] + 7} ${p[1] + 9}l34 ${10 + w}l-34 14Z`} fill="#2f6a42" opacity={0.3} /><circle cx={p[0]} cy={p[1]} r={6} fill="#fff" /><path d={`M${p[0]} ${p[1] - 10}l36 ${10 + w}l-36 14Z`} fill={i % 2 ? '#ff6f91' : '#ffd84d'} /></g>; })}
      {TR.map(([x, y, s, p], i) => <g key={i}><circle cx={x + 10} cy={y + 13} r={s} fill="#2f6a42" opacity={0.3} />{seq(6, (k) => <circle key={k} cx={x + Math.cos((k / 6) * TAU) * s * 0.52 + 2 * wave(t, 2, p)} cy={y + Math.sin((k / 6) * TAU) * s * 0.52} r={s * 0.5} fill={k % 2 ? '#3a8a4f' : '#459a5a'} />)}<circle cx={x - s * 0.2} cy={y - s * 0.24} r={s * 0.46} fill="#6bbf78" /></g>)}
      <g transform={`translate(960 470) scale(${1 + 0.14 * bt})`}><path d="M0 34C-58 -6 -36 -48 -12 -38C-4 -35 0 -28 0 -22C0 -28 4 -35 12 -38C36 -48 58 -6 0 34Z" fill="#ff6f91" opacity={0} /></g>
    </Sv>
  );
};
