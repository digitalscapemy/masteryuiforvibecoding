import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiyo-e: kelambu di atas tilam bawah bulan, nyamuk berlegar di luar dan tersentuh jaring. */
const r = mulberry32(318);
const GR = Array.from({length: 46}, (_, i) => ({y: i * 24 + r() * 6, a: 5 + r() * 9, s: r() * 9}));
const Mz: React.FC<{t: number; s: number; p: number}> = ({t, s, p}) => (<g transform={`scale(${s})`} stroke="#14203f" strokeLinecap="round" fill="none">
  {[-1, 1].map((d) => <g key={d} transform={`rotate(${d * (24 + 26 * wave(t, 40, p))} 0 -10)`}><path d={`M0 -14C${d * 26} -58 ${d * 74} -84 ${d * 96} -70C${d * 90} -42 ${d * 40} -18 0 -10Z`} fill="#dfe8ea" fillOpacity={0.72} strokeWidth={3} /><path d={`M0 -13L${d * 80} -62`} strokeWidth={2} /></g>)}
  {[-1, 1].map((d) => [0, 1, 2].map((k) => <path key={`${d}${k}`} d={`M0 ${-2 + k * 5}L${d * (34 + k * 8)} ${-26 + k * 20 + 3 * wave(t, 6, p + k * 0.2)}L${d * (50 + k * 12)} ${26 + k * 16}`} strokeWidth={4} />))}
  <path d="M0 6C-13 22 -12 60 0 78C12 60 13 22 0 6Z" fill="#14203f" /><path d="M-9 26H9M-10 40H10M-8 54H8" stroke="#f1e6cd" strokeWidth={4} /><circle cy={-4} r={14} fill="#14203f" /><circle cy={-24} r={9} fill="#b8402e" stroke="none" /><path d="M0 -32V-66" strokeWidth={3.5} /><path d="M-4 -31Q-14 -46 -24 -48M4 -31Q14 -46 24 -48" strokeWidth={2.5} />
</g>);

