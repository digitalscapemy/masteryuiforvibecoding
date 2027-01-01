import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Alat radar memancar gelombang kon; bola terbang dalam kotak jejak, kipas sudut dan titik data berkembang. */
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

export const P0084LaunchMonitor: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.42), k = cl(u / 0.6), at = (q: number): [number, number] => [lp(640, 1700, q), 800 - 820 * q + 300 * q * q], [bx, by] = at(k), o = 1 - ss(0.72, 0.92, u), an = Math.atan2(by - 850, bx - 380);
  return (
    <AbsoluteFill style={{background: '#04101a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.6} cy={0.35} r={0.85} c={['#12405a', '#082233', '#030b13']} /><LG id="dv" c={['#3a4b58', '#151f28']} /><LG id="tf" c={['#0f5a48', '#062a24']} /><RG id="gl" c={['#5ff0ffcc', '#5ff0ff00']} /></defs><rect width={W} height={H} fill="url(#b)" /><path d="M500 120H1860V720H500Z" fill="#0a2c40" stroke="#1f6a84" strokeWidth={5} /><path d="M500 560Q900 500 1240 540T1860 520V720H500Z" fill="#114a4c" /><path d="M500 620Q1000 560 1860 610V720H500Z" fill="#17614f" />{A(18, (i) => <path key={i} d={`M${520 + i * 78} ${566 + 10 * Math.sin(i)}l22 -60l22 60Z`} fill="#0e3f44" />)}<rect x={1480} y={470} width={4} height={110} fill="#cff6ff" /><path d={flagD(54, 30, t, 2, 5)} transform="translate(1484 471)" fill="#ffcf4a" />
        {A(18, (i) => <path key={i} d={`M${500 + i * 80} 120V720`} stroke="#5ff0ff" strokeWidth={1} opacity={0.12} />)}{A(8, (i) => <path key={i} d={`M500 ${120 + i * 80}H1860`} stroke="#5ff0ff" strokeWidth={1} opacity={0.12} />)}<path d="M0 760L500 720H1860L1920 740V1080H0Z" fill="url(#tf)" />{A(12, (i) => <path key={i} d={`M${560 + i * 110} 722L${-300 + i * 260} 1080`} stroke="#5ff0ff" strokeWidth={2} opacity={0.14} />)}{A(6, (i) => <path key={i} d={`M0 ${790 + i * i * 9 + i * 12}H1920`} stroke="#5ff0ff" strokeWidth={2} opacity={0.14} />)}
        <g opacity={o}><path d={`M380 850L${380 + 1500 * Math.cos(an - 0.13)} ${850 + 1500 * Math.sin(an - 0.13)}L${380 + 1500 * Math.cos(an + 0.13)} ${850 + 1500 * Math.sin(an + 0.13)}Z`} fill="#5ff0ff" opacity={0.07} /></g>{A(7, (i) => { const q = fr(t * 4 + i / 7), r = 60 + 1150 * q; return <path key={i} d={`M${380 + r * Math.cos(an - 0.3)} ${850 + r * Math.sin(an - 0.3)}A${r} ${r} 0 0 1 ${380 + r * Math.cos(an + 0.3)} ${850 + r * Math.sin(an + 0.3)}`} stroke="#5ff0ff" strokeWidth={8 * (1 - q) + 1} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * q) * 0.75} />; })}
        <g opacity={o}><path d={'M' + A(40, (i) => at((i / 39) * k).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#ffcf4a" strokeWidth={6} fill="none" strokeLinecap="round" />{A(9, (i) => { const q = (i + 1) / 10, [x, y] = at(q), on = ss(q - 0.01, q + 0.05, k); return <g key={i} opacity={on}><path d={`M${x} ${y}V${Math.min(722, 820 - 90 * q)}`} stroke="#5ff0ff" strokeWidth={2} strokeDasharray="5 8" opacity={0.7} /><circle cx={x} cy={y} r={9 + 14 * (1 - on)} fill="none" stroke="#5ff0ff" strokeWidth={4} /><rect x={x + 18} y={y - 42} width={34 + ((i * 17) % 40)} height={8} rx={4} fill="#5ff0ff" /><rect x={x + 18} y={y - 28} width={20 + ((i * 29) % 30)} height={6} rx={3} fill="#5ff0ff" opacity={0.5} /></g>; })}<path d={`M640 800H${900}M640 800L${640 + 250 * Math.cos(-0.64)} ${800 + 250 * Math.sin(-0.64)}`} stroke="#8fffc4" strokeWidth={4} strokeDasharray="12 8" /><path d={`M${640 + 170} 800A170 170 0 0 0 ${640 + 170 * Math.cos(-0.64)} ${800 + 170 * Math.sin(-0.64)}`} stroke="#8fffc4" strokeWidth={6} fill="none" /></g>
        {u < 0.72 ? <g opacity={o}><circle cx={bx} cy={by} r={80} fill="url(#gl)" opacity={0.5} /><Ball x={bx} y={by} r={lp(34, 20, k)} a={-k * 40} c={['#ffffff', '#e0fbff', '#8fbccb', '#31576a']} />{[0, 90, 180, 270].map((g) => <path key={g} d={`M${-62} ${-36}V-62H-36`} stroke="#ffcf4a" strokeWidth={6} fill="none" transform={`translate(${bx} ${by}) rotate(${g + t * 180}) scale(${1 - 0.25 * k})`} />)}</g> : <g opacity={ss(0.9, 0.98, u)}><Ball x={640} y={800} r={34} a={0} c={['#ffffff', '#e0fbff', '#8fbccb', '#31576a']} /></g>}<path d="M622 836H658L646 850L642 880H638L634 850Z" fill="#e8c48a" />
        <g><ellipse cx={330} cy={960} rx={190} ry={22} fill="#020a0e" opacity={0.6} /><path d="M200 760Q204 736 230 736H372Q396 738 396 762V930H200Z" fill="url(#dv)" /><path d="M396 762L440 790V912L396 930Z" fill="#0c141b" /><path d="M222 764H372V836H222Z" fill="#062029" />{A(10, (i) => { const h = 12 + 44 * Math.abs(wave(t, 1 + (i % 3), i * 0.13)); return <rect key={i} x={232 + i * 14} y={828 - h} width={9} height={h} rx={2} fill={i > 6 ? '#ffcf4a' : '#5ff0ff'} />; })}<circle cx={418} cy={850} r={25} fill="#062029" stroke="#5ff0ff" strokeWidth={5} /><circle cx={418} cy={850} r={9 + 4 * Math.abs(wave(t, 4))} fill="#5ff0ff" />{[0, 1, 2].map((i) => <circle key={i} cx={244 + i * 30} cy={874} r={8} fill={['#8fffc4', '#5ff0ff', '#ffcf4a'][i]} opacity={0.5 + 0.5 * wave(t, 3, i * 0.33)} />)}<path d="M210 930H390V946H210ZM230 946L214 962M370 946L386 962" fill="#0c141b" stroke="#3a4b58" strokeWidth={7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
