import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kertas berlapis: burung hantu jelapang meluncur rendah atas ladang malam, kawalan tikus semula jadi. */
const r = mulberry32(420);
const strip = (seed: number, P: number, a: number, k: number[]) => { const q = mulberry32(seed), ph = k.map(() => q() * 6.28); let d = 'M0 700L'; for (let x = 0; x <= P; x += 16) d += `${x} ${k.reduce((s, n, i) => s + (a / (i + 1)) * Math.sin((n * x * Math.PI * 2) / P + ph[i]), 0).toFixed(1)}L`; return d + `${P} 700Z`; };
const L1 = strip(1, 1920, 46, [1, 2, 3]), L2 = strip(2, 1920, 38, [1, 3, 5]), L3 = strip(3, 1920, 26, [2, 3, 7]);
const corn = Array.from({length: 24}, (_, i) => ({x: i * 80 + r() * 26, s: 0.85 + r() * 0.35, p: r(), f: r() > 0.5 ? 1 : -1}));
const stars = Array.from({length: 60}, () => [r() * W, r() * 520, 1.6 + r() * 3.4, r()]);
const spots = Array.from({length: 34}, () => [r(), r(), 3 + r() * 4]);

const Wing: React.FC<{u: number; far?: boolean}> = ({u, far}) => {
  // u: -1 bawah .. 1 atas; bulu berlapis berputar dari bahu
  const c = far ? ['#b98a55', '#c99f6b', '#a37443'] : ['#d9ab6d', '#ecca92', '#c08d50'], a = far ? 1 : -1;
  return (
    <g transform={`rotate(${a * (-6 + u * 34)})`}>
      {Array.from({length: 11}, (_, i) => { const q = i / 10, an = -62 + q * 108 + u * 9 * q, l = 470 - 190 * q - (i === 0 ? 30 : 0); return <g key={i} transform={`translate(${-20 - 150 * (1 - q)} ${-6 + 18 * q}) rotate(${-90 + an * 0.62 + 24})`}><path d={`M-6 6C-34 ${-l * 0.5} -26 ${-l * 0.92} 2 ${-l}C30 ${-l * 0.9} 30 ${-l * 0.4} 10 6Z`} fill="#0d1230" opacity={0.25} transform="translate(8 9)" /><path d={`M-6 6C-34 ${-l * 0.5} -26 ${-l * 0.92} 2 ${-l}C30 ${-l * 0.9} 30 ${-l * 0.4} 10 6Z`} fill={c[i % 2]} />{[0.62, 0.76, 0.9].map((b) => <path key={b} d={`M${-20 * (1.1 - b * 0.3)} ${-l * b}Q4 ${-l * b - 12} ${21 * (1.1 - b * 0.35)} ${-l * b}`} stroke="#7d5530" strokeWidth={9} fill="none" opacity={0.75} />)}</g>; })}
      {Array.from({length: 8}, (_, i) => { const q = i / 7, l = 210 - 66 * q; return <path key={i} transform={`translate(${-10 - 170 * (1 - q)} ${-10 + 20 * q}) rotate(${-90 + (-50 + q * 100) * 0.62 + 22})`} d={`M-8 8C-36 ${-l * 0.5} -22 ${-l * 0.95} 2 ${-l}C28 ${-l * 0.9} 30 ${-l * 0.4} 10 8Z`} fill={i % 2 ? c[2] : '#e2b87c'} stroke="#8a6036" strokeOpacity={0.5} strokeWidth={2.5} />; })}
      <path d="M26 30C-60 40 -190 10 -236 -40C-180 -70 -60 -64 30 -34Z" fill={far ? '#c99f6b' : '#f0d09c'} />{spots.slice(0, 16).map((s, i) => <circle key={i} cx={-196 + s[0] * 210} cy={-38 + s[1] * 46} r={s[2]} fill={i % 2 ? '#7d5530' : '#fff4da'} />)}
    </g>
  );
};

