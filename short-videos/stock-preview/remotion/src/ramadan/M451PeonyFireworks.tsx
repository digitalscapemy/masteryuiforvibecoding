import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bunga api peoni mekar di atas tasik gurun, pantulan beralun. */
const HZ = 742;
type P = {a: number; r: number; w: number; k: number};
type Burst = {x: number; y: number; R: number; ph: number; n: number; c: string[]; parts: P[]; kind: number};
const mk = (seed: number, x: number, y: number, R: number, ph: number, kind: number, c: string[]): Burst => {
  const r = mulberry32(seed), parts: P[] = [];
  const rings = kind === 0 ? [[14, 0.42], [22, 0.72], [30, 1]] : kind === 1 ? [[8, 0.5], [40, 1]] : [[12, 0.3], [16, 0.55], [22, 0.78], [26, 1]];
  rings.forEach(([n, q], k) => { for (let i = 0; i < n; i++) parts.push({a: (i + (k % 2) / 2 + (r() - 0.5) * 0.25) / n, r: q * (0.94 + r() * 0.12), w: 0.7 + r() * 0.6, k}); });
  return {x, y, R, ph, n: 1, c, parts, kind};
};
const B: Burst[] = [
  mk(1, 430, 300, 290, 0.9, 0, ['#fff2c4', '#ffb14d', '#ff5f8f']), mk(2, 1500, 260, 320, 0.8, 2, ['#fff', '#ffd9f2', '#f06fd0', '#9a4dff']),
  mk(3, 860, 470, 190, 0.3, 1, ['#fff7d0', '#6fe3d2']), mk(4, 1130, 400, 210, 0.52, 1, ['#fff', '#ffcf5e']),
  mk(5, 420, 400, 240, 0.4, 2, ['#fff', '#bfe9ff', '#63a7ff', '#4d63ff']), mk(6, 1470, 420, 260, 0.2, 0, ['#fff', '#ffd36b', '#ff7a3d']),
];
const LIFE = 0.42;
const Fire: React.FC<{b: Burst; t: number; lite?: boolean}> = ({b, t, lite}) => {
  const a = (((t - b.ph) % 1) + 1) % 1;
  const rise = 0.13, up = 1 - a;
  const els: React.ReactNode[] = [];
  if (up < rise) {
    const q = 1 - up / rise, e = 1 - (1 - q) ** 2.2, y = HZ + (b.y - HZ) * e, y2 = HZ + (b.y - HZ) * Math.max(0, 1 - (1 - q + 0.12) ** 2.2);
    els.push(<path key="r" d={`M${b.x + wave(q, 3) * 3} ${y}L${b.x} ${Math.min(HZ, Math.max(y2, y))}`} stroke="#ffe6a8" strokeWidth={5} strokeLinecap="round" opacity={0.85 * Math.min(1, q * 6)} />);
  }
  if (a < LIFE) {
    const q = a / LIFE, out = 1 - Math.exp(-5.2 * q), prev = 1 - Math.exp(-5.2 * Math.max(0, q - 0.09 - q * 0.12)), fade = Math.min(1, (1 - q) * 2.3), g = 90 * q * q, g0 = 90 * Math.max(0, q - 0.12) ** 2;
    if (q < 0.5) els.push(<circle key="g" cx={b.x} cy={b.y} r={b.R * (0.5 + out)} fill="url(#fl)" opacity={(1 - q * 2) * 0.8} />);
    b.c.forEach((c, k) => {
      let d = '', dots = '';
      for (const p of b.parts) if (p.k === k) {
        const an = p.a * TAU, R = b.R * p.r, x = b.x + Math.cos(an) * R * out, y = b.y + Math.sin(an) * R * out + g, x0 = b.x + Math.cos(an) * R * prev, y0 = b.y + Math.sin(an) * R * prev + g0;
        d += `M${x0.toFixed(1)} ${y0.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`;
        if (!lite) dots += `M${x.toFixed(1)} ${y.toFixed(1)}h.01`;
      }
      els.push(<g key={k} opacity={fade} strokeLinecap="round" fill="none"><path d={d} stroke={c} strokeWidth={lite ? 8 : 4.4} opacity={0.9} />{!lite && <><path d={dots} stroke={c} strokeWidth={24} opacity={0.3} /><path d={dots} stroke="#fff" strokeWidth={6.5 - q * 2} /></>}</g>);
      if (b.kind !== 1) {
        const n = 6 + k * 2, rr = b.R * [0.3, 0.55, 0.8, 0.95][k] * out;
        els.push(<path key={'p' + k} opacity={fade * 0.24} fill={c} d={Array.from({length: n}, (_, i) => { const A = (i / n) * TAU, x = Math.cos(A), y = Math.sin(A); return `M${b.x} ${b.y + g}Q${b.x + (x - y * 0.55) * rr} ${b.y + g + (y + x * 0.55) * rr} ${b.x + x * rr * 1.15} ${b.y + g + y * rr * 1.15}Q${b.x + (x + y * 0.55) * rr} ${b.y + g + (y - x * 0.55) * rr} ${b.x} ${b.y + g}Z`; }).join('')} />);
      }
    });
  }
  return <g>{els}</g>;
};
const STARS = (() => { const r = mulberry32(9); return Array.from({length: 150}, () => ({x: r() * W, y: r() * 640, s: 0.7 + r() * 1.6, p: r()})); })();
const RIP = (() => { const r = mulberry32(19); return Array.from({length: 120}, () => { const q = r(); return {x: r() * W, y: HZ + 8 + q * q * 320, w: 30 + q * 170 * (0.5 + r()), p: r(), k: 1 + Math.floor(r() * 2)}; }); })();
const Palm: React.FC<{x: number; y: number; s: number; t: number; b: number}> = ({x, y, s, t, b}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#070819">
    <path d={`M-9 0Q${b * 0.2} -120 ${b - 4} -232L${b + 5} -232Q${b * 0.5 + 8} -110 10 0Z`} />
    {[-178, -150, -122, -92, -60, -32, -4, 22, 200].map((a, i) => <path key={i} transform={`translate(${b} -232) rotate(${a + wave(t, 1, i * 0.1) * 2.5})`} d="M0 -3C40 -26 92 -18 126 24L112 16L104 26L94 10L84 22L74 6L62 18L52 3L40 14L30 2L18 10L0 6Z" />)}
  </g>
);

