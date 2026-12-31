import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Carta lilin yang jatuh tanpa henti: kamera ikut harga, satu tempoh = 24 lilin dan jatuhan D. */
const N = 24, S = 66, P = N * S, D = 792, HEAD = 1390;
const r = mulberry32(42);
const C = (() => {
  const st = Array.from({length: N}, () => (r() < 0.3 ? 30 + r() * 60 : -(20 + r() * 95)));
  const sum = st.reduce((a, b) => a + b, 0), k = (-D - sum) / N;
  let y = 0;
  return st.map((s) => { const o = y, c = y - (s + k); y = c; return {o, c, hi: Math.min(o, c) - 10 - r() * 38, lo: Math.max(o, c) + 10 + r() * 44, v: 40 + Math.abs(s) * 1.1 + r() * 40}; });
})();
const at = (i: number) => { const m = ((i % N) + N) % N, q = Math.floor(i / N); return {...C[m], q: q * D}; };
const ma = (i: number) => { let s = 0; for (let k = 0; k < 7; k++) { const c = at(i - k); s += c.c + c.q; } return s / 7; };

export const W001CandleDescent: React.FC = () => {
  const t = useT(), pos = t * N, X = (i: number) => HEAD + (i - pos) * S, dy = 470 - pos / N * D;
  const last = Math.floor(pos), fr = pos - last, idx = Array.from({length: 27}, (_, k) => last - 25 + k);
  const live = at(last), L0 = live.o + live.q, wig = Math.sin(fr * Math.PI) * wave(t, 72) * 16, L1 = L0 + (live.c - live.o) * fr + wig, py = L1 + dy;
  const line = idx.slice(0, -1).map((i) => `${X(i)},${ma(i) + dy}`).join(' ');
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 72% 40%, #1b2434 0%, #0c111b 55%, #05070c 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="g1r" x1="0" x2="1"><stop offset="0" stopColor="#ff6a5f" /><stop offset=".45" stopColor="#e5362f" /><stop offset="1" stopColor="#a5181c" /></linearGradient>
          <linearGradient id="g1g" x1="0" x2="1"><stop offset="0" stopColor="#5fe3ae" /><stop offset=".45" stopColor="#22b07d" /><stop offset="1" stopColor="#0e6e50" /></linearGradient>
          <linearGradient id="g1a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff4b40" stopOpacity=".28" /><stop offset="1" stopColor="#ff4b40" stopOpacity="0" /></linearGradient>
          <radialGradient id="g1o"><stop offset="0" stopColor="#ff5a4e" stopOpacity=".75" /><stop offset="1" stopColor="#ff5a4e" stopOpacity="0" /></radialGradient>
          <linearGradient id="g1f" x1="0" x2="1"><stop offset="0" stopColor="#070a11" /><stop offset="1" stopColor="#070a11" stopOpacity="0" /></linearGradient>
        </defs>
        {Array.from({length: 14}, (_, i) => { const y = ((i * 99 - t * D) % 1386 + 1386) % 1386 - 99; return <line key={i} x1={0} x2={W} y1={y} y2={y} stroke="#6f86ad" strokeOpacity={0.13} strokeWidth={2} strokeDasharray="3 9" />; })}
        {Array.from({length: 10}, (_, i) => { const x = ((i * 264 - t * P) % 2640 + 2640) % 2640 - 264; return <line key={i} x1={x} x2={x} y1={0} y2={H} stroke="#6f86ad" strokeOpacity={0.1} strokeWidth={2} />; })}
        <polygon points={`${X(last - 25)},${H} ${line} ${X(last)},${H}`} fill="url(#g1a)" />
        {idx.map((i) => {
          const c = at(i), isL = i === last, x = X(i), up = c.c < c.o; if (i > last) return null;
          const o = c.o + c.q + dy, e = isL ? py : c.c + c.q + dy, f = (isL ? e < o : up) ? 'url(#g1g)' : 'url(#g1r)', w = isL ? Math.min(1, fr * 5) : 1;
          const hi = Math.min(o, e) - (Math.min(c.o, c.c) - c.hi) * (isL ? fr : 1), lo = Math.max(o, e) + (c.lo - Math.max(c.o, c.c)) * (isL ? fr : 1);
          return (
            <g key={i}>
              <rect x={x - 19 * w} y={H - c.v * (isL ? fr : 1)} width={38 * w} height={c.v} fill={up ? '#22b07d' : '#e5362f'} opacity={0.3} />
              <rect x={x - 2.5} y={hi} width={5} height={lo - hi} fill={f} />
              <rect x={x - 21 * w} y={Math.min(o, e)} width={42 * w} height={Math.max(6, Math.abs(e - o))} rx={4} fill={f} />
              <rect x={x - 16 * w} y={Math.min(o, e) + 4} width={5 * w} height={Math.max(0, Math.abs(e - o) - 8)} rx={2} fill="#fff" opacity={0.25} />
            </g>
          );
        })}
        <polyline points={line} fill="none" stroke="#ffc66b" strokeWidth={5} strokeLinejoin="round" opacity={0.9} />
        <line x1={0} x2={W} y1={py} y2={py} stroke="#ff6a5f" strokeWidth={3} strokeDasharray="12 10" opacity={0.75} />
        <circle cx={HEAD} cy={py} r={90 + 14 * wave(t, 10)} fill="url(#g1o)" />
        <path d={`M1700 ${py - 32}H1868a10 10 0 0 1 10 10v44a10 10 0 0 1 -10 10H1700l-30 -32Z`} fill="#e5362f" />
        <path d={`M1790 ${py + 14}l-20 -26h40Z`} fill="#fff" />
        <rect width={320} height={H} fill="url(#g1f)" />
      </svg>
    </AbsoluteFill>
  );
};
