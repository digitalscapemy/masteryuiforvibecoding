import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Siluet senja: syiling besar berguling ulang-alik atas tali tegang sambil mengimbang palang. */
const A = {x: 250, y: 560}, B = {x: 1670, y: 560};
const sky = (n: number) => ['#2a1748', '#5a2560', '#a23a66', '#e2604f', '#f99a4d', '#ffcf74'][n];
const TOWER = (x: number, s: number) => `M${x - 60} 1080L${x - 26} 560H${x + 26}L${x + 60} 1080Z M${x - 44} 560H${x + 44}V544H${x - 44}Z M${x + s * 26} 470V544H${x + s * 34}V470Z`;
export const W420TightropeCoin: React.FC = () => {
  const t = useT(), v = -Math.cos(TAU * t), cx = 960 + 400 * v, sag = 74, R = 86;
  const ry = (x: number) => { const u = (x - A.x) / (B.x - A.x), k = (cx - A.x) / (B.x - A.x), z = u < k ? u / k : (1 - u) / (1 - k); return A.y + sag * (0.35 + 1.1 * k * (1 - k) * 2) * z ** 0.92; };
  const cy = ry(cx) - R - 3, roll = (cx - 960) / R * 57.3, lean = Math.sin(TAU * t) * 5 + wave(t, 3) * 6 + wave(t, 5, 0.2) * 3;
  const rope = Array.from({length: 61}, (_, i) => { const x = A.x + (i / 60) * (B.x - A.x); return `${i ? 'L' : 'M'}${x} ${(ry(x) + wave(t, 6, i / 60) * 1.2 * Math.sin(Math.PI * i / 60)).toFixed(1)}`; }).join('');
  const city = (y: number, seed: number) => { let d = `M0 1080V${y}`; for (let i = 0; i < 26; i++) d += `H${i * 76}V${y - ((i * seed * 37) % 150)}`; return d + 'H1920V1080Z'; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1">{[0, 1, 2, 3, 4, 5].map((i) => <stop key={i} offset={i * 0.17} stopColor={sky(i)} />)}</linearGradient><radialGradient id="sn"><stop offset="0" stopColor="#fff3c0" /><stop offset="0.3" stopColor="#ffd97a" /><stop offset="0.32" stopColor="#ffc163" stopOpacity="0.55" /><stop offset="1" stopColor="#ff9a4d" stopOpacity="0" /></radialGradient>
        <linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9a0" stopOpacity="0" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0.55" /></linearGradient><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a1a3c" /><stop offset="1" stopColor="#140817" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={960} cy={760} r={620} fill="url(#sn)" />
      {[[300, 180, 1.2, 0], [1500, 250, 1, 0.4], [900, 120, 0.8, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 40} ${y}) scale(${s * 1.6} ${s * 0.5})`} opacity={0.35}><path d="M-190 30C-170 -10 -110 -20 -70 0C-30 -50 60 -40 80 0C120 -20 190 0 200 30C100 46 -90 46 -190 30Z" fill="#ff9a7a" /></g>)}
      <path d={city(900, 3)} fill="#8c3157" opacity={0.75} /><rect y={740} width={W} height={340} fill="url(#m)" /><path d={city(980, 5)} fill="#4a1b42" />
      {Array.from({length: 40}, (_, i) => <rect key={i} x={(i * 191) % 1900} y={960 + ((i * 47) % 100)} width={8} height={12} fill="#ffc163" opacity={0.35 + 0.35 * wave(t, 1 + (i % 2), i * 0.13)} />)}
      {[[620, 330, 0], [690, 370, 0.2], [560, 390, 0.4], [1330, 390, 0.6]].map(([x, y, p], i) => { const f = wave(t, 6, p) * 10, dx = wave(t, 1, p) * 70; return <path key={i} transform={`translate(${x + dx} ${y + wave(t, 2, p) * 8})`} d={`M-28 ${-6 - f}Q-12 ${-12 - f * 0.4} 0 4Q12 ${-12 - f * 0.4} 28 ${-6 - f}`} stroke="#2a1026" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      <path d={TOWER(A.x, -1) + TOWER(B.x, 1)} fill="#1c0b20" />{[A.x, B.x].map((x) => Array.from({length: 8}, (_, i) => <path key={`${x}${i}`} d={`M${x - 26 - i * 4.4} ${570 + i * 62}L${x + 30 + i * 4.4} ${632 + i * 62}`} stroke="#6d2a4c" strokeWidth={5} opacity={0.6} />))}
      {[A, B].map((p, i) => <g key={i}><path d={`M${p.x} ${p.y}V470`} stroke="#1c0b20" strokeWidth={8} /><path d={`M${p.x} 470q${40} ${10 + wave(t, 3, i * 0.3) * 8} 78 ${2 + wave(t, 3, i * 0.3 + 0.2) * 10}v34q-38 ${-10 + wave(t, 3, i * 0.3) * 6} -78 6Z`} fill="#e2453f" /></g>)}
      <path d={rope} stroke="#ffe3b0" strokeWidth={3} fill="none" transform="translate(0 -3)" opacity={0.7} /><path d={rope} stroke="#14070f" strokeWidth={6} fill="none" />
      {/* syiling + palang */}
      <g transform={`translate(${cx} ${cy})`}>
        <g transform={`rotate(${roll})`}><circle r={R} fill="url(#c)" /><circle r={R - 5} fill="none" stroke="#ffb45e" strokeWidth={3} opacity={0.35} /><circle r={R * 0.72} fill="none" stroke="#ffb45e" strokeWidth={5} opacity={0.6} />{Array.from({length: 30}, (_, i) => <path key={i} transform={`rotate(${i * 12})`} d={`M0 ${-R + 4}V${-R + 13}`} stroke="#ffb45e" strokeWidth={3} opacity={0.5} />)}{Array.from({length: 5}, (_, i) => <path key={i} transform={`rotate(${i * 72})`} d="M0 -46L11 -14L-11 -14Z" fill="#ffb45e" opacity={0.8} />)}</g>
        <path d={`M${-R * 0.98} ${-R * 0.2}A${R} ${R} 0 0 1 ${-R * 0.2} ${-R * 0.98}`} stroke="#ffdf9c" strokeWidth={6} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${lean})`}><path d="M-370 24Q0 -26 370 24" stroke="#14070f" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M-370 20Q0 -30 370 20" stroke="#ffb45e" strokeWidth={2.5} fill="none" opacity={0.7} /><circle r={15} cy={-1} fill="#14070f" stroke="#ffb45e" strokeWidth={3} />
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 366} 24) rotate(${-lean + wave(t, 3, s * 0.1) * 8})`}><path d="M0 0V44" stroke="#14070f" strokeWidth={4} />{s < 0 ? <rect x={-22} y={44} width={44} height={44} rx={5} fill="#14070f" stroke="#e2453f" strokeWidth={4} /> : <circle cy={66} r={24} fill="#14070f" stroke="#7fd6b8" strokeWidth={4} />}</g>)}</g>
      </g>
      <path d="M0 1080V1030Q480 990 960 1034T1920 1020V1080Z" fill="#14070f" />
    </svg></AbsoluteFill>
  );
};
