import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;

/** Bilik bedah dilihat tegak dari atas: lengan lampu berputar, bulatan cahaya bergerak, troli meluncur. */
export const D098TheatrePlan: React.FC = () => {
  const t = useT(), cx = 960, cy = 560, a1 = -40 + 26 * wave(t, 1), a2 = 150 + 30 * wave(t, 1, 0.3), rad = (d: number) => (d * Math.PI) / 180;
  const L1 = [cx + 210 * Math.cos(rad(a1)), cy + 210 * Math.sin(rad(a1))], L2 = [cx + 190 * Math.cos(rad(a2)), cy + 190 * Math.sin(rad(a2))];
  const Sd: React.FC<{x: number; y: number; w: number; h: number; c: string; r?: number; s?: number}> = ({x, y, w, h, c, r = 14, s = 12}) => <g><rect x={x + s} y={y + s * 1.3} width={w} height={h} rx={r} fill="#04201c" opacity={0.35} /><rect x={x} y={y} width={w} height={h} rx={r} fill={c} /></g>;
  return (
    <Sv bg="#164a42">
      <defs><R id="lt" s="0 #fffef0 .95, .5 #f2ffe9 .5, .85 #d9ffe9 .2, 1 #d9ffe9 0" /><R id="v" r={0.75} s=".35 #03130f 0, 1 #03130f .75" /><R id="lm" s="0 #ffffff, .7 #e4eeee, 1 #a9bdbd" /></defs>
      {N(16).map((i) => N(9).map((j) => <rect key={`${i}${j}`} x={i * 122 - 10} y={j * 122 - 4} width={119} height={119} fill={(i + j) % 2 ? '#1f5f54' : '#1b564c'} />))}<circle cx={cx} cy={cy} r={410} fill="none" stroke="#3f9a86" strokeWidth={7} strokeDasharray="40 22" opacity={0.7} transform={`rotate(${t * 360 / 41.55 * 2} ${cx} ${cy})`} />
      {/* rak dinding */}
      <Sd x={-30} y={-30} w={1980} h={92} c="#d5e4e0" r={0} />{N(12).map((i) => <rect key={i} x={40 + i * 158} y={2} width={138} height={42} rx={8} fill={['#7fc9b5', '#f2f7f5', '#f2b45a'][i % 3]} />)}
      {/* mesin bius */}
      <Sd x={420} y={200} w={190} h={150} c="#eaf1f0" /><rect x={436} y={214} width={94} height={62} rx={8} fill="#0f2b2b" /><path d={N(40).map((i) => `${i ? 'L' : 'M'}${440 + i * 2.2} ${246 - 20 * Math.exp(-(((mod(i / 20 - t * 5) - 0.5) / 0.08) ** 2))}`).join('')} stroke="#6dffb8" strokeWidth={4} fill="none" /><circle cx={572} cy={246} r={24} fill="#7fc9b5" /><circle cx={572} cy={246} r={9 + 8 * (0.5 + 0.5 * wave(t, 3))} fill="#fff" />{[0, 1, 2].map((i) => <circle key={i} cx={456 + i * 42} cy={314} r={13} fill={['#f2b45a', '#5fa8d8', '#d86a5a'][i]} />)}<path d={`M600 330Q700 ${300 + 14 * wave(t, 2)} 780 ${430}T${cx - 30} ${cy - 220}`} stroke="#04201c" strokeWidth={17} opacity={0.35} fill="none" transform="translate(9 14)" /><path d={`M600 330Q700 ${300 + 14 * wave(t, 2)} 780 430T${cx - 30} ${cy - 220}`} stroke="#a9d8f0" strokeWidth={14} fill="none" />
      {/* meja bedah */}
      <Sd x={cx - 100} y={cy - 300} w={200} h={600} c="#c9d6d5" r={36} s={20} /><rect x={cx - 88} y={cy - 288} width={176} height={576} rx={28} fill="#2f8f7a" /><rect x={cx - 88} y={cy - 110} width={176} height={398} rx={24} fill="#46b39b" /><path d={`M${cx - 80} ${cy - 40}Q${cx} ${cy - 10} ${cx + 80} ${cy - 46}M${cx - 80} ${cy + 110}Q${cx - 10} ${cy + 80} ${cx + 80} ${cy + 116}`} stroke="#2f8f7a" strokeWidth={9} fill="none" opacity={0.6} /><rect x={cx - 58} y={cy - 272} width={116} height={96} rx={34} fill="#f7fbfa" /><rect x={cx - 48} y={cy + 6} width={96} height={82} rx={13} fill="#fff" opacity={0.9} /><Sd x={cx - 196} y={cy - 80} w={98} h={44} c="#c9d6d5" /><Sd x={cx + 98} y={cy - 80} w={98} h={44} c="#c9d6d5" />
      {/* troli alat */}
      <g transform={`translate(${1270 + 44 * wave(t, 1, 0.1)} ${470 + 20 * wave(t, 1, 0.35)}) rotate(${5 * wave(t, 1)})`}><Sd x={0} y={0} w={300} h={190} c="#b9c9cb" /><rect x={12} y={12} width={276} height={166} rx={9} fill="#5fbfa9" />{N(8).map((i) => <g key={i}><path d={`M${36 + i * 32} 34V${[140, 120, 150, 110, 146, 128, 150, 116][i]}`} stroke="#eef4f5" strokeWidth={8} strokeLinecap="round" />{i % 2 === 0 && <circle cx={36 + i * 32} cy={[150, 0, 160, 0, 156, 0, 160][i]} r={8} fill="none" stroke="#eef4f5" strokeWidth={5} />}</g>)}</g>
      <g transform={`translate(${470 - 26 * wave(t, 1, 0.2)} ${760})`}><Sd x={0} y={0} w={170} h={170} c="#eaf1f0" r={85} /><circle cx={85} cy={85} r={66} fill="#a9c4c0" /><path d={`M85 85m-44 0a44 44 0 1 0 88 0a44 44 0 1 0 -88 0`} fill="#5fa8d8" opacity={0.8} /><circle cx={85} cy={85} r={26 + 12 * mod(t * 4)} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - mod(t * 4)} /></g>
      {[[1330, 860], [700, 880]].map(([x, y], i) => <g key={i} transform={`rotate(${40 * wave(t, 1, i / 2)} ${x} ${y})`}><circle cx={x + 9} cy={y + 14} r={62} fill="#04201c" opacity={0.35} />{N(5).map((q) => <path key={q} d={`M${x} ${y}L${x + 66 * Math.cos((q / 5) * TAU)} ${y + 66 * Math.sin((q / 5) * TAU)}`} stroke="#8fa5a3" strokeWidth={13} strokeLinecap="round" />)}<circle cx={x} cy={y} r={48} fill="#26433f" /><circle cx={x} cy={y} r={36} fill="#3a5f59" /></g>)}
      <ellipse cx={cx + 40 * wave(t, 1)} cy={cy + 20 + 30 * wave(t, 1, 0.25)} rx={330} ry={310} fill="url(#lt)" opacity={0.6 + 0.06 * wave(t, 3)} />
      {/* lengan lampu */}
      {[[L1, 108, a1], [L2, 84, a2]].map(([q, r, a], i) => { const [x, y] = q as number[], R0 = r as number; return <g key={i}><path d={`M${cx} ${cy}L${x} ${y}`} stroke="#04201c" strokeWidth={26} opacity={0.3} transform="translate(26 40)" /><circle cx={x + 34} cy={y + 52} r={R0} fill="#04201c" opacity={0.3} /><path d={`M${cx} ${cy}L${x} ${y}`} stroke="#8fa5a3" strokeWidth={24} strokeLinecap="round" /><path d={`M${cx} ${cy}L${x} ${y}`} stroke="#f2f8f7" strokeWidth={13} strokeLinecap="round" /><circle cx={x} cy={y} r={R0} fill="url(#lm)" stroke="#8fa5a3" strokeWidth={4} />{N(6).map((k) => <path key={k} d={`M${x} ${y}L${x + R0 * 0.8 * Math.cos(rad((a as number) + k * 60))} ${y + R0 * 0.8 * Math.sin(rad((a as number) + k * 60))}`} stroke="#a9bdbd" strokeWidth={6} />)}<circle cx={x} cy={y} r={R0 * 0.26} fill="#3f9a86" /><path d={`M${x + R0 * 0.8 * Math.cos(rad((a as number) + 90))} ${y + R0 * 0.8 * Math.sin(rad((a as number) + 90))}L${x + R0 * 1.25 * Math.cos(rad((a as number) + 90))} ${y + R0 * 1.25 * Math.sin(rad((a as number) + 90))}`} stroke="#3f9a86" strokeWidth={14} strokeLinecap="round" /></g>; })}<circle cx={cx} cy={cy} r={38} fill="#eaf1f0" stroke="#8fa5a3" strokeWidth={6} />
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
