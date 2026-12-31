import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tanah retak selepas hujan: tunas naik, daun membuka, bunga mekar lalu menguncup semula. */
const ease = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const env = (t: number, ph: number) => 0.5 - 0.5 * Math.cos(TAU * (t + ph));
const Bloom: React.FC<{x: number; y: number; h: number; s: number; t: number; ph: number; c: [string, string, string]; n: number}> = ({x, y, h, s, t, ph, c, n}) => {
  const e = env(t, ph), g = 0.3 + 0.7 * ease(e / 0.7), o = ease((e - 0.3) / 0.65), sw = wave(t, 1, ph * 2) * 14 * g, H1 = h * g, tx = sw + 10, ty = -H1;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={14} cy={4} rx={60 * s} ry={12 * s} fill="#2a1026" opacity={0.45} />
      <path d={`M-6 4Q-14 ${-H1 * 0.5} ${tx - 4} ${ty}H${tx + 5}Q0 ${-H1 * 0.5} 8 4Z`} fill="#6f9550" /><path d={`M3 2Q-4 ${-H1 * 0.5} ${tx + 2} ${ty}`} stroke="#c3d97f" strokeWidth={3} fill="none" />
      {[0.18, 0.34, 0.52].map((u, i) => { const q = i % 2 ? 1 : -1, l = 120 * s * g * (1 - i * 0.18), px = tx * u * u - 6 * u, py = ty * u; return <g key={i} transform={`translate(${px} ${py}) rotate(${q * (72 - 34 * g) * (q > 0 ? 0.5 : 0.5) + (q > 0 ? -18 : 198) + wave(t, 2, ph + i * 0.2) * 3}) scale(1 ${q})`}><path d={`M0 0C${l * 0.3} ${-l * 0.32} ${l * 0.8} ${-l * 0.26} ${l} 0C${l * 0.7} ${l * 0.12} ${l * 0.3} ${l * 0.1} 0 0Z`} fill="#4f7d47" /><path d={`M0 0C${l * 0.3} ${-l * 0.32} ${l * 0.8} ${-l * 0.26} ${l} 0C${l * 0.6} ${-l * 0.06} ${l * 0.3} ${-l * 0.04} 0 0Z`} fill="#8ab35c" /></g>; })}
      <g transform={`translate(${tx} ${ty}) rotate(${sw * 0.5})`}>
        {[2, 1, 0].map((k) => Array.from({length: n}, (_, i) => { const a = ((i + (k % 2) * 0.5) / n) * TAU, sp = (0.2 + 0.8 * o) * (1 - k * 0.0), ang = (a * 180) / Math.PI, front = Math.sin(a); const L = (96 - (2 - k) * 15) * s * (0.5 + 0.5 * o), w = (30 - (2 - k) * 4) * s * (0.55 + 0.45 * o); const dx = Math.cos(a) * L * sp, dy = -L * (1 - sp) * 0.95 + front * L * 0.5 * sp - L * 0.18 * sp; const l = Math.hypot(dx, dy), r = (Math.atan2(dy, dx) * 180) / Math.PI; return {k: `${k}${i}`, z: front, el: <g key={`${k}${i}${ang}`} transform={`rotate(${r})`}><path d={`M0 0C${l * 0.2} ${-w} ${l * 0.75} ${-w * 1.05} ${l} 0C${l * 0.75} ${w * 1.05} ${l * 0.2} ${w} 0 0Z`} fill={front < 0 ? c[1] : c[0]} /><path d={`M${l * 0.1} 0H${l * 0.8}`} stroke={c[2]} strokeWidth={2.6} opacity={0.55} /></g>}; })).flat().sort((a, b) => a.z - b.z).map((q) => q.el)}
        <ellipse cy={-14 * s * o} rx={21 * s * (0.3 + 0.7 * o)} ry={15 * s * o} fill="#ffc94a" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${-14 * s * o}l${(i - 4) * 5.5 * s * o} ${(-24 - (i % 2) * 8) * s * o}`} stroke="#ffe59a" strokeWidth={3 * o} strokeLinecap="round" />)}
        <path d={`M${-13 * s} -6Q0 ${16 * s} ${13 * s} -6Q0 ${2} ${-13 * s} -6Z`} fill="#4f7d47" />
      </g>
    </g>
  );
};
export const M318DesertBloom: React.FC = () => {
  const t = (useT() + 0.5) % 1, r = mulberry32(19);
  // jubin tanah retak dalam perspektif
  const px = (gx: number, gz: number): [number, number] => { const z = 1 / (0.16 + gz * 0.13), y = 560 + 118 * z * 0.98; return [960 + (gx - 8) * 118 * z * 0.62, y]; };
  const G = Array.from({length: 18 * 12}, (_, i) => { const x = i % 18, y = Math.floor(i / 18); return px(x - 0.5 + (r() - 0.5) * 0.62, 9.6 - y * 0.92 + (r() - 0.5) * 0.5); });
  const cells = Array.from({length: 17 * 11}, (_, i) => { const x = i % 17, y = Math.floor(i / 17), k = y * 18 + x; return {p: [G[k], G[k + 1], G[k + 19], G[k + 18]], y, c: r()}; });
  return (
    <AbsoluteFill style={{background: '#f4b88a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="0.7"><stop offset="0" stopColor="#5b6aa8" /><stop offset="0.45" stopColor="#c58fb0" /><stop offset="0.85" stopColor="#ffcf9f" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0.5" x2="0" y2="1"><stop offset="0" stopColor="#7b3a3c" /><stop offset="1" stopColor="#3a1626" /></linearGradient>
          <radialGradient id="sun"><stop offset="0" stopColor="#fff3cf" /><stop offset="0.16" stopColor="#ffe5ac" /><stop offset="0.2" stopColor="#ffd9a0" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient>
          <linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd3a4" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd3a4" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#s)" /><circle cx={540} cy={520} r={430 + wave(t, 1) * 12} fill="url(#sun)" />
        <path d="M0 640L210 560L330 590L520 540L760 610L980 570L1210 600L1420 520L1610 580L1760 540L1920 590V700H0Z" fill="#b0708a" /><path d="M0 660Q400 620 900 650T1920 640V720H0Z" fill="#94586f" />
        <rect y={656} width={W} height={430} fill="url(#gd)" />
        {cells.map((c, i) => { const [a, b, d, e] = c.p, mx = (a[0] + b[0] + d[0] + e[0]) / 4, my = (a[1] + b[1] + d[1] + e[1]) / 4, f = c.p.map((q) => [mx + (q[0] - mx) * 0.91, my + (q[1] - my) * 0.88]); if (my < 655 || my > 1200) return null; const k = c.y / 11, L = 62 - k * 14 + c.c * 9;
          const m = (p: number[], q: number[]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; const ms = f.map((q, j) => m(q, f[(j + 1) % 4]));
          const dd = `M${ms[3].join(' ')}${f.map((q, j) => `L${m(ms[(j + 3) % 4], q).join(' ')}Q${q.join(' ')} ${m(q, ms[j]).join(' ')}`).join('')}Z`;
          return <g key={i}><path d={dd} transform={`translate(0 ${3 + k * 13})`} fill="#5a2a30" /><path d={dd} fill={`hsl(${20 + c.c * 8} ${48}% ${L}%)`} /><path d={dd} fill="none" stroke="#ffdcb0" strokeWidth={1 + k * 2} opacity={0.4} /></g>; })}
        <rect y={640} width={W} height={130} fill="url(#hz)" />
        {/* tompok lumut + percik hujan tadi */}
        {[[300, 0.36, 0.86, '#d38bd0'], [520, 0.26, 0.5, '#f0a0c0'], [1010, 0.3, 0.2, '#d38bd0'], [820, 0.24, 0.7, '#fff'], [1300, 0.27, 0.05, '#f0a0c0'], [1720, 0.34, 0.4, '#d38bd0'], [100, 0.28, 0.3, '#f0a0c0'], [1560, 0.25, 0.65, '#fff']].map(([x, s, ph, c], i) => <Bloom key={i} x={x as number} y={730 + (i % 3) * 16} h={(s as number) * 300} s={s as number} t={t} ph={(ph as number) * 0.35 + 0} c={[c as string, '#a95fa8', '#7d3f86']} n={7} />)}
        <Bloom x={420} y={890} h={210} s={0.8} t={t} ph={0.06} c={['#f59ac0', '#d76a9c', '#9f3f74']} n={8} /><Bloom x={1700} y={880} h={260} s={0.85} t={t} ph={0.04} c={['#c79bf0', '#9a6cd0', '#6238a0']} n={8} />
        <Bloom x={960} y={905} h={250} s={0.9} t={t} ph={0.1} c={['#fff0f4', '#e6c0d4', '#b9799e']} n={8} />
        <Bloom x={1330} y={985} h={430} s={1.62} t={t} ph={0} c={['#d56fd0', '#a8449f', '#6f1f74']} n={9} />
        <Bloom x={1560} y={1030} h={230} s={1.1} t={t} ph={0.12} c={['#f59ac0', '#d76a9c', '#9f3f74']} n={8} /><Bloom x={160} y={1030} h={290} s={1.25} t={t} ph={0.09} c={['#c79bf0', '#9a6cd0', '#6238a0']} n={9} /><Bloom x={690} y={1050} h={170} s={1.0} t={t} ph={0.03} c={['#ffcf6a', '#eb9f3c', '#a8601f']} n={8} />
        {Array.from({length: 46}, (_, i) => { const k = 1 + (i % 2), u = (r() + k * t) % 1; return <circle key={i} cx={r() * W + wave(u, 1, r()) * 40} cy={1000 - u * 760} r={2 + r() * 4} fill="#fff0c0" opacity={0.75 * Math.sin(u * Math.PI)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
