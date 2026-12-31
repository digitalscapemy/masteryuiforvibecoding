import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dapur kayu kampung, cahaya-gelap: api menjilat periuk tanah, asap melintasi jalur cahaya dari celah dinding papan. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(375);
const FX = 1240, FY = 800;
const TONG = N(17, (i) => ({x: (i - 8) * 23 + (r() - 0.5) * 12, h: 150 + r() * 150 - Math.abs(i - 8) * 13, w: 22 + r() * 14, k: 5 + Math.floor(r() * 5), p: r()}));
const EMB = N(46, () => ({x: (r() - 0.5) * 330, y: r() * 26, s: 5 + r() * 11, p: r(), k: 1 + Math.floor(r() * 4)}));
const SPARK = N(26, () => ({x: (r() - 0.5) * 250, p: r(), k: 2 + Math.floor(r() * 3), a: r(), h: 380 + r() * 360}));
const GAP = [250, 338, 428, 520, 612, 700];
const flame = (q: (typeof TONG)[0], t: number, s: number) => { const h = q.h * s * (0.86 + 0.14 * wave(t, q.k, q.p) + 0.1 * wave(t, q.k + 4, q.p * 3)), b = wave(t, q.k, q.p + 0.3) * 17 * s, c = wave(t, q.k + 2, q.p) * 12 * s, w = q.w * s; return `M${q.x - w} 0C${q.x - w * 1.3 + c * 0.3} ${-h * 0.35} ${q.x - w * 0.5 + c} ${-h * 0.6} ${q.x + b} ${-h}C${q.x + w * 0.6 + c} ${-h * 0.62} ${q.x + w * 1.3 + c * 0.3} ${-h * 0.35} ${q.x + w} 0Z`; };