export const M451PeonyFireworks: React.FC = () => {
  const t = useT();
  const lit = B.reduce((s, b) => { const a = (((t - b.ph) % 1) + 1) % 1; return s + Math.exp(-((a - 0.05) ** 2) / 0.006); }, 0);
  return (
    <AbsoluteFill style={{background: '#0a0b2a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#080a26" /><stop offset=".55" stopColor="#1c1a55" /><stop offset=".85" stopColor="#57307a" /><stop offset="1" stopColor="#a34e80" /></linearGradient>
          <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d3f77" /><stop offset=".3" stopColor="#2a2258" /><stop offset="1" stopColor="#070922" /></linearGradient>
          <radialGradient id="fl"><stop offset="0" stopColor="#fff" stopOpacity=".7" /><stop offset=".3" stopColor="#ffd6f0" stopOpacity=".28" /><stop offset="1" stopColor="#ff9fd0" stopOpacity="0" /></radialGradient>
          <linearGradient id="du" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b2a68" /><stop offset="1" stopColor="#1a1440" /></linearGradient>
          <clipPath id="lk"><rect y={HZ} width={W} height={H - HZ} /></clipPath>
        </defs>
        <rect width={W} height={HZ} fill="url(#sky)" />
        {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={0.35 + 0.3 * wave(t, 2, s.p)} />)}
        {B.map((b, i) => <Fire key={i} b={b} t={t} />)}
        <path d={`M0 ${HZ}V676Q220 600 470 668T960 690Q1200 706 1420 640T1920 662V${HZ}Z`} fill="url(#du)" />
        <path d={`M0 676Q220 600 470 668Q300 660 210 ${HZ}H0ZM1420 640Q1640 590 1920 662V${HZ}H1500Q1490 680 1420 640Z`} fill="#c06a9a" opacity={0.12 + 0.12 * lit} />
        <rect y={HZ} width={W} height={H - HZ} fill="url(#lake)" />
        <g clipPath="url(#lk)">
          <g transform={`translate(0 ${HZ * 1.62}) scale(1 -.62)`} opacity={0.5}>{B.map((b, i) => <Fire key={i} b={b} t={t} lite />)}</g>
          {RIP.map((r, i) => <path key={i} d={`M${r.x - r.w + wave(t, r.k, r.p) * 26} ${r.y}q${r.w} ${3 + r.w * 0.02} ${r.w * 2} 0q${-r.w} ${-3 - r.w * 0.02} ${-r.w * 2} 0Z`} fill={i % 3 ? '#0b0c2e' : '#ffc4e4'} opacity={i % 3 ? 0.55 : 0.1 + 0.12 * lit} />)}
        </g>
        <path d={`M0 ${HZ}H${W}`} stroke="#ffb7d6" strokeWidth={2} opacity={0.35} />
        <path d="M0 1080V850Q160 820 330 900T640 1080ZM1920 1080V830Q1700 830 1560 930T1330 1080Z" fill="#070819" />
        <Palm x={96} y={880} s={1.05} t={t} b={46} /><Palm x={190} y={890} s={0.72} t={t} b={-24} /><Palm x={1800} y={860} s={1.1} t={t} b={-54} />
        <path d="M0 850Q160 820 330 900M1920 830Q1700 830 1560 930" stroke="#ff9fcb" strokeWidth={3} fill="none" opacity={0.18 + 0.2 * lit} />
      </svg>
    </AbsoluteFill>
  );
};
