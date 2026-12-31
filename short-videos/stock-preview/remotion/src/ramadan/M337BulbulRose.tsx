import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gul-o-bulbul: burung bulbul menyanyi pada rumpun mawar, gaya miniatur Parsi, latar emas. */
const Rose: React.FC<{x: number; y: number; s: number; t: number; ph: number; c: [string, string, string]; o?: number}> = ({x, y, s, t, ph, c, o = 0}) => { const br = 1 + 0.05 * wave(t, 2, ph), sw = wave(t, 1, ph) * 6; return (
  <g transform={`translate(${x} ${y}) rotate(${sw + o}) scale(${s})`}>
    {[-60, -20, 20, 60].map((a) => <path key={a} transform={`rotate(${a + 180})`} d="M0 -30Q-14 -80 0 -112Q14 -80 0 -30Z" fill="#4f7f4a" />)}
    {Array.from({length: 7}, (_, i) => <g key={i} transform={`rotate(${i * 51.4}) scale(${br})`}><path d="M0 0C-66 -30 -62 -96 -22 -104C-8 -106 -4 -98 0 -94C4 -98 8 -106 22 -104C62 -96 66 -30 0 0Z" fill={c[0]} stroke={c[2]} strokeWidth={3} /><path d="M-26 -90Q0 -76 26 -90M-34 -70Q0 -54 34 -70" stroke={c[2]} strokeWidth={2.4} fill="none" opacity={0.55} /></g>)}
    {Array.from({length: 6}, (_, i) => <g key={i} transform={`rotate(${i * 60 + 24}) scale(${br * 0.98})`}><path d="M0 0C-44 -20 -42 -64 -14 -70Q0 -72 14 -70C42 -64 44 -20 0 0Z" fill={c[1]} stroke={c[2]} strokeWidth={3} /></g>)}
    {Array.from({length: 5}, (_, i) => <path key={i} transform={`rotate(${i * 72 + 10})`} d="M0 4C-26 -8 -26 -36 0 -42C26 -36 26 -8 0 4Z" fill={i % 2 ? c[0] : '#fff0ea'} stroke={c[2]} strokeWidth={2.6} />)}
    <path d="M-10 -4a12 12 0 1 1 14 10a7 7 0 1 1 -4 -12" stroke={c[2]} strokeWidth={3.4} fill="none" />
  </g>); };
