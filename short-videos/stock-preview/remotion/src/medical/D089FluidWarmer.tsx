import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };

/** Pemanas cecair: gegelung kaca heliks, warna cecair berubah biru ke oren sambil titisan aliran bergerak. */
export const D089FluidWarmer: React.FC = () => {
  const t = useT(), cx = 1200, tp = 190, bt = 890, tn = 7, R0 = 210;
  const pt = (u: number): [number, number, number] => { const a = u * tn * TAU; return [cx + R0 * Math.cos(a), tp + (bt - tp) * u + 34 * Math.sin(a), Math.sin(a)]; };
  const col = (u: number) => u < 0.5 ? mix('#3fa0ff', '#c06ae0', u * 2) : mix('#c06ae0', '#ff8a2c', u * 2 - 1);
  const n = tn * 26, sg = N(n).map((i) => { const a = pt(i / n), b = pt((i + 1.15) / n); return {a, b, u: i / n, f: a[2] > 0}; });
  const Tube: React.FC<{f: boolean}> = ({f}) => <g strokeLinecap="round" fill="none"><path d={sg.filter((s) => s.f === f).map((s) => `M${s.a[0].toFixed(1)} ${s.a[1].toFixed(1)}L${s.b[0].toFixed(1)} ${s.b[1].toFixed(1)}`).join('')} stroke="#dff2ff" strokeWidth={54} opacity={f ? 0.5 : 0.22} />{sg.filter((s) => s.f === f).map((s, i) => <path key={i} d={`M${s.a[0]} ${s.a[1]}L${s.b[0]} ${s.b[1]}`} stroke={col(s.u)} strokeWidth={36} opacity={f ? 1 : 0.55} />)}{f && <path d={sg.filter((s) => s.f).map((s) => `M${s.a[0].toFixed(1)} ${(s.a[1] - 12).toFixed(1)}L${s.b[0].toFixed(1)} ${(s.b[1] - 12).toFixed(1)}`).join('')} stroke="#fff" strokeWidth={8} opacity={0.65} />}</g>;
  const Fl: React.FC<{f: boolean}> = ({f}) => <g>{N(42).map((i) => { const u = mod(i / 42 + t * 2), p = pt(u); return (p[2] > 0) === f ? <circle key={i} cx={p[0]} cy={p[1]} r={9} fill="#fff" opacity={f ? 0.9 : 0.4} /> : null; })}</g>;
  return (
    <Sv bg="#121425">
      <defs><R id="bg" cx={0.62} cy={0.5} r={0.85} s="0 #3a3560, .5 #1d1e3a, 1 #0a0b16" /><R id="bl" s="0 #3fa0ff .6, 1 #3fa0ff 0" /><R id="or" s="0 #ff8a2c .7, 1 #ff8a2c 0" /><G id="rd" s="0 #54200a, .3 #ffb26a, .55 #ff7a2c, 1 #54200a" /><G id="mt" s="0 #59627a, .3 #f1f5fb, .65 #a3aec4, 1 #4a526a" /><G id="gs" s="0 #fff .5, .06 #fff .1, .5 #fff .01, .94 #fff .08, 1 #fff .45" /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={cx} cy={260} rx={620} ry={360} fill="url(#bl)" opacity={0.6} /><ellipse cx={cx} cy={860} rx={700} ry={400} fill="url(#or)" opacity={0.65 + 0.15 * wave(t, 2)} /><rect y={1000} width={W} height={80} fill="#0a0b16" />
      <path d={`M${cx + R0} ${tp}V-30`} stroke="#dff2ff" strokeOpacity={0.4} strokeWidth={54} /><path d={`M${cx + R0} ${tp + 6}V-30`} stroke="#3fa0ff" strokeWidth={36} />{N(5).map((i) => <circle key={i} cx={cx + R0} cy={mod(i / 5 + t * 8) * 230 - 30} r={9} fill="#fff" opacity={0.85} />)}
      <Tube f={false} /><Fl f={false} />
      <rect x={cx - 74} y={130} width={148} height={810} rx={40} fill="url(#rd)" />{N(16).map((i) => <rect key={i} x={cx - 74} y={170 + i * 46} width={148} height={13} fill="#ffdca8" opacity={0.15 + 0.75 * pulse(mod(t * 3), i / 16, 0.13)} />)}<rect x={cx - 96} y={104} width={192} height={52} rx={15} fill="url(#mt)" /><rect x={cx - 96} y={914} width={192} height={52} rx={15} fill="url(#mt)" />
      <path d={`M${cx + R0} ${bt}Q${cx + R0 + 6} 980 ${cx + 330} 980H1960`} stroke="#dff2ff" strokeOpacity={0.45} strokeWidth={54} fill="none" /><path d={`M${cx + R0} ${bt - 4}Q${cx + R0 + 6} 980 ${cx + 330} 980H1960`} stroke="#ff8a2c" strokeWidth={36} fill="none" /><path d={`M${cx + R0} ${bt}Q${cx + R0 + 6} 980 ${cx + 330} 980H1960`} stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeDasharray="1 59" strokeDashoffset={-t * 60 * 14} fill="none" opacity={0.85} />
      <Tube f /><Fl f />
      <rect x={cx - 290} y={96} width={580} height={890} rx={60} fill="url(#gs)" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} /><rect x={cx - 316} y={974} width={632} height={50} rx={20} fill="url(#mt)" />
      <g transform="translate(700 640)"><rect x={-110} y={-190} width={150} height={440} rx={40} fill="#23264a" stroke="#59627a" strokeWidth={5} /><rect x={-56} y={-150} width={42} height={290} rx={21} fill="#0e1022" /><circle cx={-35} cy={170} r={42} fill="#ff8a2c" /><rect x={-47} y={150 - 230 * (0.55 + 0.3 * wave(t, 1))} width={24} height={230 * (0.55 + 0.3 * wave(t, 1)) + 20} rx={12} fill="#ff8a2c" />{N(9).map((i) => <path key={i} d={`M4 ${-130 + i * 32}h${i % 2 ? 14 : 24}`} stroke="#a3aec4" strokeWidth={5} strokeLinecap="round" />)}</g>
    </Sv>
  );
};