export const M375WoodStove: React.FC = () => {
  const t = useT(), fl = 0.82 + 0.09 * wave(t, 7) + 0.06 * wave(t, 11, 0.3) + 0.03 * wave(t, 17), lid = Math.max(0, wave(t, 9)) * 5 + Math.max(0, wave(t, 14, 0.2)) * 3;
  const smoke = (i: number, n: number, x0: number, y0: number, len: number, k: number, dx: number) => { const u = (t * k + i / n) % 1; return {u, x: x0 + dx * u ** 1.3 + Math.sin(u * 6 + i * 1.7 + TAU * t) * 40 * u, y: y0 - len * u, s: 26 + 170 * u, o: Math.sin(u * Math.PI) ** 1.3}; };
  return (
    <AbsoluteFill style={{background: '#0d0705'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="room" gradientUnits="userSpaceOnUse" cx={FX} cy={FY - 60} r={1050}><stop offset="0" stopColor="#b4521c" /><stop offset="0.3" stopColor="#5f2811" /><stop offset="0.65" stopColor="#24100a" /><stop offset="1" stopColor="#0b0605" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffb14a" stopOpacity="0.85" /><stop offset="0.35" stopColor="#ff7a22" stopOpacity="0.35" /><stop offset="1" stopColor="#ff6a1a" stopOpacity="0" /></radialGradient>
          <linearGradient id="f1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff8a24" /><stop offset="0.6" stopColor="#f2551a" /><stop offset="1" stopColor="#b52a10" stopOpacity="0.5" /></linearGradient><linearGradient id="f2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff2a8" /><stop offset="0.5" stopColor="#ffc342" /><stop offset="1" stopColor="#ff8a24" stopOpacity="0.6" /></linearGradient>
          <radialGradient id="pot" gradientUnits="userSpaceOnUse" cx={0} cy={150} r={330}><stop offset="0" stopColor="#e8803a" /><stop offset="0.35" stopColor="#8a3d1c" /><stop offset="0.8" stopColor="#2f140c" /><stop offset="1" stopColor="#160a08" /></radialGradient>
          <linearGradient id="ray" x1="0" x2="1"><stop offset="0" stopColor="#bcd3ff" stopOpacity="0.42" /><stop offset="1" stopColor="#8fb0ff" stopOpacity="0" /></linearGradient><radialGradient id="sm"><stop offset="0" stopColor="#e8c8a4" stopOpacity="0.32" /><stop offset="1" stopColor="#c8a88a" stopOpacity="0" /></radialGradient>
          <linearGradient id="clay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a3f22" /><stop offset="1" stopColor="#1d0d08" /></linearGradient><linearGradient id="log" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4a24" /><stop offset="1" stopColor="#1f0f0a" /></linearGradient><radialGradient id="vg" cx="0.6" cy="0.6" r="0.75"><stop offset="0.5" stopColor="#050303" stopOpacity="0" /><stop offset="1" stopColor="#050303" stopOpacity="0.8" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#room)" /><rect width={W} height={H} fill="#ff7a22" opacity={0.10 * fl} />
        {/* dinding papan bercelah */}
        {N(24, (i) => <g key={i}><rect x={i * 82} y={0} width={78} height={790} fill={i % 3 === 0 ? '#3a1b10' : i % 3 === 1 ? '#321710' : '#2b130d'} opacity={0.62} /><path d={`M${i * 82 + 18} 0C${i * 82 + 26} 260 ${i * 82 + 12} 520 ${i * 82 + 22} 790M${i * 82 + 52} 0C${i * 82 + 44} 300 ${i * 82 + 60} 560 ${i * 82 + 50} 790`} stroke="#6b3018" strokeWidth={2.4} fill="none" opacity={0.35} /><rect x={i * 82 + 74} y={0} width={5} height={790} fill="#080404" opacity={0.8} /></g>)}
        {/* tingkap jeriji: malam + bulan */}
        <g transform="translate(150 150)"><rect width={360} height={270} fill="#16244f" />{N(18, (i) => <circle key={i} cx={(i * 83) % 350 + 4} cy={(i * 57) % 260} r={1.4 + (i % 3) * 0.6} fill="#dfe8ff" opacity={0.5 + 0.4 * wave(t, 2, i * 0.21)} />)}<path transform="translate(236 104) scale(0.52) rotate(-24)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#eaf0ff" /><path d="M0 270V214C40 190 60 220 90 200C120 170 150 210 190 206C240 180 270 220 300 204C330 190 350 206 360 200V270Z" fill="#0a1230" />{N(6, (i) => <rect key={i} x={26 + i * 60} width={9} height={270} fill="#1c0d09" />)}<rect x={-16} y={-16} width={392} height={302} fill="none" stroke="#4a2414" strokeWidth={26} /><path d="M-29 286H389" stroke="#7a3f22" strokeWidth={5} opacity={0.7} /></g>
        {/* jalur cahaya bulan */}
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${184 + i * 62} 170L${226 + i * 62} 170L${930 + i * 128 + wave(t, 1) * 12} 1080L${800 + i * 128 + wave(t, 1) * 12} 1080Z`} fill="url(#ray)" opacity={0.42 + 0.12 * wave(t, 1, i * 0.18)} />)}
        {N(40, (i) => { const u = (t + i / 40) % 1, a = (i * 0.618) % 1, x = 300 + a * 560 + u * 60, y = 280 + ((i * 97) % 680) - Math.sin(u * TAU) * 30; return <circle key={i} cx={x} cy={y} r={1.5 + (i % 3)} fill="#dfe8ff" opacity={0.42 * Math.sin(u * Math.PI)} />; })}
        {/* rak + alat tergantung */}
        <path d="M1500 330H1880" stroke="#5a2a16" strokeWidth={18} /><path d="M1500 322H1880" stroke="#c9702e" strokeWidth={3} opacity={fl * 0.6} />{[[1560, 76, 60], [1690, 96, 74], [1816, 70, 56]].map(([x, h, w], i) => <g key={i}><path d={`M${x - w} 321C${x - w * 1.2} ${321 - h * 0.6} ${x - w * 0.6} ${321 - h} ${x} ${321 - h}C${x + w * 0.6} ${321 - h} ${x + w * 1.2} ${321 - h * 0.6} ${x + w} 321Z`} fill="#24100a" /><path d={`M${x - w} 321C${x - w * 1.2} ${321 - h * 0.6} ${x - w * 0.6} ${321 - h} ${x - 6} ${321 - h}`} stroke="#d97a34" strokeWidth={5} fill="none" opacity={fl * 0.65} /></g>)}
        {N(3, (i) => <g key={i} transform={`translate(${1580 + i * 110} 336) rotate(${wave(t, 2, i * 0.2) * 3})`}><path d="M0 0V120" stroke="#5a2a16" strokeWidth={9} /><path d={i % 2 ? 'M-30 120H30L20 176H-20Z' : 'M-28 146A28 30 0 1 0 28 146A28 30 0 1 0 -28 146Z'} fill="#1f0e09" stroke="#b55c26" strokeWidth={4} strokeOpacity={fl * 0.7} /></g>)}
        <circle cx={FX} cy={FY - 60} r={780} fill="url(#gl)" opacity={0.62 * fl} />
        {/* pangkin tanah */}
        <path d="M700 850C760 820 900 816 1000 822H1500C1640 816 1760 826 1960 836V1100H680Z" fill="url(#clay)" /><path d="M704 850C760 822 900 818 1000 824H1500C1640 818 1760 828 1930 836" stroke="#ff9a4a" strokeWidth={6} fill="none" opacity={0.75 * fl} /><path d="M0 930C260 910 520 930 700 940V1100H0Z" fill="#120907" />{N(18, (i) => <path key={i} d={`M${760 + (i * 137) % 1100} ${890 + (i * 53) % 170}q30 -8 66 2`} stroke="#a3552a" strokeWidth={4} fill="none" opacity={0.3 * fl} />)}
        {/* kayu api */}
        <g>{[[-250, 6, -8, 330], [250, 2, 188, 330], [-190, -20, 6, 300], [210, -18, 172, 280]].map(([x, y, a, l], i) => <g key={i} transform={`translate(${FX + x} ${FY + 20 + y}) rotate(${a})`}><rect x={-40} y={-19} width={l} height={38} rx={16} fill="url(#log)" /><path d={`M-20 -8H${l - 70}M10 4H${l - 90}`} stroke="#c9702e" strokeWidth={3} opacity={0.5 * fl} /><ellipse cx={-40} rx={9} ry={18} fill="#c98a54" /><ellipse cx={-40} rx={5} ry={10} fill="#7a4424" /><rect x={l - 130} y={-19} width={84} height={38} rx={14} fill="#ff6a1a" opacity={0.6 * fl} /></g>)}</g>
        {EMB.map((e, i) => <ellipse key={i} cx={FX + e.x} cy={FY + 18 + e.y} rx={e.s} ry={e.s * 0.6} fill={e.p > 0.5 ? '#ff7a22' : '#ffb84a'} opacity={0.55 + 0.45 * wave(t, e.k, e.p)} />)}
        {/* api belakang */}
        <g transform={`translate(${FX} ${FY + 26})`}>{TONG.map((q, i) => <path key={i} d={flame(q, t, 1.12)} fill="url(#f1)" opacity={0.8} />)}</g>
        {/* tungku batu + periuk */}
        {[-236, 236].map((x, i) => <g key={x} transform={`translate(${FX + x} ${FY + 34})`}><path d="M-70 0C-84 -90 -60 -176 -12 -186C44 -186 74 -110 72 0Z" fill="#1c0e0a" /><path d={i ? 'M-64 -20C-74 -100 -50 -172 -10 -180' : 'M66 -20C70 -110 44 -176 -4 -180'} stroke="#ff9a4a" strokeWidth={12} fill="none" opacity={0.8 * fl} strokeLinecap="round" /></g>)}
        <g transform={`translate(${FX} ${FY - 330})`}><path d="M-190 -40C-290 20 -270 190 -110 206H110C270 190 290 20 190 -40Z" fill="url(#pot)" /><path d="M-110 206H110C190 200 240 150 252 96C200 176 -200 176 -252 96C-240 150 -190 200 -110 206Z" fill="#ff9a4a" opacity={0.55 * fl} /><path d="M-206 -58H206C216 -58 216 -30 206 -30H-206C-216 -30 -216 -58 -206 -58Z" fill="#4a2010" /><path d="M-204 -34H204" stroke="#e8803a" strokeWidth={4} opacity={0.6 * fl} />{N(11, (i) => <path key={i} d={`M${-200 + i * 40} 40l20 -20l20 20`} stroke="#d97a34" strokeWidth={5} fill="none" opacity={0.42} />)}
          <g transform={`translate(0 ${-lid}) rotate(${(lid - 3) * 0.35})`}><path d="M-196 -58C-150 -128 150 -128 196 -58Z" fill="#341509" /><path d="M-176 -70C-130 -118 60 -122 130 -98" stroke="#c9702e" strokeWidth={5} fill="none" opacity={0.6 * fl} /><path d="M-24 -110C-30 -146 30 -146 24 -110Z" fill="#4a2010" /></g></g>
        {/* api depan */}
        <g transform={`translate(${FX} ${FY + 30})`}>{TONG.filter((_, i) => i % 2 === 0).map((q, i) => <path key={i} d={flame({...q, p: q.p + 0.4}, t, 0.72)} fill="url(#f1)" opacity={0.85} />)}{TONG.filter((_, i) => i % 2 === 1).map((q, i) => <path key={i} d={flame(q, t, 0.5)} fill="url(#f2)" />)}</g>
        {/* wap + asap */}
        {N(9, (i) => { const s = smoke(i, 9, FX + (i % 2 ? 150 : -140), FY - 410, 420, 1, -260); return <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="url(#sm)" opacity={s.o} />; })}{N(8, (i) => { const s = smoke(i, 8, FX - 220, FY - 160, 700, 1, -420); return <circle key={i} cx={s.x} cy={s.y} r={s.s * 1.1} fill="url(#sm)" opacity={s.o * 0.75} />; })}
        {SPARK.map((s, i) => { const u = (t * s.k + s.p) % 1; return <circle key={i} cx={FX + s.x + Math.sin(u * 8 + s.a * 6) * 34 - u * 60} cy={FY - 20 - u * s.h} r={3.4 * (1 - u) + 1} fill={i % 2 ? '#ffd27a' : '#ff8a3a'} opacity={(1 - u) * Math.min(1, u * 8)} />; })}
        {/* depan: tempayan + tempurung */}
        <g transform="translate(560 1020)"><path d="M-120 40C-170 -60 -120 -150 -60 -170H60C120 -150 170 -60 120 40Z" fill="#170b08" /><path d="M66 -166C124 -146 168 -60 122 36" stroke="#e8803a" strokeWidth={7} fill="none" opacity={0.75 * fl} /><ellipse cy={-172} rx={74} ry={16} fill="#2f140c" /><path d="M-10 -158Q60 -160 72 -172" stroke="#e8803a" strokeWidth={4} fill="none" opacity={fl * 0.6} /></g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
