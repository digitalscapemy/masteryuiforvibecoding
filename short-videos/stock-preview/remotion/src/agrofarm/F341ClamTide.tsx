import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Krayon: dataran lumpur waktu surut; ombak nipis menyapu dan undur, kerang memancutkan air bergilir. */
const r = mulberry32(91);
const HAT = Array.from({length: 900}, () => ({x: r() * W, y: r() * H, l: 20 + r() * 70, a: -24 + r() * 14, c: r(), o: r()}));
const CLAM = [{x: 480, y: 900, s: 1.5, ph: 0.05, c: 0}, {x: 930, y: 800, s: 1.05, ph: 0.4, c: 1}, {x: 1340, y: 930, s: 1.75, ph: 0.68, c: 2}, {x: 1690, y: 770, s: 0.95, ph: 0.22, c: 0}, {x: 230, y: 750, s: 0.8, ph: 0.82, c: 2}, {x: 1130, y: 690, s: 0.6, ph: 0.55, c: 0}, {x: 660, y: 680, s: 0.55, ph: 0.12, c: 1}];
const COL = [['#b9a0d6', '#e2d3f0', '#6b5190'], ['#f2a98f', '#ffdccb', '#a8553f'], ['#8fc0bb', '#d5eee6', '#3f7a78']];
/** Garisan krayon: laluan sama dilukis dua kali dengan sengkang kasar. */
const Cr: React.FC<{d: string; c: string; w: number; o?: number; f?: string}> = ({d, c, w, o = 1, f = 'none'}) => <g strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} stroke={c} strokeWidth={w} fill={f} /><path d={d} stroke="#fffaf0" strokeWidth={w * 0.3} fill="none" strokeDasharray="3 9 14 7 5 12" opacity={0.55} transform="translate(-1.5 -1.5)" /><path d={d} stroke={c} strokeWidth={w * 0.5} fill="none" strokeDasharray="24 5 9 4" opacity={0.7} transform="translate(2 3)" /></g>;
export const F341ClamTide: React.FC = () => {
  const t = useT();
  const adv = 0.5 - 0.5 * Math.cos(TAU * t); // ombak masuk hingga t=0.5
  const edge = (x: number, k: number) => 610 + k * 250 * adv - (1 - k) * 20 + 26 * Math.sin(x / 210 + 0.6 * Math.sin(TAU * t)) + 12 * Math.sin(x / 74 + 1.2 + 0.5 * Math.cos(TAU * t));
  const wash = (k: number, o = 0) => Array.from({length: 65}, (_, i) => { const x = -20 + i * 31; return `L${x} ${(edge(x, k) + o).toFixed(1)}`; }).join('');
  const clam = (c: (typeof CLAM)[number], i: number) => {
    const v = ((t * 2 - c.ph) % 1 + 1) % 1, sq = v < 0.42 ? Math.sin((v / 0.42) * Math.PI) : 0, op = 6 + 12 * (v > 0.42 ? Math.sin(((v - 0.42) / 0.58) * Math.PI) : 0), [a, b, d] = COL[c.c], h = 330 * Math.pow(sq, 0.8);
    return (
      <g key={i} transform={`translate(${c.x} ${c.y}) scale(${c.s})`}>
        <ellipse cx={8} cy={26} rx={104} ry={24} fill="#4a3a3f" opacity={0.4} /><ellipse cx={0} cy={18} rx={84} ry={17} fill="#6b5552" />
        {/* pancutan sifon */}
        {h > 6 && <g strokeLinecap="round" fill="none">{[-1, 0, 1].map((q) => <path key={q} d={`M${58 + q * 3} -14C${70 + q * 8} ${-h * 0.6} ${92 + q * 22} ${-h} ${118 + q * 34} ${-h * 0.72 + 30}`} stroke={q ? '#d5eee6' : '#fff'} strokeWidth={q ? 7 : 10} strokeDasharray="26 9" strokeDashoffset={-t * 35 * 24} />)}{Array.from({length: 7}, (_, k) => { const u = (t * 12 + k / 7) % 1; return <circle key={k} cx={92 + (k - 3) * 14 + u * 40} cy={-h * 0.92 + u * h * 0.8} r={6 * Math.sin(Math.PI * u)} fill="#fff" stroke="none" />; })}</g>}
        <path d="M44 -10C46 -26 60 -30 70 -22C76 -14 70 -4 62 0Z" fill="#f0c7a9" stroke={d} strokeWidth={6} />
        {/* kulit belakang + isi */}
        <path d={`M-80 10C-74 ${-60 - op} -20 ${-86 - op} 22 ${-70 - op}C62 ${-56 - op} 84 -26 80 8Z`} fill={d} /><path d={`M-68 6C-40 ${-14 - op * 1.2} 40 ${-16 - op * 1.2} 72 4Z`} fill="#f7d5b8" />
        <Cr d="M-84 14C-78 -44 -34 -78 6 -72C54 -66 86 -26 84 12C40 34 -44 34 -84 14Z" c={d} w={9} f={a} />
        {[0.78, 0.56, 0.34].map((k) => <Cr key={k} d={`M${-84 * k} ${14 * k + 10 * (1 - k)}C${-78 * k} ${-44 * k + 10 * (1 - k)} ${-34 * k} ${-78 * k + 12 * (1 - k)} ${6 * k} ${-72 * k + 12 * (1 - k)}C${54 * k} ${-66 * k + 12 * (1 - k)} ${86 * k} ${-26 * k + 10 * (1 - k)} ${84 * k} ${12 * k + 10 * (1 - k)}`} c={b} w={7} />)}
        <path d="M-84 14C-66 46 62 48 84 12C40 36 -44 36 -84 14Z" fill={b} stroke={d} strokeWidth={9} strokeLinejoin="round" /><path d="M-54 30C-24 40 30 40 58 28" stroke={a} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M-52 -30C-36 -50 -14 -58 4 -56" stroke="#fffaf0" strokeWidth={10} strokeLinecap="round" fill="none" strokeDasharray="22 6" opacity={0.85} />
      </g>
    );
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f3e6d8'}}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9b7dd" /><stop offset="0.7" stopColor="#f6d3c4" /><stop offset="1" stopColor="#fbe8c8" /></linearGradient>
        <linearGradient id="md" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b99a90" /><stop offset="1" stopColor="#8a6b66" /></linearGradient>
      </defs>
      <rect width={W} height={470} fill="url(#sk)" />
      {[[380, 150, 1.2, 0], [1060, 90, 0.8, 0.3], [1560, 210, 1.3, 0.6]].map(([x, y, s, ph], i) => <g key={i} transform={`translate(${x + wave(t, 1, ph) * 40} ${y}) scale(${s})`}><Cr d="M-170 30C-190 0 -140 -24 -110 -14C-100 -54 -40 -60 -20 -30C10 -60 70 -46 74 -12C110 -26 160 -4 150 30Z" c="#fffaf0" w={12} f="#fff5e6" /></g>)}
      <Cr d="M-20 440C240 400 420 420 640 436C900 452 1200 400 1500 424C1700 440 1840 420 1940 430" c="#8f7fae" w={26} o={0.7} />
      <rect y={446} width={W} height={190} fill="#7fb3b8" />
      {[0, 1, 2, 3].map((j) => <g key={j} transform={`translate(${((t * (1 + (j % 2)) + j * 0.3) % 1) * 200 - 200} 0)`}><Cr d={'M0 ' + (476 + j * 32) + Array.from({length: 12}, () => 'q50 -14 100 0t100 0').join('')} c={j % 2 ? '#d5eee6' : '#4f8f9a'} w={8 + j * 2} o={0.65} /></g>)}
      <path d="M-20 600C300 574 700 616 1080 590C1440 566 1700 600 1940 584V1100H-20Z" fill="url(#md)" />
      {/* riak lumpur */}
      {Array.from({length: 15}, (_, i) => { const y = 650 + i * 30, x = (i * 311) % 500 - 100; return <Cr key={i} d={`M${x} ${y}q90 -22 180 0t180 0t180 0t180 0`} c={i % 2 ? '#7a5c58' : '#cbb0a3'} w={7 + i * 0.5} o={0.42} />; })}
      {/* lumpur basah + ombak nipis */}
      <path d={`M-20 560${wash(1, 34)}L1960 560Z`} fill="#6f5f6e" opacity={0.28} />
      <path d={`M-20 560${wash(1)}L1960 560Z`} fill="#9fcac8" opacity={0.62} /><path d={`M-20 560${wash(0.62)}L1960 560Z`} fill="#6fa9b0" opacity={0.5} />
      {CLAM.slice().sort((a, b) => a.y - b.y).map(clam)}
      <Cr d={`M${wash(1).slice(1)}`} c="#ffffff" w={17} /><Cr d={`M${wash(1, -20).slice(1)}`} c="#eaf7f2" w={7} o={0.7} /><Cr d={`M${wash(0.62).slice(1)}`} c="#eaf7f2" w={9} o={0.7} />
      {Array.from({length: 46}, (_, i) => { const x = (i * 197) % 1940, k = 0.5 + 0.5 * wave(t, 3, i * 0.17); return <circle key={i} cx={x} cy={edge(x, 1) - 14 - (i % 5) * 9} r={(5 + (i % 4) * 3) * k} fill="none" stroke="#fff" strokeWidth={3.5} opacity={0.85} />; })}
      {/* tekstur krayon */}
      {HAT.map((h, i) => <path key={i} transform={`translate(${h.x} ${h.y}) rotate(${h.a})`} d={`M0 0h${h.l}`} stroke={h.c > 0.5 ? '#fffaf0' : '#5a4450'} strokeWidth={2.4} strokeLinecap="round" strokeDasharray="5 6 12 5" opacity={0.08 + h.o * 0.13} />)}
    </svg>
  );
};
