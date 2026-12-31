import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kubah delima dan menara belang merah putih gaya Colombo: belang berpilin naik seperti gula-gula, latar pop art berjalur. */
const RD = '#e3263a', RDD = '#a5122c', WH = '#fff7ec', INK = '#2a0f2a';
type Prof = (v: number) => number; // jejari pada v 0..1
/** Permukaan putaran dengan belang heliks: n belang, tw pusingan pilin, spin fasa. */
const Rev: React.FC<{x: number; y: number; h: number; R: number; p: Prof; n: number; tw: number; spin: number; seg?: number; c?: [string, string]}> = ({x, y, h, R, p, n, tw, spin, seg = 30, c = [RD, WH]}) => {
  const out: string[] = [], sq = 0.16, vs = Array.from({length: seg + 1}, (_, i) => i / seg);
  const outline = 'M' + [...vs.map((v) => `${(x - R * p(v)).toFixed(1)} ${(y - h * v).toFixed(1)}`), ...[...vs].reverse().map((v) => `${(x + R * p(v)).toFixed(1)} ${(y - h * v).toFixed(1)}`)].join('L') + `A${R * p(0)} ${R * p(0) * sq} 0 0 1 ${x - R * p(0)} ${y}Z`;
  for (let k = 0; k < n; k++) { // jalur warna c[0]
    const lo: string[] = [], hi: string[] = [], flush = () => { if (lo.length > 1) out.push('M' + lo.concat(hi.reverse()).join('L') + 'Z'); lo.length = 0; hi.length = 0; };
    for (const v of vs) {
      const a0 = TAU * (k / n + spin + tw * v), wd = TAU / n / 2, m = ((a0 + wd / 2 + Math.PI) % TAU + TAU) % TAU - Math.PI, s = m - wd / 2, e = m + wd / 2;
      if (e < -Math.PI / 2 || s > Math.PI / 2) { flush(); continue; }
      const f = (a: number) => { const q = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, a)), rr = R * p(v); return `${(x + Math.sin(q) * rr).toFixed(1)} ${(y - h * v + Math.cos(q) * rr * sq * (1 - v)).toFixed(1)}`; };
      lo.push(f(s)); hi.push(f(e));
    } flush();
  }
  return <g><path d={outline} fill={c[1]} /><path d={out.join('')} fill={c[0]} /><path d={outline} fill="url(#vol)" /><path d={outline} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g>;
};
const onion: Prof = (v) => (v < 0.45 ? 0.78 + 0.26 * Math.sin((v / 0.45) * Math.PI * 0.62) : Math.max(0.012, 1.02 * (1 - ((v - 0.45) / 0.55) ** 1.25) ** 1.05 + 0.02));
const cyl: Prof = (v) => 1 - v * 0.08;
const DOTS = Array.from({length: 24}, (_, j) => Array.from({length: 44}, (_, i) => { const x = i * 46 + (j % 2) * 23, y = j * 40, k = Math.max(0, 1 - Math.hypot(x - 250, y - 220) / 1200); return `M${x - 13 * k} ${y}a${(13 * k).toFixed(1)} ${(13 * k).toFixed(1)} 0 1 0 ${(26 * k).toFixed(1)} 0a${(13 * k).toFixed(1)} ${(13 * k).toFixed(1)} 0 1 0 ${(-26 * k).toFixed(1)} 0`; }).join('')).join('');

