import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papercut herbarium: 10 daun, setiap satu bentuk dan urat litar berbeza; bingkai pengimbas menyinggah lima daun. */
const LF = [[860, 250], [1130, 220], [1400, 250], [1670, 230], [800, 560], [1090, 550], [1370, 570], [1660, 550], [960, 850], [1530, 860]], CO = [['#5f9a5a', '#2f5f3a'], ['#e8953a', '#a8571a'], ['#3f8f7a', '#1d5a4c'], ['#c9b23f', '#7f6a18'], ['#d9653a', '#8a331a'], ['#7fae4f', '#456e25'], ['#e0a93f', '#96641a'], ['#4f8f4a', '#28592c'], ['#2f7f6a', '#174f40'], ['#c97a2f', '#7f4412']];
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (6 * c - 15) + 10); };
/** garis luar daun: lebar ikut u dengan parameter bentuk + gerigi */
const SHP = LF.map((_, k) => { const r = mulberry32(k * 19 + 3), w = 52 + r() * 34, pk = 0.32 + r() * 0.3, tooth = k % 3 === 1 ? 9 : k % 4 === 2 ? 15 : 0, nt = 5 + Math.floor(r() * 4), h = 230 + r() * 24, side = (s: number) => Array.from({length: 41}, (_, i) => { const u = i / 40, q = u < pk ? Math.sin((u / pk) * Math.PI * 0.5) ** 0.8 : Math.cos(((u - pk) / (1 - pk)) * Math.PI * 0.5) ** 0.9, t = tooth * ((u * nt) % 1) * (u > 0.06 && u < 0.94 ? 1 : 0); return [s * (w * q + t), h / 2 - u * h]; }); const a = side(1), b = side(-1).reverse(); const wd = (u: number) => w * (u < pk ? Math.sin((u / pk) * Math.PI * 0.5) ** 0.8 : Math.cos(((u - pk) / (1 - pk)) * Math.PI * 0.5) ** 0.9);
  const vn: {d: string; e: number[]}[] = []; const n = 4 + (k % 3); for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const u = 0.14 + (i / n) * 0.66 + r() * 0.05, y = h / 2 - u * h, x = s * wd(Math.min(0.95, u + 0.12)) * (0.5 + r() * 0.22), rise = 14 + r() * 26; vn.push(r() > 0.45 ? {d: `M0 ${y}L${x * 0.5} ${y - rise}H${x}`, e: [x, y - rise]} : {d: `M0 ${y}H${x * 0.5}L${x} ${y - rise}`, e: [x, y - rise]}); }
  return {d: 'M' + [...a, ...b].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z', h, vn, a: (r() - 0.5) * 26}; });
const TOUR = [5, 3, 9, 8, 0];
export const Y491UniqueLeaves: React.FC = () => {
  const t = (useT() + 0.04) % 1, e = t * 5, i = Math.floor(e) % 5, f = e - Math.floor(e), m = sm((f - 0.62) / 0.36), A = LF[TOUR[i]], B = LF[TOUR[(i + 1) % 5]], sx = A[0] + (B[0] - A[0]) * m, sy = A[1] + (B[1] - A[1]) * m, on = Math.min(1, Math.max(0, f / 0.08)) * (1 - sm((f - 0.55) / 0.12)), cur = TOUR[i];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#efe4cd'}}>
      <defs><radialGradient id="lt" cx="0.3" cy="0.3" r="0.9"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#e6d6b4" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#lt)" />
      {[['#dcc9a0', 560], ['#b9c49a', 430], ['#7fa67c', 300], ['#3f7358', 170]].map(([c, x], k) => { const d = `M-20 -20H${+x + 30}C${+x + 100 + 10 * wave(t, 1, k * 0.2)} 180 ${+x - 80} 340 ${+x + 10} 540S${+x + 60 - 10 * wave(t, 1, k * 0.2)} 860 ${+x - 40} 1100H-20Z`; return <g key={k}><path d={d} fill="#3a3a20" opacity={0.18} transform="translate(13 8)" /><path d={d} fill={c as string} /></g>; })}
      {Array.from({length: 5}, (_, k) => <g key={k} transform={`translate(${70 + (k % 2) * 60} ${140 + k * 200}) rotate(${40 + k * 23 + 3 * wave(t, 1, k * 0.2)}) scale(0.62)`}><path d={SHP[k * 2].d} fill="#2f5a45" /><path d={`M0 ${SHP[k * 2].h / 2 + 24}V${-SHP[k * 2].h / 2 + 20}`} stroke="#5f9474" strokeWidth={6} /></g>)}
      <rect x={672} y={66} width={1180} height={946} rx={10} fill="#3a3a20" opacity={0.2} transform="translate(13 17)" /><rect x={672} y={66} width={1180} height={946} rx={10} fill="#fffaf0" />{Array.from({length: 11}, (_, k) => <path key={k} d={`M${720 + k * 108} 66v946`} stroke="#efe2c6" strokeWidth={2} />)}
      {LF.map(([x, y], k) => { const s = SHP[k], [c, d] = CO[k], h = k === cur ? on : 0; return <g key={k} transform={`translate(${x} ${y}) rotate(${s.a + 3.4 * wave(t, 1 + (k % 2), k * 0.17)}) scale(${1.02 + 0.09 * h})`}>
        <path d={s.d} fill="#3a3a20" opacity={0.26} transform={`translate(${7 + 7 * h} ${10 + 10 * h})`} /><path d={`M0 ${s.h / 2 - 8}C2 ${s.h / 2 + 20} -5 ${s.h / 2 + 32} ${k % 2 ? 9 : -9} ${s.h / 2 + 46}`} stroke={d} strokeWidth={9} strokeLinecap="round" fill="none" /><path d={s.d} fill={c} /><path d={s.d} fill={d} opacity={0.35} clipPath={`url(#h${k})`} /><clipPath id={`h${k}`}><rect x={0} y={-200} width={200} height={400} /></clipPath>
        <g stroke={h > 0.4 ? '#fff6c8' : '#fdf3da'} strokeWidth={5 + 2 * h} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.75 + 0.25 * h}><path d={`M0 ${s.h / 2 - 10}V${-s.h / 2 + 22}`} />{s.vn.map((v, j) => <path key={j} d={v.d} />)}</g>{s.vn.map((v, j) => <circle key={j} cx={v.e[0]} cy={v.e[1]} r={6.5 + 3 * h * Math.max(0, wave(t, 10, j * 0.17))} fill={h > 0.4 ? '#ffd23f' : c} stroke="#fdf3da" strokeWidth={4} />)}
        <rect x={-24} y={s.h / 2 + 2} width={48} height={17} fill="#f2e2a8" opacity={0.85} transform={`rotate(${k % 2 ? 8 : -7})`} /></g>; })}
      {/* label garis bawah setiap daun */}
      {LF.map(([x, y], k) => <g key={k} transform={`translate(${x + 66} ${y + 108})`}><rect width={[62, 48, 70, 54, 66][k % 5]} height={8} rx={4} fill="#c4b492" /><rect y={15} width={[36, 54, 40, 60, 32][k % 5]} height={7} rx={3} fill="#dccfb0" /></g>)}
      {/* pengimbas */}
      <g transform={`translate(${sx} ${sy})`}><rect x={-132} y={-146} width={264} height={292} rx={18} fill="#1f7f8f" opacity={0.06 + 0.07 * on} />{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], k) => <path key={k} d={`M${a * 132} ${b * 92}V${b * 130}Q${a * 132} ${b * 146} ${a * 116} ${b * 146}H${a * 78}`} stroke="#d9432f" strokeWidth={11} fill="none" strokeLinecap="round" />)}{on > 0 && <path d={`M-122 ${-134 + 268 * (0.5 - 0.5 * Math.cos(Math.min(1, f / 0.6) * Math.PI * 2))}H122`} stroke="#d9432f" strokeWidth={6} opacity={on} strokeLinecap="round" />}<g opacity={on} transform={`translate(132 -146) scale(${on})`}><circle r={29} fill="#d9432f" /><path d="M-12 1L-3 10L13 -9" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>
    </svg>
  );
};
