import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lengkung bola meninggalkan pelangi tujuh jalur merentas lembah kartun; pelangi pudar menjadi percikan. */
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
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
const RB = ['#ff5f5f', '#ff9f45', '#ffd93d', '#5fd068', '#45b5f0', '#5f7fe8', '#a86fe0'], CX = 960, CY = 900;
const arc = (r: number, a: number, b: number) => `M${CX - r * Math.cos(a)} ${CY - r * Math.sin(a) * 0.92}A${r} ${r * 0.92} 0 0 1 ${CX - r * Math.cos(b)} ${CY - r * Math.sin(b) * 0.92}`;

export const P0075RainbowShot: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.42), v = ss(0.02, 0.5, u) * 0.985 + 0.005, a0 = 0.14, a1 = Math.PI - 0.1, a = lp(a0, a1, v), R = 700, bx = CX - R * Math.cos(a), by = CY - R * Math.sin(a) * 0.92, fd = ss(0.62, 0.95, u), sA = lp(a0, a1, fd);
  return (
    <AbsoluteFill style={{background: '#8fd8f4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#63c3ee', '#bfeaf6', '#fff6da']} /><RG id="sn" c={['#fffbe0', '#ffe58a']} /></defs><rect width={W} height={H} fill="url(#s)" /><g transform={`translate(960 330) rotate(${t * 30})`}>{A(12, (i) => <path key={i} d="M-13 -118L0 -168L13 -118Z" fill="#ffe58a" transform={`rotate(${i * 30})`} />)}</g><circle cx={960} cy={330} r={100} fill="url(#sn)" />
        {[[0.05, 190, 1], [0.4, 300, 0.7], [0.72, 150, 0.85]].map(([p, y, s], i) => <g key={i} transform={`translate(${fr(p + t) * 2500 - 290} ${y}) scale(${s})`}><path d="M-170 50Q-210 10 -160 -14Q-150 -80 -80 -66Q-40 -120 24 -76Q100 -96 112 -26Q176 -20 156 50Z" fill="#fff" /><path d="M-90 -20q18 -24 40 -8M10 -34q24 -20 46 2" stroke="#cfe9f4" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
        {sA < a && RB.map((c, i) => <path key={c} d={arc(R + 54 - i * 18, sA, a)} stroke={c} strokeWidth={19} fill="none" opacity={0.9} />)}
        {A(40, (i) => { const g = lp(a0, a1, (i + 0.5) / 40), k = (fd - (i + 0.5) / 40) * 4; if (k < 0 || k > 1) return null; const r = R - 50 + (i * 37) % 110; return <path key={i} transform={`translate(${CX - r * Math.cos(g)} ${CY - r * Math.sin(g) * 0.92 + 90 * k * k}) rotate(${k * 180}) scale(${1 - k})`} d="M0 -22L6 -7L22 -7L9 3L14 19L0 9L-14 19L-9 3L-22 -7L-6 -7Z" fill={RB[i % 7]} />; })}
        <path d={ridge(4, 720, 60)} fill="#8fd6a0" /><path d={ridge(11, 800, 50)} fill="#6cc67c" />{A(9, (i) => <g key={i} transform={`translate(${420 + i * 130} ${800 + 20 * Math.sin(i * 2)})`}><rect x={-6} y={-6} width={12} height={34} fill="#a8683f" /><circle cy={-28} r={32} fill={i % 2 ? '#4fae66' : '#5fbd74'} /><path d="M-14 -38q8 -10 18 -6" stroke="#b5efb0" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
        <g transform="translate(1180 790)"><path d="M-34 0L-22 -120H22L34 0Z" fill="#fff4e0" /><path d="M-28 -116L0 -156L28 -116Z" fill="#ff7f6b" /><path d="M-10 0V-34a10 10 0 0 1 20 0V0Z" fill="#a8683f" /><g transform={`translate(0 -116) rotate(${t * 360})`}>{[0, 90, 180, 270].map((q) => <path key={q} d="M-5 0L-15 -84H15L5 0Z" fill="#fff" stroke="#d9a07a" strokeWidth={4} transform={`rotate(${q})`} />)}<circle r={9} fill="#d9a07a" /></g></g>
        <path d="M0 930Q420 800 760 910Q1000 980 1260 900Q1600 800 1920 900V1080H0Z" fill="#57b968" /><path d="M0 1010Q600 930 1100 1010T1920 990V1080H0Z" fill="#3f9f57" /><ellipse cx={275} cy={890} rx={150} ry={26} fill="#a5e88a" /><ellipse cx={1650} cy={872} rx={190} ry={34} fill="#a5e88a" /><ellipse cx={1656} cy={868} rx={18} ry={7} fill="#1f5a34" /><rect x={1652} y={640} width={8} height={228} fill="#fff" /><path d={flagD(120, 72, t, 2, 11, true)} transform="translate(1660 644)" fill="#ff5f5f" />
        {[[210, 894], [340, 894]].map(([x, y], i) => <path key={i} d={`M${x - 18} ${y}a18 20 0 0 1 36 0Z`} fill="#ff9f45" />)}<path d="M258 856H292L279 872L277 896H273L271 872Z" fill="#fff4e0" />
        {u < 0.54 && <g><circle cx={bx} cy={by} r={46} fill="#fff" opacity={0.35} /><Ball x={bx} y={by} r={30} a={v * 30} dir={a - Math.PI / 2} /></g>}{u > 0.93 && <g transform={`translate(267 826) scale(${ss(0.93, 1, u)})`}><Ball x={0} y={0} r={30} /></g>}
        {A(34, (i) => { const x = (i * 227) % W, y = 1000 + ((i * 43) % 70); return <g key={i} transform={`translate(${x} ${y}) rotate(${6 * wave(t, 2, i * 0.1)})`}><path d="M0 0V34" stroke="#2c7d44" strokeWidth={5} />{A(6, (k) => <ellipse key={k} cy={-12} rx={7} ry={12} fill={RB[i % 7]} transform={`rotate(${k * 60})`} />)}<circle r={7} fill="#fff6c0" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