export const F420BarnOwlHunt: React.FC = () => {
  const t = useT(), flap = wave(t, 5) * 0.75 + 0.25 * wave(t, 10, 0.1), y = 470 - 26 * wave(t, 5, 0.2) + 18 * wave(t, 1), x = 1250 + 26 * wave(t, 1, 0.2), hd = 5 * wave(t, 2, 0.1);
  const scroll = (n: number) => -((t * n * 1920) % 1920);
  const Two: React.FC<{n: number; children: React.ReactNode}> = ({n, children}) => <g transform={`translate(${scroll(n)} 0)`}>{[0, 1].map((k) => <g key={k} transform={`translate(${k * 1920} 0)`}>{children}</g>)}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#151a47" /><stop offset="0.6" stopColor="#35407f" /><stop offset="1" stopColor="#6a6fae" /></linearGradient>
          <pattern id="pp" width="80" height="80" patternUnits="userSpaceOnUse">{Array.from({length: 46}, (_, i) => <path key={i} d={`M${(i * 37) % 80} ${(i * 29 + i) % 80}l${2 + (i % 5)} ${(i % 3) - 1}`} stroke={i % 2 ? '#fff' : '#070b26'} strokeOpacity={0.1} strokeWidth={1.3} />)}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[330, 250, 180].map((q, i) => <circle key={q} cx={1500} cy={300} r={q * 1.25} fill={['#2d3778', '#3b4689', '#525c9f'][i]} opacity={0.6} />)}
        <circle cx={1508} cy={310} r={150} fill="#0d1230" opacity={0.3} /><circle cx={1500} cy={300} r={150} fill="#fbeecb" /><circle cx={1450} cy={262} r={28} fill="#ecd9ab" /><circle cx={1540} cy={352} r={36} fill="#ecd9ab" /><circle cx={1556} cy={246} r={16} fill="#ecd9ab" />
        {stars.map((s, i) => <path key={i} transform={`translate(${s[0]} ${s[1]}) scale(${s[2] * (0.75 + 0.35 * wave(t, 2, s[3]))})`} d="M0 -2L.5 -.5L2 0L.5 .5L0 2L-.5 .5L-2 0L-.5 -.5Z" fill="#f6e7bd" />)}
        <Two n={1}><g transform="translate(0 690)"><path d={L1} fill="#0d1230" opacity={0.3} transform="translate(0 -10)" /><path d={L1} fill="#3c4788" /><g transform="translate(560 -20)"><path d="M-70 40V-36L0 -90L70 -36V40Z" fill="#59407d" /><path d="M-86 -28L0 -100L86 -28L76 -16L0 -78L-76 -16Z" fill="#7a5596" /><path d="M-22 40V-10H22V40Z" fill="#2c2458" /><circle cy={-44} r={13} fill="#ffd27a" /><path d="M96 40V-70Q118 -98 140 -70V40Z" fill="#6a5196" /></g>{[180, 1290, 1720].map((q, i) => <path key={q} transform={`translate(${q} ${10 - i * 6})`} d="M-10 40V-20C-70 -20 -70 -90 -24 -96C-14 -146 50 -140 48 -92C92 -84 84 -20 10 -20V40Z" fill="#323b78" />)}</g></Two>
        <Two n={2}><g transform="translate(0 800)"><path d={L2} fill="#0d1230" opacity={0.32} transform="translate(0 -11)" /><path d={L2} fill="#2b3a70" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${i * 120} 60Q${i * 120 + 60} ${40 + (i % 2) * 14} ${i * 120 + 120} 60`} stroke="#4d61a0" strokeWidth={5} fill="none" opacity={0.6} />)}{Array.from({length: 32}, (_, i) => <path key={i} transform={`translate(${i * 60 + 14} ${20 + 12 * Math.sin(i * 1.9)})`} d="M-14 30Q-20 -10 -30 -24Q-8 -14 -4 6Q-4 -24 2 -44Q8 -22 6 6Q12 -14 30 -22Q20 -8 14 30Z" fill={i % 2 ? '#3f5a86' : '#36507c'} />)}</g></Two>
        <ellipse cx={x - 30} cy={905} rx={330 + 40 * flap} ry={26} fill="#0a0f2c" opacity={0.36} />
        <g transform={`translate(${x} ${y}) rotate(${-4 + 3 * wave(t, 1)})`}>
          <g transform="translate(-46 -34) scale(-0.8 0.8)"><Wing u={flap} far /></g>
          <path d="M40 20C130 20 226 60 292 116C240 130 190 124 160 116C150 140 120 132 60 96Z" fill="#c08d50" transform="translate(6 8)" opacity={0.7} /><path d="M40 10C130 10 236 50 300 104C240 118 186 112 150 104C120 112 80 100 50 80Z" fill="#e2b87c" />{[0, 1, 2].map((i) => <path key={i} d={`M${170 + i * 36} ${52 + i * 15}Q${160 + i * 34} ${84 + i * 8} ${148 + i * 38} ${104 + i * 2}`} stroke="#8a6036" strokeWidth={8} fill="none" />)}
          <path d="M96 96C100 132 80 150 60 160M66 100C66 134 46 150 26 156" stroke="#f7ead0" strokeWidth={22} strokeLinecap="round" fill="none" /><path d="M60 160l-14 16M60 160l4 20M60 160l16 12M26 156l-14 14M26 156l2 20M26 156l14 14" stroke="#3a2c38" strokeWidth={6} strokeLinecap="round" />
          <path d="M-96 -56C-40 -92 60 -70 128 -6C172 40 150 100 70 108C-20 112 -110 70 -120 0Z" fill="#fff6e2" /><path d="M-50 -76C30 -84 110 -40 150 40C90 10 10 -20 -60 -30Z" fill="#e8c085" />{spots.slice(16).map((s, i) => <circle key={i} cx={-60 + s[0] * 170} cy={20 + s[1] * 66} r={s[2] * 0.8} fill="#b98a55" opacity={0.7} />)}
          <g transform="translate(24 -26)"><Wing u={flap} /></g>
          <g transform={`translate(-128 -26) rotate(${hd})`}>
            <circle cx={6} cy={8} r={82} fill="#0d1230" opacity={0.25} /><circle r={82} fill="#dcae70" /><path d="M0 78C-52 60 -84 14 -72 -30C-60 -70 -16 -68 0 -38C16 -68 60 -70 72 -30C84 14 52 60 0 78Z" fill="#fffaf0" stroke="#a9763f" strokeWidth={7} />
            <path d="M-4 -34C-10 0 -8 20 0 40C8 20 10 0 4 -34Z" fill="#ead2a8" /><ellipse cx={-32} cy={-10} rx={15} ry={18} fill="#1a1426" /><ellipse cx={32} cy={-10} rx={15} ry={18} fill="#1a1426" /><circle cx={-36} cy={-16} r={5} fill="#fff" /><circle cx={28} cy={-16} r={5} fill="#fff" /><path d="M-10 22C-8 14 8 14 10 22C10 38 4 48 0 52C-4 48 -10 38 -10 22Z" fill="#c98a5a" />
          </g>
        </g>
        <Two n={4}><g transform="translate(0 950)"><path d={L3} fill="#070b26" opacity={0.4} transform="translate(0 -12)" /><path d={L3} fill="#18224f" />{corn.map((c, i) => <g key={i} transform={`translate(${c.x} 30) scale(${c.s * c.f} ${c.s}) rotate(${4 * wave(t, 3, c.p)})`}><path d="M-5 120L-3 -150L3 -150L6 120Z" fill="#22336a" />{[[0, 1], [-46, -1], [-84, 1], [-116, -1]].map(([q, d], j) => <path key={j} d={`M0 ${q}C${d * 30} ${q - 50} ${d * 70} ${q - 56} ${d * 96} ${q - 14}C${d * 66} ${q - 34} ${d * 30} ${q - 18} 0 ${q + 14}Z`} fill={j % 2 ? '#2c4480' : '#263a72'} />)}<path d="M0 -148L-12 -186L-3 -172L0 -200L4 -172L13 -186Z" fill="#4f5f9c" /></g>)}</g></Two>
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
