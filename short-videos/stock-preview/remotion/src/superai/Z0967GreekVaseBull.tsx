// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const X = 1260, PRF = (y) => { const k = (y - 200) / 660; return k < 0.06 ? 104 : k < 0.24 ? lp(98, 74, ss(0.06, 0.16, k)) + 0 * k : k < 0.86 ? 74 + 200 * Math.pow(Math.sin(Math.PI * Math.pow((k - 0.2) / 0.72, 0.72)), 0.9) : lp(96, 120, ss(0.88, 0.98, k)); }, OUTL = (() => { const L = [], R = []; for (let y = 200; y <= 860; y += 6) { L.push([X - PRF(y), y]); R.push([X + PRF(y), y]); } return pl([...L, ...R.reverse()]); })();
const BULL = 'M-92 -6C-96 -46 -60 -60 -10 -56C20 -70 56 -66 70 -40L96 -50Q112 -70 108 -92Q124 -72 116 -46Q134 -34 130 -14L112 -2L92 -10Q84 8 66 14L60 60H42L44 18Q0 22 -40 16L-46 60H-64L-62 22L-84 62L-100 54L-82 14Z';
/** pasu purba dengan lembu jentera berlari: pasu berputar. */
export const Z0967GreekVaseBull: React.FC = () => {
  const t = useT();
  const col = (n, f) => rg(n * 2, (i) => { const a = (i / (n * 2) - t / 1 * 1) * TAU, z = Math.cos(a), x = Math.sin(a); return z > 0.06 ? f(i, x, z) : null; });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#e6e1d6'], [0.6, '#cfc8ba'], [1, '#a39a8a']]} /><LG id="cl" u={[X - 280, 0, X + 280, 0]} s={[[0, '#8a3f1e'], [0.35, '#e28a4c'], [0.6, '#cf6f34'], [1, '#6b2c12']]} /><LG id="bl" u={[X - 280, 0, X + 280, 0]} s={[[0, '#0c0907'], [0.33, '#4a3f38'], [0.5, '#1f1915'], [1, '#070505']]} /><LG id="sh" u={[X - 280, 0, X + 280, 0]} s={[[0, '#1a0a04', 0.6], [0.3, '#fff', 0.1], [0.55, '#1a0a04', 0], [1, '#1a0a04', 0.7]]} /><clipPath id="c"><path d={OUTL} /></clipPath><LG id="pd" h s={[[0, '#f7f4ec'], [0.6, '#e0d9cb'], [1, '#b0a693']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={`M${X - 60} -20h120L${X + 560} 1000H${X - 560}Z`} fill="#fff" opacity={0.2} /><rect y={1000} width={W} height={80} fill="#8f8676" /><path d={`M${X - 230} 880H${X + 230}V1080H${X - 230}Z`} fill="url(#pd)" /><path d={`M${X - 250} 862H${X + 250}V892H${X - 250}Z`} fill="#fbf8f0" /><ellipse cx={X + 16} cy={864} rx={170} ry={12} fill="#4b3a28" opacity={0.5} />
        {[-1, 1].map((s) => <g key={s}><path d={`M${X + s * 92} 248C${X + s * 230} 220 ${X + s * 262} 330 ${X + s * 196} 430`} fill="none" stroke="#0c0907" strokeWidth={30} strokeLinecap="round" /><path d={`M${X + s * 92} 243C${X + s * 222} 216 ${X + s * 252} 326 ${X + s * 190} 424`} fill="none" stroke="#5a4d44" strokeWidth={6} strokeLinecap="round" opacity={0.8} /></g>)}
        <g clipPath="url(#c)"><rect x={X - 300} y={190} width={600} height={680} fill="url(#cl)" /><rect x={X - 300} y={196} width={600} height={46} fill="url(#bl)" /><rect x={X - 300} y={742} width={600} height={140} fill="url(#bl)" />
          {/* leher: palmet */}{col(8, (i, x, z) => <g key={i} transform={`translate(${X + x * 84} 296) scale(${z * 0.9} 0.9)`}>{[-50, -25, 0, 25, 50].map((a) => <path key={a} d="M0 16C-9 -4 -7 -26 0 -34C7 -26 9 -4 0 16Z" fill="#17110d" transform={`rotate(${a} 0 16)`} />)}<circle cy={20} r={8} fill="#17110d" /></g>)}<path d={`M${X - 300} 338H${X + 300}v9H${X - 300}Z`} fill="#17110d" />
          {/* meander */}{[[374, 150], [684, 236]].map(([y, R], q) => <g key={q}><path d={`M${X - 300} ${y - 24}H${X + 300}M${X - 300} ${y + 24}H${X + 300}`} stroke="#17110d" strokeWidth={6} />{col(q ? 16 : 12, (i, x, z) => { const s = TAU * R / (q ? 32 : 24) / 44; return <g key={i} transform={`translate(${X + x * R} ${y}) scale(${z * s} 1)`}><path d="M-22 15H15V-14H-9V5H4" fill="none" stroke="#17110d" strokeWidth={7} /></g>; })}</g>)}
          {/* lembu jentera */}{rg(5, (i) => { const a = (i / 5 - t) * TAU, z = Math.cos(a), x = Math.sin(a), g = 3.5 * wave(t, 6, i * 0.2); return z > 0.04 && <g key={i} transform={`translate(${X + x * 262} ${552 + g}) scale(${-z * 1.06} 1.06)`}><path d={BULL} fill="#17110d" /><path d="M-70 -30Q-20 -44 36 -40M-60 2Q-10 10 40 4M70 -34L60 -2" stroke="#e28a4c" strokeWidth={3.5} fill="none" /><g transform={`translate(-34 -18) rotate(${t * 720})`}>{rg(8, (k) => <rect key={k} x={-3} y={-20} width={6} height={9} fill="#e28a4c" transform={`rotate(${k * 45})`} />)}<circle r={14} fill="#e28a4c" /><circle r={6} fill="#17110d" /></g><g transform={`translate(26 -20) rotate(${-t * 720})`}>{rg(8, (k) => <rect key={k} x={-2.5} y={-16} width={5} height={7} fill="#e28a4c" transform={`rotate(${k * 45})`} />)}<circle r={11} fill="#e28a4c" /><circle r={4.5} fill="#17110d" /></g><circle cx={106} cy={-32} r={4.5} fill="#f6e3c4" /><path d="M-92 -10Q-124 -20 -118 16" stroke="#17110d" strokeWidth={6} fill="none" /></g>; })}<path d={`M${X - 300} 618H${X + 300}v7H${X - 300}Z`} fill="#17110d" />
          {col(11, (i, x, z) => <path key={i} d="M-14 0L0 -72L14 0Z" fill="#e28a4c" transform={`translate(${X + x * 190} 822) scale(${z} 1)`} />)}<rect x={X - 300} y={190} width={600} height={680} fill="url(#sh)" /></g>
        <ellipse cx={X} cy={201} rx={104} ry={13} fill="#3a2f28" /><ellipse cx={X} cy={202} rx={86} ry={8} fill="#0c0907" /><path d={`M${X - 168} 470Q${X - 196} 560 ${X - 150} 660`} stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.25} />
      </svg>
    </AbsoluteFill>
  );
};
