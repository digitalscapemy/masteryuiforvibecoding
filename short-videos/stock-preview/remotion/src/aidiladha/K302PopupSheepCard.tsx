import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type V = [number, number];
const D = 520, HW = 620;
/** Kamera: pandang ke bawah 32 darjah. Titik dunia (x, y atas, z ke belakang). */
const cam = (x: number, y: number, z: number): V => {
  const p = 0.5, c = Math.cos(p), s = Math.sin(p), Y = y - 120, Z = z + 260, yy = Y * c + Z * s, zz = -Y * s + Z * c + 1750;
  return [960 + (x * 1750) / zz, 640 - (yy * 1750) / zz];
};
const P = (p: V[]) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z';
const hill = (seed: number, base: number, amp: number, k: number): V[] => [[-HW + 30, 0] as V, ...Array.from({length: 41}, (_, i) => { const x = -HW + 30 + (i / 40) * (2 * HW - 60); return [x, base + amp * Math.sin((i / 40) * k + seed) + amp * 0.3 * Math.sin((i / 40) * k * 2.7 + seed * 2)] as V; }), [HW - 30, 0] as V];
const ring = (cx: number, cy: number, rx: number, ry: number, bump = 0, n = 0): V[] => Array.from({length: 64}, (_, i) => { const a = (i / 64) * TAU, b = 1 + bump * Math.abs(Math.sin((a * n) / 2)); return [cx + Math.cos(a) * rx * b, cy + Math.sin(a) * ry * b]; });
const rnd = mulberry32(4), stars = Array.from({length: 16}, () => [-540 + rnd() * 1080, 300 + rnd() * 190, rnd()]);

export const K302PopupSheepCard: React.FC = () => {
  const t = useT(), o = 0.5 + 0.5 * Math.cos(TAU * t), ease = Math.min(1, Math.pow(o, 0.55) * 1.06), a = 0.42 + ease * 1.2;
  const L = (d: number) => (q: V): V => cam(q[0], q[1] * Math.sin(a), -d - q[1] * Math.cos(a));
  const sheet = (d: number, pts: V[], fill: string, dark: string) => { const f = L(d); return <g><path d={P(pts.map((q) => { const [x, y] = f(q); return [x + 7, y + 9] as V; }))} fill="#1f3a2e" opacity={0.16} /><path d={P(pts.map(f))} fill={fill} stroke={dark} strokeWidth={2.5} strokeLinejoin="round" /></g>; };
  const sheep = (d: number, x: number, y: number, s: number, dir: number, ph: number) => {
    const f = L(d), n = wave(t, 3, ph) * 5, S = (p: V[]) => P(p.map((q) => f([x + q[0] * s * dir, y + q[1] * s])));
    return <g>
      {[-38, -18, 20, 40].map((lx) => <path key={lx} d={S([[lx - 6, -8], [lx + 6, -8], [lx + 6, 44], [lx - 6, 44]])} fill="#3d4a44" />)}
      <path d={S(ring(0, 66, 60, 40, 0.14, 11))} fill="#fffaf0" stroke="#d9cfba" strokeWidth={2} />
      <path d={S(ring(66, 84 + n, 21, 28))} fill="#3d4a44" /><path d={S(ring(46, 104 + n, 17, 7))} fill="#2c3732" /><path d={S(ring(60, 108 + n, 22, 13, 0.2, 7))} fill="#fffaf0" />
      <path d={S(ring(73, 90 + n, 3.4, 3.4))} fill="#fff" />
    </g>;
  };
  const tree = (d: number, x: number, y: number, s: number) => { const f = L(d), S = (p: V[]) => P(p.map((q) => f([x + q[0] * s, y + q[1] * s]))); return <g><path d={S([[-7, 0], [7, 0], [5, 70], [-5, 70]])} fill="#8a6748" /><path d={S(ring(0, 112, 40, 62))} fill="#5f8a63" stroke="#48704f" strokeWidth={2} /><path d={S(ring(10, 112, 22, 50))} fill="#7aa577" /></g>; };
  const back = L(0), sun = wave(t, 1, 0.75) * 12;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="k302t" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor="#f6ead6" /><stop offset="1" stopColor="#d9bf9a" /></radialGradient>
        <radialGradient id="k302s"><stop offset="0" stopColor="#5d4426" stopOpacity="0.5" /><stop offset="0.7" stopColor="#5d4426" stopOpacity="0.25" /><stop offset="1" stopColor="#5d4426" stopOpacity="0" /></radialGradient>
        <linearGradient id="k302b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe3da" /><stop offset="1" stopColor="#f7efdc" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k302t)" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${120 * i + 40}Q960 ${120 * i + 60 + (i % 3) * 8} 1920 ${120 * i + 30}`} stroke="#b9976a" strokeOpacity={0.16} strokeWidth={3} fill="none" />)}
      <ellipse cx={985} cy={850} rx={900} ry={210} fill="url(#k302s)" />
      <path d={P([[-HW, -D], [HW, -D], [HW, 0], [-HW, 0]].map(([x, z]) => { const q = cam(x, -8, z); return [q[0], q[1] + 8] as V; }))} fill="#c9b891" />
      <path d={P([[-HW, -D], [HW, -D], [HW, 0], [-HW, 0]].map(([x, z]) => cam(x, 0, z)))} fill="#8fb88c" stroke="#fffaf0" strokeWidth={5} />
      <path d={P(([[-HW, 0], [HW, 0], [HW, 520], [-HW, 520]] as V[]).map(back))} fill="url(#k302b)" stroke="#fffaf0" strokeWidth={6} />
      {stars.map(([x, y, p], i) => { const r = 7 * (0.7 + 0.5 * wave(t, 2, p)); return <path key={i} d={P(Array.from({length: 8}, (_, j) => back([x + Math.cos((j / 8) * TAU) * (j % 2 ? r * 0.4 : r * 1.6), y + Math.sin((j / 8) * TAU) * (j % 2 ? r * 0.4 : r * 1.6)])))} fill="#e2b552" />; })}
      {sheet(70, ring(210, 330 + sun, 92, 92, 0.1, 16), '#f3c25a', '#d99c36')}
      {sheet(110, hill(0.4, 210, 60, 5.2), '#b9d3b4', '#93b591')}
      {tree(170, -430, 150, 1.25)}{tree(170, -340, 170, 1)}{tree(170, 470, 150, 1.3)}
      {sheet(200, hill(2.6, 140, 40, 6.4), '#8fb88c', '#6f9a70')}
      {sheep(260, -190, 116, 1.05, 1, 0)}{sheep(260, 330, 96, 0.95, -1, 0.4)}
      {sheet(300, hill(4.4, 84, 22, 7), '#6d9f73', '#527f5a')}
      {sheep(370, 60, 46, 1.5, 1, 0.2)}
      {sheet(420, hill(1.1, 34, 14, 10), '#4f8460', '#3b684b')}
    </svg>
  );
};
