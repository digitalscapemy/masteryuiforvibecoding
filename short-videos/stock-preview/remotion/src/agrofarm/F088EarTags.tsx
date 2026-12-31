import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Tag telinga ternakan plastik berwarna tergantung pada dawai, berayun merambat; ikon haiwan timbul, tiada nombor. */
const TAGS = [['#ffd23c', '#e0a312', '#fff3b0'], ['#ff8a3c', '#d85f16', '#ffd2ab'], ['#58c79a', '#2b9269', '#c9f3df'], ['#ff6f7d', '#d23f55', '#ffd0d3'], ['#5aa9ec', '#2a78bd', '#cbe7ff'], ['#b48aec', '#8459c4', '#e8d9ff'], ['#ffd23c', '#e0a312', '#fff3b0']];
const TAG = 'M-40 -8C-40 -34 40 -34 40 -8L46 44C50 74 116 84 124 128L142 330C144 356 130 370 104 370H-104C-130 370 -144 356 -142 330L-124 128C-116 84 -50 74 -46 44Z';
/** Siluet haiwan ringkas, pusat 0,0, lebar ~180. */
const ICON = [
  'M-78 -20C-70 -44 -20 -44 34 -42C46 -60 58 -66 70 -64L64 -78L78 -68L92 -76L88 -58C102 -48 104 -34 92 -28L70 -22C68 6 58 16 54 22V62H40L38 26H-34L-38 62H-54L-56 22C-72 14 -76 2 -76 -8L-86 26L-90 24Z',
  'M-70 -14C-60 -40 -10 -36 24 -34L46 -78C52 -92 66 -96 74 -90L78 -100L84 -84C98 -74 106 -60 98 -52L76 -58L62 -12C58 6 52 12 48 18L52 66H40L32 22H-32L-44 66H-56L-52 16C-64 8 -70 -2 -70 -8C-84 -4 -88 14 -92 32C-96 6 -86 -14 -70 -14Z',
  'M-72 -24C-62 -40 -14 -38 24 -36C34 -52 44 -64 54 -66L44 -92L64 -74L70 -94L76 -66C92 -58 100 -46 94 -38L74 -34L78 -22L66 -32C62 -4 54 8 46 14L48 62H36L30 18H-34L-40 62H-52L-54 10C-68 0 -72 -10 -72 -16L-84 -24Z',
  'M-66 10C-84 -30 -40 -56 0 -48C20 -46 40 -40 52 -46C46 -68 60 -84 76 -80C86 -78 92 -70 90 -62L106 -54L88 -50C84 -30 74 -22 66 -10C56 22 24 40 -6 40L-4 60H12V68H-22V40C-46 38 -60 26 -66 10Z',
  'M-72 14C-76 -26 -40 -50 0 -44C16 -42 28 -38 36 -34C30 -70 20 -96 30 -100C42 -98 48 -70 52 -50C62 -78 72 -98 80 -92C86 -80 72 -56 66 -42C86 -36 98 -20 90 -8C82 2 66 2 58 0C58 26 50 40 40 46H56V56H-44C-64 54 -70 34 -72 14ZM-78 20A13 13 0 1 1 -78 46A13 13 0 1 1 -78 20Z',
  'M-74 -30C-54 -42 -30 -34 0 -34C20 -34 34 -36 44 -44C40 -66 26 -64 20 -76C40 -78 52 -70 56 -58C62 -70 72 -78 92 -74C86 -62 76 -62 72 -50C90 -40 104 -26 100 -14C92 -8 80 -12 70 -14C64 8 56 14 50 18V62H36L32 22H-32L-38 62H-54V16C-70 6 -76 -14 -74 -30Z',
  'M-78 -20C-70 -44 -20 -44 34 -42C46 -60 58 -66 70 -64L64 -78L78 -68L92 -76L88 -58C102 -48 104 -34 92 -28L70 -22C68 6 58 16 54 22V62H40L38 26H-34L-38 62H-54L-56 22C-72 14 -76 2 -76 -8L-86 26L-90 24Z',
];

