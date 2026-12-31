import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Biri-biri plastisin melompat pagar bintang satu demi satu di bukit malam. */
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const WOOL = (() => { const r = mulberry32(12), o: {x: number; y: number; r: number}[] = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; o.push({x: Math.cos(a) * 82, y: Math.sin(a) * 50, r: 31 + r() * 9}); } for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; o.push({x: Math.cos(a) * 44, y: Math.sin(a) * 24, r: 32 + r() * 6}); } o.push({x: 0, y: -4, r: 36}); return o; })();
const DENT = (() => { const r = mulberry32(80); return Array.from({length: 150}, () => ({x: r() * W, y: 620 + r() * 460, a: r() * 180, s: 0.5 + r() * 1.2})); })();
const STR = (() => { const r = mulberry32(9); return Array.from({length: 17}, (_, i) => ({x: 60 + ((i * 113) % 1800) + r() * 60, y: 50 + r() * 330, s: 0.35 + r() * 0.5, p: r()})); })();
const star = (R: number, r: number) => { const p = Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU - Math.PI / 2, q = i % 2 ? r : R; return [Math.cos(a) * q, Math.sin(a) * q]; }); return p.map((v, i) => { const n = p[(i + 1) % 10], l = p[(i + 9) % 10]; return `${i ? 'Q' : `M${(l[0] + v[0]) / 2} ${(l[1] + v[1]) / 2}Q`}${v[0].toFixed(1)} ${v[1].toFixed(1)} ${((v[0] + n[0]) / 2).toFixed(1)} ${((v[1] + n[1]) / 2).toFixed(1)}`; }).join('') + 'Z'; };
const SD = star(60, 32);
const Print: React.FC<{c: string}> = ({c}) => <g fill="none" stroke={c} strokeWidth={2.2} strokeLinecap="round"><path d="M-12 0Q0 -14 12 0M-8 3Q0 -7 8 3M-16 -3Q0 -21 16 -3M-4 6Q0 1 4 6" /></g>;
const Sheep: React.FC<{leg: number; sq: number; rot: number; ear: number}> = ({leg, sq, rot, ear}) => (
  <g transform={`scale(${1 + sq * 0.5} ${1 - sq})`}><g transform={`rotate(${rot} 0 -110)`}>
    {[[-52, -1, 0], [44, 1, 0], [-34, 1, 1], [62, -1, 1]].map(([x, d, f], i) => <g key={i} transform={`translate(${x} -92) rotate(${leg * d * (f ? 0.8 : 1)})`}><rect x={-13} y={0} width={26} height={92} rx={13} fill={f ? '#4c3a5e' : '#372a48'} /><rect x={-8} y={8} width={6} height={64} rx={3} fill="#8a74a3" opacity={f ? 0.7 : 0.25} /></g>)}
    <circle cx={-118} cy={-142} r={23} fill="url(#wl)" />
    <g transform="translate(-6 -132)">{WOOL.map((w, i) => <g key={i}><circle cx={w.x} cy={w.y} r={w.r} fill="url(#wl)" /><path d={`M${w.x - w.r * 0.45} ${w.y + 2}a${w.r * 0.45} ${w.r * 0.4} 0 1 1 ${w.r * 0.7} ${w.r * 0.25}`} stroke="#b9a5c9" strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" /></g>)}</g>
    <g transform="translate(104 -172) rotate(6)"><path d="M-34 -30C-26 -52 34 -52 44 -14C54 20 34 46 10 44C-20 44 -46 12 -34 -30Z" fill="url(#fc)" /><path transform={`translate(-26 -22) rotate(${-150 + ear})`} d="M0 -8C22 -24 48 -16 54 4C38 18 14 16 0 8Z" fill="#4c3a5e" /><path transform={`translate(-22 -22) rotate(${-150 + ear})`} d="M8 -3C22 -12 38 -8 44 3C32 10 18 8 8 3Z" fill="#c78aa0" opacity={0.7} /><circle cx={16} cy={-8} r={9} fill="#fff" /><circle cx={19} cy={-7} r={5.4} fill="#1d1328" /><circle cx={21} cy={-10} r={2} fill="#fff" /><path d="M22 24q8 6 16 -2" stroke="#1d1328" strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={6} cy={20} r={8} fill="#e8899b" opacity={0.55} />{[[-24, -44, 18], [-4, -52, 20], [16, -46, 16]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="url(#wl)" />)}</g>
    <path d="M66 -132Q92 -104 122 -126" stroke="#f2b13c" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={96} cy={-106} r={13} fill="#ffd66b" /><circle cx={92} cy={-110} r={4} fill="#fff6d0" />
  </g></g>
);
const FX = 960, STEP = 480, HOPS = 2;

export const M471ClaySheep: React.FC = () => {
  const t = (useT() + 0.21) % 1, u = t * HOPS, k = Math.floor(u), f = u - k, gy = (x: number) => 800 - 46 * Math.cos(((x - FX) / 1100) * Math.PI) + 30;
  const sh = Array.from({length: 6}, (_, j) => {
    // setiap ulangan: jarak STEP ditempuh dengan satu lompatan utama; yang di pagar melompat lebih tinggi
    const i = j - 3, off = i + 0.5, q = sm((f - 0.16) / 0.6), x = FX - (off - q) * STEP * -1 - 0, X = FX + (off + q - 1) * STEP;
    const cross = i === 0, z = 4 * q * (1 - q), hgt = cross ? 250 : 74, land = Math.exp(-((f - 0.8) ** 2) / 0.0022) * 0.17 + sm(f / 0.12) * (1 - sm((f - 0.12) / 0.09)) * 0.13;
    void x;
    return {i, X, y: gy(X) - z * hgt, z, sq: land - z * 0.05, rot: (0.5 - q) * -26 * z * (cross ? 1.5 : 0.8) * -1, leg: 46 * z * (cross ? 1 : 0.6), ear: 40 * z + 6 * wave(t, 4, i * 0.2)};
  });
  return (
    <AbsoluteFill style={{background: '#3b2f6b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="sk" cx=".5" cy=".75" r=".9"><stop offset="0" stopColor="#a884c4" /><stop offset=".5" stopColor="#6a57a4" /><stop offset="1" stopColor="#372d6a" /></radialGradient>
          <radialGradient id="wl" cx=".36" cy=".28" r=".85"><stop offset="0" stopColor="#ffffff" /><stop offset=".55" stopColor="#f3e9f1" /><stop offset="1" stopColor="#bfaccd" /></radialGradient>
          <radialGradient id="fc" cx=".4" cy=".3" r=".85"><stop offset="0" stopColor="#7d6593" /><stop offset="1" stopColor="#3e2f50" /></radialGradient>
          <radialGradient id="st" cx=".38" cy=".3" r=".85"><stop offset="0" stopColor="#fff0a8" /><stop offset=".55" stopColor="#ffc944" /><stop offset="1" stopColor="#d18a1f" /></radialGradient>
          <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b8f7c" /><stop offset="1" stopColor="#35645f" /></linearGradient><linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5d46c" /><stop offset=".25" stopColor="#74b657" /><stop offset="1" stopColor="#2f7350" /></linearGradient>
          <linearGradient id="wo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffb98a" /><stop offset=".5" stopColor="#ef8059" /><stop offset="1" stopColor="#b9523d" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <g opacity={0.1} stroke="#fff" fill="none" strokeWidth={26} strokeLinecap="round">{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-40 + i * 40} ${70 + i * 66}Q${600 + i * 40} ${20 + i * 66} ${1960} ${90 + i * 62}`} />)}</g>
        {STR.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${14 * wave(t, 1, s.p)}) scale(${s.s * (1 + 0.12 * wave(t, 2, s.p))})`}><path d={SD} transform="translate(6 9)" fill="#1e1746" opacity={0.35} /><path d={SD} fill="url(#st)" /></g>)}
        <g transform={`translate(1590 210) rotate(${-8 + 3 * wave(t, 1)})`}><path d="M30 -130A134 134 0 1 0 128 72A110 110 0 1 1 30 -130Z" transform="translate(10 14)" fill="#1e1746" opacity={0.35} /><path d="M30 -130A134 134 0 1 0 128 72A110 110 0 1 1 30 -130Z" fill="url(#st)" /><path d="M-78 -44Q-96 24 -50 78" stroke="#fff5c4" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.7} /></g>
        <path d="M0 700Q260 560 560 690T1180 660T1920 640V1080H0Z" fill="url(#h1)" />
        <path d={`M0 ${gy(0)}` + Array.from({length: 25}, (_, i) => `L${i * 80} ${gy(i * 80)}`).join('') + `V${H}H0Z`} fill="url(#h2)" /><path d={'M' + Array.from({length: 25}, (_, i) => `${i * 80} ${gy(i * 80) + 7}`).join('L')} stroke="#d9f29a" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
        {DENT.map((d, i) => d.y > gy(d.x) + 40 ? <g key={i} transform={`translate(${d.x} ${d.y}) rotate(${d.a}) scale(${d.s})`} opacity={0.3}><Print c={i % 2 ? '#2a6a44' : '#c4ea8a'} /></g> : null)}
        {sh.map((s) => <ellipse key={s.i} cx={s.X + 14} cy={gy(s.X) + 6} rx={120 - s.z * 40} ry={15 - s.z * 4} fill="#173f33" opacity={0.42 - s.z * 0.2} />)}
        {/* pagar bintang */}
        {(z => z)([0]).map(() => <g key="f">{[-1, 1].map((d) => <g key={d} transform={`translate(${FX + d * 62} ${gy(FX) + 40})`}><rect x={-17} y={-150} width={34} height={160} rx={17} fill="url(#wo)" /><g transform="translate(0 -160) scale(.62)"><path d={SD} fill="url(#st)" /></g></g>)}{[-108, -56].map((y) => <rect key={y} x={FX - 112} y={gy(FX) + 40 + y} width={224} height={28} rx={14} fill="url(#wo)" transform={`rotate(${y > -80 ? 2 : -2} ${FX} ${gy(FX) + y})`} />)}</g>)}
        {sh.map((s) => <g key={s.i} transform={`translate(${s.X} ${s.y})`}><Sheep leg={s.leg} sq={s.sq} rot={s.rot} ear={s.ear} /></g>)}
        {[[170, 1010, 0], [1720, 985, 1], [1420, 1040, 2], [560, 1040, 1]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${6 * wave(t, 2, i * 0.3)})`}><path d="M0 60V0" stroke="#2f7350" strokeWidth={10} strokeLinecap="round" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-22} rx={15} ry={20} fill={['#ff9bb0', '#ffb070', '#fff0f4'][c]} />)}<circle r={14} fill="url(#st)" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