export const D318NetMosquito: React.FC = () => {
  const t = useT(), sw = (k: number) => 16 * wave(t, 2, k * 0.11);
  const X0 = 210, X1 = 1130, TOP = 210, BOT = 880;
  const fold = Array.from({length: 24}, (_, i) => { const u = i / 23, xt = 320 + u * 700, xb = X0 + u * (X1 - X0) + sw(i) * 1.1; return {u, xt, xb, d: `M${xt} ${TOP}C${xt + sw(i) * 0.4} ${TOP + 240} ${xb - sw(i + 2)} ${BOT - 240} ${xb} ${BOT}`}; });
  const edge = `M320 ${TOP}H1020C${1020 + sw(23) * 0.4} ${TOP + 240} ${fold[23].xb - sw(25)} ${BOT - 240} ${fold[23].xb} ${BOT}${fold.slice().reverse().map((f, i) => `Q${f.xb + 20} ${BOT + (i % 2 ? 20 : -6)} ${f.xb} ${BOT}`).join('')}C${fold[0].xb - sw(2)} ${BOT - 240} ${320 + sw(0) * 0.4} ${TOP + 240} 320 ${TOP}Z`;
  const fly = [{cx: 1450, cy: 420, a: 170, b: 110, k: 2, s: 1.35, p: 0}, {cx: 1640, cy: 720, a: 120, b: 80, k: 3, s: 0.8, p: 0.3}, {cx: 1330, cy: 760, a: 70, b: 60, k: 2, s: 0.65, p: 0.6}];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#152a57" /><stop offset="0.5" stopColor="#2c5689" /><stop offset="1" stopColor="#7fa6b5" /></linearGradient>
        <pattern id="mesh" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M0 0H15M0 0V15" stroke="#eaf3e6" strokeWidth="1.6" opacity="0.6" /></pattern>
        <radialGradient id="lm"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
        <clipPath id="win"><rect x={1230} y={120} width={620} height={700} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="#25406d" />{GR.map((g, i) => <path key={i} d={`M0 ${g.y}Q480 ${g.y + g.a * Math.sin(g.s)} 960 ${g.y}T${W} ${g.y}`} stroke="#16294f" strokeWidth={2.5} fill="none" opacity={0.4} />)}
      {/* tingkap terbuka: bulan, bukit, tasik */}
      <g clipPath="url(#win)"><rect x={1230} y={120} width={620} height={700} fill="url(#a)" /><circle cx={1690} cy={260} r={84} fill="#f5e7bd" /><path d="M1230 560L1400 430L1520 520L1650 400L1860 580V840H1230Z" fill="#1d3f6e" /><path d="M1650 400l-52 48l30 -6l18 24l22 -26l32 12Z" fill="#e9efe2" /><path d="M1230 620H1860V840H1230Z" fill="#5b8ba6" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M1230 ${640 + i * 20}${'q30 -9 60 0t60 0'.repeat(7)}`} transform={`translate(${((t * (1 + (i % 2)) * 120) % 120) - 120} 0)`} stroke="#dce9e2" strokeWidth={3} fill="none" opacity={0.6} />)}
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${1240 + i * 48} 840Q${1250 + i * 48 + 14 * wave(t, 1, i * 0.1)} 740 ${1230 + i * 50 + 24 * wave(t, 1, i * 0.1)} ${690 - (i % 3) * 30}`} stroke="#0f2444" strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>
      <rect x={1218} y={108} width={644} height={724} fill="none" stroke="#6a3b28" strokeWidth={26} /><path d="M1540 108V832" stroke="#6a3b28" strokeWidth={12} opacity={0} />
      <path d={`M0 890H${W}V${H}H0Z`} fill="#c79a5c" />{[930, 985, 1045].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#8f6534" strokeWidth={4} />)}{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 230 + 90} ${890 + (i % 3) * 55}v52`} stroke="#8f6534" strokeWidth={4} />)}
      {/* tilam + pelita di dalam */}
      <circle cx={870} cy={700} r={420} fill="url(#lm)" opacity={0.8 + 0.12 * wave(t, 5) + 0.06 * wave(t, 13)} />
      <g><path d="M300 880V800Q300 776 330 776H1010Q1040 776 1040 800V880Z" fill="#b8402e" /><path d="M300 812H1040" stroke="#f1e6cd" strokeWidth={7} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${330 + i * 65} 850a26 26 0 0 1 52 0a17 17 0 0 1 -34 0`} stroke="#f1e6cd" strokeWidth={4} fill="none" />)}<rect x={322} y={716} width={190} height={70} rx={34} fill="#f1e6cd" stroke="#14203f" strokeWidth={4} /><path d="M350 734q60 -14 130 2" stroke="#7fa6b5" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
      <g transform="translate(930 776)"><path d="M-34 0H34L26 -14H-26Z" fill="#14203f" /><rect x={-24} y={-86} width={48} height={72} fill="#ffe2a0" stroke="#14203f" strokeWidth={5} /><path d="M0 -86V-14M-24 -50H24" stroke="#14203f" strokeWidth={3} /><path d={`M0 -26q-13 -16 0 ${-30 - 5 * wave(t, 7)}q13 ${14 + 5 * wave(t, 7)} 0 30Z`} fill="#ee7a3a" /></g>
      {/* kelambu */}
      <path d={edge} fill="#a9cfc4" fillOpacity={0.2} /><path d={edge} fill="url(#mesh)" />
      {fold.map((f, i) => <path key={i} d={f.d} stroke={i % 3 ? '#dcebdc' : '#4f8c8a'} strokeWidth={i % 3 ? 3 : 6} fill="none" opacity={i % 3 ? 0.5 : 0.65} />)}
      <path d={edge} fill="none" stroke="#14203f" strokeWidth={5} /><rect x={306} y={196} width={728} height={26} rx={8} fill="#b8402e" stroke="#14203f" strokeWidth={4} />{[320, 1020].map((x) => <path key={x} d={`M${x} 200L${x === 320 ? 250 : 1090} 0`} stroke="#14203f" strokeWidth={5} />)}
      {fly.map((f, i) => { const a = TAU * (t * f.k + f.p), x = f.cx + Math.cos(a) * f.a, y = f.cy + Math.sin(a * 2) * f.b * 0.6 + 10 * wave(t, 9, f.p); return <g key={i}><path d={Array.from({length: 22}, (_, k) => { const b = a - k * 0.05; return `${k ? 'L' : 'M'}${(f.cx + Math.cos(b) * f.a).toFixed(1)} ${(f.cy + Math.sin(b * 2) * f.b * 0.6 + 40).toFixed(1)}`; }).join('')} stroke="#f1e6cd" strokeWidth={4} strokeDasharray="3 13" strokeLinecap="round" fill="none" opacity={0.8} /><g transform={`translate(${x} ${y}) rotate(${-24 * Math.sin(a)})`}><Mz t={t} s={f.s} p={f.p} /></g></g>; })}
    </svg>
  );
};
