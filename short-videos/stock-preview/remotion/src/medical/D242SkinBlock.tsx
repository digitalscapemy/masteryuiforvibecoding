import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isometrik: blok kulit tiga lapisan, rambut bergoyang, kelenjar peluh menghantar titis ke permukaan, salur darah berdenyut. */
const C = Math.cos(Math.PI / 6), S = 0.5, A = 430, B = 430;
const P = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * S - z];
const p = (x: number, y: number, z = 0) => P(x, y, z).map((v) => v.toFixed(1)).join(' ');
const r = mulberry32(64);
const HAIR = [[90, 120], [220, 70], [330, 170], [150, 260], [290, 320], [80, 370], [370, 70], [390, 330], [200, 190]].map(([x, y]) => ({x, y, h: 170 + r() * 90, p: r()}));
const PORE = [[150, 60], [270, 210], [360, 250], [110, 200], [230, 380], [320, 110]].map(([x, y]) => ({x, y, p: r()}));
// lapisan: tinggi z atas, bawah, warna kiri, kanan
const LY = [[0, -46, '#f3b98f', '#e0a077'], [-46, -230, '#f28d86', '#dd736f'], [-230, -380, '#ffd98a', '#efc168']] as const;
export const D242SkinBlock: React.FC = () => {
  const t = useT();
  // garis sempadan beralun pada muka kiri (y=B, x 0..A) dan kanan (x=A, y B..0)
  const wav = (z: number, amp: number) => ({l: Array.from({length: 23}, (_, i) => {const x = (i / 22) * A; return p(x, B, z + Math.sin((i / 22) * TAU * 5) * amp);}), r: Array.from({length: 23}, (_, i) => {const y = B - (i / 22) * B; return p(A, y, z + Math.sin((i / 22) * TAU * 5) * amp);})});
  const amps = [0, 13, 7];
  const L = (u: number, z: number) => P(u * A, B, z), R = (u: number, z: number) => P(A, B - u * B, z);
  const tube = (pts: [number, number][], c: string, d: string, w: number) => {const q = 'M' + pts.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L'); return <><path d={q} stroke={d} strokeWidth={w + 6} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={q} stroke={c} strokeWidth={w} fill="none" strokeLinejoin="round" strokeLinecap="round" /></>;};
  const coil = (F: typeof L, u: number, z: number) => {const o: [number, number][] = [F(u, 0), ...Array.from({length: 8}, (_, i) => F(u + Math.sin(i * 1.5) * 0.012, -30 - i * 22))]; for (let i = 0; i < 40; i++) {const a = i * 0.62; o.push(F(u + Math.cos(a) * 0.055 * (0.5 + (i % 13) / 20), z + Math.sin(a) * 26 * (0.5 + (i % 11) / 18)));} return o;};
  const vein = (F: typeof L, z: number) => Array.from({length: 31}, (_, i) => F(0.03 + (i / 30) * 0.94, z + Math.sin(i * 0.5) * 9));
  return (
    <AbsoluteFill style={{background: '#c9ecf4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6f7fb" /><stop offset="1" stopColor="#9fd6e6" /></linearGradient><linearGradient id="top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffdcb8" /><stop offset="1" stopColor="#f3b98c" /></linearGradient><radialGradient id="dr" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.4" stopColor="#a6e6fa" /><stop offset="1" stopColor="#3aa7d6" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(1230 262) scale(0.95)">
          <path d={`M${p(0, B, -400)}L${p(A, B, -400)}L${p(A, 0, -400)}L${p(0, 0, -400)}Z`} fill="#4f94aa" opacity={0.35} transform="translate(0 44) scale(1.1)" />
          {LY.map(([z0, z1, cl, cr], i) => {
            const a = i ? wav(z0, amps[i]) : null, tl = a ? a.l.join('L') : `${p(0, B, 0)}L${p(A, B, 0)}`, tr = a ? a.r.join('L') : `${p(A, B, 0)}L${p(A, 0, 0)}`;
            return <g key={i}><path d={`M${tl}L${p(A, B, z1 - 16 * (i < 2 ? 1 : 0))}L${p(0, B, z1 - 16 * (i < 2 ? 1 : 0))}Z`} fill={cl} /><path d={`M${tr}L${p(A, 0, z1 - 16 * (i < 2 ? 1 : 0))}L${p(A, B, z1 - 16 * (i < 2 ? 1 : 0))}Z`} fill={cr} /></g>;
          }).map((e) => e)}
          {/* sel epidermis */}
          {[0, 1].map((s) => Array.from({length: 26}, (_, i) => [0, 1].map((k) => {const [x, y] = (s ? R : L)((i + 0.5 + k * 0.5) / 27, -13 - k * 18); return <ellipse key={`${s}${i}${k}`} cx={x} cy={y} rx={6} ry={5} fill={s ? '#c98560' : '#dd9a72'} />;})))}
          {/* lemak */}
          {[0, 1].map((s) => Array.from({length: 30}, (_, i) => {const [x, y] = (s ? R : L)(0.05 + (i % 10) * 0.1, -266 - Math.floor(i / 10) * 40 - (i % 2) * 12), q = 21 + wave(t, 2, i * 0.13) * 2; return <g key={`${s}${i}`}><ellipse cx={x} cy={y} rx={q} ry={q * 0.95} fill={s ? '#ffdf93' : '#ffecb0'} stroke={s ? '#d9a546' : '#e8bb60'} strokeWidth={3} /><ellipse cx={x - 6} cy={y - 7} rx={6} ry={4} fill="#fff" opacity={0.7} /></g>;}))}
          {/* salur darah */}
          {[[L, -196, 1], [R, -196, 1]].map(([F, z], i) => {const f = F as typeof L, zz = z as number, a = vein(f, zz), b = vein(f, zz - 26); const d = (q: [number, number][]) => 'M' + q.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L'); return <g key={i}>{tube(a, '#e23f4c', '#a3202f', 12)}{tube(b, '#4f86dc', '#2a539c', 12)}<path d={d(a)} stroke="#ffc9c0" strokeWidth={5} fill="none" strokeDasharray="8 22" strokeDashoffset={-t * 30 * 14} strokeLinecap="round" /><path d={d(b)} stroke="#cfe2ff" strokeWidth={5} fill="none" strokeDasharray="8 22" strokeDashoffset={t * 30 * 14} strokeLinecap="round" /></g>;})}
          {/* kelenjar peluh dan folikel pada muka */}
          {[[L, 0.26], [R, 0.62]].map(([F, u], i) => {const f = F as typeof L, c = coil(f, u as number, -168); return <g key={i}>{tube(c, '#7fcfe8', '#2f86a8', 8)}{[0, 1, 2].map((k) => {const v = 1 - ((t * 3 + k / 3) % 1), q = c[Math.min(8, Math.floor(v * 8.99))]; return <circle key={k} cx={q[0]} cy={q[1]} r={6} fill="#fff" />;})}</g>;})}
          {[[L, 0.66], [R, 0.24]].map(([F, u], i) => {const f = F as typeof L, a = f(u as number, 0), b = f((u as number) + 0.03, -176), s = wave(t, 2, i * 0.3) * 16; return <g key={i}><path d={`M${a[0] - 13} ${a[1]}L${b[0] - 17} ${b[1] - 12}A20 22 0 1 0 ${b[0] + 17} ${b[1] - 12}L${a[0] + 13} ${a[1]}Z`} fill="#c25a5f" stroke="#8f353f" strokeWidth={4} /><ellipse cx={a[0] + 26} cy={a[1] + 62} rx={18} ry={24} fill="#ffe08a" stroke="#c99a35" strokeWidth={3} /><path d={`M${b[0]} ${b[1]}L${a[0]} ${a[1]}Q${a[0] + 6} ${a[1] - 90} ${a[0] + 34 + s} ${a[1] - 190}`} stroke="#4a2c1d" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={b[0]} cy={b[1] + 4} r={11} fill="#4a2c1d" /></g>;})}
          {/* permukaan */}
          <path d={`M${p(0, 0)}L${p(A, 0)}L${p(A, B)}L${p(0, B)}Z`} fill="url(#top)" stroke="#ffe9d2" strokeWidth={4} strokeLinejoin="round" />
          {Array.from({length: 7}, (_, i) => <path key={i} d={`M${p(20 + i * 62, 0)}Q${p(60 + i * 58, 140)} ${p(30 + i * 62, 230)}T${p(24 + i * 62, B)}`} stroke="#dd9a72" strokeWidth={3} fill="none" opacity={0.5} />)}{Array.from({length: 6}, (_, i) => <path key={i} d={`M${p(0, 40 + i * 70)}Q${p(150, 10 + i * 74)} ${p(240, 50 + i * 68)}T${p(A, 30 + i * 72)}`} stroke="#dd9a72" strokeWidth={3} fill="none" opacity={0.4} />)}
          {PORE.map((q, i) => {const [x, y] = P(q.x, q.y), u = (t * 2 + q.p) % 1, g = Math.min(1, u * 1.6), rise = Math.max(0, (u - 0.62) / 0.38); return <g key={i}><ellipse cx={x} cy={y} rx={13} ry={7} fill="#b8744d" /><g transform={`translate(${x} ${y - 8 * g - rise * 150}) scale(${g * (1 - rise * 0.5)})`} opacity={1 - rise ** 2}><path d="M0 -30C14 -10 20 0 20 9A20 20 0 0 1 -20 9C-20 0 -14 -10 0 -30Z" fill="url(#dr)" /></g></g>;})}
          {[...HAIR].sort((a, b) => a.x + a.y - b.x - b.y).map((h, i) => {const [x, y] = P(h.x, h.y), s = wave(t, 2, -h.x / 900 + h.p * 0.2) * 24; return <g key={i}><ellipse cx={x} cy={y} rx={15} ry={8} fill="#c98560" /><path d={`M${x - 6} ${y}Q${x} ${y - h.h * 0.55} ${x + 38 + s} ${y - h.h}Q${x + 14} ${y - h.h * 0.5} ${x + 6} ${y}Z`} fill="#4a2c1d" /></g>;})}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
