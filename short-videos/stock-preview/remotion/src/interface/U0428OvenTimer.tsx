// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const SC = A(150, (i) => { const r = mulberry32(i + 21), x = r() * 1920, y = r() * 1080, l = 60 + r() * 160; return `M${x.toFixed()} ${y.toFixed()}l${(l * 0.9).toFixed()} ${(-l * 0.35).toFixed()}`; });

/** ketuhar pintar dengan roti naik | roti mengembang, cincin masa berkurang | dapur | depan | krayon | jingga, biru tua | kiri */
export const U0428OvenTimer: React.FC = () => {
  const t = useT();
  const k = ss(0.05, 0.6, t) - ss(0.84, 0.98, t), h = 70 + 130 * k, X = 1260, door = hump(t, 0.76, 0.83, 0.97, 1) * 0, br = col('#f3d9a4', '#c9762c', k);
  return (
    <AbsoluteFill style={{background: '#24335c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="in" cx="0.5" cy="0.35" r="0.8" c="#ffc15a,#e8782a,#7e2f16" /><LG id="wl" c="#2b3d6d,#1d2a4e" /><clipPath id="wn"><rect x={X - 290} y={440} width={580} height={370} rx={40} /></clipPath><RG id="gw" c="#ffb04a77,#ffb04a00" /></defs>
        <rect width={W} height={H} fill="url(#wl)" />{A(8, (i) => <path key={i} d={`M0 ${i * 120 + 50}H1920`} stroke="#3d5288" strokeWidth={5} strokeDasharray="90 6" opacity={0.6} />)}<rect y={960} width={W} height={120} fill="#8d5a36" />
        <ellipse cx={X} cy={640} rx={760} ry={520} fill="url(#gw)" opacity={0.5 + 0.35 * k} />
        <rect x={X - 380} y={180} width={760} height={790} rx={36} fill="#f2ead8" /><rect x={X - 380} y={180} width={760} height={170} rx={36} fill="#d95f43" /><rect x={X - 380} y={310} width={760} height={44} fill="#d95f43" />
        <rect x={X - 130} y={206} width={260} height={124} rx={22} fill="#1a2240" /><circle cx={X - 62} cy={268} r={40} fill="none" stroke="#3b4876" strokeWidth={11} /><circle cx={X - 62} cy={268} r={40} fill="none" stroke="#ffc15a" strokeWidth={11} strokeLinecap="round" strokeDasharray={`${251 * (1 - cl((t - 0.05) / 0.7) + ss(0.86, 0.99, t)) + 0.1} 300`} transform={`rotate(-90 ${X - 62} 268)`} /><path d={`M${X + 20} 300Q${X + 0} 262 ${X + 42} 232Q${X + 44} 262 ${X + 62} 264Q${X + 84} 290 ${X + 52} 304Z`} fill="#ff7b45" transform={`translate(0 ${2 * wave(t, 6)})`} /><rect x={X + 98} y={234} width={14} height={72} rx={7} fill="#3b4876" /><rect x={X + 98} y={306 - 72 * (0.3 + 0.7 * k)} width={14} height={72 * (0.3 + 0.7 * k)} rx={7} fill="#ff7b45" />
        {[-1, 1].map((s) => [0, 1].map((i) => <g key={`${s}${i}`} transform={`translate(${X + s * (200 + i * 96)} 268) rotate(${s * 50 + i * 60 + (i ? 0 : 20 * wave(t, 1))})`}><circle r={34} fill="#fff6e4" /><rect x={-5} y={-32} width={10} height={30} rx={5} fill="#d95f43" /></g>))}
        <rect x={X - 330} y={380} width={660} height={24} rx={12} fill="#b9ad97" /><rect x={X - 310} y={420} width={620} height={410} rx={54} fill="#c9bda6" /><rect x={X - 290} y={440} width={580} height={370} rx={40} fill="url(#in)" />
        <g clipPath="url(#wn)">{[520, 730].map((y) => <g key={y}><path d={`M${X - 290} ${y}H${X + 290}`} stroke="#5a2411" strokeWidth={10} />{A(12, (i) => <path key={i} d={`M${X - 270 + i * 50} ${y}v14`} stroke="#5a2411" strokeWidth={6} />)}</g>)}
          <path d={`M${X - 180} 726V${700}H${X + 180}V726Q${X + 180} 732 ${X + 170} 732H${X - 170}Q${X - 180} 732 ${X - 180} 726Z`} fill="#3c1a10" /><path d={`M${X - 168} 704Q${X - 190 - 14 * k} ${704 - h * 1.05} ${X - 60} ${704 - h}Q${X} ${704 - h * 1.12} ${X + 60} ${704 - h}Q${X + 190 + 14 * k} ${704 - h * 1.05} ${X + 168} 704Z`} fill={br} />{[-90, 0, 90].map((d) => <path key={d} d={`M${X + d - 26} ${704 - h * 0.86}Q${X + d + 4} ${704 - h * 0.66} ${X + d + 26} ${704 - h * 0.42}`} stroke={sh('#f8e6bd', -0.02)} strokeWidth={6 + 16 * k} strokeLinecap="round" fill="none" />)}<path d={`M${X - 150} ${704 - h * 0.5}Q${X - 150} ${704 - h * 0.9} ${X - 70} ${704 - h * 0.92}`} stroke="#fff3cf" strokeWidth={9} fill="none" opacity={0.5} strokeLinecap="round" />
          {A(5, (i) => <path key={i} d={'M' + A(12, (q) => `${X - 200 + i * 100 + 12 * Math.sin(q * 0.8 - TAU * t * 2 + i)} ${800 - q * 7}`).join('L')} stroke="#ffe0a0" strokeWidth={9} fill="none" opacity={0.35} strokeLinecap="round" />)}<path d={`M${X - 250} 800L${X - 60} 440H${X + 10}L${X - 180} 800Z`} fill="#fff" opacity={0.1} /></g>
        <path d={`M${X - 340} 860H${X + 340}`} stroke="#cfc3ac" strokeWidth={8} /><rect x={X - 330} y={880} width={660} height={60} rx={14} fill="#e0d5bf" /><rect x={X - 60} y={904} width={120} height={14} rx={7} fill="#b9ad97" />
        <path d={SC.join('')} stroke="#fff" strokeWidth={5} opacity={0.055} strokeLinecap="round" /><path d={SC.slice(0, 80).join('')} stroke="#000" strokeWidth={6} opacity={0.06} transform="translate(30 20)" strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
