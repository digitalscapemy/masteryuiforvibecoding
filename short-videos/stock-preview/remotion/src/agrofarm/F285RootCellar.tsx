import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buku cerita: keratan bukit menunjukkan stor bawah tanah berpelita dengan rak balang, kentang, lobak dan keju; langit senja dan cerobong udara berpusing. */
const rnd = mulberry32(285);
const BR = Array.from({length: 300}, () => ({x: rnd() * W, y: 480 + rnd() * 600, l: 40 + rnd() * 150, a: rnd() * 16 - 8, w: 6 + rnd() * 16, c: Math.floor(rnd() * 5)}));
const ST = Array.from({length: 38}, () => ({x: rnd() * W, y: 700 + rnd() * 360, r: 12 + rnd() * 30, s: rnd() * 99, c: Math.floor(rnd() * 3)}));
const GRS = Array.from({length: 210}, () => ({q: rnd(), h: 22 + rnd() * 44, p: rnd(), c: Math.floor(rnd() * 4), b: rnd()}));
const hill = (x: number) => 560 - 200 * Math.exp(-(((x - 1180) / 520) ** 2)) - 40 * Math.sin(x / 300);
const HILL = Array.from({length: 65}, (_, i) => `${i ? 'L' : 'M'}${i * 30} ${hill(i * 30).toFixed(1)}`).join('');
const stone = (r: number, s: number) => { const q = mulberry32(Math.round(s * 100)); return Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU, z = r * (0.78 + q() * 0.4); return `${i ? 'L' : 'M'}${(Math.cos(a) * z).toFixed(1)} ${(Math.sin(a) * z * 0.74).toFixed(1)}`; }).join('') + 'Z'; };
const JAR = ['#d9452f', '#f0a52c', '#7ba03c', '#a83a6a', '#f2d04c', '#c96a2a'];

