import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mesin jalan kuda dari udara, maket kertas: enam kuda berjalan bulat antara palang berputar, satu pusingan penuh setiap loop. */
const CX = 700, CY = 540, R = 335;
const r = mulberry32(87);
const HS = [['#8a4a2a', '#4a2416'], ['#d9a866', '#f7ecd6'], ['#3f3a42', '#1f1c22'], ['#b5653a', '#2f1a14'], ['#e9e2d6', '#a9a093'], ['#6b3a26', '#2a1510']];
const sp = (p: number[][]) => {
  const n = p.length, g = (i: number) => p[(i + n) % n];
  let d = `M${p[0]}`;
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + 'Z';
};
const SAND = Array.from({length: 700}, () => { const a = r() * TAU, q = 190 + r() * 290; return {x: Math.cos(a) * q, y: Math.sin(a) * q, s: 1 + r() * 3, c: r() > 0.5 ? '#c79a62' : '#f5dcae'}; });
const HOOF = Array.from({length: 150}, () => { const a = r() * TAU, q = R - 44 + r() * 88; return {x: Math.cos(a) * q, y: Math.sin(a) * q, a: (a * 360) / TAU + 90 + r() * 30 - 15}; });
const TREE = Array.from({length: 22}, () => ({x: 1180 + r() * 760, y: r() * H, s: 0.6 + r() * 0.8, c: ['#5d8f86', '#7fae9c', '#47776f'][Math.floor(r() * 3)], ph: r()})).filter((q) => (q.y < 230 || q.y > 850) || q.x > 1760).concat([[70, 90], [170, 200], [60, 980], [190, 890]].map(([x, y], i) => ({x, y, s: 0.9, c: ['#5d8f86', '#7fae9c'][i % 2], ph: i * 0.2})));

/** Kuda pandang atas, hidung ke +x. */
const Horse: React.FC<{i: number; t: number}> = ({i, t}) => {
  const [c, m] = HS[i], f = t * 14 + i * 0.29, b = Math.sin(TAU * f) * 3, nd = Math.sin(TAU * f * 2) * 4;
  const leg = (x: number, s: number, ph: number) => { const q = Math.sin(TAU * (f + ph)) * 19; return <path d={`M${x} ${s * 19}L${x + q} ${s * 23}`} stroke={m} strokeWidth={13} strokeLinecap="round" />; };
  const body = sp([[-92, 0], [-84, -25], [-48, -33], [-8, -27], [32, -28], [58, -16], [70, 0], [58, 16], [32, 28], [-8, 27], [-48, 33], [-84, 25]]);
  return (
    <g>
      <g transform="translate(12 15)" fill="#5f4020" opacity={0.3}><path d={body} /><path d={sp([[50, -14], [100, -14 + b], [146 + nd, -10 + b], [160 + nd, b], [146 + nd, 10 + b], [100, 14 + b], [50, 14]])} /></g>
      {leg(-62, -1, 0)}{leg(-62, 1, 0.5)}{leg(44, -1, 0.75)}{leg(44, 1, 0.25)}
      <path d={`M-88 0C-108 ${b * 1.5} -122 ${-b * 2} -146 ${b * 4}C-124 ${10 - b} -108 9 -88 6Z`} fill={m} stroke={m} strokeWidth={7} strokeLinejoin="round" />
      <path d={body} fill={c} /><path d={sp([[-84, -8], [-40, -17], [10, -13], [52, -6], [10, -4], [-40, -5]])} fill="#fff" opacity={0.22} />
      <path d={sp([[46, -17], [86, -14 + b * 0.6], [112 + nd * 0.6, -11 + b], [112 + nd * 0.6, 11 + b], [86, 14 + b * 0.6], [46, 17]])} fill={c} />
      <path d={sp([[104 + nd, -14 + b], [132 + nd, -12 + b], [158 + nd, -8 + b], [164 + nd, b], [158 + nd, 8 + b], [132 + nd, 12 + b], [104 + nd, 14 + b]])} fill={c} /><path d={`M${112 + nd} ${b}L${152 + nd} ${b}`} stroke="#fff" strokeWidth={6} opacity={0.75} strokeLinecap="round" />
      {[-1, 1].map((s) => <path key={s} d={`M${106 + nd} ${s * 11 + b}L${98 + nd} ${s * 25 + b}L${117 + nd} ${s * 13 + b}Z`} fill={c} stroke={m} strokeWidth={2} />)}
      <path d={`M40 0C64 ${-5 + b * 0.3} 86 ${-3 + b * 0.6} ${112 + nd} ${b}C86 ${7 + b * 0.6} 62 7 40 0Z`} fill={m} stroke={m} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-34 -30C-10 -34 20 -31 28 -27V27C20 31 -10 34 -34 30Z" fill={['#c8453a', '#2f6f8f', '#e2a33a', '#3f8f6f', '#8a4a8a', '#d9d2c4'][i]} opacity={0.94} /><path d="M-26 -29V29M20 -27V27" stroke="#fff" strokeWidth={3} opacity={0.6} strokeDasharray="7 5" />
    </g>
  );
};

