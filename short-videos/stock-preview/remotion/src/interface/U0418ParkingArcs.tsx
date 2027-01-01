// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** sensor parkir mengelilingi kereta | lengkung jarak berubah warna bila undur | petak parkir | atas | minimal bayang | asfalt, hijau, merah | kiri */
export const U0418ParkingArcs: React.FC = () => {
  const t = useT();
  const k = hump(t, 0.06, 0.45, 0.62, 0.96), cy = mx(330, 700, k), cx = 1260, d = k;
  const cc = (v) => v > 0.5 ? col('#ffc93c', '#ff4b3e', (v - 0.5) * 2) : col('#3ddc84', '#ffc93c', v * 2);
  const car = (x, y, b, r = 0) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-98} y={-196} width={220} height={420} rx={70} fill="#16181c" opacity={0.32} /><path d="M-96 -120Q-96 -208 0 -212Q96 -208 96 -120V140Q96 206 50 210H-50Q-96 206 -96 140Z" fill={b} /><path d="M-96 -120Q-96 -208 0 -212V210H-50Q-96 206 -96 140Z" fill="#fff" opacity={0.12} /><path d="M-76 -70Q0 -124 76 -70L62 -14Q0 -36 -62 -14Z" fill="#1d2733" /><path d="M-64 130Q0 158 64 130L56 84Q0 98 -56 84Z" fill="#1d2733" /><path d="M-78 -52L-66 -2V76L-78 112ZM78 -52L66 -2V76L78 112Z" fill="#263442" /><rect x={-62} y={-12} width={124} height={94} rx={22} fill="#fff" opacity={0.14} /><rect x={-118} y={-66} width={26} height={18} rx={8} fill={b} /><rect x={92} y={-66} width={26} height={18} rx={8} fill={b} /><path d="M-84 -166Q-70 -196 -44 -202L-48 -184Q-66 -178 -72 -158ZM84 -166Q70 -196 44 -202L48 -184Q66 -178 72 -158Z" fill="#fff8d8" /></g>;
  return (
    <AbsoluteFill style={{background: '#4b5058'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="as" cx="0.6" cy="0.5" r="0.9" c="#646b75,#4b5058,#373b42" /><pattern id="gr" width="46" height="46" patternUnits="userSpaceOnUse"><circle cx="9" cy="12" r="2" fill="#fff" opacity=".09" /><circle cx="31" cy="27" r="2.4" fill="#000" opacity=".13" /><circle cx="18" cy="39" r="1.6" fill="#fff" opacity=".07" /></pattern></defs>
        <rect width={W} height={H} fill="url(#as)" /><rect width={W} height={H} fill="url(#gr)" />
        {[820, 1110, 1410, 1700].map((x) => <rect key={x} x={x} y={470} width={14} height={520} fill="#f4f4ee" />)}<rect x={820} y={976} width={1110} height={14} fill="#f4f4ee" /><rect x={820} y={1010} width={1110} height={80} fill="#8f959d" /><rect x={820} y={1000} width={1110} height={14} fill="#b9bec5" />{[890, 1182, 1484].map((x) => <rect key={x} x={x} y={936} width={160} height={22} rx={6} fill="#ffc93c" />)}
        {car(972, 700, '#3c77b8')}{car(1562, 715, '#b9543f')}
        {[-1, 1].map((s) => <path key={s} d={`M${cx + s * 110} ${cy + 220}V${cy + 220 + 260 * (1 - k * 0.72)}`} stroke={cc(d)} strokeWidth={9} strokeDasharray="26 16" opacity={0.9} />)}
        {A(4, (i) => { const r = 0.25 * i, on = cl((d - r * 0.9) * 6), y = cy + 236 + i * 32 * (1 - 0.35 * k); return <path key={i} d={`M${cx - 96 - i * 8} ${y}Q${cx} ${y + 46} ${cx + 96 + i * 8} ${y}`} fill="none" stroke={cc(1 - i * 0.28)} strokeWidth={17} strokeLinecap="round" opacity={0.3 + 0.7 * Math.max(i >= 3 - Math.round(d * 3) ? 1 : 0.15, 0) * (0.75 + 0.25 * wave(t, 10))} />; })}
        {[-1, 1].map((s) => A(3, (i) => <path key={`${s}${i}`} d={`M${cx + s * (122 + i * 16)} ${cy - 100}Q${cx + s * (142 + i * 18)} ${cy} ${cx + s * (122 + i * 16)} ${cy + 110}`} fill="none" stroke={cc(0.15 + 0.5 * k)} strokeWidth={9} strokeLinecap="round" opacity={k * (0.9 - i * 0.28)} />))}
        {car(cx, cy, '#eef1f4')}<path d={`M${cx - 78} ${cy + 196}h40M${cx + 38} ${cy + 196}h40`} stroke="#ff4b3e" strokeWidth={14} strokeLinecap="round" />
        <g transform="translate(420 780)"><rect x={-130} y={-36} width={260} height={72} rx={36} fill="#2b2f36" />{A(5, (i) => <circle key={i} cx={-88 + i * 44} r={14} fill={k * 5 >= i + 0.2 ? cc(i / 4) : '#4b5058'} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
