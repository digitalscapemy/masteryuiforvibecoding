import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Khemah kaca geodesik di padang salji: aurora hijau beralun seperti tirai, salji turun, pelita di dalam. */
const DX = 1360, DY = 868, DR = 250;
const STAR = (() => { const r = mulberry32(3); return Array.from({length: 230}, () => ({x: r() * W, y: r() * 720, s: 0.7 + r() ** 3 * 2.6, p: r(), k: 1 + Math.floor(r() * 3)})); })();
const SNOW = (() => { const r = mulberry32(8); return Array.from({length: 190}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 1.4 + r() ** 2 * 5, w: r(), a: 14 + r() * 34})); })();
const PINE = (() => { const r = mulberry32(13); return Array.from({length: 44}, (_, i) => ({x: i * 46 - 30 + r() * 26, h: 74 + r() * 120, w: r()})); })();
// kubah geodesik: titik ikut lintang/longitud
const LAT = [0, 0.24, 0.48, 0.72, 0.9], NS = [8, 8, 8, 6, 1];
const node = (j: number, i: number) => { const n = NS[j], ph = (LAT[j] * Math.PI) / 2, a = Math.PI * ((i + (j % 2 && n > 1 ? 0.5 : 0)) / n), cx = n === 1 ? 0 : -Math.cos(a); return [cx * Math.cos(ph) * DR * 1.02, -Math.sin(ph) * DR * 1.0]; };
const TRI = (() => { const o: number[][][] = []; for (let j = 0; j < 4; j++) { const A = Array.from({length: NS[j] + (j % 2 ? 0 : 1)}, (_, i) => node(j, i)), B = Array.from({length: NS[j + 1] === 1 ? 1 : NS[j + 1] + ((j + 1) % 2 ? 0 : 1)}, (_, i) => node(j + 1, i)); const edge = (v: number) => { const y = -Math.sin((LAT[v] * Math.PI) / 2) * DR, x = Math.sqrt(DR * DR - y * y) * 1.02; return [[-x, y], [x, y]]; }; if (j % 2) { const e = edge(j); A.unshift(e[0]); A.push(e[1]); } if ((j + 1) % 2 && B.length > 1) { const e = edge(j + 1); B.unshift(e[0]); B.push(e[1]); } let a = 0, b = 0; while (a < A.length - 1 || b < B.length - 1) { if (b < B.length - 1 && (a === A.length - 1 || (b + 1) / (B.length - 1) <= (a + 1) / (A.length - 1))) { o.push([A[a], B[b], B[b + 1]]); b++; } else { o.push([A[a], A[a + 1], B[b]]); a++; } } } return o; })();

// tirai aurora: jalur menegak nipis di sepanjang lengkung
const Curtain: React.FC<{t: number; id: string; y: number; h: number; ph: number; k: number; o: number; amp: number; x0: number; x1: number}> = ({t, id, y, h, ph, k, o, amp, x0, x1}) => {
  const N = 96, f = (u: number) => [x0 + (x1 - x0) * u + 46 * Math.sin(TAU * (u * 1.7 - t * k + ph)), y + amp * Math.sin(TAU * (u * 1.25 + t * k + ph)) + amp * 0.42 * Math.sin(TAU * (u * 3.1 - t * k + ph * 2))];
  return <g opacity={o}>{Array.from({length: N}, (_, i) => { const u = i / N, a = f(u), b = f((i + 1.25) / N), fold = 0.5 + 0.5 * Math.sin(TAU * (u * 6 - t * k * 2 + ph)), hh = h * (0.62 + 0.38 * Math.sin(TAU * (u * 2.3 + t * k + ph * 3))) * (0.75 + 0.25 * fold), e = Math.min(1, u * 5, (1 - u) * 5); return <path key={i} d={`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}L${(b[0] + 40).toFixed(1)} ${(b[1] - hh).toFixed(1)}L${(a[0] + 40).toFixed(1)} ${(a[1] - hh).toFixed(1)}Z`} fill={`url(#${id})`} opacity={(0.3 + 0.7 * fold) * e} />; })}</g>;
};

