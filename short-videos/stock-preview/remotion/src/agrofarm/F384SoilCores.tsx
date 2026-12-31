import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Flat-lay cerah: tujuh tiub teras tanah berlapis atas meja putih, lampu imbas meluncur, tiub berguling perlahan pada rak. */
const r0 = mulberry32(384);
const PAL = [['#3b2416', '#6b4226', '#a8703f', '#d9a566', '#ecd3a4'], ['#2c211d', '#54382b', '#8f4a2e', '#c0653a', '#e39a63'], ['#33261a', '#7a5a34', '#b08a4e', '#cfc08a', '#a9b0a2'], ['#241c19', '#443430', '#6f5a55', '#a08c82', '#d6c8ba'], ['#40200f', '#7d3b1c', '#b5522a', '#d9793f', '#f0b07a'], ['#2f2a18', '#5c5428', '#8c7f45', '#bfae74', '#e6dcb0'], ['#301a14', '#613325', '#94573a', '#c08a63', '#e2bf9a']];
const TW = 118, TL = 640, X0 = 330, DX = 210, Y0 = 130;
const CORE = PAL.map((p, i) => { const r = mulberry32(500 + i), cut = [0, 0.13 + r() * 0.07, 0.34 + r() * 0.08, 0.56 + r() * 0.08, 0.77 + r() * 0.07, 1]; return {p, cut, n: Array.from({length: 170}, () => ({y: r(), a: r(), s: 1.6 + r() * r() * 9, q: 0.5 + r() * 0.5, d: r() > 0.5, k: r()})), w: Array.from({length: 5}, () => r())}; });
const SPECK = Array.from({length: 70}, () => ({x: r0() * W, y: 800 + r0() * 260, s: 1.5 + r0() * 6, c: ['#a8703f', '#6b4226', '#d9a566'][Math.floor(r0() * 3)]}));

