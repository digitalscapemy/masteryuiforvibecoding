import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lemang: buluh bersandar pada palang di tepi api papercut berlapis, malam di pinggir hutan. */
const N = 9, X0 = 420, DX = 136, RAILY = 372;
// lapisan api kertas: tepi lidah api berkala melintang
const tongues = (n: number, y: number, h: number, sp: number, t: number, k: number, ph: number, seed: number) => {
  const r = mulberry32(seed), x0 = 960 - (n * sp) / 2; let d = `M${x0 - 60} 1100L${x0 - 40} ${y}`;
  for (let i = 0; i < n; i++) { const a = r(), hh = h * (0.62 + a * 0.55) * (1 - 0.38 * Math.abs(i / (n - 1) - 0.5) * 2) * (1 + 0.2 * wave(t, k + (i % 3), ph + i * 0.29)), x = x0 + i * sp, s = 26 * wave(t, k, ph + i * 0.17) + (a - 0.5) * 30; d += `C${x + sp * 0.02} ${y - hh * 0.3} ${x + sp * 0.12 + s * 0.3} ${y - hh * 0.62} ${x + sp * 0.44 + s} ${y - hh}C${x + sp * 0.62 + s * 0.5} ${y - hh * 0.66} ${x + sp * 0.98} ${y - hh * 0.34} ${x + sp} ${y}`; }
  return d + `L${x0 + n * sp + 60} 1100Z`;
};
const LEAF = (() => { const r = mulberry32(6); return Array.from({length: 34}, (_, i) => ({s: i % 2 ? 1 : -1, x: r(), y: r(), a: r(), l: 130 + r() * 190, p: r()})); })();
const SP = (() => { const r = mulberry32(15); return Array.from({length: 54}, () => ({x: 380 + r() * 1160, p: r(), k: 1 + Math.floor(r() * 3), s: 3 + r() * 6, q: r()})); })();
const STAR = (() => { const r = mulberry32(2); return Array.from({length: 40}, () => ({x: r() * W, y: r() * 330, s: 3 + r() * 6, p: r()})); })();

const Paper: React.FC<{d: string; c: string; sh?: number; e?: string}> = ({d, c, sh = 9, e}) => <g><path d={d} fill="#02060c" opacity={0.36} transform={`translate(${sh * 0.5} ${sh * 1.1})`} /><path d={d} fill={c} /><path d={d} fill="none" stroke={e ?? '#fff'} strokeWidth={2.2} opacity={0.3} /></g>;

