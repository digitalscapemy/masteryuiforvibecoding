import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Isometrik marmar: syiling melantun turun anak tangga satu demi satu tanpa henti; bayang ungu lembut. */
type V = [number, number, number];
const SX = 150, SZ = 92, HB = 250, iso = ([x, y, z]: V): [number, number] => [930 + (x - y) * 0.866, 470 + (x + y) * 0.5 - z];
const pg = (v: V[]) => v.map((p) => iso(p).map((q) => q.toFixed(1)).join(',')).join(' ');
const LANE = [-170, -60, 60, 170];
const CO = LANE.flatMap((y, l) => Array.from({length: 11}, (_, i) => ({y, i, o: l * 0.27 % 1, s: [30, 38, 27, 34][l]})));
const VE = Array.from({length: 13}, (_, i) => ({i: i - 6, a: ((i * 137) % 100) / 100, b: ((i * 61) % 100) / 100}));
export const W063CoinStairs: React.FC = () => {
  const t = useT();
  // syiling: elips dengan putaran 3D ringkas; cos menentukan lebar
  const Coin: React.FC<{p: V; s: number; a: number; roll: number}> = ({p, s, a, roll}) => { const [x, y] = iso([p[0], p[1], p[2] + s * (0.35 + 0.65 * Math.abs(Math.sin(a)))]), c = Math.sin(a), ry = s * Math.max(0.2, Math.abs(c)), th = 9 * Math.sqrt(1 - c * c * 0.8); return <g transform={`translate(${x} ${y}) rotate(${roll})`}><path d={`M${-s} 0V${th}A${s} ${ry} 0 0 0 ${s} ${th}V0Z`} fill="#a86a14" /><ellipse cy={th} rx={s} ry={ry} fill="#a86a14" /><ellipse rx={s} ry={ry} fill="#ffcb4a" /><ellipse rx={s * 0.72} ry={ry * 0.72} fill="none" stroke="#c98a1e" strokeWidth={4} /><ellipse rx={s * 0.3} ry={ry * 0.3} fill="#e8a92e" /><path d={`M${-s * 0.8} ${-ry * 0.3}A${s * 0.86} ${ry * 0.86} 0 0 1 ${-s * 0.1} ${-ry * 0.84}`} stroke="#fff6cf" strokeWidth={5} strokeLinecap="round" fill="none" /></g>; };
  const cs = CO.map((c, k) => { const u = ((c.i + c.o + t * 11) % 11), n = Math.floor(u), f = u - n, st = n - 5, x = (st + f) * SX, z0 = -st * SZ, z = z0 + 435 * f * (1 - f) - SZ * f * f, gx = (st + f) * SX, gz = f < 0.5 ? z0 : z0 - SZ; return {k, c, x, z, gx, gz, d: x + c.y, a: f * TAU * 0.5 + 1.2 + c.i * 0.7, e: Math.min(1, u * 2, (11 - u) * 2), h: z - gz}; }).sort((a, b) => a.d - b.d);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(150deg, #efe9f7 0%, #dcd2ee 55%, #bfb0dd 100%)'}}>
      <svg width={W} height={H}>
        <defs><linearGradient id="w63t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ece6f4" /></linearGradient><linearGradient id="w63r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c3b5de" /><stop offset="1" stopColor="#a795cc" /></linearGradient><linearGradient id="w63l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9cfea" /><stop offset=".6" stopColor="#a997cf" /><stop offset="1" stopColor="#8a77b8" /></linearGradient></defs>
        {Array.from({length: 13}, (_, q) => { const i = q - 6, x = i * SX, z = -i * SZ, v = VE[q]; return (
          <g key={i}>
            <polygon points={pg([[x + SX / 2, -HB, z], [x + SX / 2, HB, z], [x + SX / 2, HB, z - SZ], [x + SX / 2, -HB, z - SZ]])} fill="url(#w63r)" />
            <polygon points={pg([[x - SX / 2, HB, z], [x + SX / 2, HB, z], [x + SX / 2, HB, z - 900], [x - SX / 2, HB, z - 900]])} fill="url(#w63l)" />
            <polygon points={pg([[x - SX / 2, -HB, z], [x + SX / 2, -HB, z], [x + SX / 2, HB, z], [x - SX / 2, HB, z]])} fill="url(#w63t)" />
            <polyline points={pg([[x - SX * 0.4, -HB * v.a, z], [x - SX * 0.1, -HB * v.a + 60, z], [x + SX * 0.1, -HB * v.a + 90, z], [x + SX * 0.45, -HB * v.a + 170, z]])} fill="none" stroke="#c9bfdc" strokeWidth={4} /><polyline points={pg([[x - SX * 0.3, HB * v.b, z], [x + SX * 0.1, HB * v.b - 40, z], [x + SX * 0.4, HB * v.b - 100, z]])} fill="none" stroke="#d8cfe8" strokeWidth={3} />
            <polyline points={pg([[x + SX / 2, -HB, z], [x + SX / 2, HB, z], [x - SX / 2, HB, z]])} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
          </g>); })}
        {cs.map((c) => { const [x, y] = iso([c.gx, c.c.y, c.gz]), k = Math.max(0.35, 1 - c.h / 260); return <ellipse key={'s' + c.k} cx={x + 8} cy={y + 6} rx={c.c.s * 1.05 * k} ry={c.c.s * 0.52 * k} fill="#5a4390" opacity={0.38 * k * c.e} />; })}
        {cs.map((c) => <Coin key={c.k} p={[c.x, c.c.y, c.z]} s={c.c.s * c.e} a={c.a} roll={14 * Math.sin(2 * c.a)} />)}
      </svg>
    </AbsoluteFill>
  );
};
