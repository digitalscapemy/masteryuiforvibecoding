import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Pixel art: lima robot berlainan bentuk melompat bergilir mengelilingi glob rangkaian. Grid 10 px. */
const PX = 10, C: Record<string, string> = {k: '#1a1033', w: '#fff4ff', g: '#63f2a0', G: '#1fa46c', p: '#ff6fb5', P: '#c23a86', b: '#5fc4ff', B: '#2f7fd0', y: '#ffd75e', Y: '#d9962a', o: '#ff9a4f', O: '#c9602a', s: '#b9b4dd', S: '#7a72b4', c: '#8ffcff', d: '#3a2b6e'};
const BOT = [
  ['....k....', '....y....', '.kkkkkkk.', '.kpppppk.', '.kpcpcpk.', '.kpcpcpk.', '.kpppppk.', '.kPwwwPk.', '.kkkkkkk.', 'kpppppppk', 'kpPyyyPpk', 'kpPyyyPpk', 'k.kpppk.k', '..kP.Pk..', '..kk.kk..'],
  ['.k.....k.', '.g.....g.', '..kkkkk..', '.kgggggk.', 'kgwkgwkgk', 'kgwkgwkgk', 'kgggggggk', 'kGkkkkkGk', '.kGGGGGk.', '..kkkkk..', '.kgggggk.', 'kgkgGgkgk', 'k.kgggk.k', '..kG.Gk..', '.kkk.kkk.'],
  ['...kkk...', '..kbbbk..', '.kbbbbbk.', 'kbbkkkbbk', 'kbkcccckk', 'kbbkkkbbk', '.kBBBBBk.', '.kkkkkkk.', 'kbbbbbbbk', 'kbBwBwBbk', 'kbBBBBBbk', '.kbbbbbk.', '.kkkkkkk.', '.kSkSkSk.', '.kkkkkkk.'],
  ['..k...k..', '..y...y..', 'kkkkkkkkk', 'kyyyyyyyk', 'kykkykkyk', 'kykwykwyk', 'kyyyyyyyk', 'kYYkkkYYk', 'kkkkkkkkk', '.kyyyyyk.', 'kkyYoYykk', 'kykyyykyk', '..kyyyk..', '..kY.Yk..', '..kk.kk..'],
  ['....k....', '...kok...', '..kkkkk..', '.koooook.', '.kokokok.', '.koooook.', '.kOOOOOk.', '..kkkkk..', '.koooook.', 'kokwwwkok', 'kokwpwkok', 'kkkwwwkkk', '..koook..', '..kO.Ok..', '.kkk.kkk.'],
];
const Spr: React.FC<{m: string[]; x: number; y: number}> = ({m, x, y}) => <g transform={`translate(${Math.round(x / PX) * PX} ${Math.round(y / PX) * PX})`}>{m.flatMap((r, j) => { const o: React.ReactNode[] = []; for (let i = 0; i < r.length;) { let n = i; while (n < r.length && r[n] === r[i]) n++; if (r[i] !== '.') o.push(<rect key={`${i}-${j}`} x={i * 2 * PX} y={j * 2 * PX} width={(n - i) * 2 * PX + 0.5} height={2 * PX + 0.5} fill={C[r[i]]} />); i = n; } return o; })}</g>;
export const Y440RobotHuddle: React.FC = () => {
  const t0 = useT(), t = Math.floor(t0 * 120) / 120, GX = 960, GY = 560;
  const cells: React.ReactNode[] = []; const R = 17;
  for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const x = i + 0.5, y = j + 0.5, d = Math.hypot(x, y); if (d > R) continue; const z = Math.sqrt(R * R - d * d), la = Math.asin(y / R), lo = Math.atan2(x, z) / (Math.PI * 2) + t, ln = Math.abs((((lo * 12) % 1) + 1) % 1 - 0.5) > 0.42 - 0.0, lt = Math.abs((((la / Math.PI) * 6 + 0.5) % 1 + 1) % 1 - 0.5) > 0.4, nd = ln && lt, q = Math.sin(Math.floor(lo * 12 + 0.5) * 5.3 + Math.floor((la / Math.PI) * 6 + 0.5) * 9.1), li = (z * 0.7 - x * 0.35 - y * 0.55) / R; cells.push(<rect key={`${i},${j}`} x={GX + i * PX} y={GY + j * PX} width={PX + 0.5} height={PX + 0.5} fill={d > R - 1.1 ? '#1a1033' : nd ? (q > 0.2 ? '#ffd75e' : '#ff6fb5') : ln || lt ? '#8ffcff' : li > 0.62 ? '#4f8fe8' : li > 0.2 ? '#3a62c4' : '#2a3f96'} />); }
  const pos: [number, number][] = [[250, 640], [500, 720], [870, 770], [1240, 720], [1490, 640]];
  const jump = (i: number) => { const e = (((t * 2 - i / 5) % 1) + 1) % 1; return e < 0.22 ? 130 * Math.sin((Math.PI * e) / 0.22) : 0; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#2b1a5c'}} shapeRendering="crispEdges">
      {['#1c1145', '#241650', '#2f1c63', '#3e2478', '#54308e', '#713da0'].map((c, i) => <rect key={c} y={i * 120} width={W} height={130} fill={c} />)}
      {Array.from({length: 60}, (_, i) => { const s = i % 7 === 0 ? 20 : 10; return <rect key={i} x={(((i * 397) % 1920) / 10 | 0) * 10} y={(((i * 211) % 560) / 10 | 0) * 10} width={s} height={s} fill={i % 5 ? '#c9b8ff' : '#ffd75e'} opacity={wave(t, 1 + (i % 4), i * 0.17) > -0.3 ? 0.9 : 0.2} />; })}
      {/* bandar pixel */}
      {Array.from({length: 24}, (_, i) => { const h = 100 + ((i * 73) % 19) * 10; return <g key={i}><rect x={i * 80} y={720 - h} width={80} height={h} fill={i % 2 ? '#33206a' : '#2a1a5a'} />{[0, 1, 2, 3, 4, 5].map((k) => k * 40 + 30 < h && <rect key={k} x={i * 80 + 20 + (k % 2) * 30} y={720 - h + 20 + k * 40} width={10} height={20} fill={(i * 3 + k * 5 + Math.floor(t * 4)) % 4 ? '#ffd75e' : '#54308e'} opacity={0.85} />)}</g>; })}
      {/* dek */}
      <rect y={720} width={W} height={360} fill="#1f7f7a" />{Array.from({length: 9}, (_, j) => Array.from({length: 25}, (_, i) => (i + j) % 2 === 0 && <rect key={`${i}-${j}`} x={i * 80 - 40} y={720 + j * 40} width={80} height={40} fill="#27938a" />))}<rect y={720} width={W} height={10} fill="#8ffcff" />
      {/* alas glob */}
      <rect x={820} y={730} width={280} height={30} fill="#1a1033" /><rect x={860} y={700} width={200} height={40} fill="#7a72b4" /><rect x={860} y={700} width={200} height={10} fill="#b9b4dd" />
      {Array.from({length: 7}, (_, i) => { const a = Math.floor(((t * 4 + i / 7) % 1) * 10); return <g key={i} opacity={a > 7 ? 0.3 : 0.9}>{[-1, 1].map((s) => <rect key={s} x={Math.round((GX + s * (200 + a * 20) * Math.cos(i * 0.9 - 2.6)) / 10) * 10} y={Math.round((GY - 40 + (200 + a * 20) * Math.sin(i * 0.9 - 2.6)) / 10) * 10} width={10} height={10} fill={i % 2 ? '#8ffcff' : '#ff6fb5'} />)}</g>; })}
      {cells}
      {[0, 4, 1, 3, 2].map((i) => { const [x, y] = pos[i], j = jump(i); return <g key={i}><rect x={x + 10} y={y + 290} width={160} height={20} fill="#0f4a4c" /><rect x={x + 30} y={y + 280} width={120} height={40} fill="#0f4a4c" opacity={j > 40 ? 0.4 : 1} /><Spr m={BOT[i]} x={x} y={y - j} />{j > 60 && [0, 1].map((k) => <rect key={k} x={x + 20 + k * 130} y={y + 270} width={20} height={10} fill="#d8fff4" />)}</g>; })}
    </svg>
  );
};