export const F087HorseWalker: React.FC = () => {
  const t = useT(), rot = t * 360;
  return (
    <AbsoluteFill style={{background: '#a9cdb9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c3e0cd" /><stop offset="1" stopColor="#8dbba6" /></linearGradient>
          <radialGradient id="sd"><stop offset="0.35" stopColor="#edcf9d" /><stop offset="0.7" stopColor="#dfb97f" /><stop offset="1" stopColor="#c99f63" /></radialGradient>
          <radialGradient id="hb" cx="0.36" cy="0.32" r="0.8"><stop offset="0" stopColor="#8fd0e6" /><stop offset="0.6" stopColor="#3f88a8" /><stop offset="1" stopColor="#23566f" /></radialGradient>
          <filter id="p" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={2} seed={12} /><feColorMatrix values="0 0 0 0 0.25 0 0 0 0 0.2 0 0 0 0 0.12 0 0 0 0.6 -0.24" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 11}, (_, i) => <path key={i} d={`M${1130 + i * 90} -20C${1100 + i * 90 + wave(t, 1, i * 0.1) * 12} 360 ${1190 + i * 90} 700 ${1130 + i * 90} 1100`} stroke="#fff" strokeWidth={38} opacity={0.09} fill="none" />)}
        {/* laluan ke gelanggang */}
        <path d="M1080 600C1300 640 1460 760 1960 740V850C1460 870 1260 760 1060 690Z" fill="#4f7f6d" opacity={0.25} transform="translate(9 13)" /><path d="M1080 600C1300 640 1460 760 1960 740V850C1460 870 1260 760 1060 690Z" fill="#f2deb7" />
        {TREE.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s * (1 + wave(t, 1, q.ph) * 0.025)}) rotate(${wave(t, 1, q.ph) * 5})`}><circle cx={17} cy={22} r={66} fill="#2f5d4d" opacity={0.25} />{[66, 48, 29].map((s, k) => <path key={s} d={sp(Array.from({length: 14}, (_, a) => { const b = (a / 14) * TAU, z = s * (a % 2 ? 1 : 0.84); return [Math.cos(b + k) * z - k * 4, Math.sin(b + k) * z - k * 5]; }))} fill={q.c} stroke="#fff" strokeOpacity={0.35} strokeWidth={2.5} opacity={1 - k * 0.12} style={{filter: `brightness(${1 + k * 0.12})`}} />)}</g>)}
        <g transform={`translate(${CX} ${CY})`}>
          <circle cx={16} cy={22} r={500} fill="#2f5d4d" opacity={0.28} /><circle r={496} fill="#fffaf0" /><circle r={478} fill="url(#sd)" />
          {SAND.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c} opacity={0.6} />)}
          <circle r={R} fill="none" stroke="#c4985c" strokeWidth={96} opacity={0.32} />{HOOF.map((h, i) => <path key={i} transform={`translate(${h.x} ${h.y}) rotate(${h.a})`} d="M-8 -7A9 8 0 1 1 -8 7" stroke="#a87c44" strokeWidth={4} fill="none" opacity={0.5} />)}
          {/* pagar luar */}
          {[486, 218].map((q, k) => <g key={q}><circle cx={7} cy={10} r={q} fill="none" stroke="#6b4a22" strokeOpacity={0.3} strokeWidth={13} /><circle r={q} fill="none" stroke="#fffdf6" strokeWidth={13} /><circle r={q} fill="none" stroke="#b9d3da" strokeWidth={3} />{Array.from({length: k ? 18 : 36}, (_, i) => { const a = (i / (k ? 18 : 36)) * TAU; return <g key={i} transform={`translate(${Math.cos(a) * q} ${Math.sin(a) * q})`}><circle cx={4} cy={6} r={11} fill="#6b4a22" opacity={0.3} /><circle r={11} fill="#fffdf6" stroke="#b9d3da" strokeWidth={3} /></g>; })}</g>)}
          <circle r={205} fill="#bfe0cb" />{Array.from({length: 26}, (_, i) => { const a = i * 2.4, q = 70 + (i * 37) % 120; return <g key={i} transform={`translate(${Math.cos(a) * q} ${Math.sin(a) * q}) scale(${0.6 + (i % 3) * 0.2})`}>{[0, 72, 144, 216, 288].map((b) => <circle key={b} cx={Math.cos((b * TAU) / 360) * 8} cy={Math.sin((b * TAU) / 360) * 8} r={6.5} fill={i % 3 ? '#fff' : '#f7b9a6'} />)}<circle r={5} fill="#f2c14a" /></g>; })}
          <g transform={`rotate(${rot})`}>
            {HS.map((_, i) => <g key={i} transform={`rotate(${i * 60}) translate(0 ${-R})`}><Horse i={i} t={t} /></g>)}
            {/* palang pemisah berputar, di atas kuda */}
            {HS.map((_, i) => <g key={i} transform={`rotate(${i * 60 + 32})`}><path d="M-9 -40H9V-440H-9Z" fill="#5f4020" opacity={0.28} transform={`rotate(${-rot - i * 60 - 32}) translate(18 24) rotate(${rot + i * 60 + 32})`} /><path d="M-9 -40H9V-440H-9Z" fill="#3f88a8" /><path d="M-4 -44V-436" stroke="#bfe6f2" strokeWidth={3} /><path d="M-19 -262H19V-424H-19Z" fill="#fffdf6" stroke="#3f88a8" strokeWidth={4} />{[-284, -306, -328, -350, -372, -394].map((y) => <path key={y} d={`M-15 ${y}H15`} stroke="#9cc6d4" strokeWidth={4} />)}<circle cy={-440} r={15} fill="#e2a33a" stroke="#fffdf6" strokeWidth={4} /></g>)}
            <circle r={62} fill="#fffdf6" /><circle r={52} fill="url(#hb)" />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={Math.cos((a * TAU) / 360) * 38} cy={Math.sin((a * TAU) / 360) * 38} r={6} fill="#fffdf6" />)}<circle r={17} fill="#e2a33a" stroke="#fffdf6" strokeWidth={4} />
          </g>
        </g>
        {/* bangsal kecil */}
        <g transform="translate(1620 520) rotate(-8)"><path d="M-130 -96H130V96H-130Z" fill="#2f5d4d" opacity={0.28} transform="translate(20 28)" /><path d="M-130 -96H130V0H-130Z" fill="#d9694a" /><path d="M-130 0H130V96H-130Z" fill="#b34f35" /><path d="M-130 0H130" stroke="#ffd9c2" strokeWidth={7} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${-118 + i * 21.5} -94V94`} stroke="#8f3b26" strokeWidth={3} opacity={0.5} />)}<rect x={-26} y={-20} width={52} height={40} fill="#fffdf6" stroke="#b9d3da" strokeWidth={4} /></g>
        <rect width={W} height={H} filter="url(#p)" opacity={0.4} />
      </svg>
    </AbsoluteFill>
  );
};
