import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan tanah kartun: bola bergolek dalam terowong berliku, arnab mengintai, cacing keluar masuk. */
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
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const TN = [[250, 250], [300, 380], [520, 440], [860, 420], [1150, 470], [1560, 480], [1720, 560], [1600, 660], [1200, 650], [800, 690], [400, 680], [250, 770], [420, 890], [860, 900], [1180, 850], [1420, 900], [1620, 960], [1800, 960]];
const PD = spl(TN), SMP = (() => { const o: number[][] = []; for (let i = 0; i < TN.length - 1; i++) { const g = (k: number) => TN[Math.max(0, Math.min(TN.length - 1, k))], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; for (let j = 0; j < 24; j++) { const u = j / 24, h = (k: number) => { const p1 = b[k] + (c[k] - a[k]) / 6, p2 = c[k] - (d[k] - b[k]) / 6; return (1 - u) ** 3 * b[k] + 3 * u * (1 - u) ** 2 * p1 + 3 * u * u * (1 - u) * p2 + u ** 3 * c[k]; }; o.push([h(0), h(1)]); } } const L = [0]; for (let i = 1; i < o.length; i++) L.push(L[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1])); return o.map((v, i) => [...v, L[i] / L[L.length - 1]]); })();
const at = (k: number) => { let i = SMP.findIndex((v) => v[2] >= k); if (i < 1) i = 1; const a = SMP[i - 1], b = SMP[i], f = (k - a[2]) / (b[2] - a[2] || 1); return [lp(a[0], b[0], f), lp(a[1], b[1], f)]; };
const Rab: React.FC<{x: number; y: number; s: number; t: number; p: number; f?: boolean}> = ({x, y, s, t, p, f}) => { const up = ss(-0.3, 0.3, wave(t, 1, p)), e = 7 * wave(t, 3, p); return <g transform={`translate(${x} ${y}) scale(${f ? -s : s} ${s})`}><ellipse rx={92} ry={74} fill="#2b170d" /><clipPath id={`rb${x}`}><ellipse rx={92} ry={74} /></clipPath><g clipPath={`url(#rb${x})`}><g transform={`translate(0 ${120 - 92 * up})`}><path d={`M-26 -40Q${-50 + e} -110 ${-30 + e} -124Q${-6 + e} -110 -8 -44ZM10 -44Q${6 + e} -112 ${28 + e} -124Q${46 + e} -108 26 -38Z`} fill="#e9d6c2" /><path d={`M-22 -50Q${-38 + e} -100 ${-29 + e} -110Q${-16 + e} -96 -14 -50ZM14 -50Q${14 + e} -98 ${27 + e} -110Q${34 + e} -94 20 -48Z`} fill="#f2a9a0" /><ellipse cy={0} rx={50} ry={46} fill="#f4e6d4" /><circle cx={-17} cy={-8} r={7} fill="#3a2418" /><circle cx={19} cy={-8} r={7} fill="#3a2418" /><circle cx={-15} cy={-10} r={2.4} fill="#fff" /><circle cx={21} cy={-10} r={2.4} fill="#fff" /><path d="M-6 6H8L1 13Z" fill="#e0736a" /><path d="M-36 8l-26 -4M-36 14l-26 4M38 8l26 -4M38 14l26 4" stroke="#b9a08a" strokeWidth={3} /></g></g></g>; };

export const P0079MarbleBurrow: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.36), k = cl(u / 0.94) ** 1.05, [bx, by] = at(k), o = ss(0, 0.02, u) * (1 - ss(0.94, 0.97, u));
  return (
    <AbsoluteFill style={{background: '#6b4128'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#8fd6f0', '#dff4ea']} /><LG id="e" c={['#8f5c3a', '#6b4128', '#43271a']} /></defs><rect width={W} height={H} fill="url(#s)" />{[0, 0.5].map((p, i) => <path key={i} d={blob(i + 3, fr(t + p) * 2400 - 240, 70 + i * 50, 150, 34, 9, 0.4)} fill="#fff" />)}<path d="M0 250Q960 210 1920 250V1080H0Z" fill="url(#e)" />{A(150, (i) => <ellipse key={i} cx={(i * 263) % W} cy={300 + ((i * 89) % 770)} rx={5 + (i % 5) * 5} ry={4 + (i % 4) * 3} fill={['#a8734a', '#54321f', '#b98a62'][i % 3]} opacity={0.5} />)}{A(8, (i) => <path key={i} d={blob(i + 12, 120 + i * 250, 560 + ((i * 173) % 460), 60, 34, 8, 0.4)} fill="#9a8a7c" opacity={0.7} />)}
        <path d={PD} stroke="#3a2114" strokeWidth={108} fill="none" strokeLinecap="round" /><path d={PD} stroke="#2b170d" strokeWidth={92} fill="none" strokeLinecap="round" /><path d={PD} stroke="#5a3722" strokeWidth={92} fill="none" strokeDasharray="3 60" opacity={0.5} /><path d={PD} transform="translate(0 40)" stroke="#a8734a" strokeWidth={8} fill="none" opacity={0.5} />
        <Rab x={700} y={556} s={0.9} t={t} p={0} /><Rab x={1390} y={770} s={0.95} t={t} p={0.4} f /><Rab x={630} y={790} s={0.7} t={t} p={0.7} />{A(7, (i) => { const x = [420, 980, 1060, 1300, 1480, 120, 1850][i]; return <path key={i} d={`M${x} 244q${-20 + i * 6} 60 ${10 - i * 3} 120t${i * 6 - 20} 90M${x + 4} 300q36 30 40 80M${x - 6} 330q-34 26 -46 60`} stroke="#d9b98c" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />; })}
        {[[980, 560, 0], [1500, 1020, 0.4]].map(([x, y, p], i) => <path key={i} d={`M${x} ${y}${A(7, (j) => `q11 ${(j % 2 ? 1 : -1) * (12 + 6 * wave(t, 3, +p))} 22 0`).join('')}`} stroke="#f2a08f" strokeWidth={15} fill="none" strokeLinecap="round" />)}
        <path d="M0 250Q960 210 1920 250V276Q960 240 0 276Z" fill="#3f9a4c" /><path d={blades(4, 260, -10, 1930, 256, 38, t, 5, 4)} fill="#5fbf5a" /><ellipse cx={250} cy={240} rx={62} ry={15} fill="#2b170d" /><path d="M210 300V244M290 300V244" stroke="#fff" strokeWidth={7} /><rect x={247} y={60} width={7} height={180} fill="#fff" /><path d={flagD(104, 60, t, 2, 9)} transform="translate(254 62)" fill="#ff5f4f" />
        <g transform="translate(1800 960)"><circle r={78} fill="#2b170d" /><path d="M-50 10H50L40 56H-40Z" fill="#c9803f" /><path d="M-50 10H50V20H-50Z" fill="#e8a45c" />{[[-24, 0], [0, -6], [24, 0], [-12, -24], [13, -24]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill="#fff" stroke="#cbd3cf" strokeWidth={2} />)}</g>
        <g opacity={o}><Ball x={bx} y={by + 14} r={31} a={k * 70} /></g>
      </svg>
    </AbsoluteFill>
  );
};
