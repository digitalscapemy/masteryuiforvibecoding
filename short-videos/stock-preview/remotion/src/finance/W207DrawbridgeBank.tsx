import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Bank bak istana papercut: jambatan angkat ditarik naik menutup pintu, parit mengalir, awan bergerak. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const Sh: React.FC<{d: string; f: string; o?: number; dx?: number; dy?: number}> = ({d, f, o = 0.22, dx = 8, dy = 12}) => <><path d={d} transform={`translate(${dx} ${dy})`} fill="#27405e" opacity={o} /><path d={d} fill={f} /></>;
const waveP = (y: number, a: number, off: number) => { let s = `M-240 1100V${y}`; for (let i = 0; i < 12; i++) s += `q60 ${-a} 120 0t120 0`; return <Sh d={s + 'V1100Z'} f={['#5fa8c8', '#3f8bb4', '#2b6f9b', '#1d5680'][off]} dx={0} dy={-10} o={0.18} />; };
const cloud = 'M0 60c-60 0-66-60-14-66c4-54 78-64 100-22c30-36 100-14 92 32c46 2 44 56 0 56Z';

export const W207DrawbridgeBank: React.FC = () => {
  const t = useT();
  const a = ss(0.08, 0.34, t) - ss(0.6, 0.86, t), th = a * 86 * Math.PI / 180, LEN = 330, BX = 1290, BY = 846;
  const tipY = BY + 26 - Math.sin(th) * LEN, wd = 104 + Math.cos(th) * 66, tw = Math.cos(th) * 172;
  return (
    <AbsoluteFill style={{background: '#cfe6ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#a9d3e6', '#e6f1ee')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <circle cx={420} cy={250} r={200} fill="#fff" opacity={0.28} /><circle cx={420} cy={250} r={130} fill="#fff6dc" opacity={0.8} />
        {[[0.1, 150, 1.3], [0.55, 300, 0.9], [0.8, 90, 0.8]].map(([p, y, s], i) => <g key={i} transform={`translate(${-300 + fr(p + t) * 2500} ${y}) scale(${s})`}><Sh d={cloud} f="#fff" o={0.12} /></g>)}
        <Sh d="M0 640Q260 480 560 620T1100 560T1920 520V1100H0Z" f="#b6d3c0" /><Sh d="M0 760Q340 600 760 730T1500 640T1920 690V1100H0Z" f="#8dbda3" /><Sh d="M760 900Q900 720 1290 730T1920 800V1100H760Z" f="#5f9c82" />
        <Sh d="M930 420H1650V850H930Z" f="#f2d9c0" />
        <Sh d="M870 330h42v34h34v-34h42v34h34v-34h42V850H870Z" f="#e3b79a" /><Sh d="M1516 330h42v34h34v-34h42v34h34v-34h42V850H1516Z" f="#e3b79a" />
        <Sh d="M1064 470L1290 300L1516 470Z" f="#c8553d" /><Sh d="M1110 452L1290 320L1470 452Z" f="#e27a5c" o={0.15} /><Sh d="M1290 352a38 38 0 1 0 .1 0Z" f="#ffd98a" /><Sh d="M1054 470H1526V510H1054Z" f="#fbead6" />
        {[1086, 1162, 1382, 1458].map((x) => <Sh key={x} d={`M${x} 512h36v330h-36Z`} f="#fff6ea" />)}
        <path d="M1200 846V650a90 90 0 0 1 180 0V846Z" fill="#3a2f45" /><path d="M1214 846V652a76 76 0 0 1 152 0V846Z" fill="#241d30" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${1232 + i * 38} 590V${660 + 170 * a}`} stroke="#8a7f97" strokeWidth={9} />)}
        {[[940, 0.2], [1610, 0.7]].map(([x, p]) => <g key={x}><path d={`M${x + 28} 336V210`} stroke="#7a5a48" strokeWidth={8} /><path d={`M${x + 32} 214q40 ${-16 + wave(t, 3, p) * 14} 70 0t62 ${wave(t, 3, p + 0.2) * 12}v54q-34 ${14 + wave(t, 3, p) * 10} -62 2t-70 0Z`} fill="#c8553d" />{[420, 560].map((y) => <Sh key={y} d={`M${x} ${y}h54v${74}h-54Z`} f="#5b4a63" o={0.1} dy={4} />)}</g>)}
        {waveP(890 + wave(t, 1) * 5, 14, 0)}
        <g transform={`translate(${fr(t) * 240} 0)`}>{waveP(930, 18, 1)}</g>
        <g>
          <path d={`M${BX - 108} 640L${BX - wd} ${tipY}M${BX + 108} 640L${BX + wd} ${tipY}`} stroke="#5a4a40" strokeWidth={8} strokeDasharray="16 7" />
          <path d={`M${BX - 104} ${BY}H${BX + 104}L${BX + wd + 6} ${tipY + 14}H${BX - wd - 6}Z`} fill="#27405e" opacity={0.25} />
          <path d={`M${BX - 100} ${BY}H${BX + 100}L${BX + wd} ${tipY}H${BX - wd}Z`} fill={mix('#b9835a', '#9b6844', a)} />
          {seq(8).map((i) => { const u = (i + 1) / 9, y = BY + (tipY - BY) * u, w2 = 100 + (wd - 100) * u; return <path key={i} d={`M${BX - w2} ${y}H${BX + w2}`} stroke="#7a4f33" strokeWidth={5} />; })}
          <path d={`M${BX - wd} ${tipY}H${BX + wd}v16H${BX - wd}Z`} fill="#7a4f33" /><circle cx={BX - wd + 14} cy={tipY + 8} r={8} fill="#ffd98a" /><circle cx={BX + wd - 14} cy={tipY + 8} r={8} fill="#ffd98a" />
        </g>
        <g transform={`translate(${-fr(t) * 240} 0)`}>{waveP(1002, 16, 2)}</g><g transform={`translate(${fr(t) * 240} 0)`}>{waveP(1048, 14, 3)}</g>
        <g transform={`translate(${560 + wave(t, 1) * 26} ${1000 + wave(t, 2) * 7}) rotate(${wave(t, 2, 0.2) * 5})`}><Sh d="M-90 -14L90 -14L58 34H-58Z" f="#fff" /><Sh d="M-6 -20L-6 -120L64 -20Z" f="#ffd98a" /><Sh d="M-16 -20V-92L-62 -20Z" f="#f3b45e" /></g>
      </svg>
    </AbsoluteFill>
  );
};
