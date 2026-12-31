import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Gaya risograph dua warna + titik: ambulans pacuan empat roda melintas gumuk pasir. */
const dune = (y: number, a: number, wl: number, sh: number, ph: number) => (x: number) => y + a * Math.sin(TAU * ((x + sh) / wl + ph)) + a * 0.3 * Math.sin(TAU * ((2 * (x + sh)) / wl + ph * 2));
const pathOf = (f: (x: number) => number) => { let d = `M0 ${H}`; for (let x = 0; x <= W; x += 20) d += `L${x} ${f(x).toFixed(1)}`; return d + `L${W} ${H}Z`; };
export const D017DuneAmbulance: React.FC = () => {
  const t = useT(), f0 = dune(520, 40, 1920, t * 1920, 0.1), f1 = dune(640, 70, 1920, t * 1920, 0.6), f2 = dune(770, 62, 1280, t * 2560, 0.2), f3 = dune(960, 46, 1920, t * 5760, 0.4);
  const x = 860, y = (f2(x - 160) + f2(x + 160)) / 2 - 12, a = (Math.atan2(f2(x + 160) - f2(x - 160), 320) * 180) / Math.PI;
  return (
    <Sv bg="#f7ead0">
      <defs>
        <pattern id="d1" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={6.5} cy={6.5} r={3.4} fill="#e8552b" /></pattern><pattern id="d2" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx={5.5} cy={5.5} r={2.7} fill="#12605f" /></pattern><pattern id="ln" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><rect width={12} height={4} fill="#12605f" /></pattern>
        <pattern id="gr" width={160} height={160} patternUnits="userSpaceOnUse">{L(70, 7, (r, i) => <circle key={i} cx={r() * 160} cy={r() * 160} r={0.8 + r() * 1.6} fill="#f7ead0" />)}</pattern><G id="m" v s="0 #fff 0, 1 #fff 1" /><mask id="fd"><rect width={W} height={H} fill="url(#m)" /></mask>
      </defs>
      <circle cx={1420} cy={290} r={190} fill="#f2a03d" /><g mask="url(#fd)"><circle cx={1430} cy={298} r={190} fill="url(#d1)" /></g>
      {[[300, 170, 330], [760, 250, 240], [1500, 130, 280], [2000, 300, 260]].map(([cx, cy, w], i) => { const xx = mod(cx / 2400 - t) * 2400 - 300; return <g key={i}><rect x={xx} y={cy} width={w} height={17} rx={8} fill="#12605f" opacity={0.8} /><rect x={xx + 60} y={cy + 27} width={w * 0.6} height={11} rx={5} fill="#12605f" opacity={0.55} /></g>; })}
      <path d={pathOf(f0)} fill="#f4b867" /><path d={pathOf((q) => f0(q + 90) + 34)} fill="url(#d1)" opacity={0.5} />
      <path d={pathOf(f1)} fill="#ef8a43" /><path d={pathOf((q) => f1(q + 140) + 54)} fill="url(#d1)" />
      <path d={pathOf(f2)} fill="#f6c378" />
      {N(10).map((i) => <circle key={i} cx={x - 230 - mod(i / 10 + t * 8) * 420} cy={f2(x - 230 - mod(i / 10 + t * 8) * 420) - 24 - mod(i / 10 + t * 8) * 70} r={62 * Math.sin(Math.PI * Math.pow(mod(i / 10 + t * 8), 0.6))} fill={i % 2 ? '#f7ead0' : 'url(#d1)'} opacity={0.8} />)}
      <g transform={`translate(${x} ${y - 3}) rotate(${a + 1.2 * wave(t, 12)}) scale(1.1)`}>
        <path d="M-230 -76V-206Q-230 -226 -210 -226H40Q62 -226 74 -208L116 -136H200Q228 -132 230 -104V-62H-230Z" fill="#f7ead0" stroke="#12605f" strokeWidth={7} strokeLinejoin="round" /><path d="M-230 -104H230V-62H-230Z" fill="#e8552b" /><path d="M-230 -206V-62H-140V-226H-210Q-230 -226 -230 -206Z" fill="url(#d2)" opacity={0.55} />
        <path d="M22 -206H44Q52 -206 58 -196L92 -136H22Z" fill="#12605f" /><path d="M-200 -200H-120V-146H-200Z" fill="#12605f" /><path d={plus(-50, -160, 32)} fill="#12605f" /><path d="M-10 -226V-62M108 -136V-62" stroke="#12605f" strokeWidth={5} />
        <rect x={-190} y={-252} width={170} height={26} rx={5} fill="#12605f" /><rect x={-176} y={-276} width={64} height={24} rx={5} fill="#f2a03d" /><rect x={-104} y={-272} width={70} height={20} rx={5} fill="#e8552b" /><rect x={-4} y={-246} width={52} height={20} rx={7} fill={mix('#12605f', '#8fe6dd', 0.5 + 0.5 * wave(t, 10))} /><path d="M210 -96V-190" stroke="#12605f" strokeWidth={9} /><circle cx={214} cy={-112} r={14} fill="#fff7dc" stroke="#12605f" strokeWidth={5} />
        {[-150, 150].map((q) => <g key={q} transform={`translate(${q} -48)`}><circle r={64} fill="#12605f" /><circle r={56} fill="none" stroke="#f7ead0" strokeWidth={5} strokeDasharray="12 17.32" strokeDashoffset={-t * 29.32 * 60} /><circle r={27} fill="#f7ead0" /><path d="M-22 0H22M0 -22V22" stroke="#12605f" strokeWidth={7} transform={`rotate(${t * 360 * 14})`} /></g>)}
      </g>
      <path d={pathOf((q) => f2(q) + 34)} fill="url(#ln)" opacity={0.16} /><path d={pathOf((q) => f2(q + 160) + 70)} fill="url(#d1)" opacity={0.75} />
      <path d={pathOf(f3)} fill="#12605f" /><path d={pathOf((q) => f3(q) + 26)} fill="url(#d1)" opacity={0.35} />
      {[200, 900, 1500].map((q, i) => { const xx = mod((q - t * 5760) / 2880) * 2880 - 120, yy = f3(Math.max(0, Math.min(W, xx))); return <g key={i} transform={`translate(${xx} ${yy + 12}) scale(${1 + (i % 2) * 0.35})`}><path d="M-13 0V-150Q-13 -166 0 -166Q13 -166 13 -150V0ZM-13 -50H-38Q-50 -50 -50 -62V-104H-32V-70H-13ZM13 -72H34V-116H52V-66Q52 -54 40 -54H13Z" fill="#0b4443" /></g>; })}
      <rect width={W} height={H} fill="url(#gr)" opacity={0.45} />
    </Sv>
  );
};
