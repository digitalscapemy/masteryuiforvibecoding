import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Katak kertas melompat empat daun teratai sambil membawa bola, menjatuhkan bola di green; riak cincin kertas. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
const PD = [[190, 800], [520, 660], [850, 800], [1180, 640], [1560, 560]];

export const P0130FrogLilypad: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.3), v = Math.min(4, u * 5.2), s = Math.min(3, Math.floor(v)), f = v >= 4 ? 1 : cl((v - s - 0.25) / 0.75), x = lp(PD[s][0], PD[s + 1][0], f), a = Math.sin(Math.PI * f), y = lp(PD[s][1], PD[s + 1][1], f) - 260 * a, sq = v >= 4 ? 1 : 1 - 0.18 * Math.sin(Math.PI * cl((v - s) / 0.25)) * (f === 0 ? 1 : 0), o = ss(0, 0.03, u) * (1 - ss(0.92, 0.99, u)), rt = -24 * Math.cos(Math.PI * f) * (a > 0.02 ? 1 : 0), dr = cl((u - 0.79) / 0.1), bx = lp(1590, 1690, dr), by = lp(470, 560, dr * dr);
  return (
    <AbsoluteFill style={{background: '#2f9fa8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#1f7f92" />{[[7, 130, '#8fdcd6'], [3, 230, '#63c4c6'], [11, 340, '#3fabb4']].map(([k, y0, c], i) => <g key={i}><path d={`M0 0H1920V${y0}${A(9, (q) => `Q${1920 - q * 213 - 53} ${+y0 + 46 * ((q + i) % 2 ? 1 : -0.4)} ${1920 - (q + 1) * 213} ${y0}`).join('')}Z`} fill="#0c4a5c" opacity={0.25} transform="translate(0 12)" /><path d={`M0 0H1920V${y0}${A(9, (q) => `Q${1920 - q * 213 - 53} ${+y0 + 46 * ((q + i) % 2 ? 1 : -0.4)} ${1920 - (q + 1) * 213} ${y0}`).join('')}Z`} transform={`translate(${9 * wave(t, 1, i * 0.3)} 0)`} fill={String(c)} /></g>).reverse()}<circle cx={360} cy={110} r={66} fill="#fff3c0" />
        {A(5, (i) => <path key={i} d={`M-240 ${470 + i * 130}${A(14, () => 'q40 -26 80 0t80 0').join('')}`} transform={`translate(${(i % 2 ? -1 : 1) * fr(t) * 160} 0)`} stroke="#5fc4cc" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.5} />)}
        {PD.slice(0, 4).map(([px, py], i) => { const hit = fr(u - (i === 0 ? 0 : i / 5.2)), k = hit / 0.16, dp = 10 * Math.exp(-hit * 22) * (i ? 1 : 0); return <g key={i} transform={`translate(${px} ${py + dp})`}>{k < 1 && i > 0 && [0, 1].map((q) => { const m = k - q * 0.25; return m > 0 && <ellipse key={q} cy={10} rx={130 + 130 * m} ry={44 + 42 * m} fill="none" stroke="#d9fbf4" strokeWidth={12 * (1 - m)} opacity={1 - m} />; })}<path d="M0 0L126 -22A132 48 0 1 0 126 20Z" fill="#0c4a5c" opacity={0.35} transform="translate(10 16)" /><path d="M0 0L126 -22A132 48 0 1 0 126 20Z" fill="#2f9f5c" /><path d="M0 -4L106 -20A112 38 0 1 0 106 12Z" fill="#5fc873" /><path d="M0 -4L-80 -22M0 -4L-90 10M0 -4L-20 30M0 -4L10 -38M0 -4L60 26" stroke="#a5eaa0" strokeWidth={5} /></g>; })}
        {[[60, 560, 1], [360, 950, 1.3], [1060, 980, 1.2], [1380, 860, 0.9], [700, 520, 0.7]].map(([px, py, k], i) => <g key={i} transform={`translate(${px} ${py}) scale(${k * (1 + 0.04 * wave(t, 2, i * 0.2))})`}>{[1, 0].map((z) => <g key={z} transform={z ? 'translate(8 12)' : undefined} opacity={z ? 0.3 : 1}>{A(7, (q) => <path key={q} d="M0 0Q-30 -50 0 -96Q30 -50 0 0Z" fill={z ? '#0c4a5c' : q % 2 ? '#ff9fc0' : '#ff7aa8'} transform={`rotate(${(q - 3) * 25})`} />)}{A(4, (q) => <path key={`i${q}`} d="M0 0Q-20 -36 0 -66Q20 -36 0 0Z" fill={z ? '#0c4a5c' : '#ffd0e0'} transform={`rotate(${(q - 1.5) * 26})`} />)}</g>)}</g>)}
        <path d={blob(5, 1660, 640, 300, 110, 10, 0.16)} fill="#0c4a5c" opacity={0.35} transform="translate(10 20)" /><path d={blob(5, 1660, 634, 300, 110, 10, 0.16)} fill="#e9c27a" /><path d={blob(5, 1660, 616, 284, 96, 10, 0.16)} fill="#3fae62" /><path d={blob(8, 1670, 604, 220, 62, 10, 0.18)} fill="#a5e884" /><ellipse cx={1700} cy={600} rx={34} ry={11} fill="#123f38" /><path d={flagD(160, 96, t, 2, 14, true)} transform="translate(1716 262)" fill="#0c4a5c" opacity={0.3} /><rect x={1696} y={250} width={11} height={350} fill="#fff" /><path d={flagD(160, 96, t, 2, 14, true)} transform="translate(1707 252)" fill="#ff5a4a" />
        {u > 0.78 && u < 0.91 && <g opacity={1 - ss(0.89, 0.91, u)}><circle cx={bx + 6} cy={by + 9} r={30} fill="#0c4a5c" opacity={0.3} /><Ball x={bx} y={by} r={29} a={dr * 5} /></g>}
        <g opacity={o}><ellipse cx={x} cy={lp(PD[s][1], PD[s + 1][1], f) + 10} rx={90 - 40 * a} ry={20 - 8 * a} fill="#0c4a5c" opacity={0.3} /><g transform={`translate(${x} ${y - 10}) rotate(${rt}) scale(${1 / sq} ${sq})`}>{[1, 0].map((z) => <g key={z} transform={z ? 'translate(9 12)' : undefined} opacity={z ? 0.3 : 1}><path d={a > 0.15 ? `M-60 -20Q-120 10 -${150 + 50 * a} ${50 + 20 * a}L-${190 + 50 * a} ${44 + 20 * a}L-${170 + 50 * a} ${70 + 20 * a}L-${120 + 40 * a} ${76 + 16 * a}Q-70 50 -30 20Z` : 'M-50 -40Q-130 -50 -120 -4Q-110 20 -60 16L-96 24Q-60 34 -20 20Z'} fill={z ? '#0c4a5c' : '#2f9a4c'} /><path d="M-90 -40Q-80 -110 10 -116Q90 -110 100 -50Q100 0 20 10Q-80 12 -90 -40Z" fill={z ? '#0c4a5c' : '#5fca5a'} /><path d={`M60 -10L${96 + 40 * a} ${20 - 20 * a}L${116 + 40 * a} ${14 - 20 * a}L${104 + 40 * a} ${30 - 20 * a}H${70 + 40 * a}L30 6Z`} fill={z ? '#0c4a5c' : '#2f9a4c'} /><circle cx={34} cy={-124} r={27} fill={z ? '#0c4a5c' : '#5fca5a'} /><circle cx={80} cy={-112} r={25} fill={z ? '#0c4a5c' : '#5fca5a'} /></g>)}<path d="M-40 -8Q30 20 96 -36Q86 4 20 10Q-20 10 -40 -8Z" fill="#e0f7b0" /><circle cx={37} cy={-128} r={17} fill="#fff" /><circle cx={83} cy={-116} r={16} fill="#fff" /><circle cx={42} cy={-127} r={8} fill="#14302a" /><circle cx={88} cy={-115} r={8} fill="#14302a" /><path d="M40 -58Q70 -40 100 -60" stroke="#14302a" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={28} cy={-66} r={11} fill="#ff9fa8" />{u < 0.79 && <g><circle cx={-16} cy={-134} r={29} fill="#0c4a5c" opacity={0.25} transform="translate(5 7)" /><Ball x={-16} y={-136} r={29} a={0.4} /></g>}</g></g>
      </svg>
    </AbsoluteFill>
  );
};
