import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Art deco: helang emas mengembangkan sayap berlapis melindungi menara data; sinar berputar perlahan. */
const G = 'url(#gd)', G2 = 'url(#g2)', N = '#0e1a3c';
const Wing: React.FC<{t: number}> = ({t}) => {
  const o = 4 * wave(t, 1);
  const row = (n: number, r0: number, len: number, a0: number, a1: number, w: number, k: number, f: string[]) => Array.from({length: n}, (_, i) => { const u = i / (n - 1), a = a0 + (a1 - a0) * u + o * (0.25 + u) * 0.8 + 1.4 * wave(t, 1, -u * 0.35 + k * 0.1), l = len * (0.62 + 0.38 * Math.sin(Math.PI * (0.25 + 0.55 * u))); return <g key={i} transform={`rotate(${a})`}><path d={`M${r0} ${-w}L${r0 + l - w} ${-w}Q${r0 + l + w * 0.4} ${-w} ${r0 + l} 0Q${r0 + l - w * 0.4} ${w} ${r0 + l - w * 1.6} ${w}L${r0} ${w * 0.6}Z`} fill={f[i % f.length]} stroke={N} strokeWidth={5} strokeLinejoin="round" /><path d={`M${r0 + 20} 0H${r0 + l - w * 1.4}`} stroke={N} strokeWidth={2.6} opacity={0.55} /></g>; }).reverse();
  return <g>{row(13, 90, 640, 62, -34, 27, 0, [G, G2])}{row(10, 70, 400, 58, -36, 24, 1, [G2, '#f7dc94'])}{row(7, 40, 230, 52, -38, 21, 2, ['#f7dc94', G])}</g>;
};

