import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(39), bk = Array.from({length: 26}, () => [r(), r(), 30 + r() * 90, r()]);
/** Garis luar pengayun berbentuk biri-biri (r ikut sudut). */
const SH = 'M-120 40C-176 34 -170 -34 -120 -36C-130 -96 -56 -116 -30 -80C-4 -124 70 -112 74 -64C96 -110 176 -96 176 -46C180 -10 146 12 116 0C116 40 84 62 54 54V104H22V58H-44V104H-76V54C-100 58 -116 52 -120 40Z';
const Bub: React.FC<{x: number; y: number; r: number; t: number; p: number; o?: number}> = ({x, y, r: R, t, p, o = 1}) => { const w = wave(t, 4, p) * 0.05; return (
  <g transform={`translate(${x} ${y}) scale(${1 + w} ${1 - w})`} opacity={o}><circle r={R} fill="url(#k339f)" /><circle r={R} fill="url(#k339i)" transform={`rotate(${t * 360 + p * 360})`} /><circle r={R - 2} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={Math.max(2, R * 0.03)} />
    <path d={`M${-R * 0.7} ${-R * 0.3}A${R * 0.77} ${R * 0.77} 0 0 1 ${-R * 0.12} ${-R * 0.76}`} stroke="#fff" strokeWidth={R * 0.11} fill="none" strokeLinecap="round" opacity={0.95} /><circle cx={R * 0.14} cy={-R * 0.74} r={R * 0.055} fill="#fff" /><path d={`M${R * 0.36} ${R * 0.66}A${R * 0.75} ${R * 0.75} 0 0 0 ${R * 0.72} ${R * 0.2}`} stroke="#fff" strokeWidth={R * 0.05} fill="none" strokeLinecap="round" opacity={0.7} /></g>); };
export const K339BubbleWand: React.FC = () => {
  const t = useT(), film = (0.5 + 0.5 * wave(t, 2, -0.1));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k339b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe58f" /><stop offset="0.55" stopColor="#7cc070" /><stop offset="1" stopColor="#2f7d4f" /></linearGradient><radialGradient id="k339o"><stop offset="0" stopColor="#fffbd0" stopOpacity="0.55" /><stop offset="0.85" stopColor="#f3ffc0" stopOpacity="0.32" /><stop offset="1" stopColor="#f3ffc0" stopOpacity="0" /></radialGradient>
        <radialGradient id="k339f"><stop offset="0" stopColor="#fff" stopOpacity="0.02" /><stop offset="0.75" stopColor="#d6f3ff" stopOpacity="0.12" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.55" /></radialGradient>
        <linearGradient id="k339i" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7ad1" stopOpacity="0.5" /><stop offset="0.3" stopColor="#ffd95e" stopOpacity="0.16" /><stop offset="0.6" stopColor="#5ee6ff" stopOpacity="0.18" /><stop offset="1" stopColor="#7a6bff" stopOpacity="0.5" /></linearGradient>
        <linearGradient id="k339w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd45a" /><stop offset="1" stopColor="#f0872e" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k339b)" />{bk.map(([x, y, R, p], i) => <circle key={i} cx={x * W + wave(t, 1, p) * 16} cy={y * 900} r={R * (1 + 0.05 * wave(t, 1, p + 0.3))} fill="url(#k339o)" />)}
      <path d="M0 900Q300 820 700 880T1920 850V1080H0Z" fill="#256b45" opacity={0.65} />{Array.from({length: 60}, (_, i) => <path key={i} d={`M${i * 33} 1080q${wave(t, 2, i * 0.07) * 12} -60 ${10 + wave(t, 2, i * 0.07) * 22} ${-110 - (i * 37) % 80}q10 60 14 ${110 + (i * 37) % 80}Z`} fill={i % 2 ? '#2f8a52' : '#1f6040'} />)}
      {/* buih terlepas dari pengayun, membesar dan naik */}
      {Array.from({length: 11}, (_, i) => { const p = (t * 1 + i / 11) % 1, s = Math.min(1, p * 7), e = 1 - Math.max(0, (p - 0.9) / 0.1), R = (46 + (i * 29) % 74) * s * (0.8 + 0.2 * p), x = 640 + 130 * s + p * 980 + wave(t, 2, i * 0.31) * 30, y = 560 - p * 420 + Math.sin(i * 2.3) * 190 * p + wave(t, 3, i * 0.17) * 18; return <g key={i}><Bub x={x} y={y} r={Math.max(0.1, R * (1 + (1 - e) * 0.2))} t={t} p={i * 0.13} o={e} />{e < 1 && Array.from({length: 7}, (_, k) => { const a = (k / 7) * TAU; return <circle key={k} cx={x + Math.cos(a) * R * (1 + (1 - e) * 0.7)} cy={y + Math.sin(a) * R * (1 + (1 - e) * 0.7)} r={5 * e} fill="#fff" opacity={e} />; })}</g>; })}
      <g transform={`translate(560 560) rotate(${-14 + wave(t, 2) * 7})`}>
        <path d="M-26 96L-46 640" stroke="#8a4a10" strokeOpacity={0.35} strokeWidth={34} strokeLinecap="round" transform="translate(12 10)" /><path d="M-26 92L-46 640" stroke="url(#k339w)" strokeWidth={34} strokeLinecap="round" /><path d="M-34 110L-52 600" stroke="#fff" strokeOpacity={0.6} strokeWidth={6} strokeLinecap="round" />{[200, 240, 280].map((y) => <path key={y} d={`M-48 ${y}L-14 ${y + 2}`} stroke="#c9600f" strokeWidth={7} />)}
        <g transform="scale(1.35)"><path d={SH} fill="url(#k339i)" /><path d={`M-100 ${-20 + film * 20}Q0 ${-60 + film * 60} 130 ${-40 + film * 30}`} stroke="#fff" strokeOpacity={0.45} strokeWidth={14} fill="none" strokeLinecap="round" /><path d={`M-90 ${20 - film * 14}Q20 ${40 - film * 50} 100 ${10 - film * 20}`} stroke="#ff9be0" strokeOpacity={0.4} strokeWidth={20} fill="none" strokeLinecap="round" />
          <path d={SH} stroke="#b8560f" strokeWidth={24} fill="none" strokeLinejoin="round" transform="translate(3 6)" opacity={0.6} /><path d={SH} stroke="url(#k339w)" strokeWidth={21} fill="none" strokeLinejoin="round" /><path d={SH} stroke="#fff" strokeOpacity={0.55} strokeWidth={5} fill="none" strokeLinejoin="round" transform="translate(-3 -4)" /></g>
        {[[-60, 128], [40, 130]].map(([x, y], i) => { const p = (t * 2 + i * 0.4) % 1; return <path key={i} d={`M${x} ${y + p * p * 240}q9 16 0 24q-9 -8 0 -24Z`} fill="#dff7ff" opacity={(1 - p) * 0.9} />; })}
      </g>
    </svg>
  );
};
