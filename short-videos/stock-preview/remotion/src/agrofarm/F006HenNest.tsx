import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rupa plastisin: telur retak, anak ayam melompat ke bawah sayap ibunya, telur baru bergolek keluar. */
const sm = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const straw = (seed: number, n: number, x0: number, x1: number, f: (u: number, r: () => number) => [number, number, number]) => { const r = mulberry32(seed); return Array.from({length: n}, () => { const u = r(), [y, l, a] = f(u, r); return {x: x0 + (x1 - x0) * u, y, l, a, w: 8 + r() * 8, c: ['#e6b04a', '#cf9132', '#f2ca70', '#b67824', '#dba540'][Math.floor(r() * 5)], b: (r() - 0.5) * 40}; }); };
const nestY = (u: number) => 190 * (1 - (2 * u - 1) ** 2);
const BACKS = straw(2, 90, 170, 1290, (u, r) => [700 + r() * 60 + nestY(u) * 0.15, 150 + r() * 120, (u - 0.5) * 50 + (r() - 0.5) * 60 + (r() > 0.5 ? 180 : 0)]);
const FRONTS = straw(5, 230, 130, 1330, (u, r) => [765 + r() * nestY(u) * 1.05 + 30, 150 + r() * 150, (0.5 - u) * 55 + (r() - 0.5) * 44 + (r() > 0.5 ? 180 : 0)]);
const LOOSE = straw(12, 60, -60, 1900, (_, r) => [985 + r() * 80, 90 + r() * 120, (r() - 0.5) * 70]);
const Straws: React.FC<{d: typeof BACKS}> = ({d}) => <g fill="none" strokeLinecap="round">{d.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`}><path d={`M${-s.l / 2} 0Q0 ${s.b} ${s.l / 2} 0`} stroke="#6b3f12" strokeWidth={s.w + 4} opacity={0.55} transform="translate(2 4)" /><path d={`M${-s.l / 2} 0Q0 ${s.b} ${s.l / 2} 0`} stroke={s.c} strokeWidth={s.w} /><path d={`M${-s.l / 2 + 6} -2Q0 ${s.b - 2} ${s.l / 2 - 6} -2`} stroke="#fff0b8" strokeWidth={s.w * 0.25} opacity={0.6} /></g>)}</g>;

export const F006HenNest: React.FC = () => {
  const t = useT();
  const br = wave(t, 3) * 0.012, look = 7 * wave(t, 1) + 4 * wave(t, 2, 0.2), blink = Math.max(0, 1 - Math.abs(((t * 3 + 0.4) % 1) - 0.5) * 34);
  const wob = Math.sin(TAU * t * 12) * 7 * sm(0.03, 0.1, t) * (1 - sm(0.3, 0.34, t));
  const crack = sm(0.08, 0.3, t), pop = sm(0.33, 0.42, t), hop = sm(0.58, 0.72, t), hide = sm(0.7, 0.79, t), sink = sm(0.74, 0.84, t), roll = 1 - sm(0.85, 0.98, t);
  const EX = 980, EY = 742;
  const chx = EX - 300 * hop - 200 * hide, chy = EY - 40 - 58 * sm(0.36, 0.46, t) - 118 * Math.sin(Math.PI * hop) + 70 * hide, chick = t > 0.33 && t < 0.8;
  const peep = Math.max(0, Math.sin(TAU * t * 8)) * sm(0.44, 0.48, t) * (1 - sm(0.56, 0.6, t));
  const Egg = 'M0 -104C52 -104 84 -34 84 16C84 66 48 96 0 96C-48 96 -84 66 -84 16C-84 -34 -52 -104 0 -104Z';
  const ZIG = 'M-90 4L-62 -20L-38 10L-10 -18L16 12L42 -16L64 8L92 -12';
  const Chick = (
    <g transform={`translate(${chx} ${chy}) rotate(${-14 * Math.sin(Math.PI * hop) + 3 * wave(t, 8)})`}>
      <path d="M-14 62v26M16 62v26" stroke="#e58a2b" strokeWidth={9} strokeLinecap="round" opacity={hop > 0.02 ? 1 : 0} />
      <ellipse cy={22} rx={66} ry={56} fill="url(#f6chick)" /><circle cx={-8} cy={-38} r={50} fill="url(#f6chick)" />
      <path d={`M34 6C66 ${2 - 34 * Math.abs(wave(t, 10)) * (hop > 0 && hop < 1 ? 1 : 0.2)} 74 30 56 42C44 44 32 30 34 6Z`} fill="#e8a820" />
      <path d="M-10 -86C-14 -102 -2 -108 2 -98M-2 -88C4 -104 18 -100 12 -88" stroke="#f3bc35" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M-52 -44L-80 ${-36 - 9 * peep}L-50 -34Z`} fill="#f08a2c" /><path d={`M-50 -34L-74 ${-30 + 14 * peep}L-46 -26Z`} fill="#c9651a" />
      <circle cx={-28} cy={-46} r={8} fill="#2a1710" /><circle cx={-30.500} cy={-49} r={2.800} fill="#fff" /><circle cx={-16} cy={-26} r={10} fill="#f79b6a" opacity={0.45} />
    </g>);
  return (
    <AbsoluteFill style={{background: '#7c3f2a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="f6bg" cx="0.78" cy="0.25" r="1"><stop offset="0" stopColor="#ffc98a" /><stop offset="0.45" stopColor="#d9824c" /><stop offset="1" stopColor="#6e2f22" /></radialGradient>
          <radialGradient id="f6hen" cx="0.62" cy="0.2" r="0.95"><stop offset="0" stopColor="#f08f4d" /><stop offset="0.45" stopColor="#c85a28" /><stop offset="1" stopColor="#6f2514" /></radialGradient>
          <radialGradient id="f6wing" cx="0.6" cy="0.15" r="1"><stop offset="0" stopColor="#e67a3b" /><stop offset="1" stopColor="#7d2c17" /></radialGradient>
          <radialGradient id="f6comb" cx="0.6" cy="0.2" r="0.9"><stop offset="0" stopColor="#ff6e5c" /><stop offset="1" stopColor="#ae1d22" /></radialGradient>
          <radialGradient id="f6egg" cx="0.64" cy="0.26" r="0.85"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.55" stopColor="#f3dcc0" /><stop offset="1" stopColor="#b98a68" /></radialGradient>
          <radialGradient id="f6chick" cx="0.6" cy="0.25" r="0.85"><stop offset="0" stopColor="#fff2a0" /><stop offset="0.5" stopColor="#fbd043" /><stop offset="1" stopColor="#d58f1c" /></radialGradient>
          <radialGradient id="f6sh"><stop offset="0" stopColor="#351208" stopOpacity="0.6" /><stop offset="1" stopColor="#351208" stopOpacity="0" /></radialGradient>
          <linearGradient id="f6fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a65d30" /><stop offset="1" stopColor="#6d3219" /></linearGradient>
          <clipPath id="f6top"><path d={`${ZIG}L120 -140H-120Z`} /></clipPath><clipPath id="f6bot"><path d={`${ZIG}L120 140H-120Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#f6bg)" />
        {/* papan kandang plastisin */}
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-20 ${70 + i * 186}C400 ${58 + i * 186} 1300 ${82 + i * 186} 1950 ${66 + i * 186}`} stroke="#5e2416" strokeWidth={9} fill="none" opacity={0.35} />)}
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-20 ${80 + i * 186}C400 ${68 + i * 186} 1300 ${92 + i * 186} 1950 ${76 + i * 186}`} stroke="#ffd9a0" strokeWidth={4} fill="none" opacity={0.35} />)}
        <path d="M-20 940C500 920 1400 922 1950 946V1100H-20Z" fill="url(#f6fl)" />
        <ellipse cx={730} cy={985} rx={760} ry={90} fill="url(#f6sh)" />
        <Straws d={BACKS} />
        {/* ibu ayam */}
        <g transform={`translate(560 800) scale(${1 + br} ${1 - br * 0.7})`}>
          {[[-58, 0], [-38, 1], [-18, 0], [-76, 1]].map(([a, k], i) => <path key={i} d="M0 0C-60 -34 -190 -30 -230 20C-170 62 -60 60 0 40Z" transform={`translate(-210 -190) rotate(${-a + 2 * wave(t, 3, i * 0.1)}) `} fill={k ? '#33201f' : '#7d2c17'} stroke="#e07b42" strokeWidth={4} strokeOpacity={0.35} />)}
          <path d="M-330 -80C-350 -250 -210 -330 -40 -330C60 -330 90 -420 120 -470C190 -540 300 -480 300 -380C310 -250 330 -150 250 -30C160 80 -240 90 -330 -80Z" fill="url(#f6hen)" />
          {Array.from({length: 40}, (_, i) => { const x = -230 + ((i * 131) % 440), y = -250 + ((i * 71) % 230); return <path key={i} d={`M${x - 20} ${y}Q${x} ${y + 26} ${x + 20} ${y}`} stroke={i % 2 ? '#ffb070' : '#6b2110'} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.38} />; })}
          <g transform={`translate(205 -400) rotate(${look} -10 90)`}>
            <path d="M-52 -84C-84 -130 -44 -160 -22 -122C-20 -176 34 -176 34 -122C58 -158 92 -126 64 -78Z" fill="url(#f6comb)" />
            <path d="M-86 60C-104 -40 -60 -96 10 -96C84 -96 108 -30 92 74L74 112L54 80L34 126L10 86L-14 134L-36 88L-62 124L-72 82L-98 104Z" fill="url(#f6hen)" />
            <path d="M78 -34L152 -4L76 16Z" fill="#f2b23c" /><path d="M78 6L128 4L72 24Z" fill="#c07c1a" />
            <path d="M66 22C96 40 92 92 66 92C42 90 44 44 66 22Z" fill="url(#f6comb)" transform={`rotate(${3 * wave(t, 3)} 66 22)`} />
            <circle cx={42} cy={-34} r={18} fill="#ffe9b8" /><circle cx={45} cy={-34} r={11} fill="#21100c" /><circle cx={49} cy={-38} r={4} fill="#fff" />
            <path d={`M20 -34A22 22 0 0 1 64 -34Z`} fill="#b44d22" transform={`translate(0 ${-34 + 34}) translate(42 -34) scale(1 ${blink * 1.2}) translate(-42 34)`} />
          </g>
        </g>
        {chick && t > 0.64 ? Chick : null}
        <g transform={`translate(520 690) rotate(${2 * wave(t, 3) - 12 * Math.sin(Math.PI * sm(0.66, 0.84, t))} -120 -60)`}>
          <path d="M-190 -60C-150 -160 60 -170 170 -40C200 10 150 90 60 110C-40 130 -170 60 -190 -60Z" fill="url(#f6wing)" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-90 + i * 52} ${-50 + i * 14}C${-40 + i * 52} ${20 + i * 12} ${10 + i * 40} ${66 + i * 6} ${50 + i * 30} ${72 - i * 6}`} stroke="#ffb070" strokeWidth={7} fill="none" opacity={0.42} strokeLinecap="round" />)}
        </g>
        {/* telur + cangkerang */}
        <g transform={`translate(${EX} ${EY + 170 * sink * (t < 0.845 ? 1 : 0)})`}>
          {t < 0.845 ? <>
            <ellipse cy={92} rx={120} ry={26} fill="url(#f6sh)" />
            {pop < 0.02 ? <g transform={`rotate(${wob} 0 96)`}><path d={Egg} fill="url(#f6egg)" /><path d={ZIG} stroke="#6b3f2a" strokeWidth={6} fill="none" strokeLinejoin="round" pathLength={100} strokeDasharray={`${100 * crack} 200`} clipPath="url(#f6eg)" /></g> : null}
          </> : null}
        </g>
        {pop >= 0.02 && t < 0.845 ? <g transform={`translate(${EX} ${EY + 170 * sink})`}><path d="M-84 0C-60 -26 60 -26 84 0C60 26 -60 26 -84 0Z" fill="#7a4d38" /></g> : null}
        {chick && t <= 0.64 ? Chick : null}
        {pop >= 0.02 && t < 0.845 ? <g transform={`translate(${EX} ${EY + 170 * sink})`}>
          <g clipPath="url(#f6bot)"><path d={Egg} fill="url(#f6egg)" /></g>
          <g transform={`translate(${176 * pop} ${-170 * Math.sin(Math.PI * pop) + 20 * pop}) rotate(${150 * pop})`}><g clipPath="url(#f6top)"><path d={Egg} fill="url(#f6egg)" /></g></g>
        </g> : null}
        {t >= 0.845 ? <g transform={`translate(${EX - 330 * roll} ${EY + 26 * Math.sin(Math.PI * roll) + 150 * sm(0.55, 1, roll)}) rotate(${-330 * roll})`}><path d={Egg} fill="url(#f6egg)" opacity={sm(0.85, 0.87, t)} /></g> : null}
        <Straws d={FRONTS} /><Straws d={LOOSE} />
        {Array.from({length: 30}, (_, i) => { const u = (t + i * 0.137) % 1; return <circle key={i} cx={700 + ((i * 293) % 1250) - 120 * u} cy={150 + ((i * 177) % 700) + 90 * u} r={2 + (i % 4)} fill="#ffe7b0" opacity={0.55 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
