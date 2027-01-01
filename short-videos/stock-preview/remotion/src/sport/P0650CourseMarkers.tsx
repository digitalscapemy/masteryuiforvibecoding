import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {ease, fr, mix, pl, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(291), torn = (d: number[][], j: number) => pl(d.flatMap((p, i) => { const q = d[(i + 1) % d.length], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 26)); return seq(n, (k) => [p[0] + ((q[0] - p[0]) * k) / n + (r() - 0.5) * j, p[1] + ((q[1] - p[1]) * k) / n + (r() - 0.5) * j]); }));
const hill = (y: number, a: number, f: number, p: number) => seq(24, (i) => [i * 90 - 60, y - a * Math.sin(i * f + p)]);
const HL = [[560, 70, 0.33, 0.4, '#a9c7b4'], [680, 80, 0.27, 2, '#7fae8a'], [800, 74, 0.3, 4.1, '#5b9468'], [950, 60, 0.24, 1, '#3f7a52']].map(([y, a, f, p, c]) => ({c: c as string, d: torn([...hill(+y, +a, +f, +p), [2010, 1120], [-60, 1120]], 5), w: torn([...hill(+y - 7, +a, +f, +p), [2010, 1120], [-60, 1120]], 9), f: (x: number) => +y - +a * Math.sin(((x + 60) / 90) * +f + +p)}));
const PATCH = seq(26, () => { const k = Math.floor(r() * 4), x = r() * W; return {k, d: torn([[0, 0], [90 + r() * 90, -12], [80 + r() * 90, 50 + r() * 30], [-14, 58]], 7), x, y: HL[k].f(x) + 60 + r() * 30, c: ['#e8d9a8', '#d5c27a', '#8fb56e', '#c9dba6'][Math.floor(r() * 4)], a: (r() - 0.5) * 18}; });
const MK = [[250, 3, 1.35], [620, 2, 0.95], [930, 1, 0.68], [1190, 1, 0.66], [1440, 2, 0.95], [1730, 3, 1.35]];
/** Papan jarak bulat tanpa angka sepanjang bukit; kolaj kertas koyak. */
export const P0650CourseMarkers: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#f3ead6">
      {seq(46, (i) => <path key={i} d={`M${fr(i * 0.618) * W} ${fr(i * 0.377) * H}q${30 + (i % 5) * 9} ${(i % 3) * 8 - 8} ${60 + (i % 4) * 14} 0`} stroke="#d9c9a6" strokeWidth={2} fill="none" opacity={0.6} />)}
      <g transform={`rotate(${5 * wave(t, 1)} 1500 220)`}><path d={TORNSUN[0]} fill="#fffdf6" /><path d={TORNSUN[1]} fill="#e4573d" /></g>
      {[[420, 210, 0], [960, 150, 0.4]].map(([x, y, p], i) => <g key={i} transform={`translate(${x + 44 * wave(t, 1, p)} ${y})`}><path d={CLD[i]} fill="#24405a" opacity={0.15} transform="translate(8 11)" /><path d={CLD[i]} fill={i ? '#ffffff' : '#dbe8ee'} /></g>)}
      {HL.map((h, k) => (
        <g key={k}>
          <path d={h.w} fill="#1e3a2a" opacity={0.18} transform="translate(0 -6)" /><path d={h.w} fill="#fffdf4" /><path d={h.d} fill={h.c} />
          {PATCH.filter((q) => q.k === k).map((q, i) => <path key={i} d={q.d} fill={q.c} opacity={0.85} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`} />)}
          <path d={sm(seq(22, (i) => [i * 96 - 40, h.f(i * 96 - 40) + 26 + k * 8]))} stroke="#fff6df" strokeWidth={10 + k * 7} fill="none" /><path d={sm(seq(22, (i) => [i * 96 - 40, h.f(i * 96 - 40) + 26 + k * 8]))} stroke="#c9563e" strokeWidth={3 + k} strokeDasharray="22 18" strokeDashoffset={-40 * (2 + k) * t} fill="none" />
          {MK.filter((m) => m[1] === k).map(([x, , s], i) => { const j = MK.findIndex((m) => m[0] === x), u = fr(t - j / 9), a = ease(u / 0.22), c = Math.cos(a * TAU), y = h.f(x) + 12, R = 74 * s, back = c < 0; return (
            <g key={i}>
              <path d={`M${x - 7 * s} ${y + 14}L${x - 5 * s} ${y - 230 * s}H${x + 5 * s}L${x + 7 * s} ${y + 14}Z`} fill="#fffdf4" stroke="#5a4331" strokeWidth={5 * s} />
              <g transform={`translate(${x} ${y - 250 * s}) scale(${Math.max(0.05, Math.abs(c))} 1)`}><circle r={R + 9 * s} fill="#1e3a2a" opacity={0.2} cx={9} cy={12} /><circle r={R + 8 * s} fill="#fffdf4" /><circle r={R} fill={back ? '#f0b43c' : ['#e4573d', '#2f6f8f', '#e4573d', '#2f6f8f', '#e4573d', '#2f6f8f'][j]} />{back ? <path d={seq(10, (q) => { const b = (q / 10) * TAU - Math.PI / 2, w = q % 2 ? 0.28 : 0.64; return `${q ? 'L' : 'M'}${Math.cos(b) * R * w} ${Math.sin(b) * R * w}`; }).join('') + 'Z'} fill="#fffdf4" /> : <path d={`M${-R * 0.5} ${-R * 0.4}L${R * 0.02} 0L${-R * 0.5} ${R * 0.4}M${-R * 0.02} ${-R * 0.4}L${R * 0.5} 0L${-R * 0.02} ${R * 0.4}`} stroke="#fffdf4" strokeWidth={17 * s} fill="none" />}</g>
            </g>); })}
          {k > 0 && seq(5, (i) => { const x = 110 + i * 430 + k * 97, y = h.f(x) + 10, s = 0.5 + k * 0.28, w = 3 * wave(t, 2, i * 0.2 + k * 0.1); return MK.some((m) => Math.abs(m[0] - x) < 95) ? null : <g key={i} transform={`translate(${x} ${y}) rotate(${w}) scale(${s})`}><path d="M-5 10V-50H5V10Z" fill="#6b4d36" /><path d="M0 -170L44 -40L-46 -44Z" fill="#fffdf4" /><path d="M0 -160L36 -46L-38 -50Z" fill={mix('#2f6b48', '#8fb56e', fr(i * 0.37 + k * 0.2))} /></g>; })}
        </g>
      ))}
    </Sv>
  );
};
const TORNSUN = [104, 90].map((q) => torn(seq(22, (i) => [1500 + Math.cos((i / 22) * TAU) * q, 220 + Math.sin((i / 22) * TAU) * q]), 7));
const CLD = [0, 1].map(() => torn([[-170, 30], [-150, -16], [-90, -26], [-50, -62], [20, -66], [60, -36], [120, -34], [170, 6], [150, 34]], 9));