export const F285RootCellar: React.FC = () => {
  const t = useT();
  const sw = wave(t, 2) * 9, fl = 0.9 + 0.06 * wave(t, 9) + 0.04 * wave(t, 14, 0.3), lx = 1190 + Math.sin((sw * Math.PI) / 180) * 130;
  const shelf = (y: number) => <g><rect x={910} y={y} width={560} height={16} fill="#8a5a30" /><rect x={910} y={y} width={560} height={5} fill="#d79a58" /><path d={`M940 ${y + 16}v20M1440 ${y + 16}v20`} stroke="#5a371c" strokeWidth={10} /></g>;
  const dx = (lx - 1190) * 0.22;
  return (
    <AbsoluteFill style={{background: '#f2c98a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="k285" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f9ba0" /><stop offset=".55" stopColor="#c9cf9c" /><stop offset="1" stopColor="#f7cf8c" /></linearGradient>
          <linearGradient id="e285" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a5230" /><stop offset=".45" stopColor="#5e3b22" /><stop offset="1" stopColor="#362013" /></linearGradient>
          <radialGradient id="r285" gradientUnits="userSpaceOnUse" cx={lx} cy="640" r="430"><stop offset="0" stopColor="#ffdf95" /><stop offset=".45" stopColor="#d99a4c" /><stop offset="1" stopColor="#6e4122" /></radialGradient>
          <radialGradient id="g285"><stop offset="0" stopColor="#fff3c0" stopOpacity=".95" /><stop offset=".3" stopColor="#ffd069" stopOpacity=".45" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient>
          <clipPath id="c285"><path d="M880 940V640C880 520 1000 470 1190 470C1380 470 1500 520 1500 640V940Z" /></clipPath><clipPath id="h285"><path d={`${HILL}L1920 1080H0Z`} /></clipPath>
        </defs>
        <rect width={W} height={760} fill="url(#k285)" />
        {/* awan berus */}
        {[[0.05, 150, 1.1], [0.5, 90, 0.8], [0.8, 230, 0.9]].map(([x0, y, s], i) => { const X = ((x0 + t) % 1) * (W + 700) - 350; return <g key={i} transform={`translate(${X} ${y}) scale(${s})`} opacity={0.85}>{[[-120, 14, 90, 22], [-40, -12, 110, 34], [60, 0, 100, 28], [140, 18, 70, 18]].map(([x, yy, rx, ry], k) => <ellipse key={k} cx={x} cy={yy} rx={rx} ry={ry} fill={k % 2 ? '#fff0cf' : '#ffe3b5'} />)}</g>; })}
        <path d="M0 520C200 430 420 440 640 500S1100 470 1400 440S1750 450 1920 420V760H0Z" fill="#9fb47c" /><path d="M0 560C260 490 500 520 760 540S1500 500 1920 480V760H0Z" fill="#86a266" />
        {/* tanah */}
        <path d={`${HILL}L1920 1080H0Z`} fill="url(#e285)" />
        <g clipPath="url(#h285)">{BR.map((b, i) => <path key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`} d={`M0 0q${b.l / 2} ${-b.w * 0.4} ${b.l} 0`} stroke={['#8a5f38', '#6b4427', '#4d2f1b', '#9a6d42', '#573620'][b.c]} strokeWidth={b.w} strokeLinecap="round" fill="none" opacity={0.42} />)}
          <path d={HILL} stroke="#3f6b34" strokeWidth={74} fill="none" /><path d={HILL} stroke="#5c8c3e" strokeWidth={44} fill="none" />
          {ST.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y})`}><path d={stone(s.r, s.s)} fill={['#a89a86', '#8a7c6a', '#bfae94'][s.c]} /><path d={stone(s.r * 0.6, s.s + 5)} transform={`translate(${-s.r * 0.15} ${-s.r * 0.15})`} fill="#fff" opacity={0.16} /></g>)}
          {/* akar */}
          {[[420, 520], [560, 540], [700, 470], [1640, 520], [1760, 540]].map(([x, y], i) => <g key={i} stroke="#d9b98a" fill="none" strokeLinecap="round" opacity={0.75}><path d={`M${x} ${y - 20}C${x - 10} ${y + 60} ${x + 24} ${y + 110} ${x + wave(t, 1, i * 0.2) * 5} ${y + 190}`} strokeWidth={8} /><path d={`M${x} ${y + 40}C${x - 30} ${y + 70} ${x - 50} ${y + 90} ${x - 62 + wave(t, 1, i * 0.3) * 4} ${y + 140}M${x + 8} ${y + 80}C${x + 40} ${y + 100} ${x + 54} ${y + 120} ${x + 66 + wave(t, 1, i * 0.4) * 4} ${y + 160}`} strokeWidth={5} /></g>)}</g>
        {/* lubang udara */}
        <path d="M1166 480V320H1214V480Z" fill="#8a7c6a" /><path d="M1172 480V320H1184V480Z" fill="#c9b99c" /><g transform="translate(1190 296)"><path d="M-8 30V6H8V30Z" fill="#5a4a3a" />{Array.from({length: 7}, (_, i) => { const x = Math.sin(TAU * (t * 2 + i / 7)), z = Math.cos(TAU * (t * 2 + i / 7)); return z > -0.2 && <path key={i} d={`M${x * 6} -26Q${x * 46} -10 ${x * 30} 12H${x * 18}Q${x * 30} -8 ${x * 2} -26Z`} fill={z > 0.4 ? '#e6eadf' : '#9aa79b'} stroke="#4d554b" strokeWidth={3} />; })}<circle cy={-26} r={6} fill="#4d554b" /></g>
        {/* bilik */}
        <path d="M852 960V640C852 496 990 442 1190 442C1390 442 1528 496 1528 640V960Z" fill="#8a7c6a" />{Array.from({length: 23}, (_, i) => { const a = Math.PI + (i / 22) * Math.PI, x = 1190 + Math.cos(a) * 324, y = 640 + Math.sin(a) * 184; return <path key={i} d={`M${x} ${y}L${1190 + Math.cos(a) * 300} ${640 + Math.sin(a) * 164}`} stroke="#5f5344" strokeWidth={5} />; })}{Array.from({length: 7}, (_, i) => <path key={`q${i}`} d={`M852 ${680 + i * 42}h28M1500 ${680 + i * 42}h28`} stroke="#5f5344" strokeWidth={5} />)}
        <g clipPath="url(#c285)">
          <rect x={870} y={460} width={640} height={490} fill="url(#r285)" />
          {Array.from({length: 11}, (_, i) => <path key={i} d={`M${920 + i * 56} 470V900`} stroke="#5a371c" strokeWidth={3} opacity={0.35} />)}
          {/* bayang rak bergerak dengan pelita */}
          <g transform={`translate(${-dx} 8)`} opacity={0.25} fill="#3a1d0b"><rect x={916} y={604} width={560} height={14} /><rect x={916} y={722} width={560} height={14} />{Array.from({length: 11}, (_, i) => <rect key={i} x={934 + i * 48} y={650} width={34} height={56} rx={6} />)}</g>
          {shelf(600)}{shelf(716)}
          {Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${926 + i * 49} 716)`}><rect y={-60} width={36} height={60} rx={7} fill={JAR[i % 6]} /><rect x={4} y={-54} width={8} height={44} rx={4} fill="#fff" opacity={0.45} /><rect x={-1} y={-72} width={38} height={14} rx={4} fill={i % 2 ? '#e9e2cf' : '#c9a24a'} />{[0, 1, 2].map((k) => <circle key={k} cx={12 + k * 8} cy={-18 - (k % 2) * 14} r={6} fill="#000" opacity={0.14} />)}</g>)}
          {[930, 1050, 1290, 1400].map((x, i) => <g key={x} transform={`translate(${x} 600)`}>{i % 2 ? <><path d="M0 0V-30C0 -44 84 -44 84 -30V0Z" fill="#f2c14c" /><ellipse cx={42} cy={-34} rx={42} ry={11} fill="#ffe08a" /><path d="M0 -18H84" stroke="#c98a22" strokeWidth={4} /></> : <>{[0, 1, 2].map((k) => <path key={k} transform={`translate(${14 + k * 27} 0)`} d="M0 0C-20 0 -20 -30 -6 -38C-4 -46 4 -46 6 -38C20 -30 20 0 0 0Z" fill={k % 2 ? '#e8d3a8' : '#a8466a'} />)}</>}</g>)}
          {/* lantai: peti + guni */}
          <rect x={870} y={906} width={640} height={50} fill="#5a371c" /><rect x={870} y={906} width={640} height={7} fill="#b9834a" />
          <g transform="translate(910 906)">{Array.from({length: 9}, (_, i) => <ellipse key={i} cx={22 + (i % 5) * 36 + (i > 4 ? 18 : 0)} cy={-72 - (i > 4 ? 22 : 0)} rx={23} ry={17} fill={i % 2 ? '#c99a5c' : '#b58448'} transform={`rotate(${i * 23} ${22 + (i % 5) * 36} -72)`} />)}<rect y={-72} width={190} height={72} fill="#a8713c" /><path d="M0 -48H190M0 -24H190" stroke="#6b4220" strokeWidth={6} /><path d="M10 -72V0M180 -72V0" stroke="#d9a262" strokeWidth={12} /></g>
          <g transform="translate(1130 906)"><path d="M10 0C-14 -40 0 -92 22 -108H96C120 -92 132 -40 110 0Z" fill="#cbb084" /><path d="M22 -108C40 -120 80 -120 96 -108" stroke="#e9d5ad" strokeWidth={13} fill="none" strokeLinecap="round" />{[[34, -118], [58, -126], [82, -118]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill={i % 2 ? '#b8402f' : '#d2583c'} />)}<path d={Array.from({length: 6}, (_, i) => `M4 ${-84 + i * 14}H116`).join('')} stroke="#a88a5c" strokeWidth={2.5} opacity={0.6} /></g>
          <g transform="translate(1290 906)"><rect y={-60} width={180} height={60} fill="#a8713c" />{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${18 + i * 24} -58) rotate(${(i - 3) * 6})`}><path d="M-11 0L-9 -26C-6 -36 6 -36 9 -26L11 0Z" fill={i % 2 ? '#f0812c' : '#e06a1e'} /><path d="M0 -32C-12 -50 -16 -60 -14 -72M0 -32C0 -52 2 -64 0 -80M0 -32C10 -48 16 -58 15 -70" stroke="#5f9440" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}<rect y={-58} width={180} height={58} fill="#a8713c" /><path d="M0 -30H180" stroke="#6b4220" strokeWidth={6} /><path d="M10 -58V0M170 -58V0" stroke="#d9a262" strokeWidth={12} /></g>
          {/* bawang tergantung */}
          {[960, 1040, 1350, 1430].map((x, i) => <g key={x} transform={`translate(${x} 470) rotate(${wave(t, 2, i * 0.2 + 0.1) * 4})`}><path d="M0 0V60" stroke="#caa566" strokeWidth={5} />{[26, 46, 66].map((y, k) => <g key={k}><circle cx={-9} cy={y + 14} r={12} fill={i % 2 ? '#f5ead2' : '#c9762c'} /><circle cx={10} cy={y + 20} r={12} fill={i % 2 ? '#e6d6b6' : '#b0601f'} /></g>)}</g>)}
          {/* pelita */}
          <circle cx={lx} cy={628} r={330 * fl} fill="url(#g285)" opacity={0.6} />
          <g transform={`translate(1190 470) rotate(${-sw})`}><path d="M0 0V104" stroke="#3a2a1c" strokeWidth={5} /><path d="M-20 122C-20 98 20 98 20 122" stroke="#3a2a1c" strokeWidth={5} fill="none" /><path d="M-24 122H24L17 134H-17Z" fill="#4d3a28" /><path d="M-17 134C-30 156 -26 182 -17 192H17C26 182 30 156 17 134Z" fill="#fff0b5" opacity={0.92} /><path d={`M0 190C-13 180 -8 164 0 ${146 - 5 * fl}C8 164 13 180 0 190Z`} fill="#ff8a2c" /><path d="M-24 192H24V208H-24Z" fill="#4d3a28" /></g>
        </g>
        {/* pintu bukit di kanan + denai */}
        <g transform="translate(1690 470)"><path d="M-96 96V-10C-96 -84 96 -84 96 -10V96Z" fill="#8a7c6a" /><path d="M-70 96V-4C-70 -58 70 -58 70 -4V96Z" fill="#a4472f" />{[-42, -14, 14, 42].map((x) => <path key={x} d={`M${x} -40V96`} stroke="#6b2a1c" strokeWidth={4} />)}<path d="M-70 14H-10M-70 66H-10" stroke="#2b2320" strokeWidth={9} strokeLinecap="round" /><circle cx={48} cy={34} r={8} fill="#f0c04c" />{[-84, -60, -30, 0, 30, 60, 84].map((x, i) => <circle key={x} cx={x} cy={-8 - Math.sqrt(Math.max(0, 1 - (x / 96) ** 2)) * 56} r={12} fill={i % 2 ? '#a89a86' : '#bfae94'} />)}</g>
        {/* rumput atas */}
        {GRS.map((g, i) => { const x = g.q * W, y = hill(x) + 10, s = wave(t, 2, -x / 1400 + g.p * 0.1) * 9; return (x < 1590 || x > 1790) && Math.abs(x - 1190) > 30 && <path key={i} d={`M${x - 5} ${y}Q${x - 2} ${y - g.h * 0.6} ${x + s + g.b * 10 - 5} ${y - g.h}Q${x + 5} ${y - g.h * 0.5} ${x + 6} ${y}Z`} fill={['#6fa045', '#4f7f38', '#8fb856', '#a8c765'][g.c]} />; })}
        {Array.from({length: 13}, (_, i) => { const x = 90 + i * 118, y = hill(x), s = wave(t, 2, -x / 1400) * 9; return Math.abs(x - 1190) > 40 && x < 1580 && <g key={i}><path d={`M${x} ${y + 6}Q${x} ${y - 30} ${x + s} ${y - 56}`} stroke="#4f7f38" strokeWidth={4} fill="none" /><circle cx={x + s} cy={y - 58} r={9} fill={['#fff0cf', '#f0a52c', '#e2604a'][i % 3]} /><circle cx={x + s} cy={y - 58} r={4} fill="#a8571f" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