export const F384SoilCores: React.FC = () => {
  const t = useT(), roll = t, sx = 960 - Math.cos(TAU * t) * 800;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e3e0d9" /></linearGradient>
        <linearGradient id="cy" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1a0f08" stopOpacity="0.62" /><stop offset="0.22" stopColor="#1a0f08" stopOpacity="0.08" /><stop offset="0.34" stopColor="#ffffff" stopOpacity="0.5" /><stop offset="0.42" stopColor="#ffffff" stopOpacity="0.06" /><stop offset="0.75" stopColor="#1a0f08" stopOpacity="0.16" /><stop offset="1" stopColor="#1a0f08" stopOpacity="0.68" /></linearGradient>
        <linearGradient id="cp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c4553a" /><stop offset="0.32" stopColor="#ff9a78" /><stop offset="0.6" stopColor="#e36c4c" /><stop offset="1" stopColor="#9c3a26" /></linearGradient>
        <linearGradient id="sb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5fe0ff" stopOpacity="0" /><stop offset="0.5" stopColor="#b9f4ff" stopOpacity="0.8" /><stop offset="1" stopColor="#5fe0ff" stopOpacity="0" /></linearGradient>
        <linearGradient id="hd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b9c4c9" /></linearGradient>
        <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a3a2c" stopOpacity="0.45" /><stop offset="1" stopColor="#4a3a2c" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 180 - 200} 1080L${i * 180 + 260} 0`} stroke="#d5d0c6" strokeWidth={2} opacity={0.5} />)}
      {/* rak: dua palang bertakik */}
      <rect x={210} y={208} width={1500} height={52} rx={14} fill="#c9a77e" /><rect x={210} y={208} width={1500} height={12} rx={6} fill="#ecd3ae" /><rect x={210} y={640} width={1500} height={52} rx={14} fill="#c9a77e" /><rect x={210} y={640} width={1500} height={12} rx={6} fill="#ecd3ae" /><rect x={216} y={262} width={1500} height={14} fill="#4a3a2c" opacity={0.16} /><rect x={216} y={694} width={1500} height={14} fill="#4a3a2c" opacity={0.16} />
      {CORE.map((c, i) => {
        const x = X0 + i * DX, lit = Math.exp(-(((x - sx) / 100) ** 2)), h = TW / 2;
        return (
          <g key={i} transform={`translate(${x} ${Y0})`}>
            <rect x={h - 4} y={16} width={62} height={TL} fill="url(#sh)" />
            <clipPath id={`c${i}`}><rect x={-h} y={0} width={TW} height={TL} rx={16} /></clipPath>
            <g clipPath={`url(#c${i})`}>
              {c.p.map((col, k) => { const a = c.cut[k] * TL, b = c.cut[k + 1] * TL; const wv = (y: number, q: number) => Array.from({length: 13}, (_, m) => `${-h + (m * TW) / 12} ${y + 7 * Math.sin((m / 12) * Math.PI + (roll + q) * TAU) + 4 * Math.sin((m / 12) * Math.PI * 2 - roll * TAU * 2 + q * 9)}`); return <path key={k} d={`M${(k ? wv(a, c.w[k]) : [`${-h} -20`, `${h} -20`]).join('L')}L${h} ${b + 30}L${-h} ${b + 30}Z`} fill={col} />; })}
              {/* butir di permukaan silinder: berguling */}
              {c.n.map((q, k) => { const a = ((q.a + roll) % 1) * TAU, z = Math.cos(a); if (z < 0) return null; return <ellipse key={k} cx={Math.sin(a) * h} cy={q.y * TL} rx={q.s * Math.max(0.12, z)} ry={q.s * q.q} fill={q.d ? '#fff3dc' : '#1a0f08'} opacity={(0.18 + q.k * 0.4) * Math.min(1, z * 2)} />; })}
              {/* akar halus di atas */}
              {[0, 1, 2, 3, 4].map((k) => { const a = ((k / 5 + roll) % 1) * TAU, z = Math.cos(a); return z > 0 && <path key={k} d={`M${Math.sin(a) * h} -4q${9 - k * 4} 40 ${-6 + k * 3} ${76 + k * 13}`} stroke="#f0dfbd" strokeWidth={3.4} fill="none" opacity={z} strokeLinecap="round" />; })}
              <rect x={-h} width={TW} height={TL} fill="#dffaff" opacity={lit * 0.3} />
            </g>
            <rect x={-h} width={TW} height={TL} rx={16} fill="url(#cy)" /><rect x={-h} width={TW} height={TL} rx={16} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.8} />
            {Array.from({length: 16}, (_, k) => <path key={k} d={`M${h - 6} ${40 + k * 37}h${k % 4 ? -13 : -24}`} stroke="#fff" strokeWidth={3} opacity={0.75} />)}
            {[-34, TL - 14].map((y, k) => <g key={k}><rect x={-h - 8} y={y} width={TW + 16} height={48} rx={12} fill="url(#cp)" />{Array.from({length: 9}, (_, m) => { const a = (((m + roll * 9 * 2) % 9) / 9) * Math.PI - Math.PI / 2; return <path key={m} d={`M${Math.sin(a) * (h + 6)} ${y + 6}v36`} stroke="#7d2a1a" strokeWidth={3.4 * Math.cos(a) + 0.4} opacity={0.5} />; })}</g>)}
          </g>
        );
      })}
      {/* kepala pengimbas */}
      <rect x={sx - 95} y={60} width={190} height={800} fill="url(#sb)" opacity={0.75} /><path d={`M${sx} 70V850`} stroke="#fff" strokeWidth={5} /><path d={`M${sx} 70V850`} stroke="#26c6ee" strokeWidth={2} />
      <rect x={150} y={48} width={1620} height={16} rx={8} fill="#9fabb1" /><rect x={150} y={48} width={1620} height={5} rx={2.5} fill="#e6ecef" /><rect x={150} y={856} width={1620} height={16} rx={8} fill="#9fabb1" /><rect x={150} y={856} width={1620} height={5} rx={2.5} fill="#e6ecef" />
      {[24, 834].map((y) => <g key={y}><rect x={sx - 70} y={y + 10} width={150} height={64} rx={18} fill="#4a3a2c" opacity={0.22} /><rect x={sx - 75} y={y} width={150} height={64} rx={18} fill="url(#hd)" stroke="#8b989e" strokeWidth={3} /><circle cx={sx - 44} cy={y + 32} r={9} fill="#ff7a55" opacity={0.6 + 0.4 * wave(t, 6)} /><rect x={sx - 18} y={y + 24} width={66} height={16} rx={8} fill="#26c6ee" /></g>)}
      {SPECK.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y + 80} rx={s.s} ry={s.s * 0.8} fill={s.c} opacity={0.35} />)}
      {/* sudu sampel */}
      <g transform="translate(1500 990) rotate(-6)"><path d="M-240 20C-240 -10 -110 -14 -70 6H230C250 6 250 32 230 32H-70C-110 54 -240 50 -240 20Z" fill="#4a3a2c" opacity={0.22} transform="translate(8 14)" /><path d="M-240 20C-240 -14 -110 -18 -70 6H230C250 6 250 32 230 32H-70C-110 58 -240 54 -240 20Z" fill="#c3ccd0" /><path d="M-224 20C-222 0 -120 -4 -90 12C-120 40 -220 40 -224 20Z" fill="#7a4a2a" /><path d="M-60 12H226" stroke="#fff" strokeWidth={4} opacity={0.8} /></g>
    </svg>
  );
};
