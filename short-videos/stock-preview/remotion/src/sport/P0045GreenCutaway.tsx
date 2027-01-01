import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan green: air meresap melalui lapisan akar, pasir, kelikir ke paip; bola bergolek masuk cawan. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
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
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
const SAND = (() => { const r = mulberry32(2); return A(900, () => [r() * W, 560 + r() * 200, 1.5 + r() * 2.4, r()]); })();
const GRV = (() => { const r = mulberry32(6), o: number[][] = []; for (let y = 786; y < 930; y += 21) for (let x = -10; x < W; x += 31) o.push([x + r() * 14, y + r() * 9, 10 + r() * 8, r(), r() * 180]); return o; })();
const top = (x: number) => 470 - 46 * Math.sin((x / W) * Math.PI * 1.15 + 0.2);

export const P0045GreenCutaway: React.FC = () => {
  const t = useT();
  const u = fr(t), v = ss(0.04, 0.5, u), cupx = 1180, bx = lp(-50, cupx, v), drop = ss(0.5, 0.56, u), by = lp(top(bx) - 26, 640, drop * drop), bo = 1 - ss(0.84, 0.9, u);
  return (
    <AbsoluteFill style={{background: '#cfeaf2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#a9dcef', '#eef8f0']} /><LG id="rt" c={['#7a5236', '#8f6643']} /><LG id="sd" c={['#f0d59a', '#dcb872']} /><LG id="cl" c={['#8a4f35', '#5a3222']} /><LG id="pi" c={['#dfe6ea', '#9fb0bb', '#6d7f8c']} /><clipPath id="pc"><circle cx={560} cy={966} r={58} /></clipPath></defs><rect width={W} height={600} fill="url(#s)" />{[0, 0.5].map((p, i) => <path key={i} transform={`translate(${fr(p + t) * 2400 - 240} ${120 + i * 90})`} d="M-120 20A30 30 0 0 1 -104 -36A50 50 0 0 1 -14 -54A44 44 0 0 1 70 -34A30 30 0 0 1 112 20Z" fill="#fff" opacity={0.9} />)}<path d={ridge(5, 400, 22)} fill="#a9d6b0" />
        <path d={`M0 1080V${top(0)}${A(41, (i) => `L${i * 48} ${top(i * 48)}`).join('')}V1080Z`} fill="url(#rt)" /><path d={`M0 560Q960 510 1920 566V1080H0Z`} fill="url(#sd)" />{SAND.map(([x, y, r, k], i) => <circle key={i} cx={x} cy={y} r={r} fill={k > 0.5 ? '#fff0c4' : '#b8904e'} opacity={0.7} />)}<path d="M0 770Q960 754 1920 774V1080H0Z" fill="#6f7d84" />{GRV.map(([x, y, r, k, a], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.72} transform={`rotate(${a} ${x} ${y})`} fill={k > 0.66 ? '#b9c6cc' : k > 0.33 ? '#96a5ad' : '#84939b'} />)}<path d="M0 940H460A100 100 0 0 0 660 940H1920V1080H0Z" fill="url(#cl)" />{A(60, (i) => <ellipse key={i} cx={(i * 179) % W} cy={972 + ((i * 37) % 100)} rx={13} ry={5} fill="#a5664a" opacity={0.4} />)}
        {A(120, (i) => { const x = i * 16 + 4; return Math.abs(x - cupx) < 66 ? null : <path key={i} d={`M${x} ${top(x)}q${(i % 5) - 2} 30 ${(i % 7) - 3} ${46 + ((i * 29) % 44)}M${x} ${top(x) + 20}l${i % 2 ? 9 : -9} 22`} stroke="#f2e2c0" strokeWidth={1.8} fill="none" opacity={0.7} />; })}
        {A(3, (k) => A(26, (i) => { const x = 30 + i * 74 + k * 20, p = fr(i * 0.618 + k * 0.33 + t), y0 = top(x), y = lp(y0, 940, p), xx = p > 0.62 ? lp(x, 560, Math.pow((p - 0.62) / 0.38, 2) * (Math.abs(x - 560) < 420 ? 1 : 0.15)) : x + 5 * Math.sin(p * 20 + i); return Math.abs(x - cupx) < 80 ? null : <path key={`${k}${i}`} transform={`translate(${xx} ${y}) scale(${0.7 + 0.5 * p})`} d="M0 -13Q9 0 6 6A7 7 0 0 1 -6 6Q-9 0 0 -13Z" fill="#3aa8e8" opacity={Math.min(1, p * 9, (1 - p) * 9) * 0.9} />; }))}
        <circle cx={560} cy={966} r={72} fill="url(#pi)" /><circle cx={560} cy={966} r={58} fill="#22333f" /><g clipPath="url(#pc)"><path d={`M490 ${984 + 4 * wave(t, 2)}q35 -12 70 0t70 0V1040H490Z`} fill="#3aa8e8" /><path d={`M490 ${990 + 4 * wave(t, 2, 0.4)}q35 12 70 0t70 0`} stroke="#bfe9ff" strokeWidth={5} fill="none" /></g>{A(6, (i) => <circle key={i} cx={560 + Math.cos(-0.5 - i * 0.43) * 65} cy={966 + Math.sin(-0.5 - i * 0.43) * 65} r={5} fill="#22333f" />)}
        <path d={`M${cupx - 54} ${top(cupx) - 4}V700H${cupx + 54}V${top(cupx) - 4}Z`} fill="#20303a" /><path d={`M${cupx - 54} ${top(cupx) + 30}V706H${cupx + 54}V${top(cupx) + 30}`} fill="none" stroke="#fff" strokeWidth={9} /><path d={`M${cupx - 50} 670H${cupx + 50}V702H${cupx - 50}Z`} fill="#dfe6ea" /><path d={`M${cupx} 690V120`} stroke="#fff" strokeWidth={10} /><path d={`M${cupx} 690V470`} stroke="#c9d3d8" strokeWidth={10} /><path d={flagD(170, 100, t, 2, 15)} transform={`translate(${cupx + 5} 124)`} fill="#ef4d3f" />
        <g opacity={u < 0.02 ? 0 : bo}><Ball x={bx} y={by} r={27} a={bx / 27} /></g>
        {[0, 1].map((k) => { const x0 = k ? cupx + 56 : -10, x1 = k ? 1930 : cupx - 56; let d = ''; const r = mulberry32(k + 3); for (let x = x0; x < x1; x += 7) d += `M${x - 3} ${top(x) + 6}l${3 + (r() - 0.5) * 6 + 2 * wave(t, 2, x / 400)} ${-20 - r() * 9}l4 ${20 + r() * 6}Z`; return <g key={k}><path d={`M${x0} ${top(x0) + 12}${A(41, (i) => { const x = lp(x0, x1, i / 40); return `L${x} ${top(x) - 2}`; }).join('')}L${x1} ${top(x1) + 14}${A(41, (i) => { const x = lp(x1, x0, i / 40); return `L${x} ${top(x) + 14}`; }).join('')}Z`} fill="#3f9a4c" /><path d={d} fill="#63c05e" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
