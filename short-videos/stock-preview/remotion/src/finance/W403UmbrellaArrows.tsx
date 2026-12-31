import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papercut: payung melindungi timbunan syiling daripada hujan anak panah merah. */
const CX = 1240, TOP = 330, RX = 470;
const canopyY = (x: number) => { const u = (x - CX) / RX; return Math.abs(u) < 1 ? 600 - 270 * Math.sqrt(1 - u * u) : 2000; };
const ARR = (() => { const r = mulberry32(12); return Array.from({length: 46}, (_, i) => ({x: 60 + (i * 1860) / 46 + (r() - 0.5) * 26, p: r(), s: 0.6 + r() * 0.55, k: r() > 0.5 ? 2 : 1, c: ['#d8392f', '#b3231f', '#ee6a50'][i % 3]})); })();
const hill = (y: number, a: number, f: number, p: number) => `M0 ${H}V${y}` + Array.from({length: 33}, (_, i) => `L${i * 60} ${y + Math.sin(i * f + p) * a + Math.sin(i * f * 2.3 + p) * a * 0.3}`).join('') + `V${H}Z`;
const Sh: React.FC<{d: string; f: string; dx?: number; dy?: number}> = ({d, f, dx = 7, dy = 11}) => <><path d={d} transform={`translate(${dx * 1.8} ${dy * 1.8})`} fill="#05222a" opacity={0.12} /><path d={d} transform={`translate(${dx} ${dy})`} fill="#05222a" opacity={0.25} /><path d={d} fill={f} /></>;
const AR = 'M-13 -78H13V-6H36L0 42L-36 -6H-13Z';
export const W403UmbrellaArrows: React.FC = () => {
  const t = useT(), tilt = wave(t, 1) * 2.2 + wave(t, 4) * 0.5;
  const seg = Array.from({length: 7}, (_, i) => -RX + (i * 2 * RX) / 6);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3e3c7" /><stop offset="1" stopColor="#f8efdd" /></linearGradient>
        <pattern id="fib" width="90" height="90" patternUnits="userSpaceOnUse">{Array.from({length: 22}, (_, i) => <path key={i} d={`M${(i * 37) % 90} ${(i * 53) % 90}l${(i % 5) * 3 - 6} ${(i % 3) * 3}`} stroke={i % 2 ? '#fff' : '#7a5a3a'} strokeWidth={1} opacity={0.22} />)}</pattern></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {[0, 1, 2, 3].map((i) => <Sh key={i} f={['#ecd6b2', '#e6c99f', '#dfbb8d', '#d9ae7e'][i]} dy={6} d={`M${-40} ${120 - i * 44}C300 ${200 - i * 50} 520 ${40 - i * 20} 860 ${110 - i * 40}S1500 ${210 - i * 52} 1960 ${90 - i * 34}V-20H-40Z`} />)}
      <Sh d={hill(740, 46, 0.35, 1)} f="#8fc0b6" dy={-9} /><Sh d={hill(820, 38, 0.42, 3)} f="#5a9d97" dy={-9} />
      {ARR.map((a, i) => {
        const land = Math.min(canopyY(a.x) - 6, 885), u = (t * a.k + a.p) % 1, hit = Math.abs(a.x - CX) < RX;
        const f = Math.min(1, u / 0.72), y = -120 + (land + 100 - 36 * a.s) * f * f * 0.5 + (land + 100 - 36 * a.s) * f * 0.5, b = Math.max(0, (u - 0.72) / 0.28), d = Math.sign(a.x - CX || 1);
        const x = a.x + (hit ? d * b * 210 : 0), yy = y - (hit ? Math.sin(b * Math.PI * 0.75) * 120 : -b * 20), s = a.s * (1 - b * b);
        return <g key={i} transform={`translate(${x} ${yy}) rotate(${hit ? d * b * 200 : 0}) scale(${s})`}><path d={AR} transform="translate(8 12)" fill="#05222a" opacity={0.2} /><path d={AR} fill={a.c} /><path d="M-13 -78H-4V0H-13Z" fill="#fff" opacity={0.14} /></g>;
      })}
      <Sh d={hill(905, 22, 0.3, 5)} f="#2f7476" dy={-10} />
      <g transform={`rotate(${tilt} ${CX} 940)`}>
        <Sh d={`M${CX - 9} 420H${CX + 9}V905C${CX + 9} 975 ${CX + 104} 975 ${CX + 104} 905H${CX + 84}C${CX + 84} 948 ${CX + 29} 948 ${CX + 29} 905V420Z`} f="#6d3b28" />
        {seg.slice(0, 6).map((x0, i) => { const x1 = seg[i + 1], m = (x0 + x1) / 2; return <Sh key={i} dx={5} dy={9} f={i % 2 ? '#fbf3e2' : '#17686d'} d={`M${CX} ${TOP}C${CX + x0 * 0.55} ${TOP + 10} ${CX + x0 * 0.98} ${TOP + 110} ${CX + x0} 606Q${CX + m} ${556 + 6 * wave(t, 3, i * 0.15)} ${CX + x1} 606C${CX + x1 * 0.98} ${TOP + 110} ${CX + x1 * 0.55} ${TOP + 10} ${CX} ${TOP}Z`} />; })}
        <path d={`M${CX - 8} ${TOP + 6}L${CX} ${TOP - 56}L${CX + 8} ${TOP + 6}Z`} fill="#6d3b28" />
      </g>
      {[[-250, 6], [-152, 10], [170, 8], [262, 4]].map(([dx, n]) => Array.from({length: n}, (_, i) => <g key={`${dx}${i}`} transform={`translate(${CX + dx + ((i * 7) % 5) - 2} ${946 - i * 25 - 3 * Math.max(0, wave(t, 2, i * 0.06))})`}><ellipse cx={5} cy={13} rx={50} ry={17} fill="#05222a" opacity={0.28} /><path d="M-48 0A48 16 0 0 0 48 0V12A48 16 0 0 1 -48 12Z" fill="#c98626" /><ellipse rx={48} ry={16} fill="#f0b845" /><ellipse rx={33} ry={10} fill="none" stroke="#c98626" strokeWidth={3} /></g>))}
      <Sh d={hill(985, 26, 0.38, 2)} f="#134a50" dy={-10} /><Sh d={hill(1040, 14, 0.5, 4)} f="#0b343b" dy={-10} />
      <rect width={W} height={H} fill="url(#fib)" />
    </svg></AbsoluteFill>
  );
};
