import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Baldu lembut: beg duit berkancing dililit rantai dan mangga; rantai mengetat, beg mengecut dan mengembang. */
const r = mulberry32(61);
const NAP = Array.from({length: 420}, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: Math.cos(a) * q, y: Math.sin(a) * q, l: 8 + r() * 20, o: r() * 0.3}; });
const FOLD = Array.from({length: 15}, (_, i) => -1 + (i / 14) * 2);

export const W119PadlockPurse: React.FC = () => {
  const t = useT(), X = 1260, Y = 640, sq = (0.5 - 0.5 * Math.cos(TAU * t * 2)) ** 1.5, sx = 1 - 0.055 * sq, wa = 34 * sq, pl = wave(t, 2, 0.12) * 7;
  const purse = `M-300 -150C-420 -20 -440 220 -290 300C-170 356 170 356 290 300C440 220 420 -20 300 -150Z`;
  const chain = (y: number, s: number, n: number, ph: number) => Array.from({length: n}, (_, i) => { const u = (i + 0.5) / n, a = Math.PI * (1.04 - u * 1.08), x = Math.cos(a) * (402 - wa * 0.7), yy = y + s * Math.sin(a) * 74 + ph; const dx = -Math.sin(a), dy = (s * Math.cos(a) * 74) / 402; return {x, y: yy, r: (Math.atan2(-dy, -dx) * 360) / TAU + 180, c: 0.45 + 0.55 * Math.sin(Math.max(0.05, a)), i}; });
  const Links: React.FC<{y: number; s: number; ph: number}> = ({y, s, ph}) => { const L = chain(y, s, 23, ph); return <g><path d={'M' + L.map((l) => `${l.x} ${l.y + 26}`).join('L')} stroke="#0a1238" strokeWidth={46} opacity={0.35} fill="none" strokeLinecap="round" />{[0, 1].map((k) => L.filter((l) => l.i % 2 === k).map((l) => <g key={l.i} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${0.45 + 0.55 * l.c} 1)`}>{k ? <><rect x={-25} y={-9} width={50} height={18} rx={9} fill="#40485c" /><rect x={-23} y={-7} width={46} height={11} rx={5.5} fill="url(#sl)" /></> : <><rect x={-25} y={-17} width={50} height={34} rx={17} fill="none" stroke="#333a4c" strokeWidth={15} /><rect x={-25} y={-17} width={50} height={34} rx={17} fill="none" stroke="url(#sl)" strokeWidth={10} /></>}</g>))}</g>; };
  return (
    <AbsoluteFill style={{background: '#1b2f8f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".66" cy=".45" r=".85"><stop offset="0" stopColor="#3f63e0" /><stop offset=".5" stopColor="#2341b0" /><stop offset="1" stopColor="#0e1b5c" /></radialGradient>
          <radialGradient id="vl" cx=".38" cy=".35" r=".75"><stop offset="0" stopColor="#f0536a" /><stop offset=".5" stopColor="#c31f3f" /><stop offset=".85" stopColor="#7c0c26" /><stop offset="1" stopColor="#a8223f" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2ba" /><stop offset=".45" stopColor="#e8ae38" /><stop offset="1" stopColor="#8f5c0e" /></linearGradient>
          <radialGradient id="gb" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fffbe0" /><stop offset=".4" stopColor="#f1bd4b" /><stop offset="1" stopColor="#875409" /></radialGradient>
          <linearGradient id="sl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#b4bdcd" /><stop offset="1" stopColor="#5c657a" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#050a2c" stopOpacity=".7" /><stop offset="1" stopColor="#050a2c" stopOpacity="0" /></radialGradient>
          <linearGradient id="pd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe49a" /><stop offset=".5" stopColor="#d9982a" /><stop offset="1" stopColor="#8a570c" /></linearGradient>
          <clipPath id="pc"><path d={purse} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-200 + i * 260} 1080C${40 + i * 260} 700 ${-120 + i * 260} 400 ${100 + i * 260} 0`} stroke={i % 2 ? '#0b1650' : '#5b80f2'} strokeWidth={60} opacity={0.07} fill="none" />)}
        <ellipse cx={X} cy={985} rx={520} ry={60} fill="url(#sh)" />
        <g transform={`translate(${X} ${Y})`}>
          <g transform={`scale(${sx} ${1 + 0.02 * sq})`}>
            <path d={purse} fill="url(#vl)" /><g clipPath="url(#pc)">
              {FOLD.map((f, i) => <path key={i} d={`M${f * 270} -160C${f * 330} -60 ${f * 400} 60 ${f * 340} ${210 + (i % 3) * 40}`} stroke={i % 2 ? '#5c0519' : '#ff8a98'} strokeWidth={i % 2 ? 17 : 8} opacity={i % 2 ? 0.4 : 0.3} fill="none" strokeLinecap="round" />)}
              {NAP.map((n, i) => <path key={i} d={`M${n.x * 420} ${70 + n.y * 270}l${n.x * 6} ${n.l}`} stroke={i % 3 ? '#ff93a4' : '#4b0415'} strokeWidth={2.2} opacity={n.o} />)}
              <path d="M-420 60C-200 20 200 20 420 60V130C200 90 -200 90 -420 130Z" fill="#40030f" opacity={0.3 + 0.25 * sq} /><ellipse cx={-170} cy={-20} rx={90} ry={150} fill="#ffb7bf" opacity={0.17} transform="rotate(24 -170 -20)" />
            </g>
            {/* bingkai logam */}
            <path d="M-318 -128C-318 -300 -150 -330 0 -330S318 -300 318 -128" stroke="#6c4307" strokeWidth={50} fill="none" strokeLinecap="round" transform="translate(0 7)" /><path d="M-318 -132C-318 -300 -150 -330 0 -330S318 -300 318 -132" stroke="url(#gd)" strokeWidth={42} fill="none" strokeLinecap="round" /><path d="M-318 -132H318" stroke="#6c4307" strokeWidth={42} strokeLinecap="round" transform="translate(0 6)" /><path d="M-318 -136H318" stroke="url(#gd)" strokeWidth={36} strokeLinecap="round" />
            <path d="M-296 -156C-280 -270 -140 -306 0 -306S280 -270 296 -156Z" fill="#8d1230" /><path d="M-250 -170C-220 -250 -110 -282 0 -282" stroke="#f0637a" strokeWidth={16} fill="none" opacity={0.45} strokeLinecap="round" />
            {[-1, 1].map((d) => <g key={d}><path d={`M${d * 8} -340L${d * 40} -384`} stroke="#8f5c0e" strokeWidth={18} strokeLinecap="round" /><circle cx={d * 46} cy={-404} r={42} fill="url(#gb)" /></g>)}
            {Array.from({length: 13}, (_, i) => <circle key={i} cx={-276 + i * 46} cy={-136} r={7} fill="url(#gb)" stroke="#8f5c0e" strokeWidth={1.5} />)}
          </g>
          <Links y={36} s={1} ph={0} /><Links y={150} s={1} ph={sq * -16} />
          {/* mangga */}
          <g transform={`translate(0 ${168 - sq * 8}) rotate(${pl})`}>
            <path d="M-46 40V-8A46 46 0 0 1 46 -8V40" stroke="#3f475b" strokeWidth={31} fill="none" /><path d="M-46 40V-8A46 46 0 0 1 46 -8V40" stroke="url(#sl)" strokeWidth={22} fill="none" />
            <rect x={-96} y={34} width={192} height={160} rx={30} fill="#050a2c" opacity={0.35} transform="translate(12 16)" /><rect x={-96} y={34} width={192} height={160} rx={30} fill="url(#pd)" stroke="#7a4b08" strokeWidth={5} /><path d="M-70 60H50" stroke="#fff6cf" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
            <circle cy={102} r={21} fill="#3a2203" /><path d="M-11 108L-17 156H17L11 108Z" fill="#3a2203" />
          </g>
          {/* syiling cuba keluar */}
          <path d={`M${-330 - sq * 8} -40l-52 -26M${-352 - sq * 8} 40l-60 0M${330 + sq * 8} -40l52 -26M${352 + sq * 8} 40l60 0`} stroke="#9db8ff" strokeWidth={13} strokeLinecap="round" opacity={sq} />
        </g>
        {Array.from({length: 24}, (_, i) => { const u = (t + i / 24) % 1; return <circle key={i} cx={(i * 337) % W} cy={H - u * 1100} r={2 + (i % 4)} fill="#bcd0ff" opacity={0.35 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
