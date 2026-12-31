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

/** Balang sedutan: cecair berpusar, permukaan condong, buih naik dan tolok vakum bergerak. */
export const D063SuctionJar: React.FC = () => {
  const t = useT(), cx = 740, top = 260, bot = 920, lv = 560, r = 240, sl = 16 * wave(t, 2), dy = 5 * wave(t, 3);
  const pt = (u: number) => lv + dy + sl * u + 7 * Math.sin(TAU * (u * 0.8 + t * 3));
  return (
    <Sv bg="#cfe9ec">
      <defs><G id="wl" d="0 0 1 1" s="0 #f0fafa, .5 #c3e2e6, 1 #7fb2bd" /><G id="lq" v s="0 #c9f7ea, .4 #56c9b8, 1 #1b7f7c" /><G id="ls" s="0 #0c4446 .5, .25 #fff .2, .6 #fff 0, 1 #0c4446 .55" /><G id="gs" s="0 #fff .85, .06 #fff .2, .5 #fff .03, .92 #dff6fa .22, 1 #fff .75" /><G id="lid" s="0 #1c7f8c, .3 #5fd6de, .6 #2aa5b2, 1 #125e69" /><G id="mt" s="0 #7f959b, .3 #fafdfd, .7 #aebec3, 1 #6d8288" /><R id="sh" s="0 #1f4f59 .45, 1 #1f4f59 0" /><clipPath id="jr"><path d={`M${cx - r} ${top}V${bot - 50}Q${cx - r} ${bot} ${cx - r + 60} ${bot}H${cx + r - 60}Q${cx + r} ${bot} ${cx + r} ${bot - 50}V${top}Z`} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#wl)" />{N(5).map((i) => <rect key={i} x={i * 420 - 40} y={0} width={412} height={H} fill="#fff" opacity={i % 2 ? 0.13 : 0.03} />)}<rect y={946} width={W} height={134} fill="#6ba3af" /><rect y={946} width={W} height={8} fill="#e6f6f8" /><ellipse cx={cx + 30} cy={962} rx={360} ry={30} fill="url(#sh)" />
      <rect x={1180} y={190} width={110} height={760} rx={20} fill="url(#mt)" /><rect x={980} y={420} width={230} height={34} rx={12} fill="url(#mt)" /><rect x={980} y={770} width={230} height={34} rx={12} fill="url(#mt)" />
      <g clipPath="url(#jr)"><path d={`M${cx - r} ${H}` + N(33).map((i) => { const u = (i / 32) * 2 - 1; return `L${cx + u * r} ${pt(u)}`; }).join('') + `L${cx + r} ${H}Z`} fill="url(#lq)" />
        {N(6).map((i) => { const q = mod(i / 6 + t * 2), y = lv + 60 + i * 52, a = TAU * (t * 2 + i * 0.17); return <ellipse key={i} cx={cx + 26 * Math.cos(a)} cy={y} rx={r * (0.88 - i * 0.12)} ry={20 - i * 2} fill="none" stroke="#eafff9" strokeWidth={7} strokeDasharray={`${120 - i * 12} ${90 + i * 8}`} strokeDashoffset={-(210 - i * 4) * t * (6 + i)} opacity={0.42} strokeLinecap="round" />; })}
        <path d={N(33).map((i) => { const u = (i / 32) * 2 - 1; return `${i ? 'L' : 'M'}${cx + u * r} ${pt(u) - 22 * Math.sqrt(1 - u * u)}`; }).join('') + N(33).map((i) => { const u = 1 - (i / 32) * 2; return `L${cx + u * r} ${pt(u) + 22 * Math.sqrt(1 - u * u)}`; }).join('') + 'Z'} fill="#dcfbf3" opacity={0.85} />
        {L(34, 6, (q, i) => { const k = 1 + Math.floor(q() * 3), p = mod(q() + t * k), x = cx + (q() - 0.5) * 2 * r * 0.85, m = q(); return <circle key={i} cx={x + 16 * wave(t, 2, m)} cy={bot - 20 - p * (bot - lv - 40)} r={(5 + m * 15) * Math.min(1, Math.sin(Math.PI * p) * 1.6)} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeOpacity={0.8} strokeWidth={2.500} />; })}
        <rect x={cx - r} y={lv} width={2 * r} height={500} fill="url(#ls)" /></g>
      {N(6).map((i) => { const p = mod(i / 6 + t * 5); return <ellipse key={i} cx={cx - 100} cy={top + 60 + p * (lv - top - 60)} rx={8 * (1 - p * 0.4)} ry={15} fill="#56c9b8" opacity={Math.min(1, p * 6)} />; })}
      <path d={`M${cx - r - 8} ${top}V${bot - 50}Q${cx - r - 8} ${bot + 10} ${cx - r + 56} ${bot + 10}H${cx + r - 56}Q${cx + r + 8} ${bot + 10} ${cx + r + 8} ${bot - 50}V${top}Z`} fill="url(#gs)" stroke="#fff" strokeOpacity={0.8} strokeWidth={6} />{N(12).map((i) => <path key={i} d={`M${cx + r - 20} ${bot - 90 - i * 44}h${i % 2 ? -34 : -62}`} stroke="#1c6f7c" strokeWidth={i % 2 ? 4 : 7} strokeLinecap="round" />)}<path d={`M${cx - r + 34} ${top + 60}V${bot - 90}`} stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.7} />
      <rect x={cx - r - 30} y={top - 60} width={2 * r + 60} height={74} rx={22} fill="url(#lid)" />{N(20).map((i) => <rect key={i} x={cx - r - 14 + i * 26} y={top - 50} width={9} height={54} rx={4} fill="#0e4f59" opacity={0.3} />)}<rect x={cx - 124} y={top - 124} width={48} height={70} rx={10} fill="url(#lid)" /><rect x={cx + 70} y={top - 124} width={48} height={70} rx={10} fill="url(#lid)" />
      <path d={`M${cx - 100} ${top - 110}Q${cx - 100} 20 ${cx - 260} 40T-40 180`} stroke="#fff" strokeOpacity={0.7} strokeWidth={36} fill="none" /><path d={`M${cx - 100} ${top - 110}Q${cx - 100} 20 ${cx - 260} 40T-40 180`} pathLength={100} stroke="#56c9b8" strokeWidth={20} fill="none" strokeDasharray="9 7 3 6" strokeDashoffset={t * 25 * 10 * -1 * -1 * -1} opacity={0.85} /><path d={`M${cx + 94} ${top - 110}Q${cx + 94} 60 ${cx + 280} 80T1235 200`} stroke="#fff" strokeOpacity={0.75} strokeWidth={32} fill="none" />
      <g transform="translate(1235 330)"><circle r={118} fill="url(#mt)" /><circle r={98} fill="#fff" />{N(13).map((i) => <path key={i} transform={`rotate(${-130 + i * 21.67})`} d={`M0 -88v${i % 3 ? 11 : 20}`} stroke="#1c4f59" strokeWidth={i % 3 ? 4 : 7} />)}<path d="M-62 52A81 81 0 0 1 -56 -58" stroke="#2aa5b2" strokeWidth={13} fill="none" /><path d="M20 -78A81 81 0 0 1 62 52" stroke="#f08a4b" strokeWidth={13} fill="none" /><g transform={`rotate(${-20 + 46 * wave(t, 1) + 7 * wave(t, 5)})`}><path d="M-7 20L0 -72L7 20Z" fill="#e0523f" /></g><circle r={13} fill="#1c4f59" /></g>
      <g transform="translate(1235 620)"><circle r={54} fill="url(#lid)" /><rect x={-9} y={-62} width={18} height={70} rx={8} fill="#fff" transform={`rotate(${40 * wave(t, 1)})`} /></g>
    </Sv>
  );
};