export const M025LemangFire: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0c1f2e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3f7a34" /><stop offset="0.3" stopColor="#9ccb58" /><stop offset="0.6" stopColor="#5f9a3e" /><stop offset="1" stopColor="#23501f" /></linearGradient>
          <linearGradient id="ch" x1="0" y1="0" x2="0" y2="1"><stop offset="0.45" stopColor="#2a1408" stopOpacity="0" /><stop offset="0.8" stopColor="#3a1a0a" stopOpacity="0.75" /><stop offset="1" stopColor="#170a05" stopOpacity="0.95" /></linearGradient>
          <linearGradient id="wm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a3c" stopOpacity="0" /><stop offset="1" stopColor="#ff8a2c" stopOpacity="0.55" /></linearGradient>
          <radialGradient id="gl" gradientUnits="userSpaceOnUse" cx="960" cy="900" r="900"><stop offset="0" stopColor="#ff8a2c" stopOpacity="0.6" /><stop offset="1" stopColor="#ff8a2c" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#0c1f2e" />
        {STAR.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) scale(${s.s * (0.7 + 0.3 * wave(t, 2, s.p)) / 8})`} d="M0 -9L2.5 -2.5L9 0L2.5 2.5L0 9L-2.5 2.5L-9 0L-2.5 -2.5Z" fill="#cfe4e4" opacity={0.7} />)}
        <Paper d="M0 420C160 330 300 380 420 300C560 210 700 330 860 280C1040 220 1180 330 1340 262C1500 200 1640 320 1920 250V1100H0Z" c="#12303d" /><Paper d="M0 540C200 440 340 520 520 440C760 360 900 480 1120 420C1340 360 1520 470 1920 400V1100H0Z" c="#173f45" />
        <rect width={W} height={H} fill="url(#gl)" opacity={0.85 + 0.15 * wave(t, 3)} />
        {/* pokok pisang/hutan kiri kanan */}
        {LEAF.map((l, i) => { const x = l.s < 0 ? -30 + l.x * 190 : W + 30 - l.x * 190, y = 250 + l.y * 760, a = (l.s < 0 ? -58 + l.a * 90 : 180 + 58 - l.a * 90) + 4 * wave(t, 1, l.p), L = l.l; return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><Paper sh={6} d={`M0 0C${L * 0.25} ${-L * 0.3} ${L * 0.75} ${-L * 0.24} ${L} 0C${L * 0.75} ${L * 0.24} ${L * 0.25} ${L * 0.3} 0 0Z`} c={['#1f5a48', '#2a6f4e', '#184a44'][i % 3]} /><path d={`M8 0H${L * 0.92}`} stroke="#6fae7a" strokeWidth={3} opacity={0.5} /></g>; })}
        <Paper d="M0 948C400 912 1500 912 1920 950V1100H0Z" c="#3a2418" />
        {/* api belakang */}
        <Paper d={tongues(11, 940, 420, 124, t, 2, 0.1, 5)} c="#a8261c" e="#ff8a5a" sh={12} /><Paper d={tongues(12, 950, 330, 106, t, 3, 0.5, 9)} c="#e0481e" e="#ffb27a" sh={12} />
        {/* palang */}
        {[[300, 1], [1620, 1]].map(([x], i) => <Paper key={i} d={`M${x - 15} 990L${x - 12} ${RAILY - 56}L${x - 34} ${RAILY - 86}L${x - 20} ${RAILY - 96}L${x} ${RAILY - 34}L${x + 20} ${RAILY - 96}L${x + 34} ${RAILY - 86}L${x + 12} ${RAILY - 56}L${x + 15} 990Z`} c="#6b4326" />)}
        <Paper d={`M226 ${RAILY - 18}C700 ${RAILY - 30} 1200 ${RAILY - 8} 1694 ${RAILY - 20}V${RAILY + 8}C1200 ${RAILY + 20} 700 ${RAILY - 2} 226 ${RAILY + 10}Z`} c="#8a5832" />
        {/* buluh lemang: berputar pada paksi, buku + garis bergerak melintang */}
        {Array.from({length: N}, (_, i) => {
          const x = X0 + i * DX, L = 660, lean = -5 + (i % 3) * 1.6 + 1.1 * wave(t, 1, i * 0.13), w = 41, rt = t * 2 + i * 0.37;
          return <g key={i} transform={`translate(${x} ${RAILY - 96 + (i % 2) * 16}) rotate(${lean})`}>
            <path d={`M${-w} 0H${w}V${L}H${-w}Z`} fill="#02060c" opacity={0.4} transform="translate(13 10)" />
            {/* daun pisang + pulut */}
            <path d={`M${-w + 5} 6C${-w - 8} -30 ${-w + 12} -54 -14 -44C-6 -66 14 -62 18 -44C${w - 8} -54 ${w + 8} -26 ${w - 5} 6Z`} fill="#7fc36a" /><ellipse cy={-10} rx={25} ry={11} fill="#fff6e0" /><path d="M-12 -40L-6 -14M18 -40L10 -14" stroke="#3f7a34" strokeWidth={3} />
            <path d={`M${-w} 0C${-w} 14 ${w} 14 ${w} 0V${L}C${w} ${L + 16} ${-w} ${L + 16} ${-w} ${L}Z`} fill="url(#bm)" /><path d={`M${-w} 0C${-w} 14 ${w} 14 ${w} 0C${w} -9 ${-w} -9 ${-w} 0Z`} fill="#dff0a8" opacity={0.85} />
            {[0.3, 0.64].map((q) => <g key={q}><path d={`M${-w - 3} ${L * q}Q0 ${L * q + 18} ${w + 3} ${L * q}V${L * q + 13}Q0 ${L * q + 31} ${-w - 3} ${L * q + 13}Z`} fill="#c9e08a" /><path d={`M${-w - 3} ${L * q + 13}Q0 ${L * q + 31} ${w + 3} ${L * q + 13}`} stroke="#23501f" strokeWidth={3.5} fill="none" /></g>)}
            {Array.from({length: 7}, (_, k) => { const an = TAU * (rt + k / 7), z = Math.cos(an), sx = Math.sin(an) * w * 0.94; return z > 0.05 && <path key={k} d={`M${sx} ${34 + (k * 53) % 90}V${L * 0.3 - 10}M${sx} ${L * 0.36 + (k * 31) % 60}V${L * 0.62}`} stroke={k % 2 ? '#e2f2a4' : '#2f6428'} strokeWidth={4 * z} opacity={0.55} strokeLinecap="round" />; })}
            <path d={`M${-w} 0V${L}C${-w} ${L + 16} ${w} ${L + 16} ${w} ${L}V0Z`} fill="url(#ch)" /><path d={`M${-w} ${L * 0.3}V${L}C${-w} ${L + 16} ${w} ${L + 16} ${w} ${L}V${L * 0.3}Z`} fill="url(#wm)" opacity={0.7 + 0.3 * wave(t, 4, i * 0.2)} />
          </g>;
        })}
        {/* api depan */}
        <Paper d={tongues(14, 985, 250, 92, t, 3, 0.3, 21)} c="#ff7a22" e="#ffd08a" sh={11} /><Paper d={tongues(15, 1010, 176, 82, t, 4, 0.8, 33)} c="#ffb02e" e="#fff0b4" sh={9} /><Paper d={tongues(16, 1036, 108, 72, t, 5, 0.2, 41)} c="#ffe07a" e="#fff" sh={7} />
        {/* kayu + batu */}
        {[[420, 1040, -7], [700, 1056, 5], [980, 1044, -4], [1250, 1058, 6], [1500, 1042, -6]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><Paper sh={8} d="M-170 -24H160V26H-170Z" c={i % 2 ? '#55301b' : '#6b3d21'} /><ellipse cx={160} cy={1} rx={13} ry={25} fill="#d99a5a" /><path d="M-150 -8H120M-130 10H140" stroke="#2a150a" strokeWidth={4} opacity={0.6} /></g>)}
        {SP.map((s, i) => { const u = (t * s.k + s.p) % 1, z = s.s * Math.sin(Math.PI * u); return <path key={i} transform={`translate(${s.x + 60 * Math.sin(TAU * (u + s.q))} ${960 - u * 840}) rotate(${u * 360})`} d={`M0 ${-z}L${z} 0L0 ${z}L${-z} 0Z`} fill={s.q > 0.5 ? '#ffd15a' : '#ff8a3c'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
