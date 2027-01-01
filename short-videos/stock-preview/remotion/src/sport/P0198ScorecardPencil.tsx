import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pensel bergerak dari petak ke petak menanda titik dan bulatan; kad kosong semula apabila helaian bertukar. */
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
const NC = 9, NR = 3, CX0 = -250, CW = 74, CY0 = -60, CH = 84;
const DT = A(NC * NR, (i) => ({x: CX0 + (i % NC) * CW, y: CY0 + Math.floor(i / NC) * CH, k: [0, 1, 0, 2, 0, 0, 1, 3, 0][(i * 4 + Math.floor(i / NC)) % 9]}));

export const P0198ScorecardPencil: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.5), N = DT.length, p = cl((u - 0.05) / 0.72) * N, n = Math.min(N - 1, Math.floor(p)), f = p - n, D = DT[n], E = DT[Math.min(N - 1, n + 1)], mv = ss(0.55, 1, f), lift = Math.sin(Math.PI * mv) * 40, rest = 1 - ss(0.0, 0.05, u) * (1 - ss(0.78, 0.84, u)), jx = (1 - ss(0.5, 0.55, f)) * 7 * Math.cos(TAU * f * 3), jy = (1 - ss(0.5, 0.55, f)) * 7 * Math.sin(TAU * f * 3), px = lp(lp(D.x, E.x, mv) + jx, 470, rest), py = lp(lp(D.y, E.y, mv) + jy - lift, 250, rest), fl = ss(0.86, 0.98, u);
  const Card: React.FC<{d: number}> = ({d}) => <g><rect x={-390} y={-250} width={780} height={500} rx={12} fill="#fffaf0" /><rect x={-390} y={-250} width={780} height={92} rx={12} fill="#2f7a54" /><path d="M-390 -172H390V-158H-390Z" fill="#2f7a54" /><circle cx={-336} cy={-204} r={26} fill="#fffaf0" /><path d={dimples(23, 0.3, 0.2, 40)} transform="translate(-336 -204)" fill="#a9c4b2" /><rect x={-290} y={-222} width={220} height={16} rx={8} fill="#fffaf0" opacity={0.9} /><rect x={-290} y={-196} width={140} height={11} rx={5} fill="#fffaf0" opacity={0.55} />{A(NC, (i) => <rect key={i} x={CX0 - 38 + i * CW} y={-150} width={CW} height={46} fill={i % 2 ? '#d6ecd0' : '#eaf5e2'} />)}{A(NC, (i) => <circle key={i} cx={CX0 + i * CW} cy={-127} r={7 + (i % 3) * 2} fill="#2f7a54" />)}{A(NC + 1, (i) => <path key={i} d={`M${CX0 - 38 + i * CW} -150V${CY0 - 42 + NR * CH}`} stroke="#8fb59c" strokeWidth={3} />)}{A(NR + 2, (i) => <path key={i} d={`M-372 ${i ? CY0 - 42 + (i - 1) * CH : -150}H${CX0 - 38 + NC * CW}`} stroke="#8fb59c" strokeWidth={3} />)}{A(NR, (i) => <rect key={i} x={-366} y={CY0 - 8 + i * CH} width={62 - i * 8} height={13} rx={6} fill="#b5c9b9" />)}{DT.map((q, i) => { const k = cl(d - i, 0, 0.5) * 2; return k > 0 && <g key={i} transform={`translate(${q.x} ${q.y}) scale(${0.4 + 0.6 * k})`} opacity={k}><circle r={11} fill="#3a4250" />{q.k === 1 && <circle r={25} fill="none" stroke="#d9483c" strokeWidth={5} />}{q.k === 2 && <rect x={-24} y={-24} width={48} height={48} fill="none" stroke="#3f7fc9" strokeWidth={5} />}{q.k === 3 && <g><circle r={20} fill="none" stroke="#d9483c" strokeWidth={4} /><circle r={30} fill="none" stroke="#d9483c" strokeWidth={4} /></g>}</g>; })}<path d="M-360 226H-60M120 226H360" stroke="#8fb59c" strokeWidth={4} /></g>;
  return (
    <AbsoluteFill style={{background: '#a87c50'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="p" c={['#ffcf5a', '#f0a82e', '#c97f14']} /><LG id="w" c={['#c99a68', '#a87848']} /></defs><rect width={W} height={H} fill="#5f8f5a" />{A(7, (i) => <g key={i}><rect x={-20} y={i * 160 - 6} width={1960} height={150} rx={8} fill="url(#w)" /><path d={`M0 ${i * 160 + 40}Q600 ${i * 160 + 20} 1100 ${i * 160 + 50}T1920 ${i * 160 + 36}M0 ${i * 160 + 96}Q500 ${i * 160 + 116} 1000 ${i * 160 + 90}T1920 ${i * 160 + 104}`} stroke="#8a5f36" strokeWidth={3} fill="none" opacity={0.5} /><path d={`M0 ${i * 160 - 6}H1920`} stroke="#e6bd8c" strokeWidth={4} opacity={0.7} /></g>)}{[90, 1830].map((x) => A(7, (i) => <circle key={`${x}${i}`} cx={x} cy={i * 160 + 66} r={11} fill="#6f5232" />))}
        <g transform="translate(1130 540) rotate(-7) scale(1.42)"><rect x={-400} y={-262} width={830} height={560} rx={22} fill="#3a2410" opacity={0.35} /><rect x={-420} y={-286} width={840} height={566} rx={22} fill="#7a4a2a" /><rect x={-410} y={-276} width={820} height={546} rx={16} fill="none" stroke="#e0b888" strokeWidth={3} strokeDasharray="12 8" opacity={0.6} /><Card d={fl > 0 ? 0 : p} />{fl > 0 && fl < 1 && <g transform={`translate(${-900 * fl * fl} ${-120 * fl}) rotate(${-24 * fl})`} opacity={1 - ss(0.75, 1, fl)}><Card d={N} /></g>}<path d="M-90 -306H90V-256Q90 -240 74 -240H-74Q-90 -240 -90 -256Z" fill="#c3ccd4" /><path d="M-90 -306H90V-292H-90Z" fill="#f4f8fa" /><circle cy={-274} r={11} fill="#5f6a74" />
          <g transform={`translate(${px} ${py}) rotate(38)`}><g transform={`translate(${14 + lift * 0.4} ${18 + lift * 0.5})`} opacity={0.25}><path d="M0 0L-15 -46V-330H15V-46Z" fill="#26180a" /></g><path d="M0 0L-15 -46H15Z" fill="#f4dcb0" /><path d="M0 0L-5 -15H5Z" fill="#26303a" /><rect x={-15} y={-300} width={30} height={254} fill="#2f8f5c" /><path d="M-5 -300V-46M6 -300V-46" stroke="#1f6a42" strokeWidth={3} /><rect x={-15} y={-322} width={30} height={24} fill="#e9c05a" /></g></g>
        <ellipse cx={268} cy={820} rx={120} ry={34} fill="#3a2410" opacity={0.35} /><Ball x={250} y={720} r={108} a={0.5 + 0.2 * wave(t, 1)} /><g transform="translate(330 330) rotate(64)"><path d="M-50 -60H50Q46 -28 14 -16L7 120L0 148L-7 120L-14 -16Q-46 -28 -50 -60Z" fill="#3a2410" opacity={0.3} transform="translate(14 -10)" /><path d="M-50 -60H50Q46 -28 14 -16L7 120L0 148L-7 120L-14 -16Q-46 -28 -50 -60Z" fill="#fff6e6" /><path d="M2 -14H14L7 120L0 148Z" fill="#dcc9a8" /></g>{A(5, (i) => <path key={i} d="M0 -20Q16 0 0 20Q-16 0 0 -20Z" fill={i % 2 ? '#8fbf5a' : '#e0a83a'} transform={`translate(${120 + i * 90} ${120 + (i * 137) % 260}) rotate(${i * 50 + 14 * wave(t, 1, i * 0.2)}) scale(1.3)`} />)}
      </svg>
    </AbsoluteFill>
  );
};