export const M040IglooStars: React.FC = () => {
  const t = useT(), gl = 0.85 + 0.1 * wave(t, 2) + 0.05 * wave(t, 5);
  return (
    <AbsoluteFill style={{background: '#04101f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#040b1e" /><stop offset="0.55" stopColor="#0b2b46" /><stop offset="0.8" stopColor="#1d5a68" /></linearGradient>
          {[['a1', '#6dffb0', '#17b38a', '#6a4bd6'], ['a2', '#b6ffd0', '#2bd69a', '#1f7fc9']].map(([id, a, b, c]) => <linearGradient key={id} id={id} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={a} stopOpacity="0" /><stop offset="0.08" stopColor={a} stopOpacity="0.85" /><stop offset="0.35" stopColor={b} stopOpacity="0.42" /><stop offset="0.75" stopColor={c} stopOpacity="0.2" /><stop offset="1" stopColor={c} stopOpacity="0" /></linearGradient>)}
          <linearGradient id="sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd6cf" /><stop offset="0.3" stopColor="#7fb4cf" /><stop offset="1" stopColor="#34507f" /></linearGradient>
          <radialGradient id="wm"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.95" /><stop offset="0.45" stopColor="#ffb457" stopOpacity="0.38" /><stop offset="1" stopColor="#ffb457" stopOpacity="0" /></radialGradient>
          <radialGradient id="in" cx="0.5" cy="0.95" r="0.95"><stop offset="0" stopColor="#ffedb8" /><stop offset="0.4" stopColor="#f5b45c" /><stop offset="0.8" stopColor="#8c6a6a" /><stop offset="1" stopColor="#3f6a80" /></radialGradient>
          <filter id="b" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#eafff8" opacity={0.6 + 0.38 * wave(t, s.k, s.p)} />)}
        <g filter="url(#b)"><Curtain t={t} id="a1" y={430} h={430} ph={0.15} k={1} o={0.85} amp={70} x0={-120} x1={2000} /><Curtain t={t} id="a2" y={560} h={360} ph={0.55} k={1} o={0.95} amp={54} x0={260} x1={2060} /></g>
        {/* gunung */}
        <path d="M0 760L170 640L280 700L460 560L610 690L760 620L940 730L1140 640L1300 720L1480 600L1650 700L1790 630L1920 700V900H0Z" fill="#16405a" /><path d="M170 640L280 700L230 730L196 700L150 720ZM460 560L610 690L520 680L470 640L410 690L380 630ZM760 620L940 730L820 700L770 720L700 660ZM1480 600L1650 700L1550 690L1490 660L1430 700L1400 660ZM1140 640L1240 690L1150 690L1080 680ZM1790 630L1880 690L1790 690L1730 670Z" fill="#a9efd9" opacity={0.6} />
        {PINE.map((p, i) => <g key={i} transform={`translate(${p.x} 846)`}><path d={`M0 ${-p.h}L${p.h * 0.17} ${-p.h * 0.62}H${p.h * 0.1}L${p.h * 0.26} ${-p.h * 0.32}H${p.h * 0.15}L${p.h * 0.34} 0H${-p.h * 0.34}L${-p.h * 0.15} ${-p.h * 0.32}H${-p.h * 0.26}L${-p.h * 0.1} ${-p.h * 0.62}H${-p.h * 0.17}Z`} fill={p.w > 0.5 ? '#0b2a3c' : '#103549'} /><path d={`M0 ${-p.h}L${-p.h * 0.17} ${-p.h * 0.62}L0 ${-p.h * 0.7}ZM${-p.h * 0.1} ${-p.h * 0.6}L${-p.h * 0.26} ${-p.h * 0.32}L0 ${-p.h * 0.4}Z`} fill="#bdf3e2" opacity={0.6} /></g>)}
        <path d="M0 836C300 800 640 850 960 832C1300 812 1600 846 1920 822V1080H0Z" fill="url(#sn)" />
        <ellipse cx={DX} cy={DY + 26} rx={600} ry={90} fill="url(#wm)" opacity={gl * 0.9} />
        {/* laluan jejak ke pintu */}
        {Array.from({length: 12}, (_, i) => { const u = i / 11, x = DX - 60 - u * u * 560 + (i % 2 ? 1 : -1) * (7 + 13 * u), y = DY + 30 + u * 170; return <ellipse key={i} cx={x} cy={y} rx={9 + 13 * u} ry={4 + 6 * u} fill="#28446e" opacity={0.55} transform={`rotate(-24 ${x} ${y})`} />; })}
        <g transform={`translate(${DX} ${DY})`}>
          <circle cy={-90} r={470} fill="url(#wm)" opacity={0.5 * gl} />
          <path d={`M${-DR * 1.02} 0A${DR * 1.02} ${DR} 0 0 1 ${DR * 1.02} 0Z`} fill="url(#in)" opacity={gl} />
          {/* isi: permaidani, kusyen, pelita, teko */}
          <ellipse cy={-6} rx={222} ry={26} fill="#a8323e" /><ellipse cy={-6} rx={190} ry={19} fill="none" stroke="#ffd98a" strokeWidth={5} strokeDasharray="14 9" />
          {[[-140, '#2f7f8c'], [-84, '#d9683c'], [138, '#7a3f86']].map(([x, c], i) => <path key={i} d={`M${(x as number) - 40} -10C${(x as number) - 50} -56 ${(x as number) + 50} -56 ${(x as number) + 40} -10Z`} fill={c as string} stroke="#ffe3a6" strokeWidth={3} />)}
          <path d="M-22 -18H52V-10H-22ZM-14 -10V4M44 -10V4" stroke="#5b2c18" strokeWidth={7} fill="#5b2c18" /><path d="M0 -20C-12 -44 26 -44 18 -20ZM18 -32L30 -40M4 -40C6 -50 12 -50 14 -40" fill="#ffd35a" stroke="#ffd35a" strokeWidth={5} />
          <g transform={`rotate(${3.5 * wave(t, 2)} 0 ${-DR})`}><path d={`M0 ${-DR}V-158`} stroke="#5b3a22" strokeWidth={4} /><path d="M-22 -148L0 -164L22 -148L28 -116L14 -92H-14L-28 -116Z" fill="#fff3c2" stroke="#8a5420" strokeWidth={5} strokeLinejoin="round" /><path d="M0 -164V-92M-28 -116H28" stroke="#8a5420" strokeWidth={3} /></g>
          {/* panel kaca */}
          {TRI.map((p, i) => { const cx = (p[0][0] + p[1][0] + p[2][0]) / 3, cy = (p[0][1] + p[1][1] + p[2][1]) / 3, g = 0.5 + 0.5 * Math.sin(TAU * (t - cx / 500 + cy / 420)); return <path key={i} d={`M${p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`} fill={cy < -DR * 0.42 ? '#8dffce' : '#fff'} fillOpacity={(cy < -DR * 0.42 ? 0.3 : 0.1) * g} stroke="#e6fff6" strokeWidth={4} strokeLinejoin="round" strokeOpacity={0.9} />; })}
          {/* pintu */}
          <g transform="translate(-196 0)"><path d="M-54 6V-74A44 50 0 0 1 34 -74V6Z" fill="#d6f5ee" /><path d="M-42 6V-72A32 38 0 0 1 22 -72V6Z" fill="#ffcf78" opacity={gl} /></g>
          <path d={`M${-DR - 30} 8C${-DR} -14 ${-DR + 30} -4 ${-120} 6C0 18 120 16 ${DR - 30} 0C${DR} -12 ${DR + 24} -8 ${DR + 36} 8C120 34 -140 34 ${-DR - 30} 8Z`} fill="#e9fff9" />
        </g>
        <path d="M0 960C280 910 620 980 980 968C1340 956 1620 930 1920 968V1080H0Z" fill="#3f6596" /><path d="M0 960C280 910 620 980 980 968C1340 956 1620 930 1920 968" stroke="#a5f0da" strokeWidth={5} fill="none" opacity={0.6} /><path d="M0 1030C360 990 700 1040 1100 1026C1500 1010 1740 1024 1920 1040V1080H0Z" fill="#27406f" />
        {SNOW.map((s, i) => { const u = (t * s.k + s.p) % 1; return <circle key={i} cx={s.x + s.a * Math.sin(TAU * (u + s.w))} cy={-20 + u * 1120} r={s.s} fill="#f4fffb" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
