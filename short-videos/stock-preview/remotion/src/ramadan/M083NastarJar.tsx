import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Balang kuih raya: tart nanas jatuh memenuhi balang, penutup dipasang, balang baru masuk. */
const CX = 1230, P = 760, FL = 900;
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const SLOT = (() => { const r = mulberry32(4), o: {x: number; y: number; a: number; q: number}[] = []; for (let j = 0; j < 5; j++) for (let i = 0; i < (j % 2 ? 3 : 4); i++) o.push({x: (i - (j % 2 ? 1 : 1.5)) * 112 + (r() - 0.5) * 10, y: FL - 68 - j * 88 + (r() - 0.5) * 8, a: (r() - 0.5) * 34, q: r()}); return o.map((s, i) => ({...s, st: 0.02 + (i / o.length) * 0.5})); })();
const LT = Array.from({length: 26}, (_, i) => ({x: i * 80 - 40, ph: i * 0.31}));
const JAR = 'M-232 -470C-232 -430 -262 -420 -262 -370V-44Q-262 0 -214 0H214Q262 0 262 -44V-370C262 -420 232 -430 232 -470Z';

const Tart: React.FC = () => (<g><path d="M-52 26Q-56 -8 -30 -14H30Q56 -8 52 26Q0 44 -52 26Z" fill="#c98432" /><path d="M-52 22C-60 -4 -44 -18 -30 -14Q-22 -28 -8 -18Q0 -30 12 -18Q26 -28 32 -14C46 -18 60 -4 52 22Q0 40 -52 22Z" fill="#f2c062" /><ellipse cy={-8} rx={34} ry={20} fill="#b5611a" /><ellipse cy={-12} rx={32} ry={18} fill="#ef9a26" /><path d="M-24 -18L18 2M-14 -26L26 -8M-24 -4L14 -28M-10 4L28 -18" stroke="#ffe08a" strokeWidth={6} strokeLinecap="round" /><path d="M-42 8Q-40 20 -28 24" stroke="#ffe9b0" strokeWidth={5} fill="none" strokeLinecap="round" /></g>);
const Lid: React.FC = () => (<g><rect x={-250} y={-62} width={500} height={66} rx={18} fill="#a81f2c" /><rect x={-250} y={-62} width={500} height={24} rx={12} fill="#e8483f" />{Array.from({length: 16}, (_, i) => <rect key={i} x={-238 + i * 30.6} y={-34} width={9} height={32} rx={4} fill="#7d1220" opacity={0.6} />)}<path d="M-226 -52H-90" stroke="#ffb09a" strokeWidth={7} strokeLinecap="round" /></g>);

const Jar: React.FC<{x: number; f: number; lid: number; t: number; k: string}> = ({x, f, lid, t, k}) => (
  <g transform={`translate(${x} ${FL})`}>
    <ellipse cx={16} cy={6} rx={290} ry={22} fill="#3a0810" opacity={0.5} />
    <path d={JAR} fill="#fff" opacity={0.16} />
    <g transform={`translate(0 ${-FL})`}>{SLOT.map((s, i) => { const p = (f - s.st) / 0.085; if (p <= 0) return null; const e = Math.min(1, p), b = p > 1 ? Math.max(0, 1 - (p - 1) / 1.2) : 0; const y = -90 + (s.y + 90) * e * e - Math.abs(Math.sin((p - 1) * 2.6)) * 20 * b * (p > 1 ? 1 : 0); return <g key={i} transform={`translate(${s.x * (0.3 + 0.7 * sm((e - 0.35) / 0.6))} ${y}) rotate(${s.a + (1 - e) * (s.q - 0.5) * 300})`}><Tart /></g>; })}</g>
    <path d={JAR} fill="url(#gls)" /><path d={JAR} fill="none" stroke="#ffe6de" strokeWidth={7} opacity={0.85} />
    <path d="M-232 -370V-60" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.42} /><path d="M-196 -370V-210" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} /><path d="M234 -240V-70" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.35} />
    <g transform="translate(0 -256)"><path d="M-262 -20C-120 12 120 12 262 -20V22C120 54 -120 54 -262 22Z" fill="#e0a92e" /><path d="M-262 -20C-120 12 120 12 262 -20V-8C120 24 -120 24 -262 -8Z" fill="#ffe08a" /><g transform={`translate(0 30) rotate(${wave(t, 2) * 3})`}><path d="M0 0C-30 -52 -110 -58 -112 -12C-112 28 -40 24 0 0C30 -52 110 -58 112 -12C112 28 40 24 0 0Z" fill="#e0a92e" /><path d="M-10 -4C-40 -34 -88 -36 -90 -12M10 -4C40 -34 88 -36 90 -12" stroke="#fff0b8" strokeWidth={7} fill="none" /><path d="M-6 6L-50 86L-24 78L-14 100L4 10L22 100L32 78L56 84Z" fill="#c98f1c" /><circle r={18} fill="#ffe08a" /></g></g>
    {lid > 0 && <g transform={`translate(0 ${-466 - (1 - lid) * 560}) rotate(${(1 - lid) * 10})`}><Lid /></g>}
    <g key={k} />
  </g>
);

