import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sampul raya: penutup membuka, reben warna beralun keluar bersama syiling coklat dan konfeti. Pop tebal. */
const G = '#0f8a5f', GD = '#0a5f45', MG = '#e8327c', YE = '#ffc928', CR = '#fff6e0', CY = '#19b5d1', INK = '#1c1440', OR = '#ff7a3d';
const CX = 1280, EY = 700, EW = 380, EH = 240; // separuh lebar, separuh tinggi
const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const CONF = (() => { const r = mulberry32(8); return Array.from({length: 46}, () => ({a: -Math.PI / 2 + (r() - 0.5) * 2.3, v: 360 + r() * 620, p: r() * 0.24, s: 10 + r() * 15, k: Math.floor(r() * 4), c: [MG, YE, CY, OR, CR][Math.floor(r() * 5)], q: r()})); })();
const DOTS = Array.from({length: 11 * 19}, (_, i) => [(i % 19) * 106 + (Math.floor(i / 19) % 2) * 53, Math.floor(i / 19) * 104 + 20]);
const RIB = [{c: MG, d: '#a81a58', a: -0.62, l: 860, w: 27, k: 2, p: 0}, {c: YE, d: '#d98f12', a: -0.2, l: 640, w: 24, k: 2, p: 0.3}, {c: CY, d: '#0d7f97', a: 0.3, l: 620, w: 25, k: 2, p: 0.55}, {c: OR, d: '#c74a18', a: -1.08, l: 800, w: 22, k: 2, p: 0.8}];

const Ribbon: React.FC<{b: typeof RIB[0]; t: number; o: number}> = ({b, t, o}) => {
  const N = 110, L = b.l * o, dx = Math.sin(b.a), dy = -Math.cos(b.a), px = -dy, py = dx, pt = (i: number) => { const u = i / N, s = u * L, w = 62 * Math.sin(Math.PI * Math.min(1, u * 1.2)) ** 0.6 * Math.sin(TAU * (u * 1.9 - t * b.k + b.p)) + 26 * u * Math.sin(TAU * (u * 0.8 - t + b.p)), g = u * u * 90; return [CX + b.a * 130 + dx * s + px * w, EY - EH + 90 + dy * s + py * w + g]; };
  const P = Array.from({length: N + 1}, (_, i) => pt(i)); const q: React.ReactNode[] = [];
  for (let i = 0; i < N; i++) { const u = i / N, tw = Math.cos(TAU * (u * 1.9 - t * b.k + b.p + 0.08)), hw = b.w * (0.35 + 0.65 * Math.abs(tw)) * (u > 0.94 ? 1 : 1), f = (k: number) => { const A = P[Math.max(0, k - 5)], B = P[Math.min(N, k + 5)], l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [(-(B[1] - A[1]) / l) * hw, ((B[0] - A[0]) / l) * hw]; }, a = f(i), c = f(i + 1); q.push(<path key={i} d={`M${P[i][0] + a[0]} ${P[i][1] + a[1]}L${P[i + 1][0] + c[0]} ${P[i + 1][1] + c[1]}L${P[i + 1][0] - c[0]} ${P[i + 1][1] - c[1]}L${P[i][0] - a[0]} ${P[i][1] - a[1]}Z`} fill={tw > 0 ? b.c : b.d} stroke={tw > 0 ? b.c : b.d} strokeWidth={1.6} />); }
  const e = P[N], z = P[N - 5], an = (Math.atan2(e[1] - z[1], e[0] - z[0]) * 180) / Math.PI;
  return o < 0.04 ? null : <g><g opacity={0.17} transform="translate(16 24)"><path d={`M${P.map((v) => v.join(' ')).join('L')}`} stroke={INK} strokeWidth={b.w * 1.7} fill="none" /></g>{q}<g transform={`translate(${e[0]} ${e[1]}) rotate(${an})`}><path d={`M-4 ${-b.w * 0.95}H34L14 0L34 ${b.w * 0.95}H-4Z`} fill={b.c} /></g></g>;
};
const Shape: React.FC<{k: number; s: number; c: string}> = ({k, s, c}) => k === 0 ? <path d={`M0 ${-s}L${s * 0.3} ${-s * 0.3}L${s} 0L${s * 0.3} ${s * 0.3}L0 ${s}L${-s * 0.3} ${s * 0.3}L${-s} 0L${-s * 0.3} ${-s * 0.3}Z`} fill={c} /> : k === 1 ? <rect x={-s * 0.5} y={-s * 0.8} width={s} height={s * 1.6} fill={c} /> : k === 2 ? <circle r={s * 0.7} fill={c} /> : <path d={`M0 ${-s * 0.8}L${s * 0.8} ${s * 0.6}H${-s * 0.8}Z`} fill={c} />;

