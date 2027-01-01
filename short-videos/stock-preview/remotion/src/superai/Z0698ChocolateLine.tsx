import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** kilang coklat: acuan diisi dan dihias mesin | tuang, hias */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const SP = 480, k = mod(t * 4), off = (Math.floor(t * 4) + ss(0.5, 0.95, k)) * SP, pr = trap(k, 0.04, 0.12, 0.38, 0.47), C1 = '#6b3a22';
const ch = (x: number, i: number) => { const A = x > 380 ? (x > 480 - 60 ? 1 : 0) : 0, s1 = x > 470 ? 1 : x > 440 ? ss(0.06, 0.4, k) : 0, s2 = x > 950 ? 1 : x > 920 ? ss(0.06, 0.42, k) : 0, s3 = x > 1430 ? 1 : x > 1400 ? ss(0.1, 0.2, k) : 0; void A; const c = [C1, '#f6e3cf', '#f29bb0', C1][mod(i, 4)], d = [ '#f6e3cf', C1, '#f6e3cf', '#f29bb0'][mod(i, 4)], R2 = 128; const zz = N(15).map((j) => [-104 + j * 15, (j % 2 ? 1 : -1) * 15 * Math.sin((j + 0.7) / 15.4 * Math.PI) ** 0.6 - 88 + 20 * (1 - Math.sin((j + 0.5) / 15 * Math.PI))]); return <g key={i} transform={`translate(${x} 830)`}><Sd x={10} y={4} rx={170} ry={22} o={0.55} c="#2a1208" /><path d={`M${-R2} 0Q${-R2 - 6} -50 ${-R2 + 10} -64H${R2 - 10}Q${R2 + 6} -50 ${R2} 0Z`} fill={sh(C1, -0.25)} /><path d={`M${-R2 + 4} -58C${-R2 + 10} ${-58 - 84 * s1} ${R2 - 10} ${-58 - 84 * s1} ${R2 - 4} -58Q0 ${-58 + 26} ${-R2 + 4} -58Z`} fill={c} /><ellipse cy={-60} rx={R2 - 4} ry={18} fill={c} opacity={s1} /><ellipse cy={-62} rx={R2 - 8} ry={17} fill={sh(C1, -0.5)} opacity={1 - s1} /><path d={`M${-R2 + 32} ${-78 - 18 * s1}Q${-60} ${-62 - 62 * s1} -10 ${-62 - 62 * s1}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.5 * s1} />{s2 > 0 && <path d={sm(zz.slice(0, Math.max(2, Math.round(15 * s2))))} stroke={d} strokeWidth={13} fill="none" strokeLinecap="round" transform="translate(0 -14)" />}{s3 > 0 && N(7).map((j) => <g key={j} transform={`translate(${-54 + j * 18} ${-124 - (j % 2) * 9 - (1 - s3) * 130})`}><rect x={-11} y={-6} width={22} height={11} rx={5} fill={['#7ed957', '#ffd166', '#ff6f91', '#6fd0f0'][(j + i * 3 + 40) % 4]} transform={`rotate(${j * 47})`} /></g>)}<path d={`M${-R2 + 14} -52L${-R2 + 20} -6`} stroke="#b97a54" strokeWidth={9} strokeLinecap="round" opacity={0.7} /></g>; };
return <>
  <Bg c={['#fbdfe0', '#f4c0c4', '#dd9aa0']} />{[[300, 260, 120], [760, 160, 80], [1180, 300, 150], [1640, 200, 110], [1840, 420, 90]].map(([x, y, r], i) => <circle key={i} cx={x + 14 * wave(t, 1, i * 0.2)} cy={y} r={r} fill="#fff" opacity={0.25} />)}
  <rect y={838} width={W} height={250} fill="#8d5a5f" /><rect y={826} width={W} height={34} fill="#e9eef2" /><path d="M0 843H1920" stroke="#b7c2cb" strokeWidth={12} strokeDasharray="60 20" strokeDashoffset={-off} /><rect y={860} width={W} height={26} fill="#a7b2bc" />{N(9).map((i) => <circle key={i} cx={100 + i * 220} cy={930} r={46} fill="#c9d2d9" stroke="#7f8c98" strokeWidth={9} />)}{N(9).map((i) => <path key={i} d="M-30 0H30" stroke="#7f8c98" strokeWidth={9} transform={`translate(${100 + i * 220} 930) rotate(${off * 0.75})`} />)}
  {N(7).map((i) => ch(i * SP - SP * 2 + mod(off, SP * 1) + 0 , i - Math.floor(off / SP)))}
  {[[480, '#ff8fa6', 0], [960, C1, 1], [1440, '#f6c65a', 2]].map(([x, c, j]) => <g key={j as number} transform={`translate(${x} ${j === 1 ? 0 : 20 * pr})`}><path d="M-90 -60V250Q-90 290 -50 300L-22 420H22L50 300Q90 290 90 250V-60Z" fill="#dfe6ec" /><path d="M-90 -60V250Q-90 290 -50 300L-22 420H-4L-20 290Q-54 280 -54 240V-60Z" fill="#fff" /><rect x={-66} y={80} width={132} height={130} rx={14} fill={c as string} /><path d="M-90 40H90" stroke="#a7b2bc" strokeWidth={12} /><path d="M-26 410H26L18 446H-18Z" fill="#8a97a4" /><circle cx={60} cy={10} r={11} fill={cm('#8a97a4', '#7dffb0', pr)} /></g>)}
  <rect x={470} y={450} width={20} height={280 * pr} rx={9} fill={[C1, '#f6e3cf', '#f29bb0'][mod(Math.floor(t * 4), 3)]} opacity={0} /><path d={`M466 462H494L488 ${462 + 246 * pr}H472Z`} fill="#f29bb0" opacity={pr > 0.02 ? 1 : 0} />
  {pr > 0.02 && <path d={`M960 446Q${960 + 50 * Math.sin(k * 60)} 560 ${960 - 104 + 210 * ss(0.06, 0.42, k)} ${446 + 276 * pr}`} stroke={C1} strokeWidth={13} fill="none" strokeLinecap="round" />}
  {N(9).map((i) => { const u = (k - 0.06 - (i % 3) * 0.02) / 0.14; return u > 0 && u < 1 ? <rect key={i} x={1380 + i * 15} y={460 + u * u * 250} width={22} height={11} rx={5} fill={['#7ed957', '#ffd166', '#ff6f91', '#6fd0f0'][i % 4]} transform={`rotate(${u * 300 + i * 40} ${1391 + i * 15} ${465 + u * u * 250})`} /> : null; })}
</>;
};

export const Z0698ChocolateLine: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
