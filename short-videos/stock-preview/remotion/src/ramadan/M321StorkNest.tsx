import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bangau putih mendongak dan mengatup paruh di sarang atas tiang marmar lama; anak bangau menyambut. */
const Stork: React.FC<{t: number}> = ({t}) => {
  // 0..0.45 tunduk melihat anak, 0.45..1 mendongak dan mengatup
  const up = 0.5 - 0.5 * Math.cos(TAU * t), k = up * up * (3 - 2 * up), cl = Math.max(0, (k - 0.55) / 0.45) * (0.5 + 0.5 * wave(t, 30)) * 17 + 1;
  const hx = 118 + 60 * (1 - k) - 70 * k, hy = -430 + 70 * (1 - k) - 6 * k, ha = 40 - 128 * k;
  return (
    <g>
      <path d="M-34 -150L-26 -60L-44 0M40 -150L34 -60L52 0" stroke="#d8432f" strokeWidth={13} fill="none" strokeLinejoin="round" />
      <path d={`M60 -270C${150 - 20 * k} -300 ${50 + 60 * (1 - k)} -380 ${hx} ${hy}`} stroke="#fff" strokeWidth={48} fill="none" strokeLinecap="round" /><path d={`M78 -262C${168 - 20 * k} -296 ${70 + 60 * (1 - k)} -376 ${hx + 12} ${hy + 6}`} stroke="#cfdcea" strokeWidth={17} fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${76 + i * 10} -272q${4 + wave(t, 2, i * 0.1) * 3} 34 ${-8 + i * 6} 66`} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" />)}
      <path d="M-190 -190C-160 -270 -60 -310 40 -300C120 -290 130 -220 90 -170C50 -130 -40 -130 -100 -150Z" fill="#fff" />
      <path d="M-240 -150C-200 -230 -110 -272 0 -262C40 -250 40 -210 0 -190C-70 -160 -150 -150 -240 -150Z" fill="#20283c" /><path d="M-110 -262C-60 -276 -10 -274 20 -254C10 -226 -50 -214 -110 -214C-140 -220 -140 -250 -110 -262Z" fill="#fff" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-216 + i * 34} ${-160 - i * 5}Q${-140 + i * 30} ${-200 - i * 8} ${-70 + i * 26} ${-204 - i * 4}`} stroke="#4b5b82" strokeWidth={5} fill="none" />)}
      <g transform={`translate(${hx} ${hy}) rotate(${ha})`}><circle r={33} fill="#fff" /><path d={`M18 -14L190 -4Q100 2 18 4Z`} fill="#ef5a3c" transform={`rotate(${-cl * 0.7} 10 0)`} /><path d="M16 4L186 2Q100 14 18 16Z" fill="#c93a2b" transform={`rotate(${cl * 0.8} 10 0)`} /><path d="M0 -10Q14 -16 22 -6Q12 2 0 -2Z" fill="#20283c" /><circle cx={10} cy={-7} r={3} fill="#fff" /></g>
    </g>
  );
};
export const M321StorkNest: React.FC = () => {
  const t = useT(), r = mulberry32(15);
  const twig = Array.from({length: 120}, () => ({x: (r() - 0.5) * 2, y: r(), a: (r() - 0.5) * 46, l: 50 + r() * 90, c: Math.floor(r() * 4)}));
  return (
    <AbsoluteFill style={{background: '#7fb7dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f86c2" /><stop offset="0.6" stopColor="#a8d6e6" /><stop offset="1" stopColor="#ffe7c2" /></linearGradient><linearGradient id="m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff8ea" /><stop offset="0.5" stopColor="#ecdcc4" /><stop offset="1" stopColor="#a98f86" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />
        {[[1300, 210, 1.3], [1720, 380, 0.9], [160, 170, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 40} ${y}) scale(${s})`} fill="#fff" opacity={0.85}><path d="M-170 30Q-180 -6 -120 -8Q-100 -60 -40 -44Q0 -84 60 -48Q120 -60 130 -10Q180 -8 170 30Z" /></g>)}
        <g transform={`translate(1560 ${190 + wave(t, 2) * 14})`} fill="none" stroke="#20283c" strokeWidth={6} strokeLinecap="round">{[[0, 0, 1], [90, 46, 0.7], [-80, 60, 0.6]].map(([x, y, s], i) => { const f = wave(t, 3, i * 0.2) * 16; return <path key={i} transform={`translate(${x + wave(t, 1, i * 0.2) * 30} ${y}) scale(${s})`} d={`M-60 ${-10 - f}Q-26 ${-26 - f * 0.4} 0 0Q26 ${-26 - f * 0.4} 60 ${-10 - f}`} />; })}</g>
        {/* bandar tanah merah */}
        <path d="M0 860L240 800L420 830L700 770L980 820L1300 760L1620 810L1920 770V1080H0Z" fill="#c98f7d" opacity={0.6} />
        <g>
          {[[0, 850, 190], [160, 890, 150], [840, 880, 170], [980, 850, 130], [1080, 900, 220], [1280, 870, 150], [1600, 880, 170], [1750, 850, 190]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={260} fill={['#c4553c', '#d7694a', '#b34a38'][i % 3]} />{Array.from({length: Math.floor(w / 26)}, (_, k) => <path key={k} d={`M${x + k * 26 + 3} ${y}v-14h7v-10h8v10h5v14Z`} fill={['#c4553c', '#d7694a', '#b34a38'][i % 3]} />)}<rect x={x + w - 26} y={y} width={26} height={260} fill="#8c3430" opacity={0.5} />{[0, 1].map((k) => <path key={k} d={`M${x + 34 + k * 54} ${y + 96}V${y + 60}Q${x + 47 + k * 54} ${y + 36} ${x + 60 + k * 54} ${y + 60}V${y + 96}Z`} fill={(i + k) % 3 ? '#5a2430' : '#ffd98c'} />)}</g>)}
          <g><rect x={1420} y={640} width={132} height={440} fill="#cf6146" /><rect x={1520} y={640} width={32} height={440} fill="#943a33" /><rect x={1408} y={622} width={156} height={22} fill="#e98a5f" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${1412 + k * 32} 622v-22l11 -12l11 12v22Z`} fill="#e98a5f" />)}<rect x={1456} y={540} width={60} height={64} fill="#cf6146" /><path d="M1450 542Q1486 482 1522 542Z" fill="#2f8f8b" />{[0, 1, 2].map((k) => <circle key={k} cx={1486} cy={500 - k * 17} r={8 - k * 2} fill="#f2c45a" />)}<path d="M1436 740h100v70h-100Z" fill="#2f8f8b" opacity={0.75} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${1448 + k * 25} 760l12 15l-12 15l-12 -15Z`} fill="#fff0cf" />)}</g>
          {[[640, 960, 1], [1000, 1010, 0.8], [1850, 1000, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 60} ${y}) scale(${s})`}><path d="M-9 120Q-4 0 0 -110H12Q10 0 12 120Z" fill="#6b3a34" />{[-196, -166, -134, -100, -66, -36, -6, 20].map((a, k) => <path key={a} transform={`translate(6 -110) rotate(${a + wave(t, 2, k * 0.08 + i * 0.2) * 4})`} d="M0 0C44 -30 100 -20 136 26C90 8 44 6 0 10Z" fill={k % 2 ? '#3f7a52' : '#5d9a5c'} />)}</g>)}
        </g>
        {/* tiang marmar Korintus */}
        <g transform="translate(560 76)"><rect x={-92} y={790} width={184} height={300} fill="url(#m)" />{[-66, -38, -8, 24, 56].map((x) => <path key={x} d={`M${x} 800V1080`} stroke="#a98f86" strokeWidth={9} opacity={0.55} />)}
          <path d="M-96 796C-110 760 -130 730 -150 700H150C130 730 110 760 96 796Z" fill="url(#m)" />{[-100, -50, 0, 50, 100].map((x) => <path key={x} d={`M${x * 0.86} 792C${x - 28} 760 ${x - 26} 724 ${x * 1.1} 708C${x + 28} 724 ${x + 30} 760 ${x * 0.86} 792Z`} fill="#f6ead4" stroke="#b79d8c" strokeWidth={4} />)}
          <path d="M-170 672H170V702H-170Z" fill="#fff8ea" /><path d="M-170 692H170V704H-170Z" fill="#b79d8c" /><path d="M-60 830l30 60l-14 50l26 60" stroke="#a98f86" strokeWidth={4} fill="none" /></g>
        {/* sarang */}
        <g transform="translate(560 716)">
          <g transform="translate(20 -40) scale(0.98)"><Stork t={t} /></g>
          {[[-150, 0.05], [-96, 0.3], [150, 0.18]].map(([x, p], i) => { const o = Math.max(0, wave(t, 6, p)) * 15, u = wave(t, 1, 0.75) * 22 - 8; return <g key={i} transform={`translate(${x} ${-44 - u}) rotate(${(i === 2 ? -16 : 14) + wave(t, 3, p) * 5}) scale(${i === 2 ? -1 : 1} 1)`}><path d="M-22 80V6Q-22 -30 6 -32Q32 -30 30 0V80Z" fill="#f3f4f6" /><path d="M20 -20L74 -30L24 -6Z" fill="#3a3340" transform={`rotate(${-o} 22 -10)`} /><path d="M22 -6L70 -10L22 6Z" fill="#5a4a50" transform={`rotate(${o} 22 -6)`} /><circle cx={12} cy={-14} r={4.5} fill="#20283c" /></g>; })}
          <path d="M-262 -4C-240 -40 240 -40 262 -4C240 60 150 66 0 66C-150 66 -240 60 -262 -4Z" fill="#6b4632" />
          {twig.map((q, i) => { const y = -22 + q.y * 76, w = 236 * Math.sqrt(Math.max(0.05, 1 - ((y - 4) / 74) ** 2)); return <path key={i} transform={`translate(${q.x * w} ${y}) rotate(${q.a})`} d={`M${-q.l / 2} 0Q0 -8 ${q.l / 2} 0`} stroke={['#8f6242', '#b98a5a', '#5a3a2c', '#d3a873'][q.c]} strokeWidth={6} strokeLinecap="round" fill="none" />; })}
          <path d={`M210 10Q${260 + wave(t, 2) * 6} 40 ${250 + wave(t, 2, 0.1) * 12} 100`} stroke="#b98a5a" strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M-200 20Q${-250 + wave(t, 2, 0.4) * 6} 60 ${-230 + wave(t, 2, 0.5) * 12} 120`} stroke="#8f6242" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