const Leaf: React.FC<{x: number; y: number; a: number; s: number; t: number; ph: number; k?: number}> = ({x, y, a, s, t, ph, k = 0}) => <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, ph) * 7}) scale(${s})`}><path d="M0 0C10 -36 50 -50 78 -38L88 -44L92 -30C114 -22 126 -8 132 4C100 26 40 30 0 0Z" fill={['#3f7a52', '#5a9a5c', '#7fae62'][k]} stroke="#1f4a38" strokeWidth={2.6} /><path d="M0 0Q60 -12 130 4M30 -6L48 -34M58 -8L80 -32M36 -4L56 16M66 -6L90 14" stroke="#cfe09a" strokeWidth={2.6} fill="none" /></g>;
export const M337BulbulRose: React.FC = () => {
  const t = useT(), sing = Math.max(0, wave(t, 1, 0.1)), trill = sing > 0 ? (0.5 + 0.5 * wave(t, 20)) * Math.min(1, sing * 3) : 0, up = 0.5 - 0.5 * Math.cos(TAU * (t + 0.1 - 0.0)) , br = 1 + 0.03 * wave(t, 4) * sing + 0.012 * wave(t, 2), r = mulberry32(44), sw = wave(t, 1) * 7;
  const RED: [string, string, string] = ['#d8415a', '#f07a86', '#7f1a34'], PK: [string, string, string] = ['#f3a6a8', '#fbd0c6', '#a8465a'], WH: [string, string, string] = ['#fff3e2', '#f7dcc4', '#b98a6a'];
  const stem = (d: string, w: number) => <><path d={d} stroke="#1f4a38" strokeWidth={w + 5} fill="none" strokeLinecap="round" /><path d={d} stroke="#7a8f4a" strokeWidth={w} fill="none" strokeLinecap="round" /></>;
  return (
    <AbsoluteFill style={{background: '#d9b45c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9cb7a" /><stop offset="0.5" stopColor="#f3dfa0" /><stop offset="1" stopColor="#cfa24a" /></linearGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff8d8" stopOpacity="0" /><stop offset="0.5" stopColor="#fff8d8" stopOpacity="0.55" /><stop offset="1" stopColor="#fff8d8" stopOpacity="0" /></linearGradient>
          <pattern id="bo" width="140" height="70" patternUnits="userSpaceOnUse"><rect width="140" height="70" fill="#17406b" /><path d="M0 35C20 5 50 5 70 35S120 65 140 35" stroke="#d9b45c" strokeWidth="4" fill="none" /><g stroke="#fff3e2" strokeWidth="1.6">{[[35, 22], [105, 48]].map(([x, y]) => <g key={x}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x} cy={y - 9} rx={5.5} ry={8} transform={`rotate(${a} ${x} ${y})`} fill="#d8415a" />)}<circle cx={x} cy={y} r={4} fill="#f3dfa0" /></g>)}</g><path d="M66 38q10 -20 24 -18q-6 14 -24 18M4 32q-8 20 8 24q4 -14 -8 -24" fill="#5a9a5c" /></pattern>
          <pattern id="bv" width="70" height="140" patternUnits="userSpaceOnUse"><rect width="70" height="140" fill="#17406b" /><path d="M35 0C5 20 5 50 35 70S65 120 35 140" stroke="#d9b45c" strokeWidth="4" fill="none" />{[[22, 35], [48, 105]].map(([x, y]) => <g key={y} stroke="#fff3e2" strokeWidth="1.6">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x} cy={y - 9} rx={5.5} ry={8} transform={`rotate(${a} ${x} ${y})`} fill="#d8415a" />)}<circle cx={x} cy={y} r={4} fill="#f3dfa0" /></g>)}</pattern>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9a6a3c" /><stop offset="1" stopColor="#5f3a26" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#g)" />
        {Array.from({length: 700}, (_, i) => <circle key={i} cx={r() * W} cy={r() * H} r={1 + r() * 2.6} fill={r() > 0.5 ? '#fff3c4' : '#a87c30'} opacity={0.34} />)}
        <path transform={`translate(${-900 + t * 3300} 0)`} d="M260 0H620L240 1080H-120Z" fill="url(#sh)" />
        {/* awan simpul */}
        {[[1500, 230, 1], [1240, 340, 0.62], [470, 190, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 24} ${y}) scale(${s})`} fill="#fff8ea" stroke="#2f6f9a" strokeWidth={4.5}><path d="M-190 24C-150 -8 -110 -2 -96 12C-110 -44 -40 -62 -20 -22C-8 -70 70 -66 74 -14C100 -40 150 -22 146 12C170 0 200 6 216 26C160 18 130 44 88 36C70 62 20 58 6 36C-24 62 -76 54 -84 28C-120 16 -150 20 -190 24Z" /><path d="M-60 4a18 18 0 1 1 20 16M30 -8a18 18 0 1 1 22 16M108 14a12 12 0 1 1 12 10" fill="none" /></g>)}
        {/* bukit miniatur */}
        <path d="M80 1000C260 880 420 900 560 930C760 860 960 900 1100 940C1300 870 1560 880 1840 960V1010H80Z" fill="#8fbf9a" stroke="#3f7a62" strokeWidth={4} /><path d="M80 1010C360 930 620 990 900 960C1200 930 1500 990 1840 970V1012H80Z" fill="#5f9f7a" />
        {Array.from({length: 26}, (_, i) => { const x = 110 + i * 67, y = 968 + (i % 3) * 10; return <g key={i} transform={`translate(${x} ${y})`}>{[-24, 0, 24].map((a) => <path key={a} transform={`rotate(${a + wave(t, 2, i * 0.08) * 5})`} d="M-4 14Q0 -20 0 -40Q4 -20 5 14Z" fill="#2f6b4a" />)}<circle cy={-38} cx={wave(t, 2, i * 0.08) * 3} r={8} fill={['#d8415a', '#fff3e2', '#f0a33e'][i % 3]} stroke="#7f1a34" strokeWidth={2} /></g>; })}
        {/* rumpun mawar */}
        <g transform={`rotate(${wave(t, 1) * 0.7} 560 1000)`}>
          {stem('M560 1000C540 820 640 700 600 540C570 420 640 320 740 260', 17)}{stem('M600 760C480 700 380 640 330 500', 12)}{stem('M610 640C760 640 900 620 1060 660', 14)}{stem('M590 480C500 420 440 380 400 300', 10)}{stem('M556 890C690 830 840 820 930 860', 10)}{stem('M556 910C440 860 340 850 260 780', 10)}
          {[[572, 900, 20, 0.8, 0], [566, 860, 190, 0.7, 1], [628, 720, -30, 0.9, 2], [616, 600, 200, 0.8, 0], [470, 690, 150, 0.8, 1], [400, 620, 100, 0.8, 2], [700, 640, 40, 0.8, 1], [820, 634, -40, 0.85, 0], [930, 636, 50, 0.75, 2], [598, 440, 10, 0.75, 1], [640, 350, -10, 0.8, 0], [500, 418, 180, 0.7, 2], [440, 350, 210, 0.65, 0], [740, 824, -44, 0.75, 1], [820, 826, 40, 0.7, 0], [430, 862, 150, 0.7, 2], [340, 836, 220, 0.72, 1], [690, 290, -70, 0.7, 2], [350, 560, 190, 0.7, 0], [1010, 648, -50, 0.66, 1]].map(([x, y, a, s, k], i) => <Leaf key={i} x={x} y={y} a={a} s={s} k={k} t={t} ph={i * 0.13} />)}
          <Rose x={760} y={240} s={1.12} t={t} ph={0.1} c={RED} /><Rose x={322} y={478} s={1.02} t={t} ph={0.35} c={PK} /><Rose x={392} y={280} s={0.78} t={t} ph={0.6} c={RED} /><Rose x={950} y={872} s={0.86} t={t} ph={0.8} c={WH} /><Rose x={244} y={768} s={0.8} t={t} ph={0.2} c={RED} /><Rose x={560} y={620} s={0.92} t={t} ph={0.5} c={WH} />
          {[[1080, 664, 60], [520, 330, -30]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + sw})`}><path d="M0 30C-30 10 -26 -40 0 -64C26 -40 30 10 0 30Z" fill="#d8415a" stroke="#7f1a34" strokeWidth={3} /><path d="M-20 24C-26 0 -10 -10 -4 -34C2 -10 26 0 20 24Q0 40 -20 24Z" fill="#5a9a5c" stroke="#1f4a38" strokeWidth={3} /></g>)}
          {/* bulbul */}
          <g transform={`translate(880 520) rotate(${-7 * up}) scale(1.12)`}>
            <g transform={`rotate(${wave(t, 2) * 4 + trill * 3} -80 10)`}><path d="M-70 -14C-140 10 -210 50 -270 96L-250 116C-180 90 -110 60 -56 30Z" fill="#8a4a2c" stroke="#3f2418" strokeWidth={4} /><path d="M-90 10L-256 104M-80 20L-240 110" stroke="#d99a5c" strokeWidth={3} /></g>
            <path d="M10 60L4 104M34 58L36 104M-10 106H22M24 106H54" stroke="#6b3a2c" strokeWidth={6} strokeLinecap="round" />
            <g transform={`translate(20 20) scale(${br}) translate(-20 -20)`}><path d="M-80 -6C-60 -60 0 -90 60 -86C96 -80 104 -40 90 0C76 46 30 72 -10 64C-50 56 -84 30 -80 -6Z" fill="#f3dcb4" stroke="#3f2418" strokeWidth={4} /><path d="M40 -84C96 -80 104 -40 90 0C80 34 54 56 26 62C56 20 60 -30 30 -60Z" fill="#e8a06a" opacity={0.7} />
              <path d="M-90 -4C-70 -70 10 -96 44 -64C50 -20 0 30 -110 40C-104 26 -96 14 -90 -4Z" fill="url(#bd)" stroke="#3f2418" strokeWidth={4} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-84 + i * 12} ${20 - i * 16}Q${-30 + i * 14} ${10 - i * 16} ${20 + i * 4} ${-26 - i * 10}`} stroke="#e0b070" strokeWidth={3.4} fill="none" />)}</g>
            <g transform={`rotate(${-20 * up} 66 -70)`}><path d="M20 -84C20 -134 70 -152 104 -128C130 -108 120 -66 84 -56C50 -50 22 -60 20 -84Z" fill="#8a5530" stroke="#3f2418" strokeWidth={4} /><path d="M58 -60C70 -84 110 -90 118 -90C112 -66 96 -56 84 -56Z" fill="#f3dcb4" /><path d={`M118 -112L160 ${-116 - trill * 9}L120 -99Z`} fill="#3f2418" /><path d={`M118 -100L152 ${-96 + trill * 13}L112 -88Z`} fill="#6b3a2c" /><circle cx={92} cy={-108} r={8.5} fill="#1c100c" /><circle cx={89} cy={-111} r={3} fill="#fff" /><circle cx={92} cy={-108} r={12} fill="none" stroke="#f3dcb4" strokeWidth={3} /></g>
          </g>
        </g>
        {/* nyanyian jadi sulur emas */}
        {[0, 1, 2, 3, 4].map((i) => { const u = (2 * t + i / 5) % 1, o = Math.sin(u * Math.PI) * Math.min(1, 0.25 + sing), x = 1090 + u * 330, y = 410 - u * 150 + wave(u, 1, i * 0.2) * 26; return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 40 - 20}) scale(${0.5 + u * 0.7})`} opacity={o} fill="none" stroke="#17406b" strokeWidth={6} strokeLinecap="round"><path d="M-40 10C-20 -20 14 -20 20 2C22 18 2 20 2 8M20 2C40 -20 60 -10 58 6" /><circle cx={-46} cy={14} r={6} fill="#d8415a" stroke="none" /><circle cx={62} cy={12} r={5} fill="#d8415a" stroke="none" /></g>; })}
        {Array.from({length: 9}, (_, i) => { const u = (i / 9 + t) % 1; return <path key={i} transform={`translate(${460 + ((i * 173) % 900) + wave(u, 2, i * 0.2) * 40} ${300 + u * 660}) rotate(${u * 360 + i * 40}) scale(${Math.min(1, Math.sin(u * Math.PI) * 4)})`} d="M0 -14C16 -14 18 8 0 16C-18 8 -16 -14 0 -14Z" fill={i % 2 ? '#f07a86' : '#fbd0c6'} stroke="#a8465a" strokeWidth={2} />; })}
        {/* bingkai */}
        <g><rect width={W} height={70} fill="url(#bo)" /><g transform={`translate(0 ${H - 70})`}><rect width={W} height={70} fill="url(#bo)" /></g><rect width={70} height={H} fill="url(#bv)" /><g transform={`translate(${W - 70} 0)`}><rect width={70} height={H} fill="url(#bv)" /></g>{[[0, 0], [W - 70, 0], [0, H - 70], [W - 70, H - 70]].map(([x, y], i) => <g key={i} transform={`translate(${x + 35} ${y + 35})`}><rect x={-35} y={-35} width={70} height={70} fill="#7f1a34" /><rect x={-20} y={-20} width={40} height={40} fill="#d9b45c" /><rect x={-20} y={-20} width={40} height={40} transform="rotate(45)" fill="#d9b45c" /><circle r={11} fill="#17406b" /></g>)}</g>
        <rect x={74} y={74} width={W - 148} height={H - 148} fill="none" stroke="#7f1a34" strokeWidth={8} /><rect x={86} y={86} width={W - 172} height={H - 172} fill="none" stroke="#fff3e2" strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
