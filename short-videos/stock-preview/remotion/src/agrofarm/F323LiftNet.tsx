import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air monokrom: pondok kelong di muara berkabus, jaring angkat turun ke air dan naik semula dengan titisan. */
const r = mulberry32(40);
const BLOT = Array.from({length: 30}, () => ({x: r() * W, y: r() * 640, rx: 120 + r() * 320, ry: 30 + r() * 110, o: 0.05 + r() * 0.13, a: r() * 20 - 10, c: r()}));
const INK = '#2a3d4c';
const e = (v: number) => { const c = Math.max(0, Math.min(1, v)); return c * c * c * (c * (c * 6 - 15) + 10); };
export const F323LiftNet: React.FC = () => {
  const t = useT();
  const WL = 740; // garis air
  // 0–.12 rendam, .12–.45 naik, .45–.62 tergantung, .62–.95 turun
  const lift = e((t - 0.1) / 0.32) * (1 - e((t - 0.62) / 0.32)); // 0 di frame 0 dan 600
  const Y = 800 - lift * 330, sag = 60 + lift * 66 + 5 * wave(t, 4) * lift;
  const NX = 1060, NW = 300, corners: [number, number][] = [[NX - NW, Y + 16], [NX - NW * 0.45, Y - 22], [NX + NW * 0.62, Y - 22], [NX + NW, Y + 16]];
  const top: [number, number] = [NX, 330 - lift * 60];
  const wet = t > 0.24 && t < 0.72 ? Math.sin(((t - 0.24) / 0.48) * Math.PI) : 0;
  const Net = (
    <g>
      <path d={`M${corners[0]}Q${NX - 60} ${Y + 40 + sag} ${NX} ${Y + 40 + sag}Q${NX + 60} ${Y + 40 + sag} ${corners[3]}L${corners[2]}H${corners[1][0]}Z`} fill="#5b7384" opacity={0.22} />
      {Array.from({length: 19}, (_, i) => { const u = i / 18, x = corners[0][0] + u * NW * 2, x2 = corners[1][0] + u * (corners[2][0] - corners[1][0]); return <path key={i} d={`M${x} ${Y + 16}Q${NX + (x - NX) * 0.6} ${Y + 40 + sag * 1.05 * (1 - (2 * u - 1) ** 2 * 0.35)} ${NX + (x - NX) * 0.12} ${Y + 40 + sag * 0.8}Q${NX + (x2 - NX) * 0.6} ${Y + 10 + sag * 0.5} ${x2} ${Y - 22}`} stroke={INK} strokeWidth={1.7} fill="none" opacity={0.6} />; })}
      {[0.15, 0.32, 0.5, 0.68, 0.85].map((v) => <path key={v} d={`M${NX - NW * (1 - v * 0.82)} ${Y + 16 + sag * v * 1.1}Q${NX} ${Y + 40 + sag * (0.35 + v * 0.75)} ${NX + NW * (1 - v * 0.82)} ${Y + 16 + sag * v * 1.1}`} stroke={INK} strokeWidth={1.7} fill="none" opacity={0.6} />)}
      <path d={`M${corners.map((c) => c.join(' ')).join('L')}Z`} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {corners.map((c, i) => <path key={i} d={`M${c}L${top}`} stroke={INK} strokeWidth={3} />)}
      {/* tangkapan berkilau */}
      <g opacity={lift}>{Array.from({length: 9}, (_, i) => <path key={i} transform={`translate(${NX - 56 + i * 14} ${Y + 30 + sag * 0.72 - Math.abs(wave(t, 8, i * 0.27)) * 22}) rotate(${wave(t, 8, i * 0.33) * 40})`} d="M16 0C8 -7 -6 -7 -14 0L-24 -7V7L-14 0C-6 7 8 7 16 0Z" fill={i % 3 ? '#8fa6b2' : '#e69a5c'} stroke={INK} strokeWidth={1.4} />)}</g>
    </g>
  );
  const House = (
    <g>
      {[1376, 1440, 1520, 1600, 1680, 1744].map((x, i) => <path key={x} d={`M${x} 540L${x + (i % 2 ? 7 : -6)} ${WL + 60}`} stroke={INK} strokeWidth={11 - (i % 3) * 2} />)}<path d={`M1376 600L1520 700M1520 600L1376 704M1600 600L1744 700M1744 604L1600 700`} stroke={INK} strokeWidth={4} opacity={0.8} />
      <path d="M1340 532H1786V552H1340Z" fill={INK} /><path d="M1430 532V410H1706V532Z" fill="#51687a" /><path d="M1430 532V410H1520V532Z" fill="#6f8796" /><path d="M1398 424L1470 326H1672L1744 424Z" fill="#33495a" /><path d="M1398 424L1470 326H1540L1500 424Z" fill="#4a6273" />
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M${1484 + i * 15} 332L${1424 + i * 25} 420`} stroke="#1f303d" strokeWidth={2} opacity={0.6} />)}
      <rect x={1590} y={446} width={60} height={50} fill="#ffb469" opacity={0.85 + 0.12 * wave(t, 5)} /><path d="M1620 446V496M1590 471H1650" stroke={INK} strokeWidth={4} /><path d="M1466 532V450H1510V532Z" fill="#26394a" />
      <path d="M1360 532V486M1410 532V486M1350 492H1430" stroke={INK} strokeWidth={5} />
    </g>
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#e6ebea'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#aebfc8" /><stop offset="0.35" stopColor="#dfe5e3" /><stop offset="0.62" stopColor="#f8dfc3" /><stop offset="0.7" stopColor="#dfe3df" /><stop offset="1" stopColor="#8fa5b1" /></linearGradient>
        <radialGradient id="bl"><stop offset="0" stopColor="#5d788a" /><stop offset="0.75" stopColor="#5d788a" stopOpacity="0.7" /><stop offset="1" stopColor="#5d788a" stopOpacity="0" /></radialGradient>
        <radialGradient id="wm"><stop offset="0" stopColor="#ff9f58" stopOpacity="0.7" /><stop offset="1" stopColor="#ff9f58" stopOpacity="0" /></radialGradient>
        <linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3f1e9" stopOpacity="0" /><stop offset="0.5" stopColor="#f3f1e9" stopOpacity="0.92" /><stop offset="1" stopColor="#f3f1e9" stopOpacity="0" /></linearGradient>
        <clipPath id="ab"><rect width={W} height={WL} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {BLOT.map((b, i) => <ellipse key={i} cx={b.x + wave(t, 1, i * 0.07) * 22} cy={b.y} rx={b.rx} ry={b.ry} transform={`rotate(${b.a} ${b.x} ${b.y})`} fill={b.c > 0.8 ? 'url(#wm)' : 'url(#bl)'} opacity={b.o} />)}
      <circle cx={610} cy={560} r={330} fill="url(#wm)" opacity={0.55} /><circle cx={610} cy={590} r={56} fill="#ff9a58" opacity={0.75} />
      {/* tanah jauh */}
      <path d="M0 690C120 640 260 650 380 676C520 700 760 706 900 742H0Z" fill="#7c929f" opacity={0.55} /><path d="M1060 742C1180 660 1360 640 1520 664C1700 690 1800 630 1920 640V742Z" fill="#8fa3ae" opacity={0.55} />
      <rect x={-100} y={620} width={2200} height={130} fill="url(#ms)" transform={`translate(${wave(t, 1) * 50} 0)`} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${250 + i * 60} ${640 + (i % 2) * 6}V${748 + (i % 3) * 5}`} stroke="#5d7484" strokeWidth={5} opacity={0.6} />)}
      {/* pantulan */}
      <g transform={`translate(0 ${WL * 2}) scale(1 -1)`} opacity={0.24}><g transform={`translate(${wave(t, 2) * 3} 0)`}>{House}</g><g clipPath="url(#ab)">{lift > 0.25 && Net}</g></g>
      <ellipse cx={610} cy={850} rx={46 + 6 * wave(t, 3)} ry={110} fill="#ff9a58" opacity={0.3} />
      {House}
      {/* tiang gandar + palang pengumpil */}
      <path d={`M1376 540L1330 270M1330 270L1450 420`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d={`M1330 270L${top}`} stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d={`M1330 270L${1500} ${286 + lift * 50}`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d={`M1500 ${286 + lift * 50}V${322 + lift * 50}`} stroke={INK} strokeWidth={4} /><path d={`M1480 ${322 + lift * 50}h40l-5 32h-30z`} fill={INK} />
      <g clipPath="url(#ab)">{Net}</g><g opacity={0.25}>{Y > WL - 180 && <clipPath id="bw"><rect y={WL} width={W} height={340} /></clipPath>}{Y > WL - 180 && <g clipPath="url(#bw)">{Net}</g>}</g>
      {/* titisan */}
      {Array.from({length: 30}, (_, i) => { const u = (t * 9 + i * 0.618) % 1, x = NX - NW * 0.75 + ((i * 97) % 100) / 100 * NW * 1.5, y0 = Y + 46 + sag * (1 - ((x - NX) / NW) ** 2); const y = y0 + (WL - y0) * u * u; return y0 < WL - 10 ? <path key={i} d={`M${x} ${y}v${8 + u * 16}`} stroke="#5d7b8d" strokeWidth={3} strokeLinecap="round" opacity={wet * Math.min(1, u * 5) * 0.8} /> : null; })}
      {Array.from({length: 7}, (_, i) => { const u = (t * 3 + i / 7) % 1, s = 0.35 + wet + Math.exp(-(((t - 0.22) / 0.06) ** 2)) + Math.exp(-(((t - 0.83) / 0.06) ** 2)); return <ellipse key={i} cx={NX - 120 + (i * 83) % 240} cy={WL + 16 + (i % 3) * 14} rx={20 + u * 190} ry={3 + u * 22} fill="none" stroke="#f8f5ea" strokeWidth={4 * (1 - u)} opacity={Math.min(1, s) * 0.9 * Math.min(1, u * 8)} />; })}
      {/* sapuan air */}
      {Array.from({length: 26}, (_, i) => { const y = 772 + i * 12, x = (i * 389) % 1800, w = 120 + (i * 61) % 260; return <path key={i} d={`M${x + wave(t, 1 + (i % 2), i * 0.21) * 34} ${y}q${w / 2} ${6 - (i % 3) * 5} ${w} 0`} stroke={i % 3 ? '#6d8797' : '#f8f5ea'} strokeWidth={3 + (i % 4) * 2.4} strokeLinecap="round" fill="none" opacity={0.36} />; })}
      {/* bangau terbang */}
      {[0, 0.06, 0.11].map((p, i) => { const u = (t + p + 0.3) % 1, f = wave(t, 10, i * 0.3) * 18; return <path key={i} transform={`translate(${-80 + u * 2080} ${250 + i * 34 - Math.sin(u * 3.14) * 60})`} d={`M-40 ${-f}Q-18 ${-10 - f * 0.4} 0 0Q18 ${-10 - f * 0.4} 40 ${-f}Q18 ${-2 - f * 0.2} 0 7Q-18 ${-2 - f * 0.2} -40 ${-f}Z`} fill={INK} opacity={0.75} />; })}
      <rect x={-100} y={700} width={2200} height={90} fill="url(#ms)" opacity={0.5} transform={`translate(${-wave(t, 1, 0.3) * 60} 0)`} />
    </svg>
  );
};
void TAU;
