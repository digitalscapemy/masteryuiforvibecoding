import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Bayang kabur mengecil dan menggelap ketika bola turun ke arah green; mendarat, melantun kecil, berguling ke cawan. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };

export const P0082ShadowLanding: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.3), f = cl(u / 0.34), al = u < 0.34 ? 1 - f * f : u < 0.46 ? 0.16 * Math.sin((Math.PI * (u - 0.34)) / 0.12) : 0, k = ss(0.34, 0.78, u), lx = 860, ly = 640, hx = 1330, hy = 420, x = lp(lx, hx, k), y = lp(ly, hy, k) - 50 * Math.sin(Math.PI * k), R = 44 * (1 + al * 6.5), o = 1 - ss(0.78, 0.8, u), sx = x + 24 + al * 420, sy = y + 30 + al * 330, mark = ss(0.34, 0.36, u) * (1 - ss(0.86, 0.98, u)), st = 1 - cl(al * 1.1);
  return (
    <AbsoluteFill style={{background: '#9ddb7e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="g" cx={0.4} cy={0.35} r={0.9} c={['#c6f29c', '#9ddb7e', '#6fbf68']} /><RG id="s" c={['#1c5a36', '#1c5a36', '#1c5a3600']} o={[0, 0.2 + 0.72 * st, 1]} /></defs><rect width={W} height={H} fill="url(#g)" />{A(13, (i) => <path key={i} d={`M${-300 + i * 190} 1080L${100 + i * 190} 0H${195 + i * 190}L${-205 + i * 190} 1080Z`} fill="#fff" opacity={0.13} />)}{A(3, (i) => <circle key={i} cx={hx} cy={hy} r={170 + i * 130} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="10 16" opacity={0.4 - i * 0.1} />)}
        {mark > 0 && <g opacity={mark}><ellipse cx={lx} cy={ly} rx={30} ry={22} fill="#4f9a52" transform={`rotate(-28 ${lx} ${ly})`} /><path d={`M${lx - 26} ${ly + 14}Q${lx - 30} ${ly - 20} ${lx + 6} ${ly - 24}`} stroke="#3a7f45" strokeWidth={7} fill="none" strokeLinecap="round" /></g>}{[0, 1, 2].map((i) => { const q = (u - 0.34 - i * 0.025) / 0.14; return q > 0 && q < 1 && <circle key={i} cx={lx} cy={ly} r={40 + 190 * q} fill="none" stroke="#fff" strokeWidth={12 * (1 - q)} opacity={1 - q} />; })}{u > 0.4 && <path d={`M${lx} ${ly}${A(24, (i) => { const q = ((i + 1) / 24) * k; return `L${lp(lx, hx, q)} ${lp(ly, hy, q) - 50 * Math.sin(Math.PI * q)}`; }).join('')}`} stroke="#fff" strokeWidth={6} strokeDasharray="2 16" strokeLinecap="round" fill="none" opacity={mark} />}
        <path d={`M${hx} ${hy}L${hx + 190} ${hy + 150}`} stroke="#2c7a48" strokeWidth={13} opacity={0.4} strokeLinecap="round" /><circle cx={hx} cy={hy} r={55} fill="#fff" /><circle cx={hx} cy={hy} r={47} fill="#17402a" /><path d={`M${hx - 44} ${hy + 12}A47 47 0 0 0 ${hx + 44} ${hy + 12}A52 40 0 0 1 ${hx - 44} ${hy + 12}Z`} fill="#8fb39a" /><circle cx={hx} cy={hy} r={9} fill="#fff" /><path d={flagD(150, 86, t, 2, 13)} transform={`translate(${hx} ${hy - 90})`} fill="#ff6a4d" /><path d={`M${hx} ${hy}V${hy - 92}`} stroke="#fff" strokeWidth={10} />{[0, 1].map((i) => { const q = (u - 0.79 - i * 0.04) / 0.16; return q > 0 && q < 1 && <circle key={i} cx={hx} cy={hy} r={56 + 160 * q} fill="none" stroke="#fff8c4" strokeWidth={11 * (1 - q)} opacity={1 - q} />; })}
        <circle cx={sx} cy={sy} r={R * (1.5 - 0.5 * st)} fill="url(#s)" opacity={(0.1 + 0.42 * st) * o} />{o > 0 && <g opacity={o * ss(0, 0.04, u)}><Ball x={x - al * 130} y={y - al * 120} r={R} a={k * 14 + al * 5} dir={-0.45} /></g>}
      </svg>
    </AbsoluteFill>
  );
};
