import {H, mulberry32, useT, W} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
type V = {x: number; y: number; z: number; c: string};
const vx: V[] = [], put = (x: number, y: number, z: number, c: string) => { const o = vx.find((v) => v.x === x && v.y === y && v.z === z); if (o) o.c = c; else vx.push({x, y, z, c}); };
const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: string) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) put(x, y, z, c); };
// lembu: x hadapan ke belakang, z lebar
box(0, 0, 0, 1, 0, 0, 'k'); box(0, 0, 0, 1, 3, 3, 'k'); box(5, 5, 0, 1, 0, 0, 'k'); box(5, 5, 0, 1, 3, 3, 'k');
for (const [x, z] of [[0, 0], [0, 3], [5, 0], [5, 3]]) put(x, 1, z, 'w');
box(0, 5, 2, 4, 0, 3, 'w'); put(1, 4, 3, 'k'); put(2, 4, 3, 'k'); put(1, 3, 3, 'k'); put(2, 4, 2, 'k'); put(1, 4, 2, 'k'); put(4, 2, 3, 'k'); put(4, 3, 3, 'k'); put(5, 2, 3, 'k'); put(4, 4, 0, 'k'); put(5, 4, 0, 'k'); put(5, 4, 1, 'k'); put(5, 3, 1, 'k'); put(5, 3, 0, 'k');
box(6, 7, 4, 6, 1, 2, 'w'); box(8, 8, 4, 4, 1, 2, 'p'); put(6, 6, 2, 'k'); put(6, 6, 0, 'k'); put(6, 6, 3, 'k'); put(6, 7, 0, 'y'); put(6, 7, 3, 'y'); put(3, 2, 1, 'p'); put(-1, 4, 1, 'w'); put(-1, 3, 1, 'k');
const C: Record<string, [string, string, string]> = {w: ['#ffffff', '#dfe3ea', '#c3cad6'], k: ['#4a4a55', '#34343e', '#25252d'], p: ['#ffb3b8', '#f28d95', '#d56f79'], y: ['#ffd84a', '#f0b92c', '#cf971a']};
const U = 62, VH = 58, iso = (x: number, y: number, z: number) => [(x - z) * U * 0.866, (x + z) * U * 0.5 - y * VH] as const;
const r = mulberry32(32), ord = [...vx].sort((a, b) => a.y - b.y || a.z - b.z || a.x - b.x).map((v, i, l) => ({...v, d: i / l.length, sx: (r() - 0.5) * 260, top: !vx.some((q) => q.x === v.x && q.z === v.z && q.y === v.y + 1)})).sort((a, b) => a.x + a.z + a.y * 1.001 - (b.x + b.z + b.y * 1.001));
const Brick: React.FC<{c: string; stud: boolean; face?: boolean}> = ({c, stud, face}) => { const [a, l, d] = C[c], w = U * 0.866, h = U * 0.5; return (
  <g><path d={`M0 0L${w} ${h}L0 ${2 * h}L${-w} ${h}Z`} transform={`translate(0 ${-VH})`} fill={a} /><path d={`M${-w} ${h - VH}L0 ${2 * h - VH}V${2 * h}L${-w} ${h}Z`} fill={l} /><path d={`M${w} ${h - VH}L0 ${2 * h - VH}V${2 * h}L${w} ${h}Z`} fill={d} /><path d={`M${-w} ${h - VH}L0 ${2 * h - VH}L${w} ${h - VH}M0 ${2 * h - VH}V${2 * h}`} stroke="#0002" strokeWidth={2} fill="none" />
    {stud && <><path d={`M-20 ${h - VH - 9}V${h - VH}A20 11 0 0 0 20 ${h - VH}V${h - VH - 9}Z`} fill={l} /><ellipse cy={h - VH - 10} rx={20} ry={11} fill={a} stroke="#0001" strokeWidth={2} /></>}
    {face && <g transform={`translate(${w * 0.5} ${h * 1.5 - VH * 0.5}) skewY(-30)`}><circle r={13} fill="#25252d" /><circle cx={4} cy={-4} r={4} fill="#fff" /></g>}
  </g>); };
export const K332BrickCow: React.FC = () => {
  const t = (useT() + 0.55) % 1, OX = 1090, OY = 600, base: React.ReactNode[] = [];
  for (let x = -3; x < 11; x++) for (let z = -3; z < 7; z++) { const [a, b] = iso(x, 0, z), h = U * 0.5; base.push(<g key={`${x}${z}`} transform={`translate(${a} ${b})`}><path d={`M-20 ${h - 8}V${h}A20 11 0 0 0 20 ${h}V${h - 8}Z`} fill="#2f9a4e" /><ellipse cy={h - 9} rx={20} ry={11} fill="#54c673" /></g>); }
  const cn = [[-3, -3], [11, -3], [11, 7], [-3, 7]].map(([x, z]) => iso(x, 0, z));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k332b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9b8" /><stop offset="1" stopColor="#ffc56e" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k332b)" />
      {[[210, 880, '#e84b3c'], [400, 960, '#2f7fd6'], [120, 700, '#fff']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0 0L108 62L54 93L-54 31Z" fill={c as string} /><path d="M-54 31L54 93V137L-54 75Z" fill="#0002" /><path d="M-54 31L54 93V137L-54 75Z" fill={c as string} opacity={0.75} /><path d="M54 93L108 62V106L54 137Z" fill={c as string} opacity={0.55} />{[[0, 22], [54, 53], [-20, 34], [32, 64]].map(([a, b], k) => <g key={k}><path d={`M${a - 14} ${b - 6}v7a14 8 0 0 0 28 0v-7Z`} fill="#0002" /><ellipse cx={a} cy={b - 7} rx={14} ry={8} fill={c as string} stroke="#0002" strokeWidth={2} /></g>)}</g>)}
      <g transform={`translate(${OX} ${OY})`}>
        <path d={`M${cn.map((p) => `${p[0]} ${p[1] + 34}`).join('L')}Z`} fill="#8a5a1a" opacity={0.3} transform="translate(24 34)" /><path d={`M${cn.map((p) => `${p[0]} ${p[1] + 20}`).join('L')}Z`} fill="#257a3d" /><path d={`M${cn.map((p) => p.join(' ')).join('L')}Z`} fill="#3fb260" />{base}
        <path d={`M${[[-1, 0], [9, 0], [9, 4.6], [-1, 4.6]].map(([x, z]) => iso(x, 0, z).join(' ')).join('L')}Z`} fill="#1c5c2e" opacity={0.3 * S((t - 0.05) / 0.3) * (1 - S((t - 0.75) / 0.2))} />
        {ord.map((v, i) => { const a = Math.min(1, Math.max(0, (t - 0.03 - v.d * 0.34) / 0.09)), out = S((t - 0.72 - (1 - v.d) * 0.16) / 0.1), e = a * a, land = a >= 1 ? 1 : e, y = (1 - land) * -760 - out * 760, sq = a >= 1 && t < 0.72 ? 0 : 0; if (a <= 0 || out >= 1) return null; const [px, py] = iso(v.x, v.y, v.z); return <g key={i} transform={`translate(${px + (1 - land) * v.sx * 0.3 + out * v.sx} ${py + y + sq})`} opacity={Math.min(1, a * 5, (1 - out) * 5)}><Brick c={v.c} stud={v.top || a < 1 || out > 0} face={v.y === 6 && v.x === 7} /></g>; })}
      </g>
    </svg>
  );
};
