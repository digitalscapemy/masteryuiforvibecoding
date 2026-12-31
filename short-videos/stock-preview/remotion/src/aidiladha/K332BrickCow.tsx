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
// maple, walnut, ceri, oak: [atas, kiri, kanan, serat]
const C: Record<string, [string, string, string, string]> = {w: ['#f6e3c3', '#e6cba0', '#cfae7f', '#b98f5a'], k: ['#80563a', '#68432b', '#50321f', '#33200f'], p: ['#dc9a72', '#c67f58', '#a96645', '#8a4a2c'], y: ['#dba85c', '#c48f45', '#a67433', '#7f541f']};
const U = 62, VH = 58, iso = (x: number, y: number, z: number) => [(x - z) * U * 0.866, (x + z) * U * 0.5 - y * VH] as const;
const r = mulberry32(32), ord = [...vx].sort((a, b) => a.y - b.y || a.z - b.z || a.x - b.x).map((v, i, l) => ({...v, d: i / l.length, sx: (r() - 0.5) * 260})).sort((a, b) => a.x + a.z + a.y * 1.001 - (b.x + b.z + b.y * 1.001));
const w = U * 0.866, h = U * 0.5, gr = mulberry32(3320);
type P = [number, number];
// serat kayu pada satu muka: asal o, paksi u (arah serat) dan v
const grain = (o: P, u: P, v: P) => { const at = (a: number, b: number) => `${(o[0] + u[0] * a + v[0] * b).toFixed(1)} ${(o[1] + u[1] * a + v[1] * b).toFixed(1)}`, k = 0.3 + gr() * 0.4, m = 0.25 + gr() * 0.5; let d = ''; for (let i = 0; i < 6; i++) { const b = 0.1 + i * 0.16 + (gr() - 0.5) * 0.05, g = (k - b) * 0.28 * Math.exp(-Math.abs(k - b) * 4); d += `M${at(0.05, b)}C${at(m - 0.15, b)} ${at(m - 0.1, b - g)} ${at(m, b - g)}S${at(m + 0.15, b)} ${at(0.95, b + (gr() - 0.5) * 0.04)}`; } return d; };
const GR = Array.from({length: 9}, () => [grain([0, -VH], [w, h], [-w, h]), grain([-w, h - VH], [w, h], [0, VH]), grain([w, h - VH], [-w, h], [0, VH])]);
const Block: React.FC<{c: string; n: number; face?: boolean}> = ({c, n, face}) => { const [a, l, d, g] = C[c], G = GR[n % 9], tone = ((n * 37) % 11) / 11; return (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d={`M0 ${-VH}L${w} ${h - VH}V${h}L0 ${2 * h}L${-w} ${h}V${h - VH}Z`} fill={d} stroke={g} strokeWidth={3} />
    <path d={`M0 ${-VH}L${w} ${h - VH}L0 ${2 * h - VH}L${-w} ${h - VH}Z`} fill={a} /><path d={`M${-w} ${h - VH}L0 ${2 * h - VH}V${2 * h}L${-w} ${h}Z`} fill={l} />
    <path d={G[0]} stroke={g} strokeWidth={1.6} fill="none" opacity={0.42} /><path d={G[1]} stroke={g} strokeWidth={1.8} fill="none" opacity={0.5} /><path d={G[2]} stroke={g} strokeWidth={1.8} fill="none" opacity={0.55} />
    <path d={`M0 ${-VH}L${w} ${h - VH}V${h}L0 ${2 * h}L${-w} ${h}V${h - VH}Z`} fill={tone > 0.5 ? '#fff' : '#4a2408'} opacity={Math.abs(tone - 0.5) * 0.18} />
    <path d={`M${-w + 3} ${h - VH + 1}L0 ${2 * h - VH}L${w - 3} ${h - VH + 1}M0 ${2 * h - VH}V${2 * h - 3}`} stroke="#fff3da" strokeWidth={3.5} fill="none" opacity={c === 'k' ? 0.28 : 0.6} />
    {face && <g transform={`translate(${w * 0.5} ${h * 1.5 - VH * 0.5}) skewY(-30)`}><circle r={12} fill="#2b190c" /><circle cx={4} cy={-4} r={3.5} fill="#fff3da" /></g>}
  </g>); };
const [CX, CY] = iso(4, 0, 2), RX = 5.9 * U * 1.2247, RY = 5.9 * U * 0.7071;
const LOOSE: [number, number, string, number][] = [[205, 850, 'k', 2], [385, 930, 'w', 5], [130, 985, 'y', 7]];
export const K332BrickCow: React.FC = () => {
  const t = (useT() + 0.55) % 1, OX = 1090, OY = 600;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k332b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef0e6" /><stop offset="1" stopColor="#c9d3c0" /></linearGradient>
        <linearGradient id="k332r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a87a4a" /><stop offset="0.45" stopColor="#c99a66" /><stop offset="1" stopColor="#7c5530" /></linearGradient>
        <clipPath id="k332c"><ellipse cx={CX} cy={CY} rx={RX} ry={RY} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#k332b)" />
      {LOOSE.map(([x, y, c, n], i) => <g key={i} transform={`translate(${x} ${y})`}><path d={`M${-w} ${h}L0 ${2 * h}L${w} ${h}L${w + 58} ${h + 26}L58 ${2 * h + 26}Z`} fill="#5d6b52" opacity={0.28} /><Block c={c} n={n} /></g>)}
      <g transform={`translate(${OX} ${OY})`}>
        <ellipse cx={CX + 34} cy={CY + 52} rx={RX} ry={RY} fill="#5d6b52" opacity={0.3} />
        <path d={`M${CX - RX} ${CY}v26a${RX} ${RY} 0 0 0 ${2 * RX} 0v-26Z`} fill="url(#k332r)" /><ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="#deb886" />
        <g clipPath="url(#k332c)" fill="none" stroke="#a9794a">{Array.from({length: 26}, (_, i) => { const y = CY - RY + i * (2 * RY / 25), b = 16 * Math.sin(i * 1.7); return <path key={i} d={`M${CX - RX} ${y}C${CX - RX * 0.4} ${y + b} ${CX + RX * 0.2} ${y - b} ${CX + RX} ${y + b * 0.4}`} strokeWidth={i % 3 ? 2 : 4} opacity={i % 3 ? 0.35 : 0.22} />; })}</g>
        <ellipse cx={CX} cy={CY} rx={RX - 5} ry={RY - 3} fill="none" stroke="#f6deb6" strokeWidth={5} opacity={0.7} />
        <path d={`M${[[0, 0], [8.6, 0], [8.6, 4.5], [0, 4.5]].map(([x, z]) => iso(x, 0, z).join(' ')).join('L')}Z`} fill="#5a3515" opacity={0.32 * S((t - 0.05) / 0.3) * (1 - S((t - 0.75) / 0.2))} />
        {ord.map((v, i) => { const a = Math.min(1, Math.max(0, (t - 0.03 - v.d * 0.34) / 0.09)), out = S((t - 0.72 - (1 - v.d) * 0.16) / 0.1), land = a * a; if (a <= 0 || out >= 1) return null; const [px, py] = iso(v.x, v.y, v.z); return <g key={i} transform={`translate(${px + (1 - land) * v.sx * 0.3 + out * v.sx} ${py - (1 - land) * 760 - out * 760})`} opacity={Math.min(1, a * 5, (1 - out) * 5)}><Block c={v.c} n={i} face={v.y === 6 && v.x === 7} /></g>; })}
      </g>
    </svg>
  );
};
