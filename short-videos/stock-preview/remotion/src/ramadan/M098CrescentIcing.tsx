import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Biskut bulan sabit dan bintang: aising mengalir masuk bentuk, manik gula jatuh, atas kain gingham. */
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const cres = (k: number) => { const R = 128 * k, r = 98 * k, ox = 58 * k; const x = (R * R - r * r + ox * ox) / (2 * ox), y = Math.sqrt(Math.max(1, R * R - x * x)); return `M${x} ${-y}A${R} ${R} 0 1 0 ${x} ${y}A${r} ${r} 0 1 1 ${x} ${-y}Z`; };
const star = (R: number, r: number, n = 8) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU - Math.PI / 2, q = i % 2 ? r : R; d += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return d + 'Z'; };
const dome = 'M-92 82V-6C-92 -60 -30 -74 0 -118C30 -74 92 -60 92 -6V82Q92 94 80 94H-80Q-92 94 -92 82Z';
const IC = [['#8fd9c4', '#c9f3e6', '#4fae98'], ['#ffc2d1', '#ffe6ec', '#e27f9b'], ['#fff6e6', '#ffffff', '#d9bf98'], ['#c7b6f2', '#e8dfff', '#8f78cf'], ['#ffe08a', '#fff3c8', '#d9a93a']];
const IT = [[1010, 220, 0, -18, 0], [1330, 190, 1, 8, 1], [1650, 250, 0, 26, 3], [1180, 500, 2, -6, 2], [1490, 520, 1, -12, 0], [1790, 560, 2, 10, 1], [1000, 800, 1, 14, 4], [1310, 830, 0, -32, 1], [1630, 850, 0, 140, 2]].map((q, i) => ({x: q[0], y: q[1], k: q[2], a: q[3], c: q[4], ph: i / 9}));
const SPR = (() => { const r = mulberry32(4); return Array.from({length: 15}, () => { const a = r() * TAU; return {a, d: Math.sqrt(r()), q: r(), r: r() * 180, c: Math.floor(r() * 4)}; }); })();
const CRB = (() => { const r = mulberry32(14); return Array.from({length: 80}, () => ({x: 850 + r() * 1080, y: r() * H, s: 2 + r() * 6})); })();

export const M098CrescentIcing: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e4f7ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><pattern id="gh" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#f3fcf8" /><rect width="60" height="120" fill="#9fdcc8" opacity="0.45" /><rect width="120" height="60" fill="#9fdcc8" opacity="0.45" /></pattern>
          <linearGradient id="ck" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2c07a" /><stop offset="0.6" stopColor="#dd9c50" /><stop offset="1" stopColor="#b8742e" /></linearGradient>
          <linearGradient id="fd" x1="0" x2="1"><stop offset="0" stopColor="#f6fdfa" stopOpacity="0.93" /><stop offset="0.36" stopColor="#f6fdfa" stopOpacity="0.8" /><stop offset="0.46" stopColor="#f6fdfa" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#gh)" /><rect width={W} height={H} fill="url(#fd)" />
        {/* kertas pembakar */}
        <path d="M846 34L1902 22L1918 1050L862 1062Z" fill="#7fae9e" opacity={0.35} transform="translate(12 16)" /><path d="M846 34L1902 22L1918 1050L862 1062Z" fill="#fffaf0" /><path d="M846 34L1902 22L1906 60L852 70Z" fill="#f2e8d4" opacity={0.7} />
        {CRB.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r={c.s} fill="#dba765" opacity={0.6} />)}
        {IT.map((q, i) => {
          const p = (((t - q.ph) % 1) + 1) % 1, ln = sm(p / 0.16), fl = sm((p - 0.12) / 0.2), out = sm((p - 0.88) / 0.11), c = IC[q.c], o = 1 - out;
          const shp = q.k === 0 ? cres(1.12) : q.k === 1 ? star(136, 96) : dome, inn = q.k === 0 ? cres(0.92) : q.k === 1 ? star(110, 77) : dome, isc = q.k === 2 ? 0.84 : 1, R = q.k === 0 ? 124 : 100;
          return <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a + wave(t, 1, q.ph) * 2})`}>
            <path d={shp} fill="#8a5a24" opacity={0.3} transform={`rotate(${-q.a}) translate(10 14) rotate(${q.a})`} strokeLinejoin="round" stroke="#8a5a24" strokeWidth={12} /><path d={shp} fill="url(#ck)" stroke="url(#ck)" strokeWidth={14} strokeLinejoin="round" /><path d={shp} fill="none" stroke="#b8742e" strokeWidth={4} strokeLinejoin="round" opacity={0.55} transform="scale(1.03)" />
            <clipPath id={`k${i}`}><path d={inn} transform={`scale(${isc})`} /></clipPath>
            {o > 0 && <g opacity={o}>
              <g clipPath={`url(#k${i})`}>{fl > 0 && [[-70, 0], [q.k === 0 ? -40 : 60, q.k === 0 ? -80 : 20], [q.k === 0 ? -40 : 0, q.k === 0 ? 80 : -40], [0, 60]].map((b, n) => <circle key={n} cx={b[0]} cy={b[1]} r={fl * 178} fill={c[0]} />)}{fl > 0.95 && <path d={inn} transform={`scale(${isc})`} fill={c[0]} />}<g transform={`rotate(${-q.a}) translate(${-260 + 640 * sm((p - 0.42) / 0.2)} 0)`}><path d="M-30 -200H40L-10 200H-80Z" fill="#fff" opacity={0.45} /></g></g>
              <path d={inn} transform={`scale(${isc}) translate(2 4)`} fill="none" stroke={c[2]} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${ln} 2`} opacity={ln > 0.001 ? 0.7 : 0} /><path d={inn} transform={`scale(${isc})`} fill="none" stroke={c[1]} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${ln} 2`} opacity={ln > 0.001 ? 1 : 0} />
              {/* hiasan */}
              {SPR.map((s, n) => { const e = (p - 0.34 - s.q * 0.16) / 0.07; if (e <= 0) return null; const f = Math.min(1, e), a = q.k === 0 ? Math.PI * (0.58 + (n / 14) * 0.84) : s.a, d = q.k === 0 ? 96 + (s.d - 0.5) * 34 : s.d * (R - 42); return <g key={n} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) rotate(${-q.a}) translate(0 ${-(1 - f * f) * 130}) rotate(${s.r})`} opacity={Math.min(1, e * 4)}>{s.c < 2 ? <><circle cx={1.6} cy={2.6} r={8} fill={c[2]} opacity={0.6} /><circle r={7.6} fill={s.c ? '#fff' : '#f2c14e'} /><circle cx={-2.4} cy={-2.4} r={2.3} fill="#fff" /></> : <rect x={-11} y={-3.4} width={22} height={7} rx={3.5} fill={s.c === 2 ? '#ff7f9c' : '#5fb8a0'} />}</g>; })}
            </g>}
          </g>; })}
        {/* mangkuk aising kiri bawah */}
        <g transform="translate(560 960)"><circle cx={12} cy={16} r={150} fill="#5a9484" opacity={0.3} /><circle r={146} fill="#fff" /><circle r={128} fill="#e8f3ee" /><circle r={120} fill="#ffc2d1" /><g transform={`rotate(${360 * t})`}><path d="M-84 0C-84 -60 -20 -90 30 -66C80 -40 70 30 20 44C-20 54 -44 20 -26 -8C-14 -26 10 -20 10 -2" stroke="#ffe6ec" strokeWidth={17} fill="none" strokeLinecap="round" /></g><path d="M-110 -70A130 130 0 0 1 -30 -128" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
