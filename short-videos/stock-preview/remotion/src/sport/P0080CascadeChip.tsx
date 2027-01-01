import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: air terjun bertingkat mengalir, kabus naik, bola melintas dari batu ke green. */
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
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
const Fl: React.FC<{x: number; y: number; w: number; h: number; t: number; s: number}> = ({x, y, w, h, t, s}) => <g><path d={`M${x} ${y}H${x + w}L${x + w * 1.06} ${y + h}H${x - w * 0.06}Z`} fill="#d6ecf4" opacity={0.95} />{A(Math.round(w / 13), (i) => { const r = mulberry32(i + s), q = x + r() * w, k = 3 + Math.floor(r() * 3), d = 60 + Math.floor(r() * 3) * 20; return <path key={i} d={`M${q} ${y}V${y + h}`} stroke={['#8fc3d9', '#ffffff', '#b9dcea', '#6fa9c6'][i % 4]} strokeWidth={4 + r() * 7} strokeDasharray={`${d * 0.6} ${d * 0.4}`} strokeDashoffset={-t * d * k * 2 - r() * d} opacity={0.65} />; })}</g>;

export const P0080CascadeChip: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.3), k = cl(u / 0.5), bx = lp(160, 1540, k), by = lp(640, 676, k) - 4 * 470 * k * (1 - k), on = u < 0.5;
  return (
    <AbsoluteFill style={{background: '#eaf3f0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="a" c={['#9fc8c0cc', '#9fc8c000']} /><RG id="b" c={['#f4cdb8aa', '#f4cdb800']} /><RG id="m" c={['#ffffffdd', '#ffffff00']} /><filter id="p" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves={4} seed={21} /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.97  0 0 0 1.6 -0.66" /></filter></defs><rect width={W} height={H} fill="#eaf3f0" /><ellipse cx={500} cy={170} rx={700} ry={230} fill="url(#a)" /><ellipse cx={1400} cy={190} rx={640} ry={220} fill="url(#b)" />
        {[[3, 330, 70, '#a9c9cc'], [8, 410, 60, '#8fb8b6'], [13, 490, 44, '#74a59c']].map(([s, y, a, c], i) => <path key={i} d={ridge(+s, +y, +a)} fill={String(c)} opacity={0.55} />)}
        {A(26, (i) => { const x = (i * 149) % 1950 - 20, y = 500 + (i % 4) * 16; return Math.abs(x - 860) < 250 ? null : <path key={i} d={`M${x} ${y - 170 - (i % 3) * 30}Q${x + 20} ${y - 80} ${x + 46} ${y}H${x - 46}Q${x - 20} ${y - 80} ${x} ${y - 170 - (i % 3) * 30}Z`} fill={i % 2 ? '#4f8a78' : '#3f7868'} opacity={0.6} />; })}
        <path d="M560 380Q700 340 860 352Q1040 340 1180 390L1240 620H500Z" fill="#7f968f" /><Fl x={720} y={372} w={280} h={200} t={t} s={3} /><path d="M420 560Q600 530 860 560Q1100 530 1300 580L1380 820H360Z" fill="#6f8982" /><path d="M700 560Q860 590 1020 562L1040 590H690Z" fill="#a9d4e2" /><Fl x={640} y={576} w={440} h={210} t={t} s={9} /><path d="M640 790Q860 830 1080 790L1130 830H600Z" fill="#a9d4e2" /><path d="M260 810Q560 770 860 812Q1180 770 1460 830L1500 1080H200Z" fill="#5f7a74" /><Fl x={560} y={820} w={600} h={270} t={t} s={17} />
        {[[610, 800, 60], [1110, 806, 70], [690, 580, 44], [1020, 584, 50], [860, 800, 34], [530, 1000, 90], [1200, 1010, 100]].map(([x, y, r], i) => <g key={i}><path d={blob(i + 4, x, y, r, r * 0.6, 8, 0.35)} fill={i % 2 ? '#55706a' : '#647f78'} /><path d={blob(i + 9, x - r * 0.15, y - r * 0.2, r * 0.6, r * 0.28, 7, 0.35)} fill="#9fb8ae" opacity={0.7} /></g>)}
        {A(14, (i) => { const q = fr(t + i * 0.137), x = [860, 860, 860][i % 3] + (((i * 97) % 420) - 210), y = [580, 790, 1050][i % 3]; return <ellipse key={i} cx={x + 40 * wave(t, 1, i * 0.1)} cy={y - q * 130} rx={130 + 90 * q} ry={34 + 30 * q} fill="url(#m)" opacity={0.75 * Math.sin(Math.PI * q)} />; })}
        <path d="M-20 660Q160 620 340 668Q400 760 300 1090H-20Z" fill="#6fa578" opacity={0.95} /><path d={blob(4, 170, 690, 190, 34, 9, 0.2)} fill="#b9dc9c" /><path d="M1320 700Q1540 620 1940 660V1090H1440Q1500 860 1320 700Z" fill="#6fa578" /><path d={blob(6, 1600, 716, 260, 50, 10, 0.2)} fill="#b9dc9c" /><path d={blob(8, 1570, 708, 150, 20, 9, 0.3)} fill="#d9efbc" opacity={0.8} /><ellipse cx={1590} cy={706} rx={16} ry={6} fill="#2c5243" /><rect x={1587} y={450} width={7} height={256} fill="#fffdf6" /><path d={flagD(122, 70, t, 2, 11)} transform="translate(1594 452)" fill="#d9604f" opacity={0.92} />
        {on ? <g>{A(7, (i) => { const q = k - i * 0.03; return q > 0 && <circle key={i} cx={lp(160, 1540, q)} cy={lp(640, 676, q) - 1880 * q * (1 - q)} r={14 - i * 1.6} fill="#fff" opacity={0.6 - i * 0.07} />; })}<Ball x={bx} y={by} r={22} a={k * 30} c={['#ffffff', '#f6faf6', '#b9cfca', '#7596a0']} /></g> : <g opacity={1 - ss(0.72, 0.8, u)}><Ball x={lp(1540, 1572, ss(0.5, 0.6, u))} y={690} r={17} a={ss(0.5, 0.6, u) * 3} c={['#ffffff', '#f6faf6', '#b9cfca', '#7596a0']} /></g>}{u > 0.84 && <g opacity={ss(0.84, 0.95, u)}><Ball x={160} y={640} r={22} a={0} c={['#ffffff', '#f6faf6', '#b9cfca', '#7596a0']} /></g>}<path d="M150 660H172L163 690H158Z" fill="#c9935a" />
        {A(16, (i) => { const x = i < 8 ? -10 + i * 40 : 1520 + (i - 8) * 56; return <g key={i} transform={`translate(${x} 1095) rotate(${(i % 5 - 2) * 9 + 4 * wave(t, 1, i * 0.1)})`}><path d="M0 0Q6 -100 30 -190" stroke="#3a6a52" strokeWidth={5} fill="none" />{A(9, (j) => { const y = -30 - j * 17, w = 44 - j * 4, xx = 0.0008 * y * y; return <path key={j} d={`M${xx} ${y}q${w * 0.6} -14 ${w} -4q${-w * 0.5} 12 ${-w} 4M${xx} ${y}q${-w * 0.6} -14 ${-w} -4q${w * 0.5} 12 ${w} 4`} fill={j % 2 ? '#4f8a68' : '#6aa57c'} />; })}</g>; })}<rect width={W} height={H} filter="url(#p)" opacity={0.38} />
      </svg>
    </AbsoluteFill>
  );
};
