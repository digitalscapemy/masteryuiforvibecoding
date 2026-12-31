import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Isometrik putih: bilah pelayan ditarik keluar satu demi satu dari rak, kipas di dalam berputar. */
const P = (x: number, y: number, z = 0): [number, number] => [1330 + (x - y) * 0.866, 690 + (x + y) * 0.5 - z];
const pt = (...p: number[][]) => p.map((q) => P(q[0], q[1], q[2] ?? 0).map((v) => v.toFixed(1)).join(',')).join(' ');
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z, w, d, h, c}) => <g><polygon points={pt([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} /><polygon points={pt([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} /><polygon points={pt([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} /></g>;
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const N = 9, HH = 58, WD = 300, DP = 300;

export const Y152BladeSlide: React.FC = () => {
  const t = useT();
  const seq = [6, 3, 7, 4];
  const ext = (i: number) => { const k = seq.indexOf(i); if (k < 0) return 0; const a = k * 0.25; const u = (t - a + 1) % 1; return ss(0.02, 0.09, u) - ss(0.19, 0.26, u); };
  const face = (x: number, y: number, z: number, i: number) => <g>
    <polygon points={pt([x + 10, y, z + 8], [x + WD - 10, y, z + 8], [x + WD - 10, y, z + HH - 12], [x + 10, y, z + HH - 12])} fill="#3a4550" />
    {Array.from({length: 4}, (_, k) => <polygon key={k} points={pt([x + 20 + k * 40, y, z + 14], [x + 54 + k * 40, y, z + 14], [x + 54 + k * 40, y, z + HH - 18], [x + 20 + k * 40, y, z + HH - 18])} fill="#5b6975" />)}
    {Array.from({length: 4}, (_, k) => <polygon key={k} points={pt([x + 192 + k * 20, y, z + 20], [x + 204 + k * 20, y, z + 20], [x + 204 + k * 20, y, z + 32], [x + 192 + k * 20, y, z + 32])} fill={(i * 3 + k) % 7 === 0 ? '#ff8a3d' : '#b6f05a'} opacity={0.35 + 0.65 * Math.max(0, wave(t, 2 + ((i + k) % 4), i * 0.13 + k * 0.3))} />)}
    <polygon points={pt([x + 274, y, z + 12], [x + 284, y, z + 12], [x + 284, y, z + HH - 16], [x + 274, y, z + HH - 16])} fill="#c9f36a" /></g>;
  const blade = (i: number) => {
          const e = ext(i) * 290, y = e, z = 8 + i * HH;
          return <g key={i}>
            {e > 1 && <polygon points={pt([0, DP, z], [WD, DP, z], [WD, DP, z + HH], [0, DP, z + HH])} fill="#26313a" />}
            <polygon points={pt([WD, DP + y, z], [WD, DP + y, z + HH - 5], [WD, y, z + HH - 5], [WD, y, z])} fill="#aab6be" />
            {e > 1 && <g><polygon points={pt([0, DP, z + HH - 5], [WD, DP, z + HH - 5], [WD, DP + y, z + HH - 5], [0, DP + y, z + HH - 5])} fill="#2f7a58" /><clipPath id={`c${i}`}><polygon points={pt([0, DP, z + HH - 5], [WD, DP, z + HH - 5], [WD, DP + y, z + HH - 5], [0, DP + y, z + HH - 5])} /></clipPath>
              <g clipPath={`url(#c${i})`}>{[0, 1, 2].map((k) => { const c = P(58 + k * 92, DP + y - 60, z + HH - 5); return <g key={k} transform={`translate(${c[0]} ${c[1]}) scale(1 .577)`}><circle r={46} fill="#1c252c" /><circle r={46} fill="none" stroke="#dfe7ea" strokeWidth={6} /><g transform={`rotate(${t * 360 * 6 + k * 20})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C12 -16 14 -34 0 -40C-12 -32 -10 -14 0 0Z" fill="#b6f05a" />)}</g><circle r={10} fill="#fff" /></g>; })}
                {[0, 1].map((k) => <polygon key={k} points={pt([30 + k * 130, DP + y - 190, z + HH - 4], [130 + k * 130, DP + y - 190, z + HH - 4], [130 + k * 130, DP + y - 120, z + HH - 4], [30 + k * 130, DP + y - 120, z + HH - 4])} fill="#dfe7ea" stroke="#8ea0aa" strokeWidth={4} />)}{Array.from({length: 7}, (_, k) => <polygon key={k} points={pt([26 + k * 36, DP + y - 270, z + HH - 4], [46 + k * 36, DP + y - 270, z + HH - 4], [46 + k * 36, DP + y - 205, z + HH - 4], [26 + k * 36, DP + y - 205, z + HH - 4])} fill={k % 2 ? '#173f2d' : '#e9c14a'} />)}</g></g>}
            <polygon points={pt([0, DP + y, z], [WD, DP + y, z], [WD, DP + y, z + HH - 5], [0, DP + y, z + HH - 5])} fill="#f7f9fa" />{face(0, DP + y, z, i)}
          </g>;
        };
  return (
    <AbsoluteFill style={{background: '#eef1f3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d3dade" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#55636c" stopOpacity=".5" /><stop offset="1" stopColor="#55636c" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 16}, (_, i) => <g key={i} stroke="#b9c4ca" strokeWidth={2.4} opacity={0.6}><path d={`M${P(-2400 + i * 240, -1200).join(' ')}L${P(-2400 + i * 240, 2000).join(' ')}`} /><path d={`M${P(-2400, -1200 + i * 240).join(' ')}L${P(1500, -1200 + i * 240).join(' ')}`} /></g>)}
        {[[-250, 330, 200], [-560, 380, 150]].map(([x, y], i) => <g key={i}><path d={`M${P(x, y - 700).join(' ')}L${P(x, y).join(' ')}L${P(x + 260, y).join(' ')}`} fill="none" stroke="#b6e04e" strokeWidth={9} strokeLinejoin="round" opacity={0.7} /><path d={`M${P(x, y - 700).join(' ')}L${P(x, y).join(' ')}L${P(x + 260, y).join(' ')}`} fill="none" stroke="#fff" strokeWidth={9} strokeLinejoin="round" pathLength={1} strokeDasharray=".06 .19" strokeDashoffset={-t} /></g>)}
        <ellipse cx={1330} cy={900} rx={470} ry={150} fill="url(#sh)" />
        {/* rangka */}
        <Box x={-20} y={-20} z={-10} w={WD + 40} d={DP + 40} h={18} c={['#dfe5e8', '#9aa8b0', '#7d8b94']} />
        <polygon points={pt([0, 0, 0], [0, DP, 0], [0, DP, N * HH + 20], [0, 0, N * HH + 20])} fill="#c3ccd2" /><polygon points={pt([0, 0, 0], [WD, 0, 0], [WD, 0, N * HH + 20], [0, 0, N * HH + 20])} fill="#aeb9c0" />
        {Array.from({length: N}, (_, i) => blade(i))}
        <Box x={-20} y={-20} z={N * HH + 14} w={WD + 40} d={DP + 40} h={26} c={['#ffffff', '#cfd8dd', '#a3b0b8']} />
        {[[-20, DP + 4], [WD + 4, DP + 4], [WD + 4, -20]].map(([x, y], i) => i === 0 || i === 2 || true ? <g key={i} opacity={i === 1 ? 1 : 0.96}><polygon points={pt([x, y + 16, 0], [x + 16, y + 16, 0], [x + 16, y + 16, N * HH + 16], [x, y + 16, N * HH + 16])} fill="#dbe2e6" /><polygon points={pt([x + 16, y, 0], [x + 16, y + 16, 0], [x + 16, y + 16, N * HH + 16], [x + 16, y, N * HH + 16])} fill="#a3b0b8" /></g> : null)}
        {seq.filter((i) => ext(i) > 0.004).map(blade)}
      </svg>
    </AbsoluteFill>
  );
};
