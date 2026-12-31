import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Komik: tiga gulungan syiling diikat seperti dinamit; percik api berjalan di sepanjang fius, letupan bintang, kemudian fius baharu muncul. */
const r = mulberry32(200), K = '#1b2440', BX = 560, BY = 640;
const FU = (() => { const K0 = [[600, 420], [640, 320], [760, 270], [880, 340], [960, 470], [1080, 520], [1200, 440], [1300, 330], [1430, 320], [1520, 430], [1620, 560], [1760, 560]]; const o: number[][] = []; for (let i = 0; i < K0.length - 1; i++) { const p = [K0[Math.max(0, i - 1)], K0[i], K0[i + 1], K0[Math.min(K0.length - 1, i + 2)]]; for (let k = 0; k < 16; k++) { const u = k / 16, f = (j: number) => 0.5 * (2 * p[1][j] + (p[2][j] - p[0][j]) * u + (2 * p[0][j] - 5 * p[1][j] + 4 * p[2][j] - p[3][j]) * u * u + (3 * p[1][j] - p[0][j] - 3 * p[2][j] + p[3][j]) * u ** 3); o.push([f(0), f(1)]); } } return o; })();
const burst = (n: number, a: number, b: number, s: number) => { const q = mulberry32(s); return 'M' + Array.from({length: n * 2}, (_, i) => { const th = (i / (n * 2)) * TAU, R = i % 2 ? b * (0.9 + q() * 0.2) : a * (0.82 + q() * 0.36); return `${(R * Math.cos(th)).toFixed(1)} ${(R * Math.sin(th)).toFixed(1)}`; }).join('L') + 'Z'; };
const B1 = burst(15, 760, 470, 3), B2 = burst(15, 600, 370, 5), B3 = burst(13, 400, 240, 9), SP = Array.from({length: 22}, () => ({a: r() * TAU, v: 0.5 + r(), p: r(), k: 14 + Math.floor(r() * 12)}));
const CF = Array.from({length: 20}, () => ({a: r() * TAU, v: 420 + r() * 620, w: (r() - 0.5) * 900, s: 0.6 + r() * 0.6}));
export const W100CoinFuse: React.FC = () => {
  const t = (useT() + 0.22) % 1, ig = Math.min(1, t / 0.02), f = Math.min(1, t / 0.7), n = FU.length - 1, pos = (1 - f) * n, i0 = Math.min(n - 1, Math.floor(pos)), u = pos - i0, sx = FU[i0][0] + (FU[i0 + 1][0] - FU[i0][0]) * u, sy = FU[i0][1] + (FU[i0 + 1][1] - FU[i0][1]) * u, on = t < 0.7;
  const e = t > 0.7 && t < 0.92 ? (t - 0.7) / 0.22 : -1, pop = e >= 0 ? (e < 0.16 ? e / 0.16 : 1 - Math.max(0, (e - 0.72) / 0.28) ** 2) : 0, back = t > 0.88 ? (t - 0.88) / 0.12 : 0, grow = back ? 1 - (1 - back) ** 3 : 1, vis = e >= 0 && e < 0.7 ? 0 : 1, bs = t > 0.86 && back ? 0.4 + 0.6 * grow + 0.14 * Math.sin(grow * Math.PI) : 1, shk = on && f > 0.7 ? 4 * wave(t, 60) * (f - 0.7) / 0.3 : 0;
  const L = on ? FU.slice(0, i0 + 1).concat([[sx, sy]]) : back ? FU.slice(0, Math.max(2, Math.floor(grow * n) + 1)) : [], d = L.length ? 'M' + L.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') : '';
  const tick = Math.floor(t * 180 + 1e-6);
  return (
    <AbsoluteFill style={{background: '#ffcf3f'}}>
      <svg width={W} height={H}>
        <defs><pattern id="w100d" width={28} height={28} patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx={14} cy={14} r={6.5} fill="#ffab2e" /></pattern><linearGradient id="w100m" x1="0" y1="0" x2="1" y2="1"><stop offset=".35" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id="w100k"><rect width={W} height={H} fill="url(#w100m)" /></mask></defs>
        <rect width={W} height={H} fill="url(#w100d)" mask="url(#w100k)" /><path d="M0 0L700 0L0 560Z" fill="#ffdb6b" />
        <path d="M0 860H1920V1080H0Z" fill="#3a5ba8" /><path d="M0 860H1920" stroke={K} strokeWidth={12} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240 - 60} ${920 + (i % 3) * 46}h${150 + (i % 2) * 60}`} stroke={K} strokeWidth={9} strokeLinecap="round" opacity={0.7} />)}
        <ellipse cx={BX + 30} cy={884} rx={330 * vis * bs} ry={26} fill={K} opacity={0.55} />
        {pop > 0 && <g transform={`translate(${BX + 60} 560) scale(${pop}) rotate(${6 * e})`}><path d={B1} fill={K} transform="translate(16 20)" /><path d={B1} fill="#ee3b2c" stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d={B2} fill="#ff8f1f" stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d={B3} fill="#fff6d2" stroke={K} strokeWidth={9} strokeLinejoin="round" /></g>}
        {e >= 0 && CF.map((c, i) => <g key={i} transform={`translate(${BX + 60 + Math.cos(c.a) * c.v * (1 - (1 - e) ** 2)} ${560 + Math.sin(c.a) * c.v * (1 - (1 - e) ** 2) + 520 * e * e}) rotate(${c.w * e}) scale(${c.s * Math.min(1, e * 8) * (e > 0.8 ? (1 - e) / 0.2 : 1)} ${c.s * (0.4 + 0.6 * Math.abs(Math.cos(e * 12 + i))) * Math.min(1, e * 8) * (e > 0.8 ? (1 - e) / 0.2 : 1)})`}><circle r={44} fill="#ffcf3f" stroke={K} strokeWidth={9} /><circle r={25} fill="none" stroke={K} strokeWidth={6} /></g>)}
        {d && <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={K} strokeWidth={27} /><path d={d} stroke="#f4ead2" strokeWidth={13} /><path d={d} stroke="#c9704a" strokeWidth={13} strokeDasharray="10 17" /></g>}
        {vis > 0 && <g transform={`translate(${BX + shk} ${BY + 230}) scale(${bs}) translate(0 -230)`}>
          {[[-150, 0], [150, 0], [0, 22]].map(([x, y], q) => <g key={q} transform={`translate(${x} ${y})`}>
            <path d="M-92 -190V190A92 30 0 0 0 92 190V-190Z" fill="#ffc21f" stroke={K} strokeWidth={13} strokeLinejoin="round" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M-92 ${-154 + i * 33}A92 30 0 0 0 92 ${-154 + i * 33}`} fill="none" stroke={K} strokeWidth={5.5} />)}<path d="M46 -172V206A92 30 0 0 0 92 190V-190Z" fill="#e8851a" opacity={0.6} /><path d="M-66 -140V172" stroke="#fff3c0" strokeWidth={13} strokeLinecap="round" opacity={0.8} />
            <ellipse cy={-190} rx={92} ry={30} fill="#ffe07a" stroke={K} strokeWidth={13} /><ellipse cy={-190} rx={54} ry={16} fill="none" stroke={K} strokeWidth={6} />
          </g>)}
          <path d="M-256 -70A262 60 0 0 0 256 -70V-6A262 60 0 0 1 -256 -6Z" fill="#ee3b2c" stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d="M-256 76A262 60 0 0 0 256 76V140A262 60 0 0 1 -256 140Z" fill="#ee3b2c" stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d="M-226 -38Q-150 -2 -60 6M-226 108Q-150 144 -60 152" stroke="#ff9a86" strokeWidth={11} strokeLinecap="round" fill="none" />
          <circle cy={70} r={62} fill="#fff6d2" stroke={K} strokeWidth={12} /><path d="M0 104L-28 68H-11V34H11V68H28Z" fill={K} />
        </g>}
        {on && <g transform={`translate(${sx} ${sy}) scale(${ig})`}><g transform={`rotate(${tick * 37}) scale(${0.85 + 0.25 * ((tick * 7) % 5) / 5})`}><path d={burst(9, 104, 44, 4)} fill="#ee3b2c" stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d={burst(9, 68, 30, 6)} fill="#fff6d2" /></g>{SP.map((s, i) => { const q = (t * s.k + s.p) % 1, D = 60 + 150 * q * s.v; return <path key={i} d={`M${D * Math.cos(s.a)} ${D * Math.sin(s.a) + 70 * q * q}l${22 * Math.cos(s.a) * (1 - q)} ${22 * Math.sin(s.a) * (1 - q)}`} stroke={i % 3 ? K : '#ee3b2c'} strokeWidth={9 * (1 - q) + 2} strokeLinecap="round" opacity={1 - q * 0.6} />; })}
          {[0, 1, 2, 3].map((i) => { const q = (t * 9 + i / 4) % 1; return <circle key={i} cx={30 * q + 18 * Math.sin(i * 3)} cy={-50 - 190 * q} r={14 + 34 * q} fill="#fff" stroke={K} strokeWidth={7} opacity={(1 - q) * 0.9} />; })}</g>}
        {e < 0 && Array.from({length: 3}, (_, i) => <path key={i} d={`M${BX - 330 - i * 34} ${BY - 90 + i * 14}q-26 90 0 ${180 - i * 28}`} stroke={K} strokeWidth={11} strokeLinecap="round" fill="none" opacity={on ? Math.max(0, f - 0.45) * (0.5 + 0.5 * wave(t, 20, i * 0.2)) * 1.8 : 0} />)}
      </svg>
    </AbsoluteFill>
  );
};
