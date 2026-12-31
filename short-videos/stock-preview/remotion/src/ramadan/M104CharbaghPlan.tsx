import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Taman charbagh Mughal sebagai lukisan miniatur dari atas: air mengalir dari kolam tengah ke empat penjuru. */
const C = 540, GX = 640, HALF = 470; // pusat taman (GX,C)
const R = mulberry32(12);
const TREES = [-1, 1].flatMap((sx) => [-1, 1].flatMap((sy) => {
  const o: {x: number; y: number; r: number; k: number; ph: number}[] = [];
  for (let i = 0; i < 5; i++) { o.push({x: sx * (118 + i * 74), y: sy * 92, r: 25, k: 0, ph: R()}); if (i) o.push({x: sx * 92, y: sy * (92 + i * 74), r: 25, k: 0, ph: R()}); }
  for (const [a, b] of [[178, 392], [392, 178], [392, 392], [178, 178]]) o.push({x: sx * a, y: sy * b, r: 40, k: 1 + Math.floor(R() * 2), ph: R()});
  return o;
}));
const FL = Array.from({length: 420}, () => { const q = Math.floor(R() * 4), x = 125 + R() * 320, y = 125 + R() * 320; return {x: (q & 1 ? 1 : -1) * x, y: (q & 2 ? 1 : -1) * y, c: ['#e8563f', '#f6c945', '#f3efe0', '#d9578f'][Math.floor(R() * 4)], r: 2.4 + R() * 2.4}; })
  .filter((f) => Math.hypot(Math.abs(f.x) - 285, Math.abs(f.y) - 285) > 84);
