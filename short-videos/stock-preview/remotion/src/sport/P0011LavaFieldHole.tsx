import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Green hijau di tengah medan lava poligon hitam; rekahan membara, wap naik, gunung berapi jauh berdenyut. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
const ROCK = (() => { const r = mulberry32(12); return A(150, (i) => { const u = Math.pow(r(), 0.8), y = 590 + u * 500, s = 24 + u * 92, x = r() * 2020 - 50, n = 6, p = A(n, (k) => { const a = (k / n) * TAU + r() * 0.5; return [x + Math.cos(a) * s * (0.8 + r() * 0.4), y + Math.sin(a) * s * 0.44 * (0.8 + r() * 0.4)]; }); return {x, y, s, p, k: r(), i}; }).filter((q) => Math.hypot((q.x - 830) / 620, (q.y - 800) / 175) > 1 && Math.hypot((q.x - 830) / 260, (q.y - 1060) / 130) > 0.9).sort((a, b) => a.y - b.y); })();
const cr = (s: number, x: number, y: number, dx: number, dy: number) => { const r = mulberry32(s); let d = `M${x} ${y}`; for (let i = 0; i < 7; i++) { x += dx + (r() - 0.5) * 60; y += dy + (r() - 0.5) * 26; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return d; };

export const P0011LavaFieldHole: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#2b1420'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#2c1733', '#8e2f3d', '#f2763e', '#ffc46b']} /><LG id="v" x={1} y={0.3} c={['#5a2b3c', '#2a1526']} /><LG id="gr" c={['#b9ee7c', '#5dbb52']} /><RG id="gl" c={['#ff8a2acc', '#ff4a1a66', '#ff4a1a00']} /><RG id="st" c={['#ffe9dccc', '#ffe0d200']} /></defs>
        <rect width={W} height={700} fill="url(#s)" />{A(5, (i) => <path key={i} d={blob(i + 5, fr(t + i * 0.21) * 2700 - 390, 130 + i * 62, 300, 26, 10, 0.5)} fill="#5c2440" opacity={0.45} />)}
        <circle cx={1420} cy={262} r={250} fill="url(#gl)" opacity={0.7 + 0.3 * wave(t, 2)} />{A(10, (i) => { const u = fr(t + i / 10); return <circle key={i} cx={1420 + 160 * u * u + 18 * wave(t, 1, i * 0.3)} cy={262 - 240 * u} r={26 + 90 * u} fill={u < 0.3 ? '#ff9a4a' : '#6a3044'} opacity={0.5 * Math.sin(Math.PI * u)} />; })}
        <path d="M820 640L1180 410L1350 268L1490 268L1660 420L1990 640Z" fill="url(#v)" /><path d="M1350 268L1490 268L1462 284L1380 286Z" fill="#ffb04a" /><path d="M1400 284L1384 360L1410 430L1362 520L1384 600M1446 284L1466 372L1444 440L1500 540" stroke="#ff7a2a" strokeWidth={9} fill="none" strokeLinejoin="round" opacity={0.85} /><path d="M1400 284L1384 360L1410 430L1362 520L1384 600M1446 284L1466 372L1444 440L1500 540" stroke="#ffe08a" strokeWidth={4} fill="none" strokeDasharray="30 50" strokeDashoffset={-t * 160} />
        <path d={ridge(6, 610, 20)} fill="#241019" /><rect y={610} width={W} height={470} fill="#1a0e16" />
        {A(11, (i) => { const d = cr(i + 2, [60, 250, 1380, 1560, 1700, 1250, 90, 1500, 300, 1760, 40][i], [680, 980, 700, 900, 760, 1010, 850, 1040, 720, 1000, 1040][i], 34, 8); return <g key={i} fill="none" strokeLinejoin="round"><path d={d} stroke="#ff4a1a" strokeWidth={22} opacity={0.3 + 0.16 * wave(t, 2, i * 0.2)} /><path d={d} stroke="#ff8a2a" strokeWidth={9} /><path d={d} stroke="#ffe9a0" strokeWidth={3.5} strokeDasharray="40 30" strokeDashoffset={-t * 140} /></g>; })}
        {ROCK.map((q) => { const c = [q.x - q.s * 0.2, q.y - q.s * 0.2], P = q.p; return <g key={q.i}>{P.map((a, k) => { const b = P[(k + 1) % 6], up = (a[1] + b[1]) / 2 < q.y; return <path key={k} d={`M${a[0].toFixed(0)} ${a[1].toFixed(0)}L${b[0].toFixed(0)} ${b[1].toFixed(0)}L${c[0].toFixed(0)} ${c[1].toFixed(0)}Z`} fill={up ? (a[0] > q.x ? '#6b4652' : '#4b3442') : k % 2 ? '#1e141d' : '#2a1b26'} />; })}</g>; })}
        <path d={blob(5, 830, 812, 590, 158, 12, 0.16)} fill="#123d2a" /><path d={blob(5, 830, 796, 575, 148, 12, 0.16)} fill="#3c9a4d" /><path d={blob(9, 850, 786, 430, 104, 11, 0.2)} fill="url(#gr)" /><path d={blob(7, 770, 770, 220, 34, 9, 0.3)} fill="#e6ffae" opacity={0.28} />
        <path d="M950 782L1110 826" stroke="#2f7f43" strokeWidth={8} opacity={0.6} /><ellipse cx={950} cy={782} rx={22} ry={8} fill="#0f2f1d" /><rect x={946} y={474} width={8} height={308} fill="#fff" /><path d={flagD(158, 92, t, 2, 14)} transform="translate(954 478)" fill="#ffe14a" />
        <ellipse cx={662} cy={829} rx={24} ry={7} fill="#1f5a35" opacity={0.7} /><Ball x={656} y={812} r={19} a={0.4} />
        {A(12, (i) => { const u = fr(t * 2 + i / 12), x = [180, 1430, 1650][i % 3]; return <circle key={i} cx={x + 50 * u + 22 * Math.sin(u * 5 + i)} cy={[800, 800, 960][i % 3] - u * 330} r={24 + 74 * u} fill="url(#st)" opacity={0.55 * Math.sin(Math.PI * u)} />; })}
        {A(40, (i) => { const u = fr(t * (1 + (i % 2)) + i * 0.137); return <circle key={i} cx={(i * 211) % W + 30 * Math.sin(u * 8 + i)} cy={1000 - u * 620} r={2 + (i % 3)} fill={i % 2 ? '#ffb04a' : '#ff6a2a'} opacity={Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
