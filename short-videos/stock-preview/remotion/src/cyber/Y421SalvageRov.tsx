import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache: kapal selam robot menarik peti data karam keluar dari pasir, buih dan rumput laut beralun. */
const r0 = mulberry32(61);
const BUB = Array.from({length: 46}, () => ({x: r0() * W, s: 4 + r0() * 13, p: r0(), k: 1 + Math.floor(r0() * 2)}));
const WEED = Array.from({length: 15}, (_, i) => ({x: [60, 120, 190, 250, 330, 1560, 1640, 1720, 1790, 1860, 1905, 20, 400, 1490, 1600][i], h: 150 + r0() * 280, p: r0(), c: ['#1f6a5c', '#2f8a6c', '#164f50'][i % 3], w: 20 + r0() * 16}));
const DAB = Array.from({length: 170}, () => ({x: r0() * W, y: r0() * 800, l: 60 + r0() * 180, h: 6 + r0() * 16, c: r0() > 0.5 ? '#ffffff' : '#052f3c', o: 0.03 + r0() * 0.05}));
const STONE = Array.from({length: 26}, () => ({x: r0() * W, y: 930 + r0() * 130, s: 8 + r0() * 30, c: ['#8f7a55', '#6f6048', '#b79b6b'][Math.floor(r0() * 3)]}));
const Fish: React.FC<{x: number; y: number; s: number; t: number; p: number; c: string}> = ({x, y, s, t, p, c}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-44 0C-20 -28 24 -24 46 0C24 24 -20 28 -44 0Z" fill={c} /><path d={`M-40 0L-74 ${-22 + 9 * wave(t, 8, p)}L-66 0L-74 ${22 + 9 * wave(t, 8, p)}Z`} fill={c} /><path d="M4 -20C10 -6 10 8 4 20" stroke="#0b3c48" strokeWidth={5} fill="none" opacity={0.5} /><circle cx={28} cy={-5} r={4.5} fill="#0b2c36" /></g>;
export const Y421SalvageRov: React.FC = () => {
  const t = (useT() + 0.3) % 1, up = 0.5 - 0.5 * Math.cos(TAU * t), rx = 1130 + 22 * wave(t, 2), ry = 470 - 70 * up + 12 * wave(t, 3), cy = 890 - 210 * up, cx = 1130 + 18 * wave(t, 2, -0.06), rock = 5 * wave(t, 2, 0.1) * up - 9 * (1 - up);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0f5a69'}}>
      <defs>
        <linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fb8ad" /><stop offset="0.4" stopColor="#1e7f88" /><stop offset="1" stopColor="#0a3c4c" /></linearGradient>
        <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9fff0" stopOpacity="0.38" /><stop offset="1" stopColor="#d9fff0" stopOpacity="0" /></linearGradient>
        <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2b0" stopOpacity="0.75" /><stop offset="1" stopColor="#fff2b0" stopOpacity="0.04" /></linearGradient>
        <linearGradient id="sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9bd83" /><stop offset="1" stopColor="#8a6f45" /></linearGradient>
        <radialGradient id="dg"><stop offset="0" stopColor="#8dfff0" stopOpacity="0.9" /><stop offset="1" stopColor="#8dfff0" stopOpacity="0" /></radialGradient>
        <radialGradient id="dm" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#e6ffff" /><stop offset="0.5" stopColor="#6fc7d6" /><stop offset="1" stopColor="#1c5568" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#se)" />
      {DAB.map((d, i) => <rect key={i} x={d.x - 60} y={d.y} width={d.l} height={d.h} rx={d.h / 2} fill={d.c} opacity={d.o} transform={`rotate(-7 ${d.x} ${d.y})`} />)}
      {[180, 480, 800, 1240, 1600].map((x, i) => <path key={i} d={`M${x} -20L${x + 90} -20L${x + 330 + 50 * wave(t, 1, i * 0.2)} 860L${x + 60 + 50 * wave(t, 1, i * 0.2)} 860Z`} fill="url(#ray)" opacity={0.6 + 0.3 * wave(t, 2, i * 0.3)} />)}
      <path d="M0 720C160 640 280 700 420 760C600 820 760 700 960 740S1340 620 1540 690S1800 640 1920 600V1080H0Z" fill="#17606c" /><path d="M0 800C200 740 360 820 560 830S1000 780 1240 820S1700 740 1920 760V1080H0Z" fill="#114b58" />
      {/* kapal karam jauh */}
      <g transform="translate(330 716) rotate(-9)" fill="#0d4250"><path d="M-190 -6H200L160 74H-140Z" /><path d="M-40 -6V-160H-24V-6ZM70 -6V-110H84V-6Z" /><path d="M-24 -150L60 -30H-24Z" opacity={0.6} />{[-90, -30, 30, 90].map((x) => <circle key={x} cx={x} cy={26} r={11} fill="#1e7f88" />)}</g>
      {[[0.1, 250, 0.7, '#e88a4a'], [0.16, 300, 0.55, '#e88a4a'], [0.22, 226, 0.6, '#f2ab6a'], [0.6, 560, 0.8, '#f0c457']].map(([p, y, s, c], i) => { const x = ((t + (p as number)) % 1) * 2300 - 190; return <Fish key={i} x={x} y={(y as number) + 18 * wave(t, 2, p as number)} s={s as number} t={t} p={i * 0.2} c={c as string} />; })}
      {/* dasar */}
      <path d="M0 916C240 880 520 900 800 924S1240 940 1480 910S1780 880 1920 896V1080H0Z" fill="url(#sn)" />
      <path d="M0 916C240 880 520 900 800 924S1240 940 1480 910S1780 880 1920 896" stroke="#f0dba8" strokeWidth={8} fill="none" opacity={0.7} />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${i * 190 - 60} ${968 + (i % 3) * 30}q80 -16 170 4`} stroke="#8a6f45" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.45} />)}
      <ellipse cx={1130} cy={948} rx={230 - 50 * up} ry={30} fill="#5d4a2c" opacity={0.55} />
      {STONE.map((s, i) => <g key={i}><ellipse cx={s.x} cy={s.y} rx={s.s} ry={s.s * 0.6} fill={s.c} /><ellipse cx={s.x - s.s * 0.2} cy={s.y - s.s * 0.18} rx={s.s * 0.6} ry={s.s * 0.26} fill="#efdcae" opacity={0.4} /></g>)}
      {/* sinar lampu */}
      {[-1, 1].map((s) => <path key={s} d={`M${rx + s * 92} ${ry + 54}L${rx + s * 92 - 190 + 46 * wave(t, 2, s * 0.2)} 960H${rx + s * 92 + 190 + 46 * wave(t, 2, s * 0.2)}Z`} fill="url(#bm)" opacity={0.55} />)}
      {/* kabel ke permukaan */}
      <path d={`M${rx} ${ry - 100}C${rx + 40 * wave(t, 1)} ${ry - 260} ${1250 + 30 * wave(t, 1, 0.3)} 160 1200 -20`} stroke="#f0c457" strokeWidth={9} fill="none" /><path d={`M${rx} ${ry - 100}C${rx + 40 * wave(t, 1)} ${ry - 260} ${1250 + 30 * wave(t, 1, 0.3)} 160 1200 -20`} stroke="#8a5a14" strokeWidth={3} strokeDasharray="10 16" fill="none" />
      {/* tali angkat */}
      {[-1, 1].map((s) => <path key={s} d={`M${rx + s * 56} ${ry + 60}L${cx + s * 104} ${cy - 76}`} stroke="#23303a" strokeWidth={8} />)}
      {/* peti data */}
      <circle cx={cx} cy={cy - 10} r={250} fill="url(#dg)" opacity={0.3 + 0.35 * up} />
      <g transform={`translate(${cx} ${cy}) rotate(${rock})`}>
        <path d="M-160 -70C-160 -130 160 -130 160 -70V-40H-160Z" fill="#a8542a" /><path d="M-160 -70C-160 -112 -120 -114 -80 -115V-40H-160Z" fill="#c46a38" /><rect x={-164} y={-44} width={328} height={130} rx={10} fill="#8a4120" /><rect x={-164} y={-44} width={328} height={26} fill="#5f2a13" />
        {[-120, 108].map((x) => <g key={x}><path d={`M${x} -112H${x + 26}V86H${x}Z`} fill="#d9a24a" /><circle cx={x + 13} cy={-76} r={5} fill="#7a4d12" /><circle cx={x + 13} cy={10} r={5} fill="#7a4d12" /><circle cx={x + 13} cy={62} r={5} fill="#7a4d12" /></g>)}
        <rect x={-56} y={-26} width={112} height={92} rx={12} fill="#113f4a" stroke="#d9a24a" strokeWidth={8} />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={-37 + (i % 3) * 27} y={-10 + Math.floor(i / 3) * 21} width={19} height={14} rx={2} fill="#8dfff0" opacity={0.35 + 0.6 * Math.max(0, wave(t, 2 + (i % 4), i * 0.27))} />)}
        <path d="M-160 70C-120 58 -100 84 -60 74" stroke="#4f8f5c" strokeWidth={13} strokeLinecap="round" fill="none" /><circle cx={-148} cy={48} r={11} fill="#e9d6b0" /><circle cx={144} cy={-14} r={9} fill="#e9d6b0" />
      </g>
      {/* pasir jatuh */}
      {Array.from({length: 22}, (_, i) => { const e = (t * 5 + i / 22) % 1; return <circle key={i} cx={cx - 150 + ((i * 67) % 300)} cy={cy + 90 + e * 180} r={6 * (1 - e) + 1.5} fill="#e4c98c" opacity={up * (1 - e)} />; })}
      {/* ROV */}
      <g transform={`translate(${rx} ${ry}) rotate(${4 * wave(t, 2, 0.12)})`}>
        <path d="M-170 -86H170C196 -86 200 -20 176 -10H-176C-200 -20 -196 -86 -170 -86Z" fill="#f0a93a" /><path d="M-176 -38H184C188 -22 184 -12 176 -10H-176C-184 -12 -188 -22 -184 -38Z" fill="#b8701a" /><path d="M-150 -72H60" stroke="#ffe0a0" strokeWidth={13} strokeLinecap="round" opacity={0.8} />
        <rect x={-150} y={-10} width={300} height={66} rx={10} fill="#23424e" /><path d="M-160 56H160M-128 56V82M128 56V82M-168 86H-90M90 86H168" stroke="#16303a" strokeWidth={13} strokeLinecap="round" />
        <circle cy={18} r={54} fill="#16303a" /><circle cy={18} r={44} fill="url(#dm)" /><circle cx={8 * wave(t, 1)} cy={24} r={17} fill="#0c2630" /><circle cx={-14} cy={2} r={8} fill="#fff" />
        {[-92, 92].map((x) => <g key={x}><circle cx={x} cy={42} r={25} fill="#16303a" /><circle cx={x} cy={46} r={18} fill="#fff6c4" /></g>)}
        {[-190, 190].map((x) => <g key={x}><rect x={x - 26} y={-62} width={52} height={74} rx={12} fill="#16303a" /><ellipse cx={x} cy={18} rx={30 * Math.abs(wave(t, 20, x))} ry={7} fill="#cfe9e6" /></g>)}
        <rect x={-14} y={-112} width={28} height={30} fill="#23424e" />
      </g>
      {BUB.map((b, i) => { const e = (t * b.k + b.p) % 1, near = i < 16, x = near ? rx + (i % 2 ? 190 : -190) + 40 * wave(t, 3, b.p) : b.x + 22 * wave(t, 2, b.p), y = near ? ry - 60 - e * 560 : 1000 - e * 1050, s = b.s * Math.min(1, e * 6, (1 - e) * 6); return <g key={i}><circle cx={x} cy={y} r={s} fill="#d6fff4" fillOpacity={0.25} stroke="#e8fff8" strokeWidth={2.5} strokeOpacity={0.7} /><circle cx={x - s * 0.3} cy={y - s * 0.3} r={s * 0.22} fill="#fff" /></g>; })}
      {WEED.map((w, i) => { let l = '', rr = ''; for (let k = 0; k <= 8; k++) { const u = k / 8, x = w.x + (26 + 40 * u) * wave(t, 1, w.p - u * 0.5) * u, y = 1090 - w.h * u, q = w.w * (1 - u) * (1 + 0.3 * Math.sin(k * 2.2)); l += `${k ? 'L' : 'M'}${x - q} ${y}`; rr = `L${x + q} ${y}` + rr; } return <path key={i} d={l + rr + 'Z'} fill={w.c} strokeLinejoin="round" stroke={w.c} strokeWidth={7} />; })}
    </svg>
  );
};
