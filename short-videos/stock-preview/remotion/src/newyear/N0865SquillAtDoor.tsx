import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** bawang laut Greek tergantung di pintu: bawang berayun, daun baru membesar. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };

export const N0865SquillAtDoor: React.FC = () => {
  const t = useT();
const a = 5 * wave(t, 1), lf = (i: number) => 1 + 0.06 * wave(t, 2, i * 0.17);
  return (
    <AbsoluteFill style={{background: '#f5f3ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#fdfcf7 #e3e6e6" a={40} /><LG id="d" s="#2a7fc0 #17578f" /><RG id="b" s="#f2d6c0 #c98f8a:0.45 #7a3f4f" cx={0.36} cy={0.35} r={0.75} /><LG id="f" s="#7fb85a #3f7a38" /></defs>
<rect {...R(W, H)} fill="url(#w)" />{rnd(6, 40).map((s, i) => <path key={i} d={`M${s[0] * W} ${s[1] * H}q${40 + s[2] * 80} ${-14 + s[3] * 28} ${120 + s[2] * 160} 0`} stroke="#cfd5d6" strokeWidth={5 + s[3] * 9} fill="none" strokeLinecap="round" opacity={0.55} />)}
<path d="M140 1080V330A300 300 0 0 1 740 330V1080Z" fill="#d9dedd" /><path d="M176 1080V336A264 264 0 0 1 704 336V1080Z" fill="url(#d)" /><path d="M440 80V1080" stroke="#0e3f6b" strokeWidth={9} />{[0, 1].map((k) => <g key={k} fill="none" stroke="#0e3f6b" strokeWidth={7}><rect x={212 + k * 262} y={420} width={194} height={240} /><rect x={212 + k * 262} y={710} width={194} height={280} /></g>)}<path d="M176 380H704" stroke="#0e3f6b" strokeWidth={10} /><circle cx={480} cy={690} r={15} fill="#d9b35a" /><path d="M176 336A264 264 0 0 1 704 336L690 380H190Z" fill="#fff" opacity={0.07} />
<path d="M0 1010H1920V1080H0Z" fill="#c9cfce" />{rep(13, (i) => <path key={i} d={`M${i * 160} 1010l-30 70`} stroke="#aab2b2" strokeWidth={5} />)}
<path d="M1180 0C1400 60 1500 30 1700 110S1900 160 1920 220V0Z" fill="#4f8a42" />{rep(60, (i) => { const x = 1180 + ((i * 71) % 760), y = -10 + ((i * 47) % 150) + (x - 1180) * 0.13; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50 + 6 * wave(t, 1, i * 0.1)})`}>{[0, 120, 240].map((r) => <path key={r} d="M0 0C-16 -14 -14 -36 0 -42C14 -36 16 -14 0 0Z" transform={`rotate(${r})`} fill={i % 4 ? ['#e0457f', '#f2669a', '#c92f6b'][i % 3] : '#5fa04c'} />)}<circle r={4} fill="#fff3d0" /></g>; })}
<g transform={`translate(1010 190)`}><path d="M-22 -30H22V10H-22Z" fill="#8b9391" /><path d="M0 4a14 14 0 1 1 -14 14" stroke="#4b5257" strokeWidth={9} fill="none" />
<g transform={`translate(0 30) rotate(${a})`}><path d="M0 0C-6 60 6 110 0 170" stroke="#c9a46a" strokeWidth={11} fill="none" /><path d="M0 0C-6 60 6 110 0 170" stroke="#8a6a3c" strokeWidth={11} fill="none" strokeDasharray="5 11" />
<g opacity={0.16} transform="translate(70 40)"><ellipse cy={430} rx={170} ry={190} fill="#40505a" /></g>
{[[-58, 430, -1], [-36, 520, -0.6], [38, 510, 0.6], [62, 420, 1], [0, 560, 0.1]].map(([x, l, d], i) => <path key={i} d={`M${x * 0.3} 300C${x * 1.1} 220 ${x * 2.1} ${170 - l * 0.12} ${d * 250 * lf(i)} ${190 - l * 0.34 * lf(i + 2)}C${x * 1.9} ${230 - l * 0.1} ${x * 1.4} 260 ${x * 0.3 + 30} 300Z`} fill={i % 2 ? 'url(#f)' : '#5c9a48'} stroke="#2f5f2c" strokeWidth={4} transform={`rotate(${2.4 * wave(t, 2, i * 0.2)} 0 300)`} />)}
<path d="M0 262C90 300 176 372 170 470C166 560 92 620 0 622C-92 620 -166 560 -170 470C-176 372 -90 300 0 262Z" fill="url(#b)" /><g fill="none" stroke="#8a4f5a" strokeWidth={4} opacity={0.6}><path d="M0 264C-60 360 -60 540 -10 620M0 264C60 360 60 540 10 620M-20 276C-130 370 -130 520 -60 610M20 276C130 370 130 520 60 610" /></g><path d="M-96 380C-124 440 -120 500 -96 546" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.4} />
{rep(13, (i) => <path key={i} d={`M${-36 + i * 6} 618q${(i - 6) * 4 + 5 * wave(t, 2, i * 0.1)} 36 ${(i - 6) * 9} ${60 + (i % 3) * 12}`} stroke="#d9c6a6" strokeWidth={4} fill="none" strokeLinecap="round" />)}
<path d="M-18 170C-60 130 -90 180 -18 186C-60 230 -40 260 0 190C40 260 60 230 18 186C90 180 60 130 18 170Z" fill="#d2382c" stroke="#8f1d18" strokeWidth={4} /></g></g>
{rep(7, (i) => { const k = md(t + i / 7); return <g key={i} transform={`translate(${1250 + i * 90 - k * 260 + 40 * wave(t, 2, i * 0.2)} ${120 + k * 940}) rotate(${k * 500 + i * 60})`} opacity={Math.min(1, k * 12) * (1 - ss(0.9, 1, k))}><path d="M0 0C-16 -14 -14 -32 0 -38C14 -32 16 -14 0 0Z" fill="#e0457f" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