export const Y268DecoEagle: React.FC = () => {
  const t = useT(), X = 960, Y = 500;
  return (
    <AbsoluteFill style={{background: N}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="gd" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffeeb8" /><stop offset="0.45" stopColor="#d9a441" /><stop offset="1" stopColor="#8f5f1c" /></linearGradient><linearGradient id="g2" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f0c668" /><stop offset="1" stopColor="#a87322" /></linearGradient>
          <linearGradient id="v" x1="0" x2="1"><stop offset="0" stopColor="#8f5f1c" /><stop offset="0.35" stopColor="#ffeeb8" /><stop offset="0.6" stopColor="#d9a441" /><stop offset="1" stopColor="#7a4e14" /></linearGradient>
          <radialGradient id="bg" cx="0.5" cy="0.46" r="0.75"><stop offset="0" stopColor="#2f4a96" /><stop offset="0.6" stopColor="#152453" /><stop offset="1" stopColor="#0a1230" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(540 302) scale(0.72)"><g transform={`translate(${X} ${Y - 60}) rotate(${30 * t})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d={`M0 -120L${i % 2 ? -52 : -24} -2700H${i % 2 ? 52 : 24}Z`} fill={i % 2 ? '#d9a441' : '#f7dc94'} opacity={i % 2 ? 0.16 : 0.26} />)}</g>
        {[330, 370, 384].map((r, i) => <circle key={r} cx={X} cy={Y - 60} r={r + 5 * wave(t, 1, i * 0.1)} fill="none" stroke="#d9a441" strokeWidth={i ? 3 : 9} opacity={0.65} />)}
        </g>{/* kaki langit deco */}
        {[[60, 300], [170, 420], [290, 340], [1500, 340], [1620, 430], [1750, 310]].map(([x, h], i) => <g key={i}><path d={`M${x} 1080V${1080 - h}h20v-34h20v-30h30v30h20v34h20V1080Z`} fill="#1a2c62" /><path d={`M${x + 55} ${1080 - h - 64}V${1080 - h - 120}`} stroke="#d9a441" strokeWidth={4} />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${x + 24} ${1080 - h + 34 + k * 46}h62`} stroke="#f0c668" strokeWidth={5} strokeDasharray="10 16" opacity={0.35 + 0.35 * wave(t, 1, i * 0.2 + k * 0.15)} />)}</g>)}
        <g transform="translate(540 302) scale(0.72)">{/* menara data */}
        <path d={`M${X - 200} 1080V960H${X - 160}V880H${X - 120}V640H${X + 120}V880H${X + 160}V960H${X + 200}V1080Z`} fill={N} stroke="#d9a441" strokeWidth={6} strokeLinejoin="round" />
        {[0, 1, 2, 3].map((k) => <g key={k}><path d={`M${X - 88} ${700 + k * 72}H${X + 88}V${746 + k * 72}H${X - 88}Z`} fill="#1a2c62" stroke="#d9a441" strokeWidth={4} /><path d={`M${X - 70} ${723 + k * 72}H${X + 10}`} stroke="#f7dc94" strokeWidth={9} strokeDasharray="13 9" />{[0, 1, 2].map((j) => <circle key={j} cx={X + 34 + j * 20} cy={723 + k * 72} r={6} fill={wave(t, 2 + ((k + j) % 3), k * 0.21 + j * 0.3) > -0.1 ? '#9df0ff' : '#2a4a86'} />)}</g>)}
        {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} d={`M${X - 130 - 90 * u} ${1080}V${660 - 60 * u}`} stroke="#9df0ff" strokeWidth={4} opacity={(1 - u) * 0.6} />; })}{[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} d={`M${X + 130 + 90 * u} ${1080}V${660 - 60 * u}`} stroke="#9df0ff" strokeWidth={4} opacity={(1 - u) * 0.6} />; })}
        {/* sayap */}
        <g transform={`translate(${X + 70} ${Y - 40})`}><Wing t={t} /></g><g transform={`translate(${X - 70} ${Y - 40}) scale(-1 1)`}><Wing t={t} /></g>
        {/* ekor + badan */}
        {[-24, -12, 0, 12, 24].map((a, i) => <path key={a} transform={`translate(${X} ${Y + 60}) rotate(${a + 0.6 * wave(t, 1, i * 0.1)})`} d="M-22 0L-26 170L0 200L26 170L22 0Z" fill={i % 2 ? G2 : G} stroke={N} strokeWidth={5} strokeLinejoin="round" />)}
        <path d={`M${X} ${Y - 190}C${X + 96} ${Y - 170} ${X + 116} ${Y - 60} ${X + 84} ${Y + 40}C${X + 62} ${Y + 100} ${X + 26} ${Y + 130} ${X} ${Y + 144}C${X - 26} ${Y + 130} ${X - 62} ${Y + 100} ${X - 84} ${Y + 40}C${X - 116} ${Y - 60} ${X - 96} ${Y - 170} ${X} ${Y - 190}Z`} fill="url(#v)" stroke={N} strokeWidth={7} />
        {[0, 1, 2, 3, 4].map((r) => Array.from({length: 5 - Math.floor(r / 2)}, (_, i) => { const n = 5 - Math.floor(r / 2), x = X + (i - (n - 1) / 2) * 34, y = Y - 80 + r * 42; return <path key={`${r}${i}`} d={`M${x - 16} ${y}Q${x - 14} ${y + 30} ${x} ${y + 40}Q${x + 14} ${y + 30} ${x + 16} ${y}`} fill="none" stroke={N} strokeWidth={5} opacity={0.75} />; }))}
        {/* kepala menoleh kanan */}
        <g transform={`translate(${X} ${Y - 190}) rotate(${2.4 * wave(t, 1)})`}><path d="M-62 40C-76 -40 -40 -104 24 -104C70 -102 96 -76 100 -46C80 -46 66 -34 60 -14C56 14 66 34 62 46Z" fill="#fff3d0" stroke={N} strokeWidth={7} strokeLinejoin="round" /><path d="M58 -78C108 -84 146 -58 142 -4C128 -28 104 -36 66 -30Z" fill={G} stroke={N} strokeWidth={6} strokeLinejoin="round" /><path d="M14 -66L64 -58L50 -44Z" fill={N} /><circle cx={42} cy={-53} r={5} fill="#9df0ff" /><path d="M-52 20C-60 -30 -36 -72 4 -84M-34 34C-42 -10 -24 -44 6 -56M-10 40C-16 12 -8 -10 12 -22" stroke="#d9a441" strokeWidth={5} fill="none" /></g>
        {/* cakar pada mercu menara */}
        <path d={`M${X - 130} 640H${X + 130}V664H${X - 130}Z`} fill={G} stroke={N} strokeWidth={5} />{[-56, 56].map((d) => <g key={d}><path d={`M${X + d - 24} 604H${X + d + 24}L${X + d + 18} 640H${X + d - 18}Z`} fill={G2} stroke={N} strokeWidth={5} />{[-18, 0, 18].map((k) => <path key={k} d={`M${X + d + k - 8} 636H${X + d + k + 8}L${X + d + k} 676Z`} fill="#f7dc94" stroke={N} strokeWidth={4} strokeLinejoin="round" />)}</g>)}
        </g>{/* bingkai */}
        <path d="M36 36H1884V1044H36Z" fill="none" stroke="#d9a441" strokeWidth={6} /><path d="M54 54H1866V1026H54Z" fill="none" stroke="#d9a441" strokeWidth={2} />{[[36, 36, 1, 1], [1884, 36, -1, 1], [36, 1044, 1, -1], [1884, 1044, -1, -1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`}><path d="M0 0H120V14H70V28H48V48H28V70H14V120H0Z" fill={G} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
