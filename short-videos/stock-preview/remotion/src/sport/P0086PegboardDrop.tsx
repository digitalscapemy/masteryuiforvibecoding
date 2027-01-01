import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Papan pin pastel: lima bola jatuh melantun kiri kanan ikut laluan rawak tetap, cawan menyala bila terisi. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
const RW = 9, DX = 96, DY = 72, X0 = 1060, Y0 = 190, PTH = A(5, (i) => { const r = mulberry32(i * 13 + 5); let c = 0; const o = [0]; for (let k = 0; k < RW; k++) { c += r() > 0.5 ? 0.5 : -0.5; o.push(c); } return o; });
const at = (i: number, u: number): [number, number] => { const p = PTH[i], v = u * (RW + 2.2), k = Math.floor(v), f = v - k; if (k === 0) return [X0, Y0 - 150 + 104 * f * f]; if (k <= RW) { const a = p[k - 1], b = p[k]; return [X0 + lp(a, b, f) * DX, Y0 + (k - 1) * DY - 46 + DY * f * f - 64 * f * (1 - f)]; } const f2 = Math.min(1, v - RW - 1); return [X0 + p[RW] * DX, Y0 + RW * DY - 46 + 130 * f2 * f2]; };

export const P0086PegboardDrop: React.FC = () => {
  const t = useT();
  const cups = A(10, (i) => i - 4.5), hit = (c: number) => Math.max(...PTH.map((p, i) => (Math.abs(p[RW] - c) < 0.1 ? pulse(fr(t + i / 5), 0.97, 0.05) : 0)));
  return (
    <AbsoluteFill style={{background: '#ffe6ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="b" c={['#fff3f0', '#ffd9e4']} /><LG id="bd" c={['#fffaf6', '#ffeadd']} /><RG id="pg" cx={0.35} cy={0.3} r={0.8} c={['#d8fbee', '#8fe0c4', '#4fae92']} /><RG id="pk" cx={0.35} cy={0.3} r={0.8} c={['#ffe0ea', '#ff9fbd', '#d9688c']} /><LG id="cu" c={['#b9a4f2', '#8a72d6']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(9, (i) => <circle key={i} cx={80 + i * 235} cy={200 + ((i * 311) % 760)} r={60 + (i % 3) * 30} fill={['#c9f2e6', '#fff0c4', '#e3d8ff'][i % 3]} opacity={0.5} />)}
        <path d="M500 70H1620Q1650 70 1650 100V1010H470V100Q470 70 500 70Z" fill="#d98aa6" opacity={0.3} transform="translate(18 24)" /><path d="M500 70H1620Q1650 70 1650 100V1010H470V100Q470 70 500 70Z" fill="#ffb8cc" /><path d="M510 100H1610V990H510Z" fill="url(#bd)" /><path d="M1000 40H1120L1096 110H1024Z" fill="#8a72d6" /><path d="M1000 40H1120L1116 54H1004Z" fill="#b9a4f2" />
        {A(RW, (j) => A(j % 2 ? 10 : 11, (i) => { const x = X0 + (i - (j % 2 ? 4.5 : 5)) * DX, y = Y0 + j * DY, k = Math.max(...PTH.map((p, n) => (Math.abs(p[j] - (i - (j % 2 ? 4.5 : 5))) < 0.1 ? pulse(fr(t + n / 5), (j + 1) / (RW + 2.2), 0.018) : 0))); return <g key={`${i}-${j}`}><ellipse cx={x + 7} cy={y + 9} rx={15} ry={14} fill="#d9a58f" opacity={0.35} /><circle cx={x} cy={y} r={14 + 5 * k} fill={(i + j) % 3 ? 'url(#pg)' : 'url(#pk)'} />{k > 0.1 && <circle cx={x} cy={y} r={18 + 22 * (1 - k)} fill="none" stroke="#ffcf4a" strokeWidth={5} opacity={k} />}</g>; }))}
        {A(5, (i) => { const u = fr(t + i / 5), [x, y] = at(i, u), o = Math.min(1, u * 20) * (1 - ss(0.985, 1, u)); return <g key={i} opacity={o}><ellipse cx={x + 10} cy={y + 13} rx={26} ry={25} fill="#d9a58f" opacity={0.35} /><Ball x={x} y={y} r={27} a={(x - X0) / 27 + u * 4} id={`p${i}`} n={80} c={['#ffffff', '#fffaf6', '#e6d6d8', '#b59fa8']} dk="#b59fa8" /></g>; })}
        {cups.map((q, i) => { const x = X0 + q * DX, h = hit(q); return <g key={i}>{h > 0.05 && <path d={`M${x - 34} 872L${x - 70} ${740}H${x + 70}L${x + 34} 872Z`} fill="#fff3a8" opacity={h * 0.8} />}<path d={`M${x - 42} 868H${x + 42}L${x + 34} 986H${x - 34}Z`} fill={h > 0.25 ? '#ffcf4a' : 'url(#cu)'} /><path d={`M${x - 42} 868H${x + 42}L${x + 41} 884H${x - 41}Z`} fill="#fff" opacity={0.6} />{A([1, 2, 3, 4, 5, 5, 4, 3, 2, 1][i], (k) => <circle key={k} cx={x + (k - ([1, 2, 3, 4, 5, 5, 4, 3, 2, 1][i] - 1) / 2) * 12} cy={940} r={4.5} fill="#fff" />)}</g>; })}{A(22, (i) => <circle key={i} cx={488 + (i % 2) * 1144} cy={130 + Math.floor(i / 2) * 78} r={9} fill={wave(t, 5, i * 0.17) > 0 ? '#fff3a8' : '#ff8fb0'} />)}
      </svg>
    </AbsoluteFill>
  );
};