export const F088EarTags: React.FC = () => {
  const t = useT(), n = TAGS.length, gx = (i: number) => -30 + i * 330, wy = (x: number) => 392 + 46 * Math.sin((Math.max(0, Math.min(W, x)) / W) * Math.PI) + wave(t, 2, -x / 2600) * 7;
  const wire = 'M' + Array.from({length: 49}, (_, i) => `${i * 41 - 20} ${wy(i * 41 - 20).toFixed(1)}`).join('L');
  return (
    <AbsoluteFill style={{background: '#f7d9cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffece3" /><stop offset="0.55" stopColor="#f7d3c8" /><stop offset="1" stopColor="#dba79f" /></linearGradient>
          {TAGS.map((c, i) => <linearGradient key={i} id={`t${i}`} x1="0.1" y1="0" x2="0.8" y2="1"><stop offset="0" stopColor={c[2]} /><stop offset="0.22" stopColor={c[0]} /><stop offset="0.8" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>)}
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <radialGradient id="st" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#c3ccd3" /><stop offset="1" stopColor="#6d7982" /></radialGradient>
          <clipPath id="tc"><path d={TAG} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* cahaya tingkap lembut di dinding */}
        {[0, 1, 2].map((i) => <path key={i} d={`M${160 + i * 420 + wave(t, 1) * 16} -20H${440 + i * 420 + wave(t, 1) * 16}L${900 + i * 420} 1100H${620 + i * 420}Z`} fill="#fff" opacity={0.17} />)}
        {/* bayang di dinding */}
        <path d={wire} stroke="#8a3f3a" strokeOpacity={0.2} strokeWidth={7} fill="none" transform="translate(46 58)" />
        {TAGS.map((_, i) => { const x = gx(i), a = wave(t, 2, -i * 0.13) * 9; return <g key={i} transform={`translate(${x + 46} ${wy(x) + 58}) rotate(${a})`}><path d={TAG} transform="translate(0 34)" fill="#8a3f3a" opacity={0.17} /></g>; })}
        <path d={wire} stroke="#5c676f" strokeWidth={9} fill="none" /><path d={wire} stroke="#f4f8fa" strokeWidth={3} fill="none" transform="translate(0 -2.4)" />
        {TAGS.map((c, i) => {
          const x = gx(i), v = wave(t, 2, -i * 0.13), a = v * 9, tw = 1 - 0.1 * Math.abs(wave(t, 2, -i * 0.13 + 0.25)), g = (((t * 2 - i * 0.13) % 1) + 1) % 1;
          return (
            <g key={i} transform={`translate(${x} ${wy(x)}) rotate(${a})`}>
              <path d="M-14 -4C-14 -26 14 -26 14 -4V28H-14Z" fill="none" stroke="#6d7982" strokeWidth={7} /><path d="M-15 -5C-14 -24 10 -26 13 -8" fill="none" stroke="#fff" strokeWidth={2.6} />
              <g transform={`translate(0 34) scale(${tw} 1)`}>
                <path d={TAG} fill={c[1]} transform={`translate(${5 - v * 3} 8)`} /><path d={TAG} fill={`url(#t${i})`} />
                <g clipPath="url(#tc)"><path d={TAG} fill="none" stroke="#fff" strokeWidth={13} opacity={0.4} transform="translate(5 6)" /><path d={TAG} fill="none" stroke={c[1]} strokeWidth={11} opacity={0.6} transform="translate(-4 -5)" />
                  <g transform={`translate(-4 238) scale(${1.02})`}><path d={ICON[i]} fill="#fff" opacity={0.6} transform="translate(2.6 3.4)" /><path d={ICON[i]} fill={c[1]} opacity={0.95} /></g>
                  <rect x={-420 + g * 820} y={-60} width={104} height={480} fill="url(#gl)" opacity={0.55} transform="skewX(-20)" /></g>
                <circle cy={16} r={24} fill={c[1]} /><circle cy={14} r={22} fill={c[0]} /><circle cy={14} r={11} fill="url(#st)" /><path d="M-14 4A18 18 0 0 1 8 -2" stroke="#fff" strokeWidth={4} opacity={0.8} fill="none" strokeLinecap="round" />
              </g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
