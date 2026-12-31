import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Taugeh dalam balang kaca di ambang tingkap: batang memanjang bergilir, titisan air jatuh dan beriak. */
const JX = 640, TOPY = 300, BOT = 930, HW = 250;
const jar = `M${JX - 190} ${TOPY - 60}C${JX - 190} ${TOPY - 10} ${JX - HW} ${TOPY + 6} ${JX - HW} ${TOPY + 80}V${BOT - 60}Q${JX - HW} ${BOT} ${JX - HW + 60} ${BOT}H${JX + HW - 60}Q${JX + HW} ${BOT} ${JX + HW} ${BOT - 60}V${TOPY + 80}C${JX + HW} ${TOPY + 6} ${JX + 190} ${TOPY - 10} ${JX + 190} ${TOPY - 60}Z`;
const SP = (() => { const r = mulberry32(19); return Array.from({length: 64}, (_, i) => { const row = Math.floor(i / 16); return {x: JX - 206 + (i % 16) * 27.5 + (r() - 0.5) * 20, y: BOT - 34 - r() * 26, h: 220 + row * 78 + r() * 80, b: (r() - 0.5) * 150, p: r() * 0.5, d: r() > 0.5 ? 1 : -1, c: r(), row}; }).sort((a, b) => b.row - a.row); })();
const Sprout: React.FC<{s: typeof SP[0]; t: number}> = ({s, t}) => {
  const g = 0.86 + 0.14 * wave(t, 1, s.p), h = s.h * g, sw = wave(t, 1, s.p + 0.3) * 10, tx = s.x + s.b * 0.42 + sw, ty = s.y - h, lx = Math.max(JX - 212, Math.min(JX + 212, tx)), op = 0.5 + 0.5 * wave(t, 1, s.p);
  const d = `M${s.x} ${s.y}C${s.x - s.b * 0.5} ${s.y - h * 0.35} ${lx + s.b * 0.35} ${ty + h * 0.3} ${lx} ${ty}`;
  return (
    <g>
      <path d={`M${s.x} ${s.y}q${s.d * 14} 14 ${s.d * 6} 26`} stroke="#e9e0c4" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#a9b893" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.6} /><path d={d} stroke="#f6f8ea" strokeWidth={13} fill="none" strokeLinecap="round" /><path d={d} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.9} transform="translate(-3 0)" />
      <g transform={`translate(${lx} ${ty}) rotate(${s.d * (52 - op * 20)}) scale(${1.05})`}>
        <path d="M0 4C-6 -22 -34 -40 -40 -62C-20 -58 0 -40 2 -14Z" fill="#c9e07c" stroke="#7fa040" strokeWidth={2} transform={`rotate(${-op * 22})`} /><path d="M0 4C8 -20 30 -36 42 -54C36 -30 20 -8 2 4Z" fill="#dcee98" stroke="#7fa040" strokeWidth={2} transform={`rotate(${op * 16})`} />
        <path d="M-22 -2C-26 -22 -8 -32 4 -26C18 -20 20 2 6 10C-6 16 -20 12 -22 -2Z" fill="url(#hd)" stroke="#8aa744" strokeWidth={1.6} />
        {s.c > 0.45 && <path d="M-23 -4C-28 -24 -8 -36 6 -28C0 -20 -12 -12 -23 -4Z" fill="#4f8a32" stroke="#2f5f22" strokeWidth={1.4} />}
      </g>
    </g>
  );
};

