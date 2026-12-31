import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Tangga terapung tanpa hujung ke rumah kecil di atas awan: anak tangga turun sambil rumah tetap tak tercapai. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const DX = 118, DY = 56, N = 15;
const CL = (x: number, y: number, s: number, o: number, f: string, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-250 60C-330 60 -330 -30 -240 -34C-230 -120 -110 -150 -60 -80C-20 -160 120 -160 140 -70C190 -110 280 -70 260 -10C330 -10 330 60 250 60Z" fill={f} /><path d="M-250 60C-300 60 -316 24 -300 0C-240 40 160 44 296 14C300 44 280 60 250 60Z" fill="#b9a4dc" opacity={0.35} /></g>;

export const W276StairToHome: React.FC = () => {
  const t = useT();
  const m = fr(t * 3), bob = wave(t, 1) * 14, hx = 1290, hy = 330 + bob;
  return (
    <AbsoluteFill style={{background: '#c9b4e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#8f7fd0', '#c4a9e6 .45', '#f3cfe3 .8', '#ffe6d6')}{L('tp', 0, '#ffffff', '#efe4fb')}{L('fr', 1, '#cdb8ec', '#a68bd0')}{G('sn', '#fff6cf', '#ffe9a0 .3 .8', '#ffe9a0 1 0')}{L('is', 1, '#d9c6f2', '#8f78c4')}{G('gl', '#fff0b0 0 .8', '#fff0b0 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1330} cy={300} r={520} fill="url(#sn)" />{seq(30).map((i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 211) % 520} r={1.5 + i % 3} fill="#fff" opacity={0.45 + 0.4 * wave(t, 2, i * 0.17)} />)}
        {[[260, 250, 0.7], [820, 140, 0.55], [1720, 420, 0.75]].map(([x, y, s], i) => CL(x + wave(t, 1, i * 0.3) * 46, y, s, 0.7, '#fff', i))}
        {seq(N).map((k) => N - 1 - k).map((i) => { const u = i + 1 - m, x = -110 + u * DX, y = 1010 - u * DY + wave(t, 1, 0.3 + u * 0.04) * 6, o = 1 - ss(9.6, 12.2, u), w = 132 - u * 4.2, d = 74 - u * 2.8, h = 26 - u * 0.8; return o > 0.01 ? <g key={i} opacity={o}><path d={`M${x} ${y}h${w * 1.7}l${-d * 0.8} ${d * 0.62}h${-w * 1.7}Z`} fill="url(#tp)" /><path d={`M${x - d * 0.8} ${y + d * 0.62}h${w * 1.7}v${h}h${-w * 1.7}Z`} fill="url(#fr)" /><path d={`M${x + w * 1.7} ${y}v${h}l${-d * 0.8} ${d * 0.62}v${-h}Z`} fill="#8f78c4" /><path d={`M${x - d * 0.8} ${y + d * 0.62}h${w * 1.7}`} stroke="#fff" strokeWidth={3.5} /></g> : null; })}
        <g transform={`translate(${hx} ${hy}) rotate(${wave(t, 1, 0.2) * 1.4})`}>
          <path d="M-190 96Q-120 230 -20 262Q90 226 196 96Z" fill="url(#is)" /><path d="M-190 96Q0 66 196 96Q180 128 90 122Q60 150 10 126Q-60 150 -100 122Q-160 130 -190 96Z" fill="#9fd6a4" /><path d="M-190 96Q0 66 196 96Q0 104 -190 96Z" fill="#c9efb9" />
          <circle cy={10} r={200} fill="url(#gl)" opacity={0.6 + 0.12 * wave(t, 2)} /><rect x={-86} y={-46} width={172} height={136} fill="#fffaf2" /><rect x={36} y={-46} width={50} height={136} fill="#e6d6ee" /><path d="M-116 -40L0 -142L116 -40Z" fill="#f2b632" /><path d="M0 -142L116 -40H36Z" fill="#d9942a" /><rect x={44} y={-140} width={24} height={56} fill="#e88a7a" />{seq(3).map((i) => { const u = fr(t * 2 + i / 3); return <circle key={i} cx={56 + u * 30} cy={-150 - u * 80} r={6 + u * 14} fill="#fff" opacity={(1 - u) * 0.7} />; })}
          <path d="M-22 90V22a22 22 0 0 1 44 0V90Z" fill="#e88a7a" /><circle cx={12} cy={56} r={4} fill="#fff" />{[-70, 40].map((x) => <g key={x}><rect x={x} y={-16} width={34} height={36} fill="#ffe28a" /><path d={`M${x + 17} -16v36M${x} 2h34`} stroke="#fff" strokeWidth={4} /></g>)}<path d="M-140 92V54" stroke="#8a6a5a" strokeWidth={8} /><circle cx={-140} cy={34} r={30} fill="#7fc48f" /><circle cx={-148} cy={26} r={15} fill="#b4e6b0" />
        </g>
        {[[120, 1010, 1.2], [640, 1060, 1.35], [1150, 1040, 1.25], [1700, 1010, 1.4]].map(([x, y, s], i) => CL(x + wave(t, 1, i * 0.27 + 0.1) * 60, y, s, 0.95, '#fff', i))}
      </svg>
    </AbsoluteFill>
  );
};
