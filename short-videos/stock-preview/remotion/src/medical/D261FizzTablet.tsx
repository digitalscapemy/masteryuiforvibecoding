import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kaca realistik: tablet jatuh ke dalam gelas air, larut dengan gelembung oren, mengecil sehingga habis dan air jernih semula. */
const r = mulberry32(261);
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const BUB = Array.from({length: 170}, () => ({x: (r() - 0.5), p: r(), s: 3 + r() ** 2 * 15, k: 4 + Math.floor(r() * 5), w: r()}));
const SPL = Array.from({length: 22}, () => ({a: -Math.PI / 2 + (r() - 0.5) * 1.7, v: 180 + r() * 260, s: 4 + r() * 9}));
export const D261FizzTablet: React.FC = () => {
  const t = useT(), c = (t + 0.45) % 1, TOP = 330, BOT = 900, CX = 660;
  const y = c < 0.1 ? -120 + (c / 0.1) ** 2 * (TOP + 120) : TOP + sm(0.1, 0.2, c) * (BOT - TOP - 46), sz = 1 - sm(0.24, 0.78, c), fz = sm(0.12, 0.24, c) * (1 - sm(0.76, 0.9, c)), tint = sm(0.14, 0.4, c) * (1 - sm(0.8, 0.99, c)), sp = (c - 0.1) / 0.16;
  const hw = (yy: number) => 196 - ((yy - 200) / 720) * 34;
  return (
    <AbsoluteFill style={{background: '#fff2dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.6" stopColor="#ffe6bd" /><stop offset="1" stopColor="#ffc987" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffdf8" /><stop offset="1" stopColor="#f4c990" /></linearGradient>
          <linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d7f1fb" stopOpacity="0.75" /><stop offset="1" stopColor="#a5dbf0" stopOpacity="0.85" /></linearGradient>
          <linearGradient id="or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.75" /><stop offset="1" stopColor="#ff9326" stopOpacity="0.9" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7fb7cc" stopOpacity="0.75" /><stop offset="0.1" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.3" stopColor="#fff" stopOpacity="0" /><stop offset="0.8" stopColor="#fff" stopOpacity="0" /><stop offset="0.93" stopColor="#fff" stopOpacity="0.6" /><stop offset="1" stopColor="#6ba6bd" stopOpacity="0.8" /></linearGradient>
          <radialGradient id="ta" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff5e0" /><stop offset="0.6" stopColor="#ffb75c" /><stop offset="1" stopColor="#e88420" /></radialGradient>
          <radialGradient id="bu" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.35" /><stop offset="0.9" stopColor="#fff" stopOpacity="0.7" /><stop offset="1" stopColor="#fff" stopOpacity="0.3" /></radialGradient>
          <radialGradient id="ca"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="0.5" stopColor="#ffcf7a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffcf7a" stopOpacity="0" /></radialGradient>
          <radialGradient id="cl"><stop offset="0" stopColor="#ff8a1c" stopOpacity="0.8" /><stop offset="1" stopColor="#ff8a1c" stopOpacity="0" /></radialGradient>
          <clipPath id="c"><path d={`M${CX - hw(TOP)} ${TOP - 20}L${CX - hw(BOT)} ${BOT - 20}Q${CX - hw(BOT)} ${BOT + 6} ${CX - hw(BOT) + 26} ${BOT + 6}H${CX + hw(BOT) - 26}Q${CX + hw(BOT)} ${BOT + 6} ${CX + hw(BOT)} ${BOT - 20}L${CX + hw(TOP)} ${TOP - 20}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={(i * 311) % 1900 + wave(t, 1, i * 0.2) * 20} cy={(i * 131) % 700} r={50 + ((i * 53) % 90)} fill="#fff" opacity={0.3} />)}
        <path d="M0 860H1920V1080H0Z" fill="url(#tb)" />
        <ellipse cx={CX + 250} cy={966} rx={330} ry={44} fill="url(#ca)" opacity={0.7 + 0.2 * wave(t, 3)} /><ellipse cx={CX + 20} cy={932} rx={220} ry={24} fill="#a8672a" opacity={0.35} />
        {/* buah oren */}
        <g transform="translate(1010 850)"><ellipse cx={16} cy={84} rx={104} ry={15} fill="#a8672a" opacity={0.35} /><circle r={96} fill="#f7941d" /><circle r={86} fill="#ffe7bd" /><circle r={78} fill="#ffa62e" />{Array.from({length: 10}, (_, i) => <path key={i} d="M0 -8L-17 -62Q0 -76 17 -62Z" transform={`rotate(${i * 36 + wave(t, 1) * 4})`} fill="#ffc062" stroke="#ffe7bd" strokeWidth={5} strokeLinejoin="round" />)}<circle r={7} fill="#ffe7bd" /></g>
        {/* air */}
        <g clipPath="url(#c)">
          <rect x={CX - 220} y={TOP} width={440} height={640} fill="url(#wa)" /><rect x={CX - 220} y={TOP} width={440} height={640} fill="url(#or)" opacity={tint} />
          {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={CX + wave(t, 2, i * 0.3) * 60 + (i - 1.5) * 40} cy={BOT - 70 - i * 110 * Math.min(1, fz * 1.6)} rx={130 + i * 14} ry={96} fill="url(#cl)" opacity={fz * (0.8 - i * 0.13)} />)}
          {BUB.map((b, i) => {const u = (t * b.k + b.p) % 1, x = CX + b.x * (90 * sz + 60 + u * 250) + wave(t, 3, b.w) * 12 * u, yy = BOT - 40 - u * (BOT - TOP - 44), act = i % 6 === 0 ? 0.35 + fz * 0.65 : fz; return act > 0.02 ? <circle key={i} cx={x} cy={yy} r={b.s * (0.45 + u * 0.75) * Math.min(1, act * 1.6) * Math.min(1, u * 10)} fill="url(#bu)" /> : null;})}
          {c > 0.1 && sz > 0.01 && <g transform={`translate(${CX} ${y}) scale(${sz}) rotate(${c < 0.2 ? (c - 0.1) * 260 : 26 + wave(t, 12) * 2})`}><rect x={-86} y={-32} width={172} height={64} rx={26} fill="url(#ta)" /><ellipse cy={-22} rx={78} ry={14} fill="#ffe3b3" /><path d="M-58 -22H58" stroke="#e88420" strokeWidth={6} /></g>}
        </g>
        {c <= 0.1 && <g transform={`translate(${CX} ${y}) rotate(${-18 + c * 260})`}><rect x={-86} y={-32} width={172} height={64} rx={26} fill="url(#ta)" /><ellipse cy={-22} rx={78} ry={14} fill="#ffe3b3" /><path d="M-58 -22H58" stroke="#e88420" strokeWidth={6} /></g>}
        {/* permukaan */}
        <ellipse cx={CX} cy={TOP} rx={hw(TOP)} ry={24 + 3 * wave(t, 8) * fz} fill={'#eefaff'} opacity={0.95} /><ellipse cx={CX} cy={TOP} rx={hw(TOP) - 8} ry={20} fill="#ffc56b" opacity={tint * 0.75} />
        {fz > 0.02 && Array.from({length: 40}, (_, i) => {const a = (i * 2.399) % 6.283, q = Math.sqrt((i + 0.5) / 40), z = (5 + (i % 5) * 3) * fz * (0.75 + 0.35 * wave(t, 6 + (i % 4), i * 0.17)); return <circle key={i} cx={CX + Math.cos(a) * q * (hw(TOP) - 16)} cy={TOP - 4 + Math.sin(a) * q * 17} r={Math.max(0, z)} fill="url(#bu)" stroke="#fff" strokeWidth={1.5} />;})}
        {sp > 0 && sp < 1 && SPL.map((s, i) => <circle key={i} cx={CX + Math.cos(s.a) * s.v * sp} cy={TOP + Math.sin(s.a) * s.v * sp * 1.5 + 480 * sp * sp} r={s.s * (1 - sp * 0.5)} fill="#cdeefa" stroke="#fff" strokeWidth={2} />)}
        {fz > 0.05 && Array.from({length: 26}, (_, i) => {const u = (t * 9 + i * 0.137) % 1, x = CX + (((i * 71) % 300) - 150); return <circle key={i} cx={x + (x - CX) * u * 0.2} cy={TOP - 10 - Math.sin(u * Math.PI) * (40 + (i % 5) * 26)} r={3.4 * fz} fill="#ffb347" opacity={1 - u} />;})}
        {/* gelas */}
        <path d={`M${CX - hw(200)} 200L${CX - hw(920)} 900Q${CX - hw(920)} 930 ${CX - hw(920) + 34} 930H${CX + hw(920) - 34}Q${CX + hw(920)} 930 ${CX + hw(920)} 900L${CX + hw(200)} 200Z`} fill="url(#gl)" /><path d={`M${CX - hw(920) + 10} 908H${CX + hw(920) - 10}V900Q${CX} 884 ${CX - hw(920) + 10} 900Z`} fill="#fff" opacity={0.55} />
        <ellipse cx={CX} cy={200} rx={hw(200)} ry={26} fill="none" stroke="#fff" strokeWidth={9} /><ellipse cx={CX} cy={200} rx={hw(200)} ry={26} fill="none" stroke="#8fc0d2" strokeWidth={2.5} />
        <path d={`M${CX - 158} 260L${CX - 134} 820`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.75} /><path d={`M${CX + 152} 300L${CX + 138} 640`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
      </svg>
    </AbsoluteFill>
  );
};
