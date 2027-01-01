import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Orb gradien bergerak di belakang panel kaca; tepi panel berkilau; bola berputar di sudut kad. */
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
const OB: [number, number, number, string, number][] = [[420, 300, 420, '#3dffa8', 0], [1480, 760, 520, '#b05cff', 0.3], [1280, 200, 360, '#4fc4ff', 0.6], [640, 900, 420, '#7a4cff', 0.8]];

export const P0176GlassmorphBall: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#2f2a6e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="b" x={1} c={['#0f6b5a', '#2f3f9a', '#5a2f9a']} />{OB.map((o, i) => <RG key={i} id={`o${i}`} c={[o[3], `${o[3]}88`, `${o[3]}00`]} />)}<LG id="p" x={1} c={['#ffffff66', '#ffffff1f', '#ffffff2e']} /><LG id="e" x={1} c={['#ffffffee', '#ffffff33', '#ffffffaa']} /><clipPath id="c"><rect x={470} y={250} width={980} height={580} rx={46} /></clipPath><LG id="s" x={1} y={0} c={['#ffffff00', '#ffffff55', '#ffffff00']} /><RG id="bl" cx={0.36} cy={0.3} r={0.75} c={['#eafff6', '#7fe8c0', '#3f9ad0', '#5a3fb5']} /></defs><rect width={W} height={H} fill="url(#b)" />{OB.map(([x, y, r, , p], i) => <circle key={i} cx={x + 110 * wave(t, 1, p)} cy={y + 80 * wave(t, 1, p + 0.25)} r={r} fill={`url(#o${i})`} opacity={0.85} />)}
        <circle cx={440 + 20 * wave(t, 1)} cy={790 + 18 * wave(t, 1, 0.3)} r={150} fill="url(#bl)" /><circle cx={1500 + 16 * wave(t, 1, 0.5)} cy={280 + 22 * wave(t, 1, 0.1)} r={110} fill="url(#bl)" /><g transform={`translate(${14 * wave(t, 1, 0.5)} ${16 * wave(t, 1, 0.2)}) rotate(-8 300 300)`}><rect x={190} y={170} width={360} height={230} rx={32} fill="url(#p)" stroke="url(#e)" strokeWidth={3} /><rect x={230} y={214} width={120} height={18} rx={9} fill="#fff" opacity={0.6} /><rect x={230} y={250} width={220} height={12} rx={6} fill="#fff" opacity={0.3} /><path d={`M230 350${A(8, (i) => `L${230 + i * 40} ${350 - 40 * (0.5 + 0.5 * Math.sin(i * 1.1 + TAU * t))}`).join('')}`} stroke="#a5ffd9" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        <rect x={480} y={276} width={980} height={580} rx={46} fill="#140f3a" opacity={0.2} /><g clipPath="url(#c)"><rect x={470} y={250} width={980} height={580} fill="#8fb5e0" opacity={0.26} /><circle cx={440 + 20 * wave(t, 1)} cy={790 + 18 * wave(t, 1, 0.3)} r={230} fill="url(#o0)" opacity={0.75} /><circle cx={1500 + 16 * wave(t, 1, 0.5)} cy={280} r={200} fill="url(#o2)" opacity={0.8} /><rect x={470} y={250} width={980} height={580} fill="url(#p)" /><path d={`M${-500 + 2900 * fr(t)} 230h240l-330 620h-240Z`} fill="url(#s)" /></g><rect x={471} y={251} width={978} height={578} rx={45} fill="none" stroke="url(#e)" strokeWidth={4} />
        <g transform={`translate(${12 * wave(t, 1, 0.7)} ${18 * wave(t, 1, 0.45)}) rotate(7 1500 800)`}><rect x={1330} y={680} width={330} height={210} rx={30} fill="url(#p)" stroke="url(#e)" strokeWidth={3} /><path d="M1410 850V726" stroke="#fff" strokeWidth={7} strokeLinecap="round" /><path d={flagD(84, 50, t, 2, 6)} transform="translate(1414 728)" fill="#ff8fc0" /><ellipse cx={1420} cy={852} rx={50} ry={8} fill="#7fffc4" opacity={0.7} />{A(3, (i) => <rect key={i} x={1540} y={740 + i * 36} width={90 - i * 18} height={12} rx={6} fill="#fff" opacity={0.5} />)}</g><g transform={`translate(0 ${14 * wave(t, 1, 0.1)})`}><circle cx={1290} cy={300} r={0} /><ellipse cx={640} cy={352} rx={110} ry={110} fill="#140f3a" opacity={0.18} /><Ball x={630} y={330} r={118} a={t * TAU} c={['#ffffff', '#f0f6ff', '#b9c4f0', '#6f6fc0']} dk="#5a56b0" /></g>
      </svg>
    </AbsoluteFill>
  );
};
