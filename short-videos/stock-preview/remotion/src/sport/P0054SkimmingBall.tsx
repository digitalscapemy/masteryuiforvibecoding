import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bola melantun di atas air enam kali; setiap sentuhan menghasilkan cincin riak dan percikan yang memudar. */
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
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
const HIT = [0.06, 0.22, 0.35, 0.455, 0.54, 0.61], HX = [-60, 420, 820, 1150, 1410, 1610, 1790], HY = [960, 892, 836, 792, 758, 732, 714];

export const P0054SkimmingBall: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.5), T = [...HIT, 0.68]; let bx = -400, by = 0, sc = 1, air = 0; for (let i = 0; i < 6; i++) if (u >= T[i] && u < T[i + 1]) { const k = (u - T[i]) / (T[i + 1] - T[i]); bx = lp(HX[i], HX[i + 1], k); air = 4 * (230 - i * 34) * k * (1 - k); by = lp(HY[i], HY[i + 1], k) - air; sc = lp(1.25 - i * 0.14, 1.25 - (i + 1) * 0.14, k); }
  return (
    <AbsoluteFill style={{background: '#1f8a96'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#ff9f6b', '#ffc98a', '#ffe9c0']} /><LG id="w" c={['#ffd9a8', '#5fbab8', '#1f8a96', '#0c4f66']} /></defs><rect width={W} height={600} fill="url(#s)" /><circle cx={1420} cy={400} r={104} fill="#fff6dc" /><circle cx={1420} cy={400} r={150 + 8 * wave(t, 1)} fill="#fff6dc" opacity={0.3} />{[0, 0.5].map((p, i) => <path key={i} d={blob(i + 7, fr(t + p) * 2600 - 340, 190 + i * 90, 260, 24, 11, 0.5)} fill="#fff" opacity={0.5} />)}
        <path d={ridge(6, 500, 44)} fill="#c97a78" opacity={0.75} /><path d={ridge(13, 556, 26)} fill="#8a5a78" />{A(30, (i) => <path key={i} d={`M${i * 66 - 20} 596L${i * 66 + 4} ${500 + ((i * 37) % 44)}L${i * 66 + 28} 596Z`} fill="#4a4468" />)}<rect y={590} width={W} height={490} fill="url(#w)" />
        {A(20, (i) => { const y = 600 + i * i * 1.15, w = 60 + i * 11; return <path key={i} d={`M${1420 - w + 20 * wave(t, 2, i * 0.17)} ${y}h${2 * w * (0.6 + 0.4 * Math.sin(i * 2))}`} stroke="#fff1cf" strokeWidth={3 + i * 0.35} strokeLinecap="round" opacity={0.75 - i * 0.032} />; })}{A(26, (i) => <path key={i} d={`M${(i * 313) % 1900 + 14 * wave(t, 1, i * 0.2)} ${640 + ((i * 59) % 420)}q40 -9 80 0t80 0`} stroke="#bff0ea" strokeWidth={3} fill="none" opacity={0.25} />)}
        {HIT.map((h, i) => { const k0 = fr(u - h), y = HY[i], s = 1.2 - i * 0.14; return k0 < 0.6 && <g key={i}>{[0, 1, 2, 3].map((j) => { const k = (k0 - j * 0.045) / 0.42; return k > 0 && k < 1 && <ellipse key={j} cx={HX[i]} cy={y} rx={s * (20 + 330 * k)} ry={s * (5 + 76 * k)} fill="none" stroke={j % 2 ? '#0c4f66' : '#f4fffb'} strokeWidth={9 * (1 - k) * s + 1} opacity={(1 - k) * 0.85} />; })}{A(13, (j) => { const k = k0 / 0.16, a = -Math.PI * (0.12 + 0.76 * (j / 12)), v = (130 + (j % 4) * 46) * s; return k < 1 && <circle key={`d${j}`} cx={HX[i] + Math.cos(a) * v * k + 46 * k} cy={y + Math.sin(a) * v * 1.4 * k + 300 * s * k * k} r={(9 - (j % 3) * 2) * s * (1 - k * 0.5)} fill="#f0fffb" opacity={1 - k * k} />; })}</g>; })}
        {u > 0.06 && u < 0.68 && <g><ellipse cx={bx} cy={by + air + 6} rx={34 * sc * (1 - air / 600)} ry={8 * sc} fill="#0c4f66" opacity={0.45} /><g opacity={1 - ss(0.64, 0.68, u)}><Ball x={bx} y={by - 26 * sc} r={31 * sc} a={u * 90} c={['#ffffff', '#fff3e4', '#d6b9ac', '#6f7f8c']} /></g></g>}
        {(() => { const k = (u - 0.68) / 0.3; return k > 0 && k < 1 && <g>{[0, 1].map((j) => { const q = k - j * 0.12; return q > 0 && <ellipse key={j} cx={1790} cy={714} rx={14 + 130 * q} ry={4 + 28 * q} fill="none" stroke="#f4fffb" strokeWidth={4 * (1 - q)} opacity={1 - q} />; })}</g>; })()}
        {[60, 120, 190, 1760, 1830].map((x, i) => <path key={x} d={`M${x} 1090Q${x + 6} ${900 - i * 9} ${x + 26 + 10 * wave(t, 1, i * 0.13)} ${800 + (i % 3) * 40}Q${x + 20} 940 ${x + 18} 1090Z`} fill="#0b3f4f" />)}
      </svg>
    </AbsoluteFill>
  );
};
