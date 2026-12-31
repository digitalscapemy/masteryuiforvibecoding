import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Trek guli kinetik pastel: guli bergolek turun, U-turn, dan naik semula dengan lif cawan. */
type Pt = [number, number];
const RB = 27, LX = 250, X0 = 400, X1 = 1130;
const Y = [250, 330, 474, 554, 698, 778, 880, 930];
const line = (a: Pt, b: Pt, n = 40): Pt[] => Array.from({length: n}, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
const arc = (cx: number, cy: number, r: number, a0: number, a1: number, n = 30): Pt[] => Array.from({length: n}, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
const PATH: Pt[] = [
  ...line([LX, 226], [X0, Y[0]], 12), ...line([X0, Y[0]], [X1, Y[1]]), ...arc(X1, (Y[1] + Y[2]) / 2, (Y[2] - Y[1]) / 2, -Math.PI / 2, Math.PI / 2),
  ...line([X1, Y[2]], [X0, Y[3]]), ...arc(X0, (Y[3] + Y[4]) / 2, (Y[4] - Y[3]) / 2, -Math.PI / 2, -Math.PI * 1.5),
  ...line([X0, Y[4]], [X1, Y[5]]), ...arc(X1, (Y[5] + Y[6]) / 2, (Y[6] - Y[5]) / 2, -Math.PI / 2, Math.PI / 2), ...line([X1, Y[6]], [LX, Y[7]]), ...line([LX, Y[7]], [LX, 226]), [LX, 226],
];
const LIFT = PATH.length - 41, NB = 8;
const {TM, DS} = (() => {
  const T = [0], D = [0];
  for (let i = 1; i < PATH.length; i++) { const d = Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]); D.push(D[i - 1] + d); T.push(T[i - 1] + d / (i > LIFT ? 0.62 : 0.8 + 0.45 * Math.min(1, Math.max(0, (i % 70) / 70)))); }
  return {TM: T.map((v) => v / T[T.length - 1]), DS: D.map((v) => v / D[D.length - 1])};
})();
const at = (u: number) => { const q = ((u % 1) + 1) % 1; let i = 1; while (i < TM.length - 1 && TM[i] < q) i++; const f = (q - TM[i - 1]) / (TM[i] - TM[i - 1] || 1); return {x: PATH[i - 1][0] + (PATH[i][0] - PATH[i - 1][0]) * f, y: PATH[i - 1][1] + (PATH[i][1] - PATH[i - 1][1]) * f, d: DS[i - 1] + (DS[i] - DS[i - 1]) * f, lift: i > LIFT}; };
const vL = (Y[7] - 226) / (1 - TM[LIFT]), GAP = vL / NB;
const BC = ['#e4574d', '#2f7f86', '#f2b13c', '#6c5aa8', '#e98a3f', '#4f9a6c', '#d9638a', '#3d6fb0'];
const rail = (a: Pt, b: Pt) => `M${a[0]} ${a[1] + RB + 9}L${b[0]} ${b[1] + RB + 9}`;
const star8 = (r: number, q = 0.72) => 'M' + Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, R = i % 2 ? r * q : r; return `${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join('L') + 'Z';

export const M457MarbleRun: React.FC = () => {
  const t = useT();
  const UT = (cx: number, y0: number, y1: number, s: number) => { const r = (y1 - y0) / 2 + RB + 9, cy = (y0 + y1) / 2; return `M${cx} ${cy - r}A${r} ${r} 0 0 ${s} ${cx} ${cy + r}`; };
  const rails = [rail([X0 - 90, Y[0] - 14], [X1, Y[1]]), rail([X1, Y[2]], [X0, Y[3]]), rail([X0, Y[4]], [X1, Y[5]]), rail([X1, Y[6]], [LX + 26, Y[7]])];
  const wheels: [number, number, number, number, string][] = [[720, 402, 58, 1, '#f2b13c'], [860, 626, 58, -1, '#e4574d'], [640, 836, 46, 1, '#6c5aa8']];
  const all = (sh: boolean) => (
    <g>
      {rails.map((d, i) => <path key={i} d={d} strokeWidth={16} strokeLinecap="round" stroke={sh ? '#8a5a44' : '#fffaf0'} />)}
      {[UT(X1, Y[1], Y[2], 1), UT(X0, Y[3], Y[4], 0), UT(X1, Y[5], Y[6], 1)].map((d, i) => <path key={i} d={d} strokeWidth={18} strokeLinecap="round" fill="none" stroke={sh ? '#8a5a44' : ['#2f7f86', '#e4574d', '#f2b13c'][i]} />)}
      {wheels.map(([x, y, r, k, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${360 * t * 2 * k})`}><path d={star8(r)} fill={sh ? '#8a5a44' : c} />{!sh && <><path d={star8(r * 0.6)} fill="#fffaf0" opacity={0.85} /><circle r={r * 0.2} fill={c} /></>}</g>)}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#f7cdb4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe3cf" /><stop offset=".5" stopColor="#f9cfb5" /><stop offset="1" stopColor="#eeb397" /></linearGradient>
          <radialGradient id="ba" cx=".33" cy=".28" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".25" stopColor="#fff" stopOpacity=".12" /><stop offset=".7" stopColor="#000" stopOpacity=".05" /><stop offset="1" stopColor="#1b0b12" stopOpacity=".5" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#86a893" /><stop offset=".4" stopColor="#c4dac6" /><stop offset="1" stopColor="#7a9c87" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w)" />
        {/* lengkung panel dinding */}
        <path d="M150 1080V430C150 220 420 120 700 20C980 120 1250 220 1250 430V1080Z" fill="#fbdcc7" /><path d="M150 1080V430C150 220 420 120 700 20C980 120 1250 220 1250 430V1080" fill="none" stroke="#e79f80" strokeWidth={5} opacity={0.6} /><path d="M186 1080V446C186 250 440 160 700 66C960 160 1214 250 1214 446V1080" fill="none" stroke="#e79f80" strokeWidth={2.5} opacity={0.5} />
        <g transform="translate(1590 330)" opacity={0.28}><path d="M20 -120A130 130 0 1 0 120 60A108 108 0 1 1 20 -120Z" fill="#fff6ea" /></g>
        {/* tiang sokong */}
        <g stroke="#c98465" strokeWidth={8} strokeLinecap="round">{[[520, 1], [980, 1]].map(([x], i) => <path key={i} d={`M${x} 250V990`} opacity={0.55} />)}</g>
        <g transform="translate(16 26)" opacity={0.22} fill="none">{all(true)}</g>
        <rect x={0} y={990} width={W} height={90} fill="#e39c7d" /><rect x={0} y={990} width={W} height={8} fill="#fff1e2" opacity={0.7} />
        {/* lif */}
        <rect x={LX - 60} y={176} width={96} height={818} rx={46} fill="#8a5a44" opacity={0.2} transform="translate(20 22)" />
        <rect x={LX - 62} y={170} width={96} height={826} rx={46} fill="url(#tb)" /><rect x={LX - 40} y={196} width={52} height={774} rx={26} fill="#5f806d" opacity={0.55} />
        {Array.from({length: 12}, (_, i) => { const y = 930 + 60 - ((((t * NB + i) % 12) + 12) % 12) * GAP; return y > 205 && y < 965 ? <rect key={i} x={LX - 40} y={y} width={52} height={4} fill="#dbeadb" opacity={0.6} /> : null; })}
        <g transform={`translate(${LX - 14} 214) rotate(${-360 * t * 4})`}><path d={star8(34)} fill="#f2b13c" /><circle r={9} fill="#7b4a2f" /></g><g transform={`translate(${LX - 14} 952) rotate(${-360 * t * 4})`}><path d={star8(34)} fill="#f2b13c" /><circle r={9} fill="#7b4a2f" /></g>
        <g fill="none">{all(false)}</g>
        <g stroke="#e3cdb6" strokeWidth={3} strokeLinecap="round">{rails.map((d, i) => <path key={i} d={d} transform="translate(0 6)" />)}</g>
        {Array.from({length: NB}, (_, i) => {
          const p = at(t + i / NB);
          return <g key={i}>
            {p.lift && <path d={`M${LX - 40} ${p.y + 4}Q${LX - 40} ${p.y + 40} ${LX} ${p.y + 38}Q${LX + 40} ${p.y + 40} ${LX + 40} ${p.y + 4}`} fill="#2f7f86" stroke="#1f5a60" strokeWidth={4} opacity={Math.min(1, (930 - p.y) / 30 + 0.1, (p.y - 226) / 30 + 0.1)} />}
            <ellipse cx={p.x + 12} cy={p.y + 18} rx={RB} ry={RB} fill="#7b3f2c" opacity={0.2} />
            <g transform={`translate(${p.x} ${p.y})`}><circle r={RB} fill={BC[i]} /><g transform={`rotate(${360 * 26 * p.d})`}><path d={`M${-RB} 0A${RB} ${RB} 0 0 1 ${RB} 0Q0 ${-RB * 0.7} ${-RB} 0Z`} fill="#fff3df" opacity={0.9} /><path d={star8(8)} transform="translate(0 12)" fill="#fff3df" /></g><circle r={RB} fill="url(#ba)" /></g>
          </g>;
        })}
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${[590, 870, 1000][i]} ${[196, 238, 0][i] || 672}) scale(${1 + 0.05 * wave(t, 8, i * 0.3)})`}><path d="M10 -26A28 28 0 1 0 26 14A23 23 0 1 1 10 -26Z" fill={['#e4574d', '#2f7f86', '#f2b13c'][i]} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