export const M083NastarJar: React.FC = () => {
  const t = useT(), mq = Math.min(1, Math.max(0, (t - 0.8) / 0.199)), mv = mq * mq * mq * (mq * (6 * mq - 15) + 10), lid = sm((t - 0.65) / 0.1), sq = t > 0.745 && t < 0.79 ? Math.sin(((t - 0.745) / 0.045) * Math.PI) * 5 : 0;
  return (
    <AbsoluteFill style={{background: '#a31d33'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><radialGradient id="bg" cx="0.62" cy="0.5" r="0.8"><stop offset="0" stopColor="#d9404a" /><stop offset="0.6" stopColor="#a31d33" /><stop offset="1" stopColor="#5f0c20" /></radialGradient>
          <linearGradient id="gls" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.34" /><stop offset="0.2" stopColor="#fff" stopOpacity="0.04" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.03" /><stop offset="1" stopColor="#5f0c20" stopOpacity="0.3" /></linearGradient>
          <radialGradient id="lt"><stop offset="0" stopColor="#ffe9a8" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb84a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 8}, (_, j) => Array.from({length: 14}, (_, i) => <path key={`${i}-${j}`} transform={`translate(${i * 146 + (j % 2) * 73} ${j * 118 + 40})`} d="M0 -32L10 -10L32 0L10 10L0 32L-10 10L-32 0L-10 -10Z" fill="none" stroke="#f0a04a" strokeWidth={3} opacity={0.16} />))}
        <path d={`M-20 70Q470 ${190 + wave(t, 1) * 8} 960 70T1940 70`} stroke="#4a0a18" strokeWidth={6} fill="none" />
        {LT.map((l, i) => { const f = ((l.x + 20) % 980) / 980, y = 70 + 4 * f * (1 - f) * (l.x < 960 ? 60 + wave(t, 1) * 4 : -60) * 1, b = 0.55 + 0.45 * wave(t, 2, l.ph); return <g key={i} transform={`translate(${l.x} ${y + 8})`}><circle cy={24} r={56} fill="url(#lt)" opacity={b * 0.7} /><rect x={-7} y={-4} width={14} height={14} fill="#4a0a18" /><path d="M-13 12Q-19 34 0 46Q19 34 13 12Z" fill={b > 0.5 ? '#fff0b8' : '#f2b34e'} /></g>; })}
        <rect y={FL} width={W} height={H - FL} fill="#5a2a18" /><rect y={FL} width={W} height={20} fill="#c67c40" /><rect y={FL + 20} width={W} height={10} fill="#8f4f28" />{[960, 1010, 1050].map((y, i) => <path key={i} d={`M0 ${y}C500 ${y - 14} 1200 ${y + 16} 1920 ${y - 4}`} stroke="#3f1a0e" strokeWidth={4} fill="none" opacity={0.6} />)}
        <g transform={`translate(0 ${sq})`}>
          <Jar k="a" x={CX + P * (1 + mv)} f={2} lid={1} t={t} />
          <Jar k="b" x={CX + P * mv} f={t} lid={lid} t={t} />
          {mv > 0 && <Jar k="c" x={CX - 1800 + 1800 * mv} f={0} lid={0} t={t} />}
        </g>
        {/* tart di papan kiri: di hadapan balang yang lalu */}
        {Array.from({length: 10}, (_, i) => { const p = (t * 2 + i * 0.1) % 1; return <circle key={i} cx={CX - 200 + i * 44} cy={FL - 8 - p * 60} r={4 * Math.sin(p * Math.PI)} fill="#ffd98a" opacity={t < 0.6 ? 0.7 * Math.min(1, t * 20) * Math.min(1, (0.6 - t) * 20) : 0} />; })}
        <circle r={TAU * 0} />
      </svg>
    </AbsoluteFill>
  );
};
