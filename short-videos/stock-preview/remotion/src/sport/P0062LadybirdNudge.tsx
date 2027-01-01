import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bola tersangkut di tepi cawan; kumbang koko terbang, hinggap di atasnya, bola condong lalu jatuh. Kumbang naik semula. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const PT = [[-160, 180], [520, 330], [900, 200], [1180, 330]];

export const P0062LadybirdNudge: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.34), fl = cl(u / 0.42), e = fl * fl * (3 - 2 * fl), q = (k: number) => { const a = (1 - k) ** 3, b = 3 * k * (1 - k) ** 2, c = 3 * k * k * (1 - k), d = k ** 3; return [0, 1].map((i) => a * PT[0][i] + b * PT[1][i] + c * PT[2][i] + d * PT[3][i]); }, tip = ss(0.48, 0.62, u), fall = ss(0.6, 0.72, u), up = ss(0.62, 0.95, u), R = 190;
  const bx = 1180 + 210 * tip + 40 * fall, by = 560 + 30 * tip + 620 * fall * fall, back = ss(0.86, 0.99, u), [fx, fy] = u < 0.42 ? q(e) : [1180 + 190 * tip + 900 * up * up, by - (by - 330 - 30 * tip) * 1 + (u > 0.62 ? -260 * up : 0) + (fall > 0 ? -0 : 0)], ly = u < 0.42 ? fy : u < 0.62 ? 370 - 0 + 22 * tip - 40 : 352 - 420 * up, fly = u < 0.42 || u > 0.58, wg = fly ? 0.5 + 0.5 * wave(t, 40) : 0, lx = u < 0.42 ? fx : 1180 + 150 * tip + 1000 * up * up;
  return (
    <AbsoluteFill style={{background: '#bfe8f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#9fdcf0', '#e9f8ee']} /><LG id="g" c={['#8fdc6a', '#3f9f55', '#1f6f42']} /><LG id="c" c={['#0c2a1c', '#06160f']} /><clipPath id="up"><path d="M0 -300H1920V690H1660Q1520 744 1290 690H0Z" /></clipPath><RG id="lb" cx={0.35} cy={0.3} r={0.8} c={['#ff8a6b', '#f03a2f', '#a8141c']} /></defs><rect width={W} height={H} fill="url(#s)" />{A(12, (i) => <circle key={i} cx={(i * 263) % W} cy={120 + ((i * 83) % 420)} r={40 + (i % 4) * 24} fill="#fff" opacity={0.25 + 0.1 * wave(t, 1, i * 0.2)} />)}
        <path d={blades(3, 130, -10, 1930, 700, 260, t, 14, 9)} fill="#a9e08a" opacity={0.7} /><path d="M0 690Q600 660 1290 690Q1480 734 1660 690L1920 680V1080H0Z" fill="url(#g)" />
        <path d="M1276 692Q1470 640 1672 692V1080H1276Z" fill="url(#c)" /><path d="M1276 692Q1470 640 1672 692Q1470 752 1276 692Z" fill="#0c2a1c" /><path d="M1276 692V1080H1302V700ZM1672 692V1080H1646V700Z" fill="#dfe9e2" /><path d="M1276 692Q1470 640 1672 692" stroke="#f4fbf4" strokeWidth={9} fill="none" />
        {u < 0.74 && <g clipPath={fall > 0.05 ? 'url(#up)' : undefined}>{fall < 0.3 && <ellipse cx={bx - 20} cy={752} rx={170} ry={20} fill="#17502f" opacity={0.35 * (1 - fall * 3)} />}<Ball x={bx} y={by} r={R} a={tip * 0.9 + fall * 1.6} n={150} c={['#ffffff', '#fdfdf6', '#cfdbd4', '#8aa39a']} dk="#8fa59c" /></g>}{back > 0 && <g transform={`translate(${-900 * (1 - back)} 0)`}><Ball x={1180} y={560} r={R} a={-(1 - back) * 5} n={150} c={['#ffffff', '#fdfdf6', '#cfdbd4', '#8aa39a']} dk="#8fa59c" /></g>}
        <path d="M0 694Q600 664 1276 693V748Q600 720 0 744ZM1672 693L1920 684V750Q1760 742 1672 744Z" fill="#4fb35c" /><path d={blades(5, 120, -10, 1270, 756, 74, t, 6, 7)} fill="#3a9a4d" /><path d={blades(6, 40, 1690, 1930, 750, 74, t, 6, 7)} fill="#3a9a4d" />
        {u < 0.42 && <path d={'M' + A(24, (i) => q(Math.max(0, e - 0.3 * (1 - i / 23))).map((z) => z.toFixed(0)).join(' ')).join('L')} stroke="#fff" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" fill="none" />}
        <g transform={`translate(${lx} ${ly + (fly ? 8 * wave(t, 5) : 0)}) rotate(${fly ? -12 : 4 + 16 * tip}) scale(1.25)`}>{fly && [-1, 1].map((k) => <ellipse key={k} cx={-20} cy={-34} rx={54} ry={17} transform={`rotate(${-150 + k * 16 + wg * 50} -14 -18)`} fill="#fff" opacity={0.65} />)}<path d="M-26 12l-8 18M-4 16l-2 18M20 12l8 18" stroke="#1d1a26" strokeWidth={6} strokeLinecap="round" /><circle cx={42} cy={-4} r={21} fill="#1d1a26" /><circle cx={50} cy={-10} r={8} fill="#fff" /><circle cx={52} cy={-9} r={4} fill="#1d1a26" /><path d="M46 -22Q54 -40 66 -42M52 -18Q66 -30 78 -28" stroke="#1d1a26" strokeWidth={4} fill="none" strokeLinecap="round" /><path d={`M-52 10Q-50 -42 -4 -42Q34 -40 38 10Q-8 22 -52 10Z`} fill="url(#lb)" transform={fly ? 'rotate(-10 30 0)' : undefined} /><circle cx={-26} cy={-14} r={8} fill="#1d1a26" /><circle cx={2} cy={-26} r={8} fill="#1d1a26" /><circle cx={12} cy={-2} r={8} fill="#1d1a26" /><circle cx={-12} cy={2} r={7} fill="#1d1a26" /></g>
        {A(14, (i) => { const k = (u - 0.7) / 0.24, a = -Math.PI * ((i + 0.5) / 14); return k > 0 && k < 1 && <path key={i} transform={`translate(${1470 + Math.cos(a) * 330 * k} ${680 + Math.sin(a) * 330 * k}) rotate(${i * 30 + k * 200}) scale(${Math.sin(Math.PI * k)})`} d="M0 -20Q4 -4 20 0Q4 4 0 20Q-4 4 -20 0Q-4 -4 0 -20Z" fill={i % 2 ? '#ffe066' : '#fff'} />; })}<path d={blades(9, 110, -10, 1930, 1090, 190, t, 16, 10)} fill="#1f7a46" />
      </svg>
    </AbsoluteFill>
  );
};
