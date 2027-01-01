import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const P = (x: number, y: number, z = 0) => { const p = iso(x, y, z); return `${p[0].toFixed(1)} ${p[1].toFixed(1)}`; };
const Bx = ({x, y, z, w, d, h, a, b, c}: any) => <g><path d={`M${P(x, y + d, z + h)}L${P(x + w, y + d, z + h)}L${P(x + w, y + d, z)}L${P(x, y + d, z)}Z`} fill={b} /><path d={`M${P(x + w, y, z + h)}L${P(x + w, y + d, z + h)}L${P(x + w, y + d, z)}L${P(x + w, y, z)}Z`} fill={c} /><path d={`M${P(x, y, z + h)}L${P(x + w, y, z + h)}L${P(x + w, y + d, z + h)}L${P(x, y + d, z + h)}Z`} fill={a} /></g>;
const S = 50, ORD = CELLS.map(([i, j, n]) => [i as number, j as number, n as number]).sort((a, b) => a[2] - b[2] || (a[2] % 2 ? b[1] - a[1] : a[1] - b[1]) || a[0] - b[0]), N = ORD.length;
/** Mesin pick and place isometrik meletakkan mikrocip pada papan litar membentuk 2028. */
export const N0756PickPlace: React.FC = () => {
  const t = useT();
  const T = md(t + 0.58), ON = Array.from({length: 2}, (_, h) => h);
  const q = cl((T - 0.02) / 0.46) * N, k = Math.min(N - 1, Math.floor(q)), f = q - Math.floor(q), c = ORD[k], pv = ORD[Math.max(0, k - 1)], mv = ss(0, 0.55, f), work = T > 0.02 && T < 0.48, out = ss(0.8, 0.92, T), rest = work ? 0 : 1, hx0 = (pv[0] + (c[0] - pv[0]) * mv) * S + 20, hy0 = (pv[1] + (c[1] - pv[1]) * mv) * S + 20, rs = T < 0.02 ? 1 - ss(0, 0.02, T) : T >= 0.48 ? ss(0.48, 0.54, T) : 0, HX = hx0 + (1440 - hx0) * rs, HY = hy0 + (180 - hy0) * rs, HZ = 90 - (work ? Math.sin(cl((f - 0.55) / 0.45) * Math.PI) * 62 : 0);
  return (
    <AbsoluteFill style={{background: '#e9eef0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7fafb" /><stop offset="1" stopColor="#cfdade" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><g transform="translate(520 170) scale(0.9)"><Bx x={-120} y={-90} z={-60} w={1640} d={560} h={40} a="#dfe7ea" b="#b3c1c7" c="#94a5ac" />{[-50, 400].map((y) => <g key={y}><Bx x={-120} y={y} z={-20} w={1640} d={24} h={12} a="#5c6a72" b="#3d4950" c="#2c363c" /><path d={Array.from({length: 38}, (_, i) => { const x = -120 + md(i * 40 + t * 40 * 10, 1520); return `M${P(x, y, -7)}L${P(x, y + 24, -7)}`; }).join('')} stroke="#8a9aa2" strokeWidth={4} /></g>)}
  <g opacity={1 - out * 1}><Bx x={-30} y={-26} z={-6} w={1200} d={408} h={12} a="#1f8a5f" b="#146243" c="#0e4a32" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${P(-20 + i * 50, -20, 6.4)}L${P(-20 + i * 50, 12 + (i * 37) % 60, 6.4)}L${P(10 + i * 50, 42 + (i * 37) % 60, 6.4)}M${P(-10 + i * 50, 372, 6.4)}L${P(-10 + i * 50, 340 - (i * 53) % 50, 6.4)}`} stroke="#4fc48c" strokeWidth={3} fill="none" opacity={0.7} />)}{CELLS.map(([i, j], z) => <path key={z} d={`M${P((i as number) * S + 2, (j as number) * S + 2, 6.4)}L${P((i as number) * S + 42, (j as number) * S + 2, 6.4)}L${P((i as number) * S + 42, (j as number) * S + 42, 6.4)}L${P((i as number) * S + 2, (j as number) * S + 42, 6.4)}Z`} fill="#d9b04a" opacity={0.35} />)}{[[-14, -12], [1146, -12], [-14, 360], [1146, 360]].map(([x, y], i) => <ellipse key={i} cx={iso(x, y, 7)[0]} cy={iso(x, y, 7)[1]} rx={13} ry={7.5} fill="#f2cf6a" />)}
    {ORD.map((o, i) => ({o, i})).filter(({i}) => T >= 0.48 || (work && (i < k || (i === k && f > 0.8)))).sort((a, b) => a.o[0] + a.o[1] - b.o[0] - b.o[1]).map(({o, i}) => { const g = T > 0.5 ? pulse(t * 2, o[0] / 24, 0.05) : 0; return <g key={i}><Bx x={o[0] * S + 2} y={o[1] * S + 2} z={6} w={40} d={40} h={13} a={g > 0.4 ? '#ffb55c' : o[2] % 2 ? '#f0803c' : '#2c3640'} b={o[2] % 2 ? '#c25a1e' : '#1a2228'} c={o[2] % 2 ? '#9c4412' : '#10161a'} /><ellipse cx={iso(o[0] * S + 12, o[1] * S + 12, 19)[0]} cy={iso(o[0] * S + 12, o[1] * S + 12, 19)[1]} rx={4.5} ry={2.6} fill="#fff" opacity={0.7} /></g>; })}</g>
  <Bx x={HX - 30} y={-120} z={150} w={60} d={620} h={26} a="#ffffff" b="#c3ced3" c="#a3b1b8" /><Bx x={HX - 34} y={HY - 30} z={HZ + 46} w={68} d={60} h={120 - (HZ - 28) * 0.2} a="#ff9a4a" b="#e8702a" c="#b85012" /><path d={`M${P(HX, HY, HZ + 46)}L${P(HX, HY, HZ - 2)}`} stroke="#3d4950" strokeWidth={15} /><path d={`M${P(HX, HY, HZ + 10)}L${P(HX, HY, HZ - 8)}`} stroke="#8a9aa2" strokeWidth={9} />{work && f < 0.8 && <Bx x={HX - 20} y={HY - 20} z={HZ - 22} w={40} d={40} h={13} a={c[2] % 2 ? '#f0803c' : '#2c3640'} b={c[2] % 2 ? '#c25a1e' : '#1a2228'} c={c[2] % 2 ? '#9c4412' : '#10161a'} />}<circle cx={iso(HX + 34, HY + 30, HZ + 120)[0]} cy={iso(HX + 34, HY + 30, HZ + 120)[1]} r={9} fill={wave(t, 20) > 0 ? '#7fff9a' : '#2f8a4a'} /></g>
      </svg>
    </AbsoluteFill>
  );
};
