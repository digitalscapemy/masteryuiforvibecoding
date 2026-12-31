import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: tangga yang anak tangganya tanda harga kosong menjulang menembusi lapisan awan; bangau dan awan melintas. */
const r = mulberry32(19), CL = 'M-190 40C-244 40 -244 -26 -186 -30C-184 -92 -96 -110 -60 -62C-30 -122 66 -116 82 -52C132 -84 200 -48 190 2C240 4 238 40 200 40Z';
const Cloud: React.FC<{x: number; y: number; s: number; c?: string; f?: boolean}> = ({x, y, s, c = '#fff', f}) => <g transform={`translate(${x} ${y}) scale(${f ? -s : s} ${s})`}><path d={CL} fill="#1c4f86" opacity={0.2} transform="translate(8 14)" /><path d={CL} fill={c} /></g>;
const N = 11, RG = Array.from({length: N}, (_, i) => ({c: ['#ef4b43', '#fff6e8', '#f9b53c', '#fff6e8', '#2f86c9'][i % 5], a: (r() - 0.5) * 5, p: r()}));
const FAR = Array.from({length: 7}, (_, i) => ({x: i * 300, y: 120 + r() * 760, s: 0.35 + r() * 0.3}));

export const W157TagLadderClouds: React.FC = () => {
  const t = useT(), at = (v: number) => { const k = 1 - v * 0.72; return {x: 520 + v * 330 - v * v * 60, y: 1120 - v * 1210 + v * v * 90, w: 236 * k, k}; };
  const rail = (d: number, o = 0) => { const p = Array.from({length: 24}, (_, i) => { const q = at(-0.06 + (i / 23) * 1.1); return [q.x + d * q.w + o, q.y, q.k]; }); return `M${p.map((q) => `${q[0] - 15 * q[2]} ${q[1]}`).join('L')}L${[...p].reverse().map((q) => `${q[0] + 15 * q[2]} ${q[1]}`).join('L')}Z`; };
  const run = (x: number, k: number, per = 2300) => ((((x + t * per * k) % per) + per) % per) - 230;
  return (
    <AbsoluteFill style={{background: '#4ea3dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6fb8" /><stop offset=".55" stopColor="#69b7e6" /><stop offset="1" stopColor="#cdeaf6" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />{[430, 330, 236].map((q, i) => <g key={q}><circle cx={800} cy={40} r={q + 6} fill="#1c4f86" opacity={0.12} /><circle cx={800} cy={34} r={q} fill={['#7cc4ec', '#a9dbf3', '#fff3cf'][i]} /></g>)}
        {FAR.map((q, i) => <Cloud key={i} x={run(q.x, 1)} y={q.y} s={q.s} c="#b9e0f3" />)}
        <Cloud x={run(300, 1)} y={300} s={0.75} c="#dff1f9" f /><Cloud x={run(1500, 1)} y={210} s={0.9} c="#dff1f9" />
        {/* tangga: rel */}
        <path d={rail(-1, 12)} fill="#1c4f86" opacity={0.25} transform="translate(6 14)" /><path d={rail(1, 12)} fill="#1c4f86" opacity={0.25} transform="translate(6 14)" />
        <path d={rail(-1)} fill="#8a4a2a" /><path d={rail(1)} fill="#8a4a2a" /><path d={rail(-1, -4)} fill="#b8683c" opacity={0.7} /><path d={rail(1, -4)} fill="#b8683c" opacity={0.7} />
        {RG.map((g, i) => ({g, i})).reverse().map(({g, i}) => { const v = 0.01 + (i / N) * 0.98, q = at(v), h = 76 * q.k, w = q.w * 1.3, lit = Math.max(0, wave(t, 1, -i / N)) ** 10, sw = wave(t, 2, g.p) * 3; return <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${g.a - 3})`}>
          <path d={`M${-w} ${-h / 2}H${w * 0.8}L${w * 1.06} 0L${w * 0.8} ${h / 2}H${-w}Z`} fill="#1c4f86" opacity={0.28} transform={`translate(${7 * q.k} ${15 * q.k})`} /><path d={`M${-w} ${-h / 2}H${w * 0.8}L${w * 1.06} 0L${w * 0.8} ${h / 2}H${-w}Z`} fill={g.c} /><path d={`M${-w} ${-h / 2}H${w * 0.8}L${w * 1.06} 0L${w * 0.8} ${h / 2}H${-w}Z`} fill="#fff" opacity={lit * 0.75} /><path d={`M${-w + 13 * q.k} ${-h / 2 + 10 * q.k}H${w * 0.77}L${w * 0.98} 0L${w * 0.77} ${h / 2 - 10 * q.k}H${-w + 13 * q.k}Z`} fill="none" stroke={g.c === '#fff6e8' ? '#ef4b43' : '#fff6e8'} strokeWidth={4 * q.k} strokeDasharray={`${14 * q.k} ${9 * q.k}`} /><circle cx={w * 0.82} r={13 * q.k} fill="#4ea3dc" stroke="#8a4a2a" strokeWidth={5 * q.k} />
          <g transform={`rotate(${sw} ${w * 0.82} 0)`}><path d={`M${w * 0.82} 0C${w * 0.92} ${30 * q.k} ${w * 0.78} ${62 * q.k} ${w * 0.9} ${92 * q.k}`} stroke="#fff6e8" strokeWidth={5 * q.k} fill="none" strokeLinecap="round" /></g><rect x={-w * 0.78} y={-13 * q.k} width={w * 0.72} height={12 * q.k} fill={g.c === '#fff6e8' ? '#2f86c9' : '#fff6e8'} opacity={0.85} /><rect x={-w * 0.78} y={8 * q.k} width={w * 0.42} height={8 * q.k} fill={g.c === '#fff6e8' ? '#2f86c9' : '#fff6e8'} opacity={0.55} /></g>; })}
        {/* awan menembusi tangga */}
        <Cloud x={700 + wave(t, 1) * 34} y={330} s={0.62} /><Cloud x={870 + wave(t, 1, 0.3) * 30} y={420} s={0.5} f /><Cloud x={360 + wave(t, 1, 0.6) * 40} y={700} s={0.95} f /><Cloud x={820 + wave(t, 1, 0.8) * 34} y={740} s={0.74} />
        {/* kapal terbang kertas mengelilingi */}
        {[0, 0.5].map((p) => { const u = (t + p) % 1, a = TAU * u, z = Math.sin(a); return <g key={p} transform={`translate(${1230 + Math.cos(a) * 560} ${430 + z * 150}) scale(${(0.7 + 0.25 * z) * (z > 0 ? -1 : 1)} ${0.7 + 0.25 * z}) rotate(${-8 + Math.cos(a) * 10})`}><path d="M-80 -34L90 0L-60 14Z" fill="#fff" /><path d="M-60 14L90 0L-34 46Z" fill="#cfe3ef" /><path d="M-60 14L-34 46L-46 10Z" fill="#8fb6cf" /></g>; })}
        <Cloud x={120} y={1040} s={1.35} /><Cloud x={760 + wave(t, 1, 0.2) * 20} y={1070} s={1.5} f /><Cloud x={1340 + wave(t, 1, 0.5) * 24} y={1050} s={1.4} /><Cloud x={1830} y={1030} s={1.2} f />
      </svg>
    </AbsoluteFill>
  );
};
