import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Claymation: pencengkam robot lembut turun, mencengkam strawberi, mengangkat dan meletak semula pada dulang. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * u * (u * (u * 6 - 15) + 10); };
const Clay: React.FC<{d: string; f: string; sh?: string}> = ({d, f, sh = '#00000033'}) => <g><path d={d} fill={sh} transform="translate(5 9)" /><path d={d} fill={f} /></g>;
const SEEDS = (() => { const o: [number, number, number][] = []; for (let r = 0; r < 6; r++) { const y = -70 + r * 38, w = [92, 112, 104, 84, 58, 26][r], n = [5, 6, 5, 5, 3, 2][r]; for (let k = 0; k < n; k++) o.push([n === 1 ? 0 : -w + (2 * w * k) / (n - 1), y + (k % 2) * 7, ((k / (n - 1)) - 0.5) * 26]); } return o; })();
const Berry: React.FC<{s?: number; sq?: number; ph?: number; t: number}> = ({s = 1, sq = 0, t, ph = 0}) => (
  <g transform={`scale(${s * (1 - sq * 0.05)} ${s * (1 + sq * 0.03)})`}>
    <path d="M0 158C-70 140 -140 30 -136 -46C-134 -104 -78 -122 0 -112C78 -122 134 -104 136 -46C140 30 70 140 0 158Z" fill="url(#ber)" />
    <path d="M-104 -56C-100 -88 -60 -98 -22 -94C-60 -74 -78 -46 -82 -6C-96 -20 -106 -36 -104 -56Z" fill="#ffd7d2" opacity={0.6} />
    {SEEDS.map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${-a})`}><ellipse rx={7.5} ry={11} fill="#a3172c" opacity={0.6} cy={-2} /><ellipse rx={5.4} ry={8.6} fill="#ffd66e" /><ellipse cx={-1.6} cy={-3} rx={1.8} ry={3} fill="#fff4cf" /></g>)}
    <path d="M-6 -118C-10 -150 6 -170 18 -186L32 -178C20 -160 12 -144 12 -116Z" fill="#6cab4e" />
    {[-100, -62, -26, 14, 52, 92].map((a, i) => <g key={a} transform={`translate(0 -112) rotate(${a + 180 + wave(t, 2, i * 0.2 + ph) * 3})`}><path d="M-20 0C-30 -34 -18 -70 0 -92C18 -70 30 -34 20 0Z" fill={i % 2 ? '#4f9a44' : '#68b456'} /><path d="M-6 -14C-10 -36 -6 -56 0 -70" stroke="#b5e08e" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} /></g>)}
    <ellipse cy={-116} rx={34} ry={14} fill="#7fc466" />
  </g>
);
const r0 = mulberry32(77), DENT = Array.from({length: 60}, () => ({x: r0() * W, y: 790 + r0() * 280, r: 10 + r0() * 26, a: r0() * 180}));

export const F357SoftGripper: React.FC = () => {
  const t = useT();
  const down = ss(0.04, 0.2, t) - ss(0.36, 0.5, t) + ss(0.62, 0.74, t) - ss(0.84, 0.98, t); // lengan turun dua kali
  const grip = ss(0.2, 0.3, t) - ss(0.75, 0.84, t);
  const lift = (ss(0.36, 0.5, t) - ss(0.62, 0.74, t));
  const gy = 300 + down * 210, by = 760 - lift * 210, sway = lift * wave(t, 3) * 12, gx = 1180 + sway;
  const finger = (d: number) => {
    const o = 1 - grip, x0 = d * 92, x1 = d * (196 + o * 74), x2 = d * (112 + o * 128), y1 = 210, y2 = 372 - o * 12;
    const P = (u: number) => { const v = 1 - u; return [v * v * x0 + 2 * v * u * x1 * 1.12 + u * u * x2, v * v * 70 + 2 * v * u * y1 + u * u * y2]; };
    return <g>{Array.from({length: 15}, (_, i) => { const u = i / 14, [x, y] = P(u), q = 48 - u * 16; return <g key={i}><circle cx={x + 5} cy={y + 8} r={q} fill="#00000022" /><circle cx={x} cy={y} r={q * (i % 2 ? 0.93 : 1)} fill="url(#fin)" /></g>; })}
      {Array.from({length: 7}, (_, i) => { const [x, y] = P(0.12 + i * 0.13); return <path key={i} d={`M${x - 24} ${y - 15}q24 -11 46 2`} stroke="#e8fbff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.55} />; })}</g>;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.6" cy="0.4" r="0.9"><stop offset="0" stopColor="#ffd9d6" /><stop offset="0.6" stopColor="#f8b3b4" /><stop offset="1" stopColor="#e88f98" /></radialGradient>
        <radialGradient id="ber" gradientUnits="userSpaceOnUse" cx={-50} cy={-60} r={250}><stop offset="0" stopColor="#ff7a72" /><stop offset="0.45" stopColor="#ea3346" /><stop offset="1" stopColor="#99122f" /></radialGradient>
        <radialGradient id="fin" cx="0.32" cy="0.28" r="0.85"><stop offset="0" stopColor="#c9f3fb" /><stop offset="0.45" stopColor="#69c5dd" /><stop offset="1" stopColor="#2b7fa6" /></radialGradient>
        <linearGradient id="bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1df" /><stop offset="1" stopColor="#eab99e" /></linearGradient>
        <linearGradient id="arm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fffaf2" /><stop offset="0.5" stopColor="#f5dfcb" /><stop offset="1" stopColor="#cfa48e" /></linearGradient>
        <radialGradient id="ss"><stop offset="0" stopColor="#7d2b33" stopOpacity="0.55" /><stop offset="1" stopColor="#7d2b33" stopOpacity="0" /></radialGradient>
        <linearGradient id="tray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd873" /><stop offset="1" stopColor="#dd9a34" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* bukit tanah liat + daun belakang */}
      <path d="M0 640C200 560 420 600 620 650C900 560 1200 590 1500 640C1700 590 1840 600 1920 620V820H0Z" fill="#f29ca2" /><path d="M0 700C260 640 520 680 800 706C1160 640 1520 676 1920 690V840H0Z" fill="#e5848f" opacity={0.7} />
      {[130, 470, 760, 1640, 1830].map((x, i) => <g key={x} transform={`translate(${x} 780) scale(${0.8 + (i % 3) * 0.16})`}>{[-58, -30, 0, 30, 58].map((a, k) => <g key={a} transform={`rotate(${a + wave(t, 1, i * 0.2 + k * 0.08) * 3})`}><path d="M-30 0C-44 -70 -26 -130 0 -168C26 -130 44 -70 30 0Z" fill={k % 2 ? '#7cbb72' : '#5fa364'} /><path d="M0 -10V-138" stroke="#c0e6a6" strokeWidth={6} strokeLinecap="round" opacity={0.7} /></g>)}</g>)}
      <rect y={770} width={W} height={310} fill="url(#bench)" /><rect y={764} width={W} height={18} rx={9} fill="#fffaf0" />
      {DENT.map((d, i) => <ellipse key={i} cx={d.x} cy={d.y} rx={d.r} ry={d.r * 0.3} fill={i % 2 ? '#fff9ee' : '#c98f78'} opacity={0.22} transform={`rotate(${(d.a - 90) * 0.08} ${d.x} ${d.y})`} />)}
      {/* strawberi menunggu */}
      {[[620, 905, 0.62], [470, 960, 0.56], [1650, 930, 0.62], [1780, 985, 0.55]].map(([x, y, s], i) => <g key={i}><ellipse cx={x + 10} cy={y + 150 * s} rx={170 * s} ry={34 * s} fill="url(#ss)" /><g transform={`translate(${x} ${y}) rotate(${[-10, 16, 12, -14][i]})`}><Berry s={s} t={t} ph={i * 0.2} /></g></g>)}
      {/* dulang */}
      <ellipse cx={1185} cy={958} rx={330} ry={46} fill="url(#ss)" />
      <rect x={896} y={832} width={568} height={34} rx={17} fill="#ffe39a" />
      <ellipse cx={1180} cy={849} rx={220 - lift * 50} ry={13} fill="#a8641e" opacity={0.55 - lift * 0.25} />
      {/* lengan */}
      <Clay d={`M${gx - 62} -40H${gx + 62}V${gy - 90}H${gx - 62}Z`} f="url(#arm)" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={gx - 76} y={gy - 190 - i * 74} width={152} height={44} rx={22} fill={i % 2 ? '#ff9b6a' : '#ffb98a'} />)}
      <g transform={`translate(${gx} ${by}) rotate(${sway * 0.35})`}><Berry s={0.98} sq={grip} t={t} /></g>
      <path d="M910 856H1450L1412 948C1406 962 954 962 948 948Z" fill="url(#tray)" /><rect x={896} y={844} width={568} height={26} rx={13} fill="#ffe9ae" />
      <g transform={`translate(${gx} ${gy})`}>
        {finger(-1)}{finger(1)}
        <Clay d="M-140 -90C-150 -120 150 -120 140 -90L128 56C120 92 -120 92 -128 56Z" f="url(#arm)" sh="#7d2b3344" />
        <rect x={-120} y={-34} width={240} height={34} rx={17} fill="#ff8d5c" /><circle cx={0} cy={36} r={20} fill="#2b7fa6" /><circle cx={0} cy={36} r={13} fill={grip > 0.5 ? '#9dffb0' : '#ffe38a'} /><circle cx={-4} cy={32} r={4} fill="#fff" />
      </g>
    </svg>
  );
};
