import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca cair di hujung paip tiup: mengembang jadi badan lampu, mengecut semula, sentiasa berputar. */
const AX = 930, AY = 640; // hujung paip
const STK = (() => { const r = mulberry32(7); return Array.from({length: 46}, () => ({p: r(), v: -0.92 + r() * 1.84, l: 0.05 + r() * 0.16, w: 2 + r() * 8, c: r()})); })();
const EMB = (() => { const r = mulberry32(3); return Array.from({length: 46}, () => ({p: r(), y: r() * 420 - 210, k: 1 + Math.floor(r() * 2), s: 1.4 + r() * 3, q: r()})); })();
const ease = (x: number) => x * x * (3 - 2 * x);

export const M019GlassblowLamp: React.FC = () => {
  const t = useT();
  const g = ease(0.5 - 0.5 * Math.cos(TAU * (t + 0.18))) , pf = 0.03 * wave(t, 5);
  const L = 300 + 330 * g + 10 * wave(t, 5), R = (92 + 178 * g) * (1 + pf), sag = 14 + 22 * (1 - g);
  // profil separuh: u 0 (paip) .. 1 (hujung kiri)
  const pr = (u: number) => { const neck = 26 + 34 * g, m = 0.58, b = u > m ? Math.sqrt(Math.max(0, 1 - ((u - m) / (1 - m)) ** 2)) : 0.5 - 0.5 * Math.cos(Math.PI * Math.pow(u / m, 0.85)); return u > m ? R * b : neck + (R - neck) * b; };
  const pt = (u: number, v: number) => [-u * L, v * pr(u) + sag * u * u] as const;
  let up = '', dn = ''; for (let i = 0; i <= 60; i++) { const u = i / 60, a = pt(u, -1), b = pt(1 - u, 1); up += `${i ? 'L' : 'M'}${a[0].toFixed(1)} ${a[1].toFixed(1)}`; dn += `L${b[0].toFixed(1)} ${b[1].toFixed(1)}`; } const body = up + dn + 'Z';
  const hot = 1 - g * 0.55;
  const rot = t * 5; // putaran paip
  return (
    <AbsoluteFill style={{background: '#070d20'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx="640" cy="650" r="1300"><stop offset="0" stopColor="#4a2130" /><stop offset="0.35" stopColor="#1c1a3a" /><stop offset="1" stopColor="#060a1a" /></radialGradient>
          <radialGradient id="gl" gradientUnits="userSpaceOnUse" cx={-L * 0.55} cy={sag * 0.3} r={R * 1.5}><stop offset="0" stopColor="#fff7cf" stopOpacity={0.95 * hot + 0.05} /><stop offset="0.35" stopColor="#ffc24a" stopOpacity={0.9 - g * 0.3} /><stop offset="0.7" stopColor="#ff6d1f" stopOpacity={0.92 - g * 0.14} /><stop offset="1" stopColor="#c02a10" /></radialGradient>
          <radialGradient id="ha"><stop offset="0" stopColor="#ff9d3c" stopOpacity="0.75" /><stop offset="0.4" stopColor="#ff6a1e" stopOpacity="0.26" /><stop offset="1" stopColor="#ff5a1c" stopOpacity="0" /></radialGradient>
          <linearGradient id="pi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d5dcec" /><stop offset="0.35" stopColor="#7c86a2" /><stop offset="1" stopColor="#1e243c" /></linearGradient>
          <linearGradient id="ph" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffb14a" /><stop offset="1" stopColor="#ff5a1c" stopOpacity="0" /></linearGradient>
          <linearGradient id="bn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5638" /><stop offset="1" stopColor="#2c1720" /></linearGradient>
          <clipPath id="c"><path d={body} /></clipPath>
          <filter id="b" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="8" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* dinding bengkel: lengkung relau jauh dan rak lampu siap */}
        <path d="M-40 940V640C-40 500 210 500 210 640V940Z" fill="#2a1626" /><path d="M-10 940V650C-10 540 176 540 176 650V940Z" fill="#ff7a26" opacity={0.75 + 0.15 * wave(t, 3)} /><path d="M20 940V680C20 600 146 600 146 680V940Z" fill="#ffd982" opacity={0.8 + 0.15 * wave(t, 4, 0.3)} />
        <g opacity={0.75}><path d="M1220 326H1880V342H1220Z" fill="#5a3140" /><path d="M1220 342H1880V350H1220Z" fill="#150f22" />{[[1300, '#3f8fb0', 0], [1450, '#b04a6a', 1], [1600, '#5a9a7a', 2], [1760, '#c98a3a', 0]].map(([x, c, k], i) => <g key={i} transform={`translate(${x} 326)`}><path d={['M-20 0C-60 -30 -58 -90 -16 -110V-150H16V-110C58 -90 60 -30 20 0Z', 'M-26 0C-70 -40 -30 -80 -22 -112C-30 -130 -36 -140 -40 -156H40C36 -140 30 -130 22 -112C30 -80 70 -40 26 0Z', 'M-18 0C-52 -60 -50 -110 0 -140C50 -110 52 -60 18 0Z'][k as number]} fill={c as string} opacity={0.62} stroke="#ffd9b0" strokeWidth={2.5} strokeOpacity={0.5} /><path d="M-26 -36C-34 -56 -28 -76 -16 -88" stroke="#fff" strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" /></g>)}</g>
        <rect y={940} width={W} height={140} fill="#0c0c1e" /><ellipse cx={640} cy={965} rx={760 + 40 * g} ry={56} fill="url(#ha)" opacity={0.85} />
        {/* bangku penyokong */}
        <path d="M1260 712H1520V748H1260Z" fill="url(#bn)" /><path d="M1286 748L1262 1000H1296L1318 748ZM1466 748L1490 1000H1522L1496 748Z" fill="#2c1720" /><path d="M1280 712C1280 690 1300 684 1310 700L1318 712ZM1500 712C1500 690 1480 684 1470 700L1462 712Z" fill="#8a5638" />
        <circle cx={AX - L * 0.5} cy={AY} r={620 + 60 * g} fill="url(#ha)" opacity={0.8 + 0.1 * wave(t, 5)} />
        {/* paip */}
        <g transform={`translate(${AX} ${AY})`}>
          <rect x={-34} y={-17} width={1100} height={34} rx={6} fill="url(#pi)" /><rect x={-34} y={-17} width={360} height={34} fill="url(#ph)" />
          {Array.from({length: 4}, (_, i) => { const a = TAU * (rot + i / 4), y = Math.sin(a), v = Math.cos(a); return v > 0 && <path key={i} d={`M620 ${y * 15}H1060`} stroke="#2a1a24" strokeWidth={7 * v} opacity={0.6} />; })}
          <rect x={600} y={-22} width={470} height={44} rx={10} fill="#6a3b2a" /><rect x={600} y={-22} width={470} height={14} rx={7} fill="#b87a52" opacity={0.7} />{Array.from({length: 24}, (_, i) => { const u = (i + (rot * 1) % 1) / 24; return <path key={i} d={`M${606 + u * 456} -22l14 44`} stroke="#33160f" strokeWidth={4} opacity={0.7} />; })}
        </g>
        {/* kaca */}
        <g transform={`translate(${AX} ${AY})`}>
          <path d={body} fill="#ff7a22" opacity={0.55} filter="url(#b)" />
          <path d={body} fill="url(#gl)" />
          <g clipPath="url(#c)">
            {STK.map((s, i) => { const a = TAU * (rot * 0.4 + s.p), v = Math.sin(a), z = Math.cos(a); let d = ''; for (let k = 0; k <= 10; k++) { const u = Math.max(0.03, Math.min(0.97, 0.5 + s.v * 0.46 + (k / 10 - 0.5) * s.l * 1.6)), p = pt(u, v * 0.96); d += `${k ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } return <path key={i} d={d} stroke={s.c > 0.6 ? '#fff6c8' : s.c > 0.3 ? '#ffb042' : '#a82410'} strokeWidth={s.w * (0.4 + 0.6 * Math.abs(z))} fill="none" strokeLinecap="round" opacity={(z > 0 ? 0.6 : 0.22) * Math.min(1, Math.abs(z) * 3)} />; })}
            {/* rusuk lampu berpilin */}
            {Array.from({length: 10}, (_, i) => { let d = '', on = false; for (let k = 0; k <= 40; k++) { const u = 0.04 + (k / 40) * 0.93, a = TAU * (rot * 0.4 + i / 10 + u * 0.32), z = Math.cos(a); if (z < 0) { on = false; continue; } const p = pt(u, Math.sin(a)); d += `${on ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`; on = true; } return <path key={i} d={d} stroke="#ffe9a8" strokeWidth={5} fill="none" opacity={0.16 + 0.42 * g} />; })}
            <path d={body} fill="none" stroke="#fff0b8" strokeWidth={16} opacity={0.35} />
          </g>
          <path d={body} fill="none" stroke="#ffe19a" strokeWidth={4} opacity={0.9} />
          {(() => { let d = ''; for (let k = 0; k <= 16; k++) { const p = pt(0.34 + k / 16 * 0.4, -0.74); d += `${k ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } return <path d={d} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.8} />; })()}
          {(() => { const p = pt(0.84, -0.42); return <ellipse cx={p[0]} cy={p[1]} rx={8 + 8 * g} ry={12 + 10 * g} fill="#fff" opacity={0.7} transform={`rotate(28 ${p[0]} ${p[1]})`} />; })()}
        </g>
        {EMB.map((e, i) => { const u = (t * e.k + e.p) % 1; return <circle key={i} cx={AX - L * 0.5 + (e.q - 0.5) * 760 + 30 * Math.sin(TAU * (u + e.q))} cy={AY + e.y * 0.5 - u * 460} r={e.s * Math.sin(Math.PI * u)} fill="#ffcf7a" />; })}
      </svg>
    </AbsoluteFill>
  );
};
