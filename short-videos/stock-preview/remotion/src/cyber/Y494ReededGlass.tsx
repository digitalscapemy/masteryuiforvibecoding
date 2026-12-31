import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Kaca beralur: bentuk berwarna bergerak di belakang panel; setiap alur memaparkan jalur tercermin/terpiuh, dalam panel identiti jadi kabur. */
const X0 = 700, N = 24, SW = 47;
export const Y494ReededGlass: React.FC = () => {
  const t = useT(), a = TAU * t;
  const Sc: React.FC = () => <g><circle cx={1180 + 250 * Math.cos(a)} cy={520 + 190 * Math.sin(a)} r={210} fill="url(#o1)" /><circle cx={1330 - 300 * Math.cos(a + 0.8)} cy={600 - 180 * Math.sin(a + 0.8)} r={165} fill="url(#o2)" /><g transform={`translate(${900 + 160 * wave(t, 1, 0.3)} ${330 + 120 * wave(t, 1, 0.1)}) rotate(${360 * t})`}><path d="M0 -150L136 86Q140 110 116 110H-116Q-140 110 -136 86Z" fill="url(#o3)" /></g><g transform={`translate(${1560 + 90 * wave(t, 1, 0.6)} ${330 + 110 * wave(t, 1, 0.35)}) rotate(${-360 * t})`}><rect x={-112} y={-112} width={224} height={224} rx={54} fill="url(#o4)" /></g><circle cx={620 + 200 * wave(t, 1, 0.7)} cy={810} r={120} fill="url(#o2)" /></g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f3ecf2'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf6f0" /><stop offset="0.5" stopColor="#efe6f4" /><stop offset="1" stopColor="#d3dcf4" /></linearGradient>
        <radialGradient id="o1" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffd9b8" /><stop offset="0.5" stopColor="#ff9a76" /><stop offset="1" stopColor="#e2566a" /></radialGradient><radialGradient id="o2" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#c4e2ff" /><stop offset="0.5" stopColor="#6ea6f4" /><stop offset="1" stopColor="#3a5fd0" /></radialGradient><linearGradient id="o3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6ccff" /><stop offset="1" stopColor="#9a6ae0" /></linearGradient><linearGradient id="o4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="1" stopColor="#f5a84a" /></linearGradient>
        <linearGradient id="rd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a3f78" stopOpacity="0.34" /><stop offset="0.16" stopColor="#fff" stopOpacity="0.06" /><stop offset="0.36" stopColor="#fff" stopOpacity="0.62" /><stop offset="0.52" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.86" stopColor="#6a5f98" stopOpacity="0.12" /><stop offset="1" stopColor="#3a2f68" stopOpacity="0.4" /></linearGradient>
        <linearGradient id="ed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#c9d4f0" /><stop offset="1" stopColor="#fff" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#4a3f78" stopOpacity="0.4" /><stop offset="1" stopColor="#4a3f78" stopOpacity="0" /></radialGradient>
        {Array.from({length: N}, (_, i) => <clipPath key={i} id={`s${i}`}><rect x={X0 + i * SW} y={90} width={SW + 0.6} height={870} /></clipPath>)}
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><path d="M0 930C600 900 1300 950 1920 916V1080H0Z" fill="#fff" opacity={0.5} />
      <ellipse cx={1310} cy={985} rx={700} ry={46} fill="url(#sh)" /><ellipse cx={620 + 200 * wave(t, 1, 0.7)} cy={946} rx={120} ry={18} fill="url(#sh)" />
      <Sc />
      {/* bayang panel atas bentuk */}
      <rect x={X0 - 26} y={96} width={30} height={866} fill="#4a3f78" opacity={0.12} />
      <rect x={X0} y={90} width={N * SW} height={870} fill="#efe6f4" />
      {/* setiap alur: kandungan dimampatkan 2.6x mengelilingi pusat alur (kanta silinder) */}
      {Array.from({length: N}, (_, i) => { const cx = X0 + (i + 0.5) * SW, k = 0.36; return <g key={i} clipPath={`url(#s${i})`}><rect x={X0 + i * SW} y={90} width={SW + 1} height={870} fill="#ece4f3" /><g transform={`translate(${cx} 0) scale(${-k} 1) translate(${-cx} 0)`}><Sc /></g></g>; })}
      {Array.from({length: N}, (_, i) => <rect key={i} x={X0 + i * SW} y={90} width={SW + 0.5} height={870} fill="url(#rd)" />)}
      <path d={`M${X0 + 1300 * t - 60} 90l-160 870h90l160 -870Z`} fill="#fff" opacity={0.2 * Math.sin(Math.PI * t)} />
      <rect x={X0} y={84} width={N * SW} height={12} fill="url(#ed)" /><rect x={X0 - 5} y={84} width={13} height={882} fill="url(#ed)" /><rect x={X0} y={952} width={N * SW} height={16} fill="#b9c4e4" />
      <rect x={X0 + 30} y={962} width={N * SW - 60} height={26} rx={9} fill="#d6b48a" /><rect x={X0 + 30} y={962} width={N * SW - 60} height={8} rx={4} fill="#f4dcb8" />
    </svg>
  );
};