export const M139CandyDomes: React.FC = () => {
  const t = useT();
  const fin = (x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M-7 6V-32H7V6Z" fill="#ffc72e" /><circle cy={-30} r={13} fill="#ffc72e" /><path d="M23 -74A26 26 0 1 1 -23 -74A22 20 0 0 0 23 -74Z" fill="#ffc72e" transform="translate(0 2)" /></g>;
  const collar = (x: number, y: number, w: number, h: number) => <g><path d={`M${x - w} ${y}V${y - h}H${x + w}V${y}Z`} fill={WH} stroke={INK} strokeWidth={7} strokeLinejoin="round" />{Array.from({length: Math.round(w / 15)}, (_, i, ar = Math.round(w / 15)) => { const u = x - w + ((i + 0.5) * 2 * w) / ar; return <path key={i} d={`M${u - 7} ${y - 6}V${y - h * 0.55}Q${u} ${y - h * 0.95} ${u + 7} ${y - h * 0.55}V${y - 6}Z`} fill={i % 2 ? RD : '#12808a'} />; })}</g>;
  const tower = (x: number, y: number, h: number, R: number, dir: number, d: number) => <g><Rev x={x} y={y} h={h} R={R} p={cyl} n={6} tw={(dir * h) / (R * 9)} spin={dir * t * (2 / 6)} seg={26} /><g>{collar(x, y - h, R * 1.24, 42)}</g><Rev x={x} y={y - h - 40} h={d} R={R * 1.18} p={onion} n={10} tw={dir * -0.32} spin={-dir * t * (2 / 10)} />{fin(x, y - h - 40 - d, R / 70)}</g>;
  return (
    <AbsoluteFill style={{background: '#25b3b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="vol" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={RDD} stopOpacity="0.3" /><stop offset="0.24" stopColor="#fff" stopOpacity="0.36" /><stop offset="0.42" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#4a0a34" stopOpacity="0.6" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#25b3b8" />
        {/* sinar pop art berputar satu sektor */}
        <g transform={`rotate(${t * 20} 1240 760)`}>{Array.from({length: 18}, (_, i) => { const a = (i * TAU) / 18, b = a + TAU / 36; return <path key={i} d={`M1240 760L${1240 + Math.cos(a) * 1900} ${760 + Math.sin(a) * 1900}L${1240 + Math.cos(b) * 1900} ${760 + Math.sin(b) * 1900}Z`} fill="#3fc6c6" />; })}</g>
        <path d={DOTS} fill="#148c98" opacity={0.55} />
        {[[260, 760, 1.2], [560, 860, 0.9], [90, 900, 1]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i / 3) * 26} ${y}) scale(${s})`} d="M-150 40C-176 0 -132 -26 -104 -14C-92 -66 -22 -70 0 -30C36 -60 92 -34 86 0C124 -8 150 20 134 40Z" fill={WH} stroke={INK} strokeWidth={7} strokeLinejoin="round" />)}
        {/* belakang */}
        {tower(900, 1000, 400, 48, -1, 150)}{tower(1800, 1000, 520, 56, 1, 180)}
        {/* badan bangunan belang mendatar */}
        <path d="M760 1100V880H1920V1100Z" fill={WH} stroke={INK} strokeWidth={8} />{Array.from({length: 6}, (_, i) => <path key={i} d={`M764 ${900 + i * 36}H1920v18H764Z`} fill={RD} />)}
        {Array.from({length: 8}, (_, i) => { const x = 830 + i * 150; return <g key={i}><path d={`M${x - 46} 1100V1000C${x - 46} 940 ${x - 20} 930 ${x} 908C${x + 20} 930 ${x + 46} 940 ${x + 46} 1000V1100Z`} fill={i % 2 ? '#ffc72e' : WH} stroke={INK} strokeWidth={7} /><path d={`M${x - 27} 1100V1008C${x - 27} 966 ${x - 10} 956 ${x} 942C${x + 10} 956 ${x + 27} 966 ${x + 27} 1008V1100Z`} fill="#12808a" stroke={INK} strokeWidth={5} /></g>; })}
        <path d={'M756 884' + 'v-20h22v-18h22v18h22v20'.repeat(18)} fill={WH} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* kubah utama */}
        {collar(1330, 852, 236, 74)}<Rev x={1330} y={778} h={520} R={262} p={onion} n={14} tw={0.42} spin={t * (3 / 14)} seg={44} />{fin(1330, 262, 1.5)}
        {/* menara depan */}
        {tower(1060, 1120, 560, 70, 1, 226)}{tower(1620, 1120, 460, 70, -1, 210)}
        {/* kilat bintang komik */}
        {[[1218, 420, 0], [1036, 380, 0.35], [1592, 520, 0.7]].map(([x, y, p], i) => { const s = Math.max(0, wave(t, 2, p)) ** 3; return <path key={i} d="M0 -46L9 -9L46 0L9 9L0 46L-9 9L-46 0L-9 -9Z" fill="#fff" stroke={INK} strokeWidth={3} transform={`translate(${x} ${y}) scale(${s})`} opacity={s > 0.02 ? 1 : 0} />; })}
      </svg>
    </AbsoluteFill>
  );
};