const octa = (r: number, o = Math.PI / 8) => 'M' + Array.from({length: 8}, (_, i) => `${(Math.cos(o + (i * TAU) / 8) * r).toFixed(1)} ${(Math.sin(o + (i * TAU) / 8) * r).toFixed(1)}`).join('L') + 'Z';
const st = (r: number) => 'M' + Array.from({length: 16}, (_, i) => { const q = i % 2 ? r * 0.76 : r, a = (i * TAU) / 16; return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('L') + 'Z';

const Tree: React.FC<{x: number; y: number; r: number; k: number; ph: number; t: number}> = ({x, y, r, k, ph, t}) => {
  const s = wave(t, 2, ph) * 3.2, c = k === 0 ? ['#143f2c', '#20603d', '#3c8650'] : k === 1 ? ['#2d5a1f', '#4b8430', '#84b24a'] : ['#7a3a1e', '#c26a2c', '#eda24a'];
  const lob = (q: number, n: number, m: number) => 'M' + Array.from({length: n * 4}, (_, i) => { const a = (i / (n * 4)) * TAU, w = q * (1 + m * Math.cos(n * a)); return `${(Math.cos(a) * w).toFixed(1)} ${(Math.sin(a) * w).toFixed(1)}`; }).join('L') + 'Z';
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={lob(r, 9, 0.08)} transform={`translate(${13 + s * 0.6} ${15}) `} fill="#0b2416" opacity={0.4} />
      <g transform={`translate(${s} ${-s * 0.5}) rotate(${s * 1.5})`}>
        <path d={lob(r, 9, 0.09)} fill={c[0]} /><path d={lob(r * 0.74, 8, 0.1)} fill={c[1]} transform={`translate(${-2 - s * 0.3} -3)`} /><path d={lob(r * 0.42, 7, 0.12)} fill={c[2]} transform={`translate(${-5 - s * 0.5} -6)`} />
        {k > 0 && [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={Math.cos(i * 1.05) * r * 0.62} cy={Math.sin(i * 1.05) * r * 0.62} r={4} fill={k === 1 ? '#f08a2c' : '#ffe08a'} stroke="#5a2510" strokeWidth={1} />)}
      </g>
    </g>
  );
};

export const M104CharbaghPlan: React.FC = () => {
  const t = useT();
  const arches = Array.from({length: 11}, (_, i) => (i - 5) * 80);
  return (
    <AbsoluteFill style={{background: '#ecd9b2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="page" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6e8c8" /><stop offset="0.6" stopColor="#efdcb4" /><stop offset="1" stopColor="#dcbf8c" /></linearGradient>
          <linearGradient id="sand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d07a55" /><stop offset="1" stopColor="#a5492f" /></linearGradient>
          <radialGradient id="lawn"><stop offset="0" stopColor="#8fb255" /><stop offset="1" stopColor="#4f8440" /></radialGradient>
          <radialGradient id="pool"><stop offset="0" stopColor="#7fd3d8" /><stop offset="1" stopColor="#1d6f94" /></radialGradient>
          <linearGradient id="day" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1c2" stopOpacity="0.36" /><stop offset="0.5" stopColor="#fff1c2" stopOpacity="0" /><stop offset="1" stopColor="#4a1a20" stopOpacity="0.25" /></linearGradient>
          <pattern id="paper" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M4 12l18 2M50 40l22 -3M20 70l14 4M70 78l12 -2M60 10l8 3" stroke="#a37b42" strokeWidth="1" opacity="0.22" /></pattern>
          <pattern id="brick" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 0H12V12H24M12 12V24H0" fill="none" stroke="#7a2f20" strokeWidth="1.3" opacity="0.45" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#page)" /><rect width={W} height={H} fill="url(#paper)" />
        <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke="#b9852f" strokeWidth={5} /><rect x={38} y={38} width={W - 76} height={H - 76} fill="none" stroke="#1f4f6b" strokeWidth={2} />
        {/* sulur margin kanan */}
        <g transform="translate(1790 540)">
          {Array.from({length: 9}, (_, i) => { const y = (i - 4) * 108, s = i % 2 ? 1 : -1, sw = wave(t, 1, i / 9) * 4; return <g key={i} transform={`translate(0 ${y}) rotate(${sw})`}><path d={`M0 -54Q${s * 46} 0 0 54`} fill="none" stroke="#5f7d3a" strokeWidth={4} /><path d={`M${s * 22} 0q${s * 6} -34 ${s * 34} -40q-2 30 ${-s * 34} 40`} fill="#7c9a48" /><g transform={`translate(${-s * 20} 0)`}>{[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={0} cy={-13} rx={8} ry={13} fill={i % 3 ? '#c8503c' : '#3e6c9c'} transform={`rotate(${k * 72})`} />)}<circle r={6} fill="#f3c34f" /></g></g>; })}
        </g>
        <g transform={`translate(${GX} ${C})`}>
          <rect x={-HALF - 22} y={-HALF - 22} width={2 * HALF + 70} height={2 * HALF + 70} fill="#6b4020" opacity={0.28} rx={6} />
          <rect x={-HALF - 28} y={-HALF - 28} width={2 * HALF + 56} height={2 * HALF + 56} fill="url(#sand)" stroke="#f0cf8f" strokeWidth={5} /><rect x={-HALF - 28} y={-HALF - 28} width={2 * HALF + 56} height={2 * HALF + 56} fill="url(#brick)" />
          {[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}>{arches.map((x) => <g key={x} transform={`translate(${x} ${-HALF - 24})`}><rect x={-31} y={0} width={62} height={46} fill="#e9c08a" stroke="#7a2f20" strokeWidth={2} /><path d="M-19 46V24Q-17 12 0 6Q17 12 19 24V46Z" fill="#6d2a26" stroke="#fbeccb" strokeWidth={3} /></g>)}</g>)}
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => (
            <g key={`${a}${b}`} transform={`translate(${a * 256} ${b * 256})`}>
              <rect x={-188} y={-188} width={376} height={376} fill="#f1d6a4" /><rect x={-178} y={-178} width={356} height={356} fill="url(#lawn)" stroke="#2f5a2c" strokeWidth={3} />
              <g transform={`translate(${a * 29} ${b * 29})`}><path d={st(82)} fill="#f1d6a4" stroke="#8a4a2a" strokeWidth={3} /><path d={st(66)} fill="#9c3f4a" /><path d={st(46)} fill="#f0b84c" /><path d={st(26)} fill="#2f6f52" />
                {Array.from({length: 16}, (_, i) => <circle key={i} cx={Math.cos((i * TAU) / 16) * 54} cy={Math.sin((i * TAU) / 16) * 54} r={4.5 + 1.6 * wave(t, 2, i / 8)} fill="#ffe9c2" />)}</g>
            </g>
          ))}
          {FL.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={f.r} fill={f.c} />)}
          {/* saluran air */}
          {[0, 90, 180, 270].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <rect x={90} y={-46} width={352} height={92} fill="#f4e2ba" stroke="#8a4a2a" strokeWidth={2} /><rect x={90} y={-27} width={352} height={54} fill="#256f8f" stroke="#fdf3d8" strokeWidth={5} />
              {[-18, -9, 0, 9, 18].map((y, i) => <path key={y} d={`M92 ${y}q10 -5 20 0t20 0` + 't20 0'.repeat(15)} fill="none" stroke={i % 2 ? '#bff0ee' : '#58b3c4'} strokeWidth={3} strokeDasharray="34 46" strokeDashoffset={-t * 80 * (4 + (i % 2)) + i * 23} opacity={0.85} />)}
              {[180, 270, 360].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><path d={octa(17)} fill="#fdf3d8" /><path d={octa(11)} fill="#4fb0c4" />{[0, 1].map((k) => { const p = (t * 4 + k / 2 + i / 6) % 1; return <circle key={k} r={3 + p * 21} fill="none" stroke="#fff" strokeWidth={2.4} opacity={(1 - p) * p * 3} />; })}<circle r={3 + pulse(t * 4 % 1, 0.5, 0.25) * 2.6} fill="#fff" /></g>)}
              {[100, 220].map((y) => <path key={y} d={`M${y} -36h70M${y} 36h70`} stroke="#b9852f" strokeWidth={4} strokeDasharray="4 9" />)}
            </g>
          ))}
          {TREES.map((q, i) => <Tree key={i} {...q} t={t} />)}
          {/* kolam tengah */}
          <path d={octa(128)} transform="translate(8 10)" fill="#3a1a14" opacity={0.4} /><path d={octa(128)} fill="#fbf0d4" stroke="#8a4a2a" strokeWidth={4} /><path d={octa(112)} fill="#c65b3f" /><path d={octa(98)} fill="url(#pool)" stroke="#fdf3d8" strokeWidth={6} />
          {[0, 1, 2, 3].map((k) => { const p = (t * 2 + k / 4) % 1; return <path key={k} d={octa(14 + p * 78)} fill="none" stroke="#e8ffff" strokeWidth={3} opacity={Math.sin(p * Math.PI) * 0.8} />; })}
          {Array.from({length: 8}, (_, i) => <g key={i} transform={`rotate(${i * 45 + 22.5 + wave(t, 1, i / 8) * 3}) translate(66 0)`}><ellipse rx={15} ry={12} fill="#3c8650" /><path d="M0 0L16 -5V5Z" fill="#237a93" /><g transform={`scale(${0.8 + 0.2 * wave(t, 1, i / 8)})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-6} rx={4} ry={7} fill="#f7b4c4" transform={`rotate(${r})`} />)}<circle r={2.6} fill="#ffe08a" /></g></g>)}
          <path d={st(24)} fill="#fbf0d4" stroke="#b9852f" strokeWidth={3} />{Array.from({length: 12}, (_, i) => { const p = (t * 5 + i / 12 * 3) % 1; return <circle key={i} cx={Math.cos((i * TAU) / 12) * (6 + p * 34)} cy={Math.sin((i * TAU) / 12) * (6 + p * 34)} r={4 * Math.sin(p * Math.PI)} fill="#fff" />; })}<circle r={9} fill="#fff" />
          <rect x={-HALF - 28} y={-HALF - 28} width={2 * HALF + 56} height={2 * HALF + 56} fill="url(#day)" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
