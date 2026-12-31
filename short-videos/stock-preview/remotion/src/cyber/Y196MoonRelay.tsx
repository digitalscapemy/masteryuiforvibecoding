import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Voxel: stesen geganti di bulan; piring berpaling dan menghantar denyut data ke Bumi. */
const S = 36, P = (x: number, y: number, z = 0): [number, number] => [830 + (x - y) * S * 0.866, 365 + (x + y) * S * 0.5 - z * S];
const mix = (a: string, b: string, k: number) => '#' + [0, 1, 2].map((i) => { const p = (c: string) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return Math.round(p(a) + (p(b) - p(a)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0'); }).join('');
const V: React.FC<{x: number; y: number; z: number; w?: number; d?: number; h?: number; c: string}> = ({x, y, z, w = 1, d = 1, h = 1, c}) => { const q = (a: number, b: number, e: number) => P(a, b, e).map((v) => v.toFixed(1)).join(','); return <g><polygon points={`${q(x, y + d, z)} ${q(x + w, y + d, z)} ${q(x + w, y + d, z + h)} ${q(x, y + d, z + h)}`} fill={mix(c, '#1a1440', 0.3)} /><polygon points={`${q(x + w, y, z)} ${q(x + w, y + d, z)} ${q(x + w, y + d, z + h)} ${q(x + w, y, z + h)}`} fill={mix(c, '#1a1440', 0.52)} /><polygon points={`${q(x, y, z + h)} ${q(x + w, y, z + h)} ${q(x + w, y + d, z + h)} ${q(x, y + d, z + h)}`} fill={c} /></g>; };
const N = 17, r0 = mulberry32(196), hs = Array.from({length: 400}, () => r0());
const CR = [[3, 13, 2.2], [13.5, 13, 1.7], [2.5, 4, 1.5]];
const ht = (x: number, y: number) => { let h = Math.floor(hs[(x * 31 + y * 17) % 400] * 1.9) * 0.24; for (const [a, b, r] of CR) { const d = Math.hypot(x + 0.5 - a, y + 0.5 - b); if (d < r) h = -0.75; else if (d < r + 1) h = 0.8; } return Math.abs(x - 7.5) < 3.6 && Math.abs(y - 7.5) < 3.6 ? 0 : h; };
const ST = Array.from({length: 130}, () => ({x: r0() * W, y: r0() * H, s: 3 + r0() * 4, p: r0(), k: 1 + Math.floor(r0() * 3)}));
// Bumi piksel
const EA = Array.from({length: 21 * 21}, (_, i) => [i % 21 - 10, Math.floor(i / 21) - 10]).filter(([x, y]) => x * x + y * y <= 104);

export const Y196MoonRelay: React.FC = () => {
  const t = useT();
  const EX = 1570, EY = 260, px = 15, sh = t * 42;
  const land = (x: number, y: number) => { const u = ((x + sh) % 42 + 42) % 42; return Math.sin(u * TAU42 * 2 + Math.sin(y * 0.4) * 1.3) + Math.sin(u * TAU42 * 3 - y * 0.35 + 1) * 0.8 > 0.35; };
  const yaw = wave(t, 1) * 0.35, el = 0.62;
  // piring voxel: kubus kecil mengikut paraboloid, disusun ikut kedalaman
  const n = [Math.cos(yaw - 0.45) * Math.cos(el), Math.sin(yaw - 0.45) * Math.cos(el), Math.sin(el)], u = [-Math.sin(yaw - 0.45), Math.cos(yaw - 0.45), 0], v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
  const D = [9, 6.6, 5.6], cells = Array.from({length: 15 * 15}, (_, i) => [(i % 15) - 7, Math.floor(i / 15) - 7]).filter(([a, b]) => Math.hypot(a, b) < 7.3).map(([a, b]) => { const r = Math.hypot(a, b), p = 0.44, dp = (r * p) ** 2 * 0.13; return {q: [0, 1, 2].map((k) => D[k] + u[k] * a * p + v[k] * b * p + n[k] * dp), r}; }).sort((a, b) => a.q[0] + a.q[1] + a.q[2] * 0.4 - b.q[0] - b.q[1] - b.q[2] * 0.4);
  const f = [0, 1, 2].map((k) => D[k] + n[k] * 2.5), F = P(f[0], f[1], f[2]);
  return (
    <AbsoluteFill style={{background: '#120e33'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0c0a28" /><stop offset=".6" stopColor="#1f1850" /><stop offset="1" stopColor="#3b2a78" /></linearGradient><radialGradient id="eg"><stop offset=".45" stopColor="#5fb6ff" stopOpacity=".45" /><stop offset="1" stopColor="#5fb6ff" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{ST.map((s, i) => <rect key={i} x={s.x} y={s.y} width={s.s} height={s.s} fill={i % 7 ? '#fff' : '#ffd98a'} opacity={0.45 + 0.45 * wave(t, s.k, s.p)} />)}
        <circle cx={EX} cy={EY} r={290} fill="url(#eg)" />{EA.map(([x, y]) => { const cl = Math.sin((x + sh * 1) * TAU42 * 4 + y * 0.9) > 0.86, c = cl ? '#ffffff' : land(x, y) ? '#5fc47a' : '#3f8fe8', d = Math.max(0, (x + y) / 20 + 0.1); return <rect key={`${x}${y}`} x={EX + x * px - px / 2} y={EY + y * px - px / 2} width={px + 0.6} height={px + 0.6} fill={mix(c, '#0f1a4a', d * 1.1)} />; })}
        {/* pautan data */}
        {Array.from({length: 11}, (_, i) => { const q = (i / 11 + t * 2 / 1) % 1, x = F[0] + (EX - 120 - F[0]) * q, y = F[1] + (EY + 60 - F[1]) * q, w = i % 3 ? 15 : 24; return <rect key={i} x={x - w / 2} y={y - w / 2} width={w} height={w} fill={i % 3 ? '#7dfcff' : '#fff'} opacity={Math.min(1, q * 9, (1 - q) * 9) * 0.95} />; })}
        {/* tanah bulan */}
        {Array.from({length: N * N}, (_, i) => { const y = Math.floor(i / N), x = i % N, h = ht(x, y), edge = x === N - 1 || y === N - 1, q = hs[(i * 7) % 400]; return <V key={i} x={x} y={y} z={edge ? -2.2 : h - 0.75} h={edge ? h + 2.2 : 0.75} c={mix(h < -0.5 ? '#8a86a8' : '#c9c6da', '#ffffff', q * 0.26)} />; })}
        {/* landasan + modul */}
        <V x={5} y={5} z={0} w={6.6} d={6.6} h={0.16} c="#8f8ab8" />
        <V x={5.2} y={9.6} z={0.16} w={1.7} d={1.7} h={1.3} c="#f3f1ff" /><V x={5.5} y={9.9} z={1.46} w={1.1} d={1.1} h={0.4} c="#ff9d5c" />{[0, 1].map((k) => <polygon key={k} points={[[5.45 + k * 0.7, 11.31, 0.55], [5.95 + k * 0.7, 11.31, 0.55], [5.95 + k * 0.7, 11.31, 1.1], [5.45 + k * 0.7, 11.31, 1.1]].map((p) => P(p[0], p[1], p[2]).join(',')).join(' ')} fill="#ffe08a" opacity={0.6 + 0.4 * wave(t, 2, k * 0.4)} />)}
        {/* panel suria */}
        {[0, 1].map((k) => <g key={k}><V x={12.2} y={6 + k * 2.6} z={0} w={0.3} d={0.3} h={1} c="#d9d6ee" /><V x={11.4} y={5.2 + k * 2.6} z={1} w={1.9} d={2.1} h={0.16} c="#3f6fe8" />{[1, 2, 3].map((q) => <path key={q} d={`M${P(11.4, 5.2 + k * 2.6 + q * 0.52, 1.17).join(' ')}L${P(13.3, 5.2 + k * 2.6 + q * 0.52, 1.17).join(' ')}`} stroke="#bcd3ff" strokeWidth={2.6} />)}</g>)}
        {/* menara piring */}
        <V x={7.6} y={7.2} z={0.16} w={2.4} d={2.4} h={0.7} c="#7a5cf0" /><V x={8.2} y={7.6} z={0.86} w={1.2} d={1.2} h={2.4} c="#efecff" />{[0, 1, 2].map((k) => <polygon key={k} points={[[8.45, 8.81, 1.2 + k * 0.66], [9.15, 8.81, 1.2 + k * 0.66], [9.15, 8.81, 1.5 + k * 0.66], [8.45, 8.81, 1.5 + k * 0.66]].map((p) => P(p[0], p[1], p[2]).join(',')).join(' ')} fill="#5dffb0" opacity={0.25 + 0.75 * Math.max(0, wave(t, 4, -k * 0.18))} />)}<V x={8.4} y={7.4} z={3.26} w={0.8} d={0.8} h={1.2} c="#a99be8" />
        {cells.map((c, i) => <V key={i} x={c.q[0] - 0.24} y={c.q[1] - 0.24} z={c.q[2] - 0.24} w={0.48} d={0.48} h={0.48} c={c.r > 6.2 ? '#ff9d5c' : (Math.round(c.r) % 2 ? '#ffffff' : '#e3dfff')} />)}
        {[0, 1, 2, 3].map((k) => <V key={k} x={D[0] + n[0] * (0.6 + k * 0.6) - 0.1} y={D[1] + n[1] * (0.6 + k * 0.6) - 0.1} z={D[2] + n[2] * (0.6 + k * 0.6) - 0.1} w={0.2} d={0.2} h={0.2} c="#cfcaf0" />)}<V x={f[0] - 0.24} y={f[1] - 0.24} z={f[2] - 0.24} w={0.48} d={0.48} h={0.48} c={wave(t, 8) > 0 ? '#7dfcff' : '#ffffff'} />
        {/* rover */}
        {(() => { const k = 0.5 + 0.5 * wave(t, 1, 0.3), x = 6 + k * 5; return <g>{[0, 0.8].map((q) => <V key={q} x={x + q} y={13.1} z={0.5} w={0.42} d={0.3} h={0.42} c="#4a4478" />)}<V x={x - 0.1} y={12.3} z={0.82} w={1.5} d={0.95} h={0.42} c="#ff9d5c" /><V x={x + 0.9} y={12.6} z={1.24} w={0.18} d={0.18} h={0.7} c="#fff" /><V x={x + 0.8} y={12.5} z={1.9} w={0.4} d={0.4} h={0.26} c="#7dfcff" />{[0, 0.8].map((q) => <V key={q} x={x + q} y={13.2} z={0.42} w={0.42} d={0.16} h={0.46} c="#6b63a8" />)}</g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
const TAU42 = (Math.PI * 2) / 42;
