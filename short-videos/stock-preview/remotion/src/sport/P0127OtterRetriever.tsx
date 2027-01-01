import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Memerang terapung telentang dari atas; badan beralun, bola di perut bertambah satu demi satu, ikan dan riak. */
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

export const P0127OtterRetriever: React.FC = () => {
  const t = useT();
  const b = 9 * wave(t, 2), r = 3 * wave(t, 2, 0.2), u = fr(t + 0.5), n = 5, pd = 12 * wave(t, 4);
  return (
    <AbsoluteFill style={{background: '#2f9a9c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="w" cx={0.45} cy={0.4} r={0.9} c={['#6fd0c4', '#2f9a9c', '#14606c']} /><LG id="f" c={['#9c6a42', '#6f4629']} /><LG id="bl" c={['#f0dcb9', '#d6b68a']} /></defs><rect width={W} height={H} fill="url(#w)" />{A(46, (i) => <path key={i} d={`M${(i * 313) % 1900 - 20 + 16 * wave(t, 1, i * 0.13)} ${30 + ((i * 97) % 1040)}q36 -12 72 0t72 0`} stroke={i % 3 ? '#bff0e6' : '#14606c'} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.3} />)}{A(6, (i) => { const g = fr(t + i * 0.05), x = lp(-120, 2050, g), y = 900 + 50 * Math.sin(g * 9 + i) + i * 18; return <path key={i} d={`M${x} ${y}q-26 -20 -58 0l-24 -16l6 16l-6 16l24 -16q32 20 58 0Z`} fill="#0f5060" opacity={0.5} />; })}
        {[[220, 210, 1.3, 20], [1720, 180, 1.5, 200], [1640, 900, 1.2, 100], [330, 860, 1, 300], [1830, 560, 0.9, 40]].map(([x, y, s, a], i) => <g key={i} transform={`translate(${x + 6 * wave(t, 1, i * 0.2)} ${y}) rotate(${a + 4 * wave(t, 1, i * 0.3)}) scale(${s})`}><path d="M0 0L96 -20A98 98 0 1 0 96 22Z" fill="#0f5060" opacity={0.35} transform="translate(10 14)" /><path d="M0 0L96 -20A98 98 0 1 0 96 22Z" fill={i % 2 ? '#4fa868' : '#5fb873'} />{A(8, (k) => <path key={k} d={`M0 0L${Math.cos(0.5 + k * 0.76) * 84} ${Math.sin(0.5 + k * 0.76) * 84}`} stroke="#8fd896" strokeWidth={4} />)}{i % 2 === 0 && <g transform="translate(-20 10)">{A(8, (k) => <ellipse key={k} cx={26} rx={28} ry={12} fill={k % 2 ? '#ffd3de' : '#ff9fb8'} transform={`rotate(${k * 45})`} />)}<circle r={14} fill="#ffd65a" /></g>}</g>)}
        {[0, 1, 2].map((i) => { const k = fr(t * 2 + i / 3); return <ellipse key={i} cx={960} cy={560} rx={430 + 220 * k} ry={190 + 130 * k} fill="none" stroke="#dffaf2" strokeWidth={9 * (1 - k) + 1} opacity={Math.sin(Math.PI * k) * 0.6} />; })}
        <g transform={`translate(960 ${550 + b}) rotate(${r - 8})`}><ellipse cx={0} cy={60} rx={450} ry={150} fill="#0f5060" opacity={0.35} /><g transform={`rotate(${1.2 * pd} -360 10)`}><path d="M-340 -50Q-520 -50 -660 30Q-700 60 -650 66Q-480 90 -340 60Z" fill="url(#f)" /></g>{[-1, 1].map((s) => <g key={s} transform={`rotate(${s * pd} -300 ${s * 90})`}><path d={`M-250 ${s * 70}Q-330 ${s * 150} -400 ${s * 160}Q-430 ${s * 130} -400 ${s * 100}Q-340 ${s * 70} -290 ${s * 30}Z`} fill="#6f4629" /></g>)}
          <path d="M-380 0Q-370 -130 -120 -140Q160 -150 300 -96Q360 -60 360 0Q360 60 300 96Q160 150 -120 140Q-370 130 -380 0Z" fill="url(#f)" /><path d="M-330 0Q-310 -92 -110 -100Q140 -108 270 -60Q300 -30 300 0Q300 30 270 60Q140 108 -110 100Q-310 92 -330 0Z" fill="url(#bl)" />{A(18, (i) => <path key={i} d={`M${-280 + i * 30} ${-60 + ((i * 53) % 120)}q12 4 22 0`} stroke="#b9966a" strokeWidth={4} fill="none" opacity={0.7} />)}
          <g transform={`rotate(${3 * wave(t, 2, 0.4)} 340 0)`}><circle cx={400} cy={-112} r={34} fill="#6f4629" /><circle cx={400} cy={112} r={34} fill="#6f4629" /><circle cx={402} cy={-110} r={17} fill="#c99a78" /><circle cx={402} cy={110} r={17} fill="#c99a78" /><path d="M310 0Q310 -126 440 -128Q570 -116 574 0Q570 116 440 128Q310 126 310 0Z" fill="url(#f)" /><path d="M330 0Q340 -84 420 -74Q460 -60 462 0Q460 60 420 74Q340 84 330 0Z" fill="#f0dcb9" /><path d="M384 -22Q404 -30 414 0Q404 30 384 22Q376 0 384 -22Z" fill="#3a2418" />{[-1, 1].map((s) => <g key={s}><path d={`M462 ${s * 62}q22 ${s * -14} 20 ${s * -32}`} stroke="#2b1a10" strokeWidth={9} fill="none" strokeLinecap="round" />{[0, 1, 2].map((k) => <path key={k} d={`M390 ${s * (40 + k * 8)}L${340 + k * 24} ${s * 128}`} stroke="#fff" strokeWidth={3} opacity={0.8} />)}<circle cx={424} cy={s * 84} r={16} fill="#e59a80" opacity={0.6} /></g>)}<path d="M376 0Q350 -6 350 -26M376 0Q350 6 350 26" stroke="#3a2418" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
          {A(n, (i) => { const s = ss(i * 0.14 + 0.04, i * 0.14 + 0.13, u) * (1 - ss(0.88, 0.98, u)), x = -210 + (i % 3) * 112 + (i > 2 ? 56 : 0), y = i > 2 ? 44 : -40; return s > 0.01 && <g key={i} transform={`translate(${x} ${y - 90 * (1 - s)}) scale(${0.4 + 0.6 * s})`} opacity={Math.min(1, s * 3)}><ellipse cx={8} cy={12} rx={50} ry={46} fill="#8a6236" opacity={0.35} /><Ball x={0} y={0} r={48} a={i} id={`o${i}`} n={120} /></g>; })}
          {[-1, 1].map((s) => <path key={s} d={`M240 ${s * 96}Q170 ${s * (150 - pd)} 110 ${s * (92 - pd * 0.5)}Q100 ${s * 62} 134 ${s * 60}Q200 ${s * 84} 252 ${s * 50}Z`} fill="#6f4629" stroke="#543319" strokeWidth={5} />)}</g>
        {[[420, 480], [1420, 340], [1330, 860], [620, 250]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 7 * wave(t, 2, i * 0.27)})`}><ellipse cy={16} rx={52} ry={18} fill="none" stroke="#dffaf2" strokeWidth={5} opacity={0.6} /><Ball x={0} y={0} r={34} a={i + 0.4 * wave(t, 1, i * 0.2)} id={`q${i}`} n={100} /><path d="M-36 8Q0 30 36 8V40H-36Z" fill="#2f9a9c" opacity={0.75} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
