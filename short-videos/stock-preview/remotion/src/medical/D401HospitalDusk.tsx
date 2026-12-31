import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Fasad hospital waktu senja: tingkap menyala bergilir, pintu kaca gelongsor, awan lalu. Ruang teks di langit. */
type Win = {x: number; y: number; w: number; h: number; ph: number; on: number; c: string; b: number};
const grid = (seed: number, x0: number, y0: number, nx: number, ny: number, dx: number, dy: number, w: number, h: number): Win[] => {
  const r = mulberry32(seed);
  return Array.from({length: nx * ny}, (_, i) => ({x: x0 + (i % nx) * dx, y: y0 + Math.floor(i / nx) * dy, w, h, ph: r(), on: r(), c: ['#ffd98a', '#ffe9b8', '#ffc56b', '#fff2cf'][Math.floor(r() * 4)], b: r()}));
};
const WINGL = grid(3, 268, 590, 7, 5, 62, 64, 44, 40), WINGR = grid(5, 1232, 590, 7, 5, 62, 64, 44, 40), CORE = grid(9, 742, 430, 8, 7, 56, 60, 42, 42);
const Wins: React.FC<{a: Win[]; t: number}> = ({a, t}) => (
  <g>{a.map((q, i) => {
    const o = q.on > 0.36 ? (q.on > 0.62 ? 1 : 0.12 + 0.88 * Math.min(1, Math.max(0, 0.5 + 3 * wave(t, 1, q.ph)))) : 0;
    return <g key={i}><rect x={q.x} y={q.y} width={q.w} height={q.h} fill="#36588c" /><path d={`M${q.x} ${q.y + q.h}L${q.x + q.w * 0.6} ${q.y}H${q.x + q.w}L${q.x + q.w * 0.4} ${q.y + q.h}Z`} fill="#6f92c4" opacity={0.35} /><rect x={q.x} y={q.y} width={q.w} height={q.h} fill={q.c} opacity={o} />{o > 0.1 && <rect x={q.x} y={q.y} width={q.w} height={q.h * (0.2 + q.b * 0.4)} fill="#e79a4e" opacity={o * 0.45} />}<path d={`M${q.x + q.w / 2} ${q.y}v${q.h}`} stroke="#dfe7f3" strokeWidth={2.5} /></g>;
  })}</g>
);
const Cloud: React.FC<{x: number; y: number; s: number; o: number}> = ({x, y, s, o}) => <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill="url(#cl)" d="M-210 24C-230 -6 -170 -22 -140 -12C-124 -56 -52 -62 -30 -30C0 -72 82 -62 92 -18C124 -36 170 -18 170 6C206 4 226 18 206 24Z" />;
const Tree: React.FC<{x: number; s: number; t: number; ph: number; c: string}> = ({x, s, t, ph, c}) => (
  <g transform={`translate(${x} 934) scale(${s})`}><ellipse cx={14} cy={2} rx={80} ry={9} fill="#0d1838" opacity={0.4} /><path d="M-7 0L-4 -90H5L8 0Z" fill="#2b2440" />
    <g transform={`rotate(${wave(t, 2, ph) * 1.6})`}><path d="M0 -66C-66 -60 -84 -116 -52 -142C-58 -196 -6 -224 18 -196C62 -204 86 -150 64 -122C82 -84 44 -58 0 -66Z" fill={c} /><path d="M14 -84C50 -84 72 -104 64 -122C84 -150 62 -200 20 -196C44 -174 56 -130 14 -84Z" fill="#f3a65f" opacity={0.28} /></g></g>
);
export const D401HospitalDusk: React.FC = () => {
  const t = useT(), open = Math.min(1, pulse(t, 0.3, 0.09) * 1.3 + pulse(t, 0.78, 0.09) * 1.3), d = open * 46;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d2f6b" /><stop offset="0.45" stopColor="#5a5fa6" /><stop offset="0.72" stopColor="#e08f86" /><stop offset="1" stopColor="#ffc98b" /></linearGradient>
        <linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f86c0" /><stop offset="1" stopColor="#f0a896" /></linearGradient>
        <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c6d2ea" /><stop offset="1" stopColor="#93a5cf" /></linearGradient>
        <linearGradient id="wc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f2f5fb" /><stop offset="1" stopColor="#b7c5e2" /></linearGradient>
        <linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4a78" /><stop offset="1" stopColor="#1c2148" /></linearGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#ffe3a0" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd070" stopOpacity="0" /></radialGradient>
        <radialGradient id="gg"><stop offset="0" stopColor="#4fe0a0" stopOpacity="0.6" /><stop offset="1" stopColor="#4fe0a0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sky)" />
      {Array.from({length: 40}, (_, i) => { const r = mulberry32(i + 50); return <circle key={i} cx={r() * W} cy={r() * 300} r={0.8 + r() * 1.6} fill="#fff" opacity={0.35 + 0.3 * wave(t, 2, r())} />; })}
      {[[0, 170, 1.25, 0.5], [0.42, 300, 0.9, 0.7], [0.72, 118, 0.75, 0.4]].map(([p, y, s, o], i) => <Cloud key={i} x={((p + t) % 1) * (W + 700) - 350} y={y} s={s} o={o} />)}
      <path d="M0 800V700H70V660H150V720H230V640H290V800ZM1640 800V650H1710V700H1770V610H1840V690H1920V800Z" fill="#7a6a9e" />
      <path d="M0 830V760H110V730H190V830ZM1730 830V745H1800V770H1920V830Z" fill="#574f86" />
      <rect x={236} y={552} width={490} height={368} fill="url(#wl)" /><rect x={1194} y={552} width={490} height={368} fill="url(#wl)" />
      <path d="M226 540H736V560H226ZM1184 540H1694V560H1184Z" fill="#e8eef8" />
      <Wins a={WINGL} t={t} /><Wins a={WINGR} t={t} />
      <rect x={706} y={330} width={508} height={590} fill="url(#wc)" /><path d="M1214 330H1240V920H1214Z" fill="#7185b8" /><path d="M694 318H1250V338H694Z" fill="#fff" />
      <Wins a={CORE} t={t} />
      <circle cx={960} cy={306} r={190} fill="url(#gg)" opacity={0.75 + 0.25 * wave(t, 2)} />
      <rect x={900} y={236} width={120} height={120} rx={22} fill="#12945f" /><path d="M944 256H976V280H1000V312H976V336H944V312H920V280H944Z" fill="#fff" />
      <path d="M930 356V332M990 356V332" stroke="#5e6f9c" strokeWidth={6} />
      <rect x={800} y={846} width={320} height={90} fill="#ffdf9a" /><path d="M800 846H1120V864H800Z" fill="#f0b463" />
      <path d="M860 936V888M1060 936V888" stroke="#b77a3c" strokeWidth={14} strokeLinecap="round" /><rect x={905} y={900} width={110} height={36} rx={5} fill="#a86a3a" />
      {[[866, -d], [960, d]].map(([x, o], i) => <g key={i} transform={`translate(${o} 0)`}><rect x={x} y={852} width={94} height={84} fill="#9fd4e6" opacity={0.62} stroke="#4d6a9a" strokeWidth={5} /><path d={`M${x + 14} 930L${x + 60} 858`} stroke="#fff" strokeWidth={7} opacity={0.55} /></g>)}
      <rect x={800} y={852} width={66} height={84} fill="#7fb4d0" stroke="#4d6a9a" strokeWidth={5} /><rect x={1054} y={852} width={66} height={84} fill="#7fb4d0" stroke="#4d6a9a" strokeWidth={5} />
      <path d="M740 822H1180L1204 850H716Z" fill="#12945f" /><path d="M716 850H1204V858H716Z" fill="#0b6b45" /><path d="M752 858V936M1168 858V936" stroke="#dce4f2" strokeWidth={10} />
      <rect y={930} width={W} height={150} fill="url(#rd)" /><rect y={930} width={W} height={12} fill="#8b88b4" />
      <ellipse cx={960} cy={964} rx={420} ry={40} fill="url(#gl)" opacity={0.75} />
      {CORE.filter((_, i) => i % 3 === 0).map((q, i) => <rect key={i} x={q.x} y={966 + (i % 6) * 17} width={q.w * 1.3 + wave(t, 2, q.ph) * 8} height={4} fill={q.c} opacity={0.2} />)}
      {Array.from({length: 11}, (_, i) => <rect key={i} x={i * 190 - 10} y={1026} width={100} height={8} fill="#dcd6ea" opacity={0.55} />)}
      <Tree x={150} s={1.15} t={t} ph={0} c="#2c5a66" /><Tree x={600} s={0.62} t={t} ph={0.3} c="#326a6a" /><Tree x={1326} s={0.62} t={t} ph={0.6} c="#326a6a" /><Tree x={1780} s={1.3} t={t} ph={0.45} c="#2a5262" />
      {[430, 1490].map((x) => <g key={x}><circle cx={x} cy={780} r={92} fill="url(#gl)" /><path d={`M${x} 936V790`} stroke="#262a52" strokeWidth={8} /><path d={`M${x - 18} 792H${x + 18}L${x + 11} 762H${x - 11}Z`} fill="#fff0c0" /><path d={`M${x - 22} 764H${x + 22}L${x} 746Z`} fill="#262a52" /></g>)}
    </svg></AbsoluteFill>
  );
};
