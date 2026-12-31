import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Pintu ayun kembar bilik kecemasan: terbuka ke dua arah dan cahaya hijau-putih mencurah ke lantai. */
export const D080SwingDoors: React.FC = () => {
  const t = useT(), p = mod(t * 2), env = win(p, 0.04, 0.2, 0.42, 0.72), o = env * (1 + 0.1 * Math.sin(p * 40) * seg(p, 0.6, 0.72) * (1 - seg(p, 0.72, 0.95))), a = o * 1.18, cx = 960, tp = 210, bt = 900, w = 330;
  const Dr: React.FC<{s: number}> = ({s}) => { const c = Math.cos(a), d = Math.sin(a), k = 1 - 0.26 * d, m = 470, hx = cx + s * w, q = (u: number, v: number): [number, number] => { const kk = 1 + (k - 1) * u, y = tp + (bt - tp) * v; return [hx - s * w * c * u, m + (y - m) * kk]; }; const rr = (u0: number, v0: number, u1: number, v1: number) => P([q(u0, v0), q(u1, v0), q(u1, v1), q(u0, v1)]);
    return <g><path d={rr(0, 0, 0.985, 1)} fill={mix('#2b8f78', '#0f4a3e', d * 0.7)} stroke="#0c3a30" strokeWidth={4} /><path d={rr(0.05, 0.02, 0.94, 0.5)} fill="#fff" opacity={0.05} /><path d={P(N(24).map((i) => { const z = (i / 24) * TAU; return q(0.62 + 0.2 * Math.cos(z), 0.25 + 0.115 * Math.sin(z)); }))} fill="#dfe9e6" /><path d={P(N(24).map((i) => { const z = (i / 24) * TAU; return q(0.62 + 0.165 * Math.cos(z), 0.25 + 0.095 * Math.sin(z)); }))} fill={mix('#c9fff0', '#eafff9', 0.5)} /><path d={rr(0.05, 0.56, 0.94, 0.62)} fill="#c9d6d3" /><path d={rr(0.04, 0.8, 0.95, 0.98)} fill="#a9bab6" /><path d={rr(0.04, 0.8, 0.95, 0.83)} fill="#fff" opacity={0.6} /><path d={rr(0.9, 0.42, 0.94, 0.54)} fill="#c9d6d3" /></g>; };
  return (
    <Sv bg="#0d211f">
      <defs><G id="wl" s="0 #0a1a19, .5 #234a44, 1 #0a1a19" /><G id="fl" v s="0 #1a3a35, 1 #081413" /><R id="gw" s="0 #eafff8 .95, .35 #a9ffe4 .45, 1 #6fffd0 0" /><G id="in" v s="0 #ffffff, .7 #dffff4, 1 #a9e6d3" /><G id="bm" v s="0 #eafff8 .85, 1 #8fffd8 0" /><R id="v" r={0.75} s=".4 #030a09 0, 1 #030a09 .85" /></defs>
      <rect width={W} height={H} fill="url(#wl)" /><path d="M0 0H1920L1420 130H500Z" fill="#12302c" /><rect y={bt} width={W} height={H - bt} fill="url(#fl)" /><path d="M0 560H590V620H0ZM1330 560H1920V620H1330Z" fill="#2fa88c" opacity={0.75} /><path d="M0 560H590V568H0ZM1330 560H1920V568H1330Z" fill="#bffff0" opacity={0.5} />
      {[230, 1690].map((x) => <g key={x}><rect x={x - 70} y={300} width={140} height={190} rx={12} fill="#16403a" /><path d={plus(x, 395, 40)} fill="#3fc9a6" opacity={0.6 + 0.3 * wave(t, 2)} /></g>)}
      <circle cx={cx} cy={540} r={920} fill="url(#gw)" opacity={0.12 + 0.6 * o} />
      <rect x={cx - w - 44} y={tp - 44} width={2 * w + 88} height={bt - tp + 44} fill="#c9d6d3" /><rect x={cx - w - 44} y={tp - 44} width={2 * w + 88} height={12} fill="#fff" /><rect x={cx - w} y={tp} width={2 * w} height={bt - tp} fill="url(#in)" />
      <path d={P([[cx - w, tp], [cx - 170, 310], [cx - 170, 700], [cx - w, bt]])} fill="#c5ede0" /><path d={P([[cx + w, tp], [cx + 170, 310], [cx + 170, 700], [cx + w, bt]])} fill="#b4e2d3" /><path d={P([[cx - w, bt], [cx - 170, 700], [cx + 170, 700], [cx + w, bt]])} fill="#8fcbb9" /><rect x={cx - 170} y={310} width={340} height={390} fill="#f4fffb" />{[0, 1, 2].map((i) => <path key={i} d={P([[cx - 60 - i * 26, 300 - i * 34], [cx + 60 + i * 26, 300 - i * 34], [cx + 68 + i * 28, 286 - i * 36], [cx - 68 - i * 28, 286 - i * 36]])} fill="#fff" />)}<ellipse cx={cx} cy={400} rx={92} ry={22} fill="#c9d6d3" /><path d={`M${cx} 392V310`} stroke="#8fb3a9" strokeWidth={9} /><path d={`M${cx - 92} 402L${cx - 150} 660H${cx + 150}L${cx + 92} 402Z`} fill="#fffce0" opacity={0.75} /><rect x={cx - 110} y={600} width={220} height={26} rx={9} fill="#2fa88c" /><rect x={cx - 18} y={626} width={36} height={66} fill="#8fb3a9" /><rect x={cx - 66} y={686} width={132} height={14} rx={6} fill="#5b7f75" />
      <path d={P([[cx - w * (0.3 + 0.7 * o), bt], [cx + w * (0.3 + 0.7 * o), bt], [cx + w * (0.4 + 2.100 * o), H], [cx - w * (0.4 + 2.100 * o), H]])} fill="url(#bm)" opacity={0.15 + 0.85 * o} />
      <Dr s={-1} /><Dr s={1} />
      <g><rect x={cx - 190} y={58} width={380} height={88} rx={20} fill="#0f3a32" stroke="#3fc9a6" strokeWidth={5} /><path d={plus(cx - 110, 102, 27)} fill="#7dffd8" /><path d={`M${cx - 50} 104h40l14 -34l22 60l18 -40l10 14h70`} pathLength={1} stroke="#7dffd8" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray=".6 .4" strokeDashoffset={-t * 6} /></g>
      {L(40, 7, (r, i) => { const q = mod(r() + t * (1 + Math.floor(r() * 2))), x = cx + (r() - 0.5) * 900; return <circle key={i} cx={x + 20 * wave(t, 1, r())} cy={940 - q * 700} r={1.5 + r() * 3} fill="#eafff8" opacity={o * 0.7 * Math.sin(Math.PI * q)} />; })}
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
