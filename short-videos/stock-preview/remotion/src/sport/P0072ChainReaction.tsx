import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Mesin rantai di kertas pelan: tanjakan zigzag, jungkat-jungkit, baldi takal dan gear; bola ikut laluan penuh. */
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
const K: [number, number, number][] = [[300, 166, 0], [930, 246, 0.13], [985, 300, 0.155], [1010, 356, 0.175], [420, 440, 0.3], [356, 500, 0.325], [356, 560, 0.345], [700, 604, 0.43], [780, 650, 0.45], [790, 700, 0.47], [1010, 380, 0.56], [1150, 300, 0.6], [1290, 420, 0.66], [1290, 700, 0.78], [1330, 742, 0.8], [1640, 800, 0.88], [1680, 860, 0.91]];
const at = (u: number): [number, number] => { for (let i = 0; i < K.length - 1; i++) if (u < K[i + 1][2]) { const k = (u - K[i][2]) / (K[i + 1][2] - K[i][2]), s = K[i + 1][0] - K[i][0], e = Math.abs(s) > 250 ? k ** 1.35 : k; return [lp(K[i][0], K[i + 1][0], e), lp(K[i][1], K[i + 1][1], e) - (i === 9 ? 120 * Math.sin(Math.PI * k) : i === 10 || i === 11 ? 44 * Math.sin(Math.PI * k) : 0)]; } return [1680, 860]; };
const Gr: React.FC<{x: number; y: number; r: number; n: number; a: number}> = ({x, y, r, n, a}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={A(n, (i) => { const g = (i / n) * TAU, w = TAU / n / 4, p = (q: number, m: number) => `${(Math.cos(q) * m).toFixed(1)} ${(Math.sin(q) * m).toFixed(1)}`; return `${i ? 'L' : 'M'}${p(g - w * 1.3, r - 11)}L${p(g - w * 0.7, r + 9)}L${p(g + w * 0.7, r + 9)}L${p(g + w * 1.3, r - 11)}`; }).join('') + 'Z'} /><circle r={r * 0.62} />{A(5, (i) => <path key={i} d={`M0 0L${Math.cos(i * 1.257) * r * 0.62} ${Math.sin(i * 1.257) * r * 0.62}`} />)}<circle r={r * 0.2} /></g>;

export const P0072ChainReaction: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.1), [bx, by] = at(u * 1), sw = u < 0.43 ? -12 : u < 0.47 ? lp(-12, 13, (u - 0.43) / 0.04) : u > 0.9 ? lp(13, -12, ss(0.9, 0.98, u)) : 13, bu = u < 0.66 ? 0 : u < 0.78 ? (u - 0.66) / 0.12 : 1 - ss(0.82, 0.95, u), o = ss(0, 0.02, u) * (1 - ss(0.925, 0.94, u));
  return (
    <AbsoluteFill style={{background: '#1a4a9c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" r={0.8} c={['#2f6fd0', '#1a4a9c', '#103272']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(65, (i) => <path key={i} d={`M${i * 30} 0V1080`} stroke="#a9ccff" strokeWidth={i % 5 ? 0.7 : 1.6} opacity={0.2} />)}{A(37, (i) => <path key={i} d={`M0 ${i * 30}H1920`} stroke="#a9ccff" strokeWidth={i % 5 ? 0.7 : 1.6} opacity={0.2} />)}<path d="M30 30H1890V1050H30Z" fill="none" stroke="#dce9ff" strokeWidth={4} />
        <path d={'M' + A(160, (i) => at((i / 159) * 0.92).map((v) => v.toFixed(0)).join(' ')).join('L')} stroke="#ffe27a" strokeWidth={4} fill="none" strokeDasharray="5 16" strokeLinecap="round" opacity={0.5} />
        <g stroke="#eef5ff" strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d="M240 184L950 276M240 196L948 288M240 130V196M1046 300V394M1046 388L390 480M1044 400L392 492M310 440V580M312 590L690 638M312 602L690 650" />{[[300, 205, 900], [620, 245, 900], [900, 282, 900], [1000, 408, 900], [660, 455, 900], [340, 608, 900]].map(([x, y0, y1], i) => <path key={i} d={`M${x} ${y0}V${y1}`} strokeWidth={2.5} strokeDasharray="14 8" opacity={0.5} />)}<path d="M200 900H1560M1800 900H1860" />{A(44, (i) => (i < 34 ? <path key={i} d={`M${220 + i * 40} 900l-18 20`} strokeWidth={3} opacity={0.6} /> : null))}
          <path d="M850 690L810 900H890Z" /><g transform={`rotate(${sw} 850 690)`}><path d="M690 676H1010V690H690Z" fill="#2f6fd0" /><path d="M690 676V640M780 676V650" /></g><circle cx={850} cy={690} r={11} fill="#1a4a9c" />
          <path d="M1290 130V190M1180 130H1400" /><circle cx={1290} cy={214} r={34} fill="#1a4a9c" /><circle cx={1290} cy={214} r={9} /><path d={`M1256 214V${330 + bu * 290}M1324 214V${800 - bu * 290}`} strokeWidth={4} /><g transform={`translate(1256 ${330 + bu * 290})`}><path d="M-60 60Q0 -40 60 60" strokeWidth={4} /><path d="M-64 60H64L48 150H-48Z" fill="#1a4a9c" /><path d="M-58 90H58" strokeWidth={3} opacity={0.6} /></g><path d={`M1300 ${800 - bu * 290}h48v56h-48Z`} fill="#2f6fd0" />
          <path d="M1310 760L1640 826M1310 772L1640 838M1640 826V900M1310 772V900" /><path d="M1640 850H1660V960H1704V850H1800V900" /></g>
        <g stroke="#9fd0ff" strokeWidth={4} fill="none"><Gr x={1560} y={360} r={92} n={18} a={t * 360} /><Gr x={1706} y={456} r={66} n={13} a={-t * 360 * (18 / 13) * 13 / 18 * 1 - 9} /><Gr x={1600} y={556} r={82} n={16} a={t * 360 + 4} /></g>
        <rect x={1678} y={600} width={6} height={350} fill="#fff" /><path d={flagD(120, 70, t, 2, 11)} transform="translate(1684 602)" fill="#ffe27a" />{[[240, 1000, 480], [1310, 1000, 330]].map(([x, y, w], i) => <g key={i} stroke="#dce9ff" strokeWidth={2.5} fill="none"><path d={`M${x} ${y}h${w}M${x} ${y - 14}v28M${x + w} ${y - 14}v28`} /><path d={`M${x} ${y}l18 -7v14ZM${x + w} ${y}l-18 -7v14Z`} fill="#dce9ff" /></g>)}
        <g opacity={o}><circle cx={bx} cy={by - 12} r={42} fill="#ffe27a" opacity={0.25} /><Ball x={bx} y={by - 12} r={27} a={bx / 27} id="cb" /></g>
      </svg>
    </AbsoluteFill>
  );
};