export const M050GiftEnvelope: React.FC = () => {
  const T = useT(), t = (T + 0.42) % 1;
  const flap = ease(t / 0.16) * (1 - ease((t - 0.84) / 0.14)), out = ease((t - 0.1) / 0.26) * (1 - ease((t - 0.7) / 0.18)), sh = Math.exp(-Math.max(0, t - 0.14) * 16) * (t > 0.14 ? 1 : 0), jig = 4 * Math.sin(t * 120) * sh, bob = 9 * wave(t, 2);
  const card = 210 * ease((t - 0.13) / 0.2) * (1 - ease((t - 0.74) / 0.12));
  const fy = 1 - 2 * flap; // 1 tertutup (ke bawah) .. -1 terbuka (ke atas)
  const flapEl = <g><path d={`M${CX - EW} ${EY - EH}L${CX} ${EY - EH + 270 * fy}L${CX + EW} ${EY - EH}Z`} fill={fy > 0 ? '#14a374' : GD} stroke={INK} strokeWidth={9} strokeLinejoin="round" />{fy > 0 ? <path d={`M${CX - EW + 70} ${EY - EH + 14 * fy}L${CX} ${EY - EH + 232 * fy}L${CX + EW - 70} ${EY - EH + 14 * fy}`} fill="none" stroke={YE} strokeWidth={6} /> : <path d={`M${CX - EW + 90} ${EY - EH + 18 * fy}L${CX} ${EY - EH + 222 * fy}L${CX + EW - 90} ${EY - EH + 18 * fy}Z`} fill={MG} opacity={0.9} />}{fy > 0.05 && <g transform={`translate(${CX} ${EY - EH + 252 * fy}) scale(1 ${fy})`}><circle r={44} fill={YE} stroke={INK} strokeWidth={8} /><path d="M9 -25A26 26 0 1 0 24 14A21 21 0 1 1 9 -25Z" fill={MG} /></g>}</g>;
  return (
    <AbsoluteFill style={{background: '#ffd84d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="pk"><path d={`M${CX - EW} -400H${CX + EW}V${EY + EH}H${CX - EW}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="#ffd23f" />{DOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9 + 5 * wave(t, 1, (x + y) / 1900)} fill="#ffbe1a" />)}
        {/* bentuk pop besar */}
        <g transform={`translate(${CX} ${EY - 40}) rotate(${T * 22.5})`}>{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M0 0L-88 -900H88Z" fill="#ffe89a" opacity={0.75} />)}</g><circle cx={CX} cy={EY - 60} r={440 + 26 * out} fill="#ff9fc0" /><circle cx={CX} cy={EY - 60} r={360 + 22 * out} fill="#ffc6d9" />
        <path d="M0 960C500 930 1400 930 1920 962V1080H0Z" fill={MG} /><path d="M0 960C500 930 1400 930 1920 962" stroke={INK} strokeWidth={9} fill="none" />{Array.from({length: 20}, (_, i) => <path key={i} d={`M${i * 100 + 20} 1030l24 -24l24 24l-24 24Z`} fill="#ff6fa4" />)}
        <ellipse cx={CX + 20} cy={EY + EH + 44} rx={430 - bob * 2} ry={26} fill={INK} opacity={0.32} />
        <g transform={`translate(0 ${bob}) rotate(${jig} ${CX} ${EY})`}>
          {/* belakang sampul */}
          <path d={`M${CX - EW} ${EY - EH}H${CX + EW}V${EY + EH}H${CX - EW}Z`} fill={GD} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          {fy <= 0 && flapEl}
          {/* kad kosong naik */}
          <g transform={`translate(0 ${-card})`}><rect x={CX - 290} y={EY - EH + 46} width={580} height={380} rx={14} fill={CR} stroke={INK} strokeWidth={8} /><rect x={CX - 262} y={EY - EH + 74} width={524} height={320} rx={8} fill="none" stroke={G} strokeWidth={6} />{[-1, 1].map((s) => <path key={s} transform={`translate(${CX + s * 206} ${EY - EH + 128})`} d="M0 -34L9 -9L34 0L9 9L0 34L-9 9L-34 0L-9 -9Z" fill={s > 0 ? YE : MG} />)}<path d={`M${CX - 96} ${EY - EH + 128}H${CX + 96}`} stroke={G} strokeWidth={10} strokeLinecap="round" strokeDasharray="1 24" /></g>
          {RIB.map((b, i) => <Ribbon key={i} b={b} t={T} o={out} />)}
          {/* depan sampul */}
          <path d={`M${CX - EW} ${EY - EH}L${CX - 30} ${EY + 24}Q${CX} ${EY + 44} ${CX + 30} ${EY + 24}L${CX + EW} ${EY - EH}V${EY + EH}H${CX - EW}Z`} fill={G} stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d={`M${CX - EW} ${EY + EH}L${CX - 60} ${EY + 4}M${CX + EW} ${EY + EH}L${CX + 60} ${EY + 4}`} stroke={INK} strokeWidth={7} /><path d={`M${CX - EW + 14} ${EY + EH - 10}L${CX} ${EY + 60}L${CX + EW - 14} ${EY + EH - 10}Z`} fill="#14a374" />
          {[-285, 285].map((x) => <g key={x} transform={`translate(${CX + x} ${EY + 66})`}>{[0, 45].map((a) => <rect key={a} x={-34} y={-34} width={68} height={68} transform={`rotate(${a})`} fill="none" stroke={YE} strokeWidth={6} />)}<circle r={12} fill={YE} /></g>)}{[-160, -80, 0, 80, 160].map((x, i) => <path key={x} transform={`translate(${CX + x} ${EY + EH - 36})`} d="M0 -17L17 0L0 17L-17 0Z" fill={i % 2 ? YE : MG} />)}
          {fy > 0 && flapEl}
        </g>
        {/* konfeti */}
        {CONF.map((c, i) => { const u = (t - 0.13 - c.p) / 0.5; if (u <= 0 || u >= 1) return null; const x = CX + Math.cos(c.a) * c.v * (1 - (1 - u) ** 2.4), y = EY - EH + 40 + Math.sin(c.a) * c.v * (1 - (1 - u) ** 2.4) + 620 * u * u * u, s = Math.min(1, u * 9, (1 - u) * 5); return <g key={i} transform={`translate(${x} ${y}) rotate(${c.q * 360 + u * 540}) scale(${s} ${s * (0.35 + 0.65 * Math.abs(Math.cos(TAU * (u * 2.5 + c.q))))})`}><Shape k={c.k} s={c.s * 1.5} c={c.c} /></g>; })}
        {/* kotak hadiah kecil di kiri */}
        <g transform={`translate(330 860) scale(1 ${1 + 0.03 * wave(t, 3)})`}><ellipse cx={10} cy={92} rx={170} ry={18} fill={INK} opacity={0.3} /><path d="M-120 -80H120V90H-120Z" fill={CY} stroke={INK} strokeWidth={9} /><path d="M40 -80H120V90H40Z" fill="#0d8fa8" /><path d="M-136 -122H136V-74H-136Z" fill="#4fd3ea" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M-24 -122H24V90H-24Z" fill={YE} stroke={INK} strokeWidth={7} /><path d="M0 -124C-30 -200 -120 -196 -104 -146C-94 -122 -40 -120 0 -124C30 -200 120 -196 104 -146C94 -122 40 -120 0 -124Z" fill={YE} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><circle cy={-126} r={17} fill={OR} stroke={INK} strokeWidth={7} /></g>
        {[[560, 930, -12], [648, 944, 8]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y - 6 * Math.abs(wave(t, 2, i * 0.25))}) rotate(${a})`}><circle r={42} fill="#d98f12" stroke={INK} strokeWidth={8} /><circle r={29} fill={YE} /><path d="M0 -18L5 -5L18 0L5 5L0 18L-5 5L-18 0L-5 -5Z" fill="#d98f12" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