export const F220SproutJar: React.FC = () => {
  const t = useT(), DROPS = [{x: 560, p: 0, k: 3}, {x: 700, p: 0.18, k: 3}, {x: 640, p: 0.52, k: 4}];
  const wy = 862;
  return (
    <AbsoluteFill style={{background: '#dff0e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#f4fbf0" /><stop offset="0.55" stopColor="#d3e8d8" /><stop offset="1" stopColor="#a9cdbd" /></linearGradient>
          <linearGradient id="gls" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6fa596" stopOpacity="0.55" /><stop offset="0.08" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.2" stopColor="#e4f6ee" stopOpacity="0.14" /><stop offset="0.8" stopColor="#d0ece2" stopOpacity="0.16" /><stop offset="0.93" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#4f8878" stopOpacity="0.6" /></linearGradient>
          <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9c795" /><stop offset="1" stopColor="#b98652" /></linearGradient>
          <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe9ec" stopOpacity="0.65" /><stop offset="1" stopColor="#6fb9c0" stopOpacity="0.6" /></linearGradient>
          <radialGradient id="hd" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#f4f7b8" /><stop offset="1" stopColor="#b7cf5a" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#5a3b1c" stopOpacity="0.5" /><stop offset="1" stopColor="#5a3b1c" stopOpacity="0" /></radialGradient>
          <clipPath id="jc"><path d={jar} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wall)" />
        {/* cahaya tingkap condong + bayang daun */}
        <g transform="skewX(-16)" opacity={0.75}>{[0, 1].map((r) => [0, 1, 2].map((c) => <rect key={r + '-' + c} x={1010 + c * 250} y={90 + r * 350} width={222} height={322} fill="#fffef2" opacity={0.55} />))}</g>
        {Array.from({length: 9}, (_, i) => { const r = mulberry32(i + 40), x = 1260 + i * 66, y = 120 + r() * 460; return <g key={i} transform={`translate(${x} ${y}) rotate(${30 + r() * 80 + wave(t, 1, r()) * 9})`}><path d="M0 0C40 -44 110 -44 160 0C110 36 40 36 0 0Z" fill="#8fbba6" opacity={0.34} /></g>; })}
        <path d="M0 930H1920V1080H0Z" fill="url(#wood)" /><path d="M0 932H1920" stroke="#fff0cf" strokeWidth={6} />{Array.from({length: 16}, (_, i) => { const r = mulberry32(i + 7), y = 950 + i * 8; return <path key={i} d={`M${r() * 300 - 100} ${y}C${500 + r() * 200} ${y + r() * 10 - 5} ${1100 + r() * 200} ${y + r() * 14 - 7} 1940 ${y}`} stroke="#9a6a3a" strokeWidth={1.6 + r() * 2} fill="none" opacity={0.28} />; })}
        <path d={`M${JX - 200} 940C${JX + 40} 936 ${JX + 500} 950 ${JX + 760} 1010C${JX + 500} 1040 ${JX} 1010 ${JX - 200} 940Z`} fill="#7a5a34" opacity={0.22} /><ellipse cx={JX + 24} cy={940} rx={330} ry={30} fill="url(#sh)" />
        {/* balang: belakang */}
        <path d={jar} fill="#ecfaf4" opacity={0.5} />
        <g clipPath="url(#jc)">
          <rect x={JX - HW} y={wy} width={HW * 2} height={90} fill="#9ed3d6" opacity={0.35} />
          {SP.map((s, i) => <Sprout key={i} s={s} t={t} />)}
          {/* kacang hijau di dasar */}
          {Array.from({length: 74}, (_, i) => { const r = mulberry32(i + 400), x = JX - 225 + r() * 450, y = 884 + r() * 40; return <g key={i} transform={`translate(${x} ${y}) rotate(${r() * 180})`}><ellipse rx={17} ry={13} fill={i % 3 ? '#5f9438' : '#7fb04a'} stroke="#33601f" strokeWidth={1.6} /><path d="M-7 -4Q0 -7 7 -4" stroke="#e7f3b8" strokeWidth={3} strokeLinecap="round" fill="none" /></g>; })}
          <path d={`M${JX - HW} ${wy}${Array.from({length: 26}, (_, i) => `L${JX - HW + (i + 1) * 20} ${wy + Math.sin(TAU * (t * 3 - i / 9)) * 3}`).join('')}V${BOT}H${JX - HW}Z`} fill="url(#wat)" />
          {DROPS.map((d, i) => { const c = (t * d.k + d.p) % 1, u = c < 0.32 ? null : (c - 0.32) / 0.68; return u === null ? null : <g key={i}>{[0, 0.18].map((q) => { const v = Math.max(0, u - q); return <ellipse key={q} cx={d.x} cy={wy + 2} rx={8 + v * 130} ry={2 + v * 13} fill="none" stroke="#fff" strokeWidth={3} opacity={v > 0 ? (1 - u) * 0.9 : 0} />; })}</g>; })}
        </g>
        {/* titisan */}
        {DROPS.map((d, i) => { const c = (t * d.k + d.p) % 1, u = c / 0.32; return u < 1 ? <g key={i} transform={`translate(${d.x} ${-60 + u * u * 920}) scale(${u < 0.97 ? 1 : 0.6})`}><path d="M0 -26C10 -6 14 2 14 10A14 14 0 0 1 -14 10C-14 2 -10 -6 0 -26Z" fill="#8fd6e6" stroke="#fff" strokeWidth={2} /><ellipse cx={-5} cy={7} rx={3} ry={6} fill="#fff" /></g> : null; })}
        {/* balang: depan */}
        <path d={jar} fill="url(#gls)" stroke="#8fc0b0" strokeWidth={4} />
        <path d={`M${JX - 214} ${TOPY + 90}V${BOT - 110}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.75} /><path d={`M${JX - 186} ${TOPY + 110}V${TOPY + 300}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.65} /><path d={`M${JX + 222} ${TOPY + 130}V${BOT - 160}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        <ellipse cx={JX} cy={TOPY - 60} rx={196} ry={24} fill="none" stroke="#7fb3a3" strokeWidth={12} /><ellipse cx={JX} cy={TOPY - 62} rx={196} ry={24} fill="none" stroke="#fff" strokeWidth={5} opacity={0.9} />{[0, 1].map((i) => <path key={i} d={`M${JX - 192} ${TOPY - 36 + i * 18}A192 24 0 0 0 ${JX + 192} ${TOPY - 36 + i * 18}`} stroke="#fff" strokeWidth={5} opacity={0.7} fill="none" />)}
        {/* titis embun meluncur di luar kaca */}
        {Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 200), mv = i < 7, u = (t + r()) % 1, x = JX - 200 + r() * 400, y = mv ? TOPY + 90 + u * 480 : TOPY + 90 + r() * 480; return <g key={i} opacity={mv ? Math.min(1, Math.sin(Math.PI * u) * 4) : 0.9}><ellipse cx={x} cy={y} rx={4 + r() * 4} ry={6 + r() * 6} fill="#e8fbff" opacity={0.75} /><circle cx={x - 1.5} cy={y - 3} r={1.8} fill="#fff" /></g>; })}
        {/* kacang bertabur atas rak */}
        {[[980, 966, 10], [1030, 990, 60], [1090, 960, 120], [300, 976, 30], [1160, 998, 150]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse cx={3} cy={9} rx={22} ry={9} fill="#5a3b1c" opacity={0.25} /><ellipse rx={21} ry={16} fill="#6aa040" stroke="#33601f" strokeWidth={2} /><path d="M-4 -15H5" stroke="#f4f7e0" strokeWidth={4} strokeLinecap="round" /><ellipse cx={-7} cy={-6} rx={6} ry={3} fill="#e7f3b8" opacity={0.8} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
