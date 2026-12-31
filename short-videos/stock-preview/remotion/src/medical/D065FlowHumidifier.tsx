import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;

/** Meter aliran oksigen: bebola terapung naik turun, botol pelembap menggelegak. */
export const D065FlowHumidifier: React.FC = () => {
  const t = useT(), v = 0.5 + 0.28 * wave(t, 1) + 0.06 * wave(t, 4), by = 520 - v * 330, cx = 1180;
  return (
    <Sv bg="#e8f4ea">
      <defs><G id="wl" s="0 #fbfefb, .6 #dff0e3, 1 #b4d8c0" /><G id="gs" s="0 #fff .9, .1 #fff .25, .5 #fff .06, .88 #e4faee .25, 1 #fff .8" /><G id="tb" s="0 #b9dfca, .3 #ffffff, .7 #d8f0e2, 1 #8fc4a6" /><G id="wt" v s="0 #a9ecdc .85, .2 #6fd4c4 .75, 1 #2f9a8f .9" /><G id="cp" s="0 #147a54, .3 #5fe0a8, .65 #22a873, 1 #0d5c3e" /><G id="mt" s="0 #82959a, .3 #ffffff, .7 #b4c3c7, 1 #71868c" /><R id="bl" cx={0.35} cy={0.3} r={0.8} s="0 #fff, .4 #ff9a6a, 1 #d3481f" /><R id="sh" s="0 #2c6a4c .35, 1 #2c6a4c 0" /><clipPath id="bt"><path d={`M${cx - 170} 700H${cx + 170}V960Q${cx + 170} 1010 ${cx + 120} 1010H${cx - 120}Q${cx - 170} 1010 ${cx - 170} 960Z`} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#wl)" />{N(8).map((i) => <path key={i} d={`M0 ${i * 150 + 30}H1920`} stroke="#9fcbb0" strokeWidth={3} opacity={0.35} />)}
      <rect x={880} y={96} width={1080} height={150} rx={30} fill="#fff" /><rect x={880} y={96} width={1080} height={150} rx={30} fill="none" stroke="#b4d8c0" strokeWidth={4} /><rect x={880} y={212} width={1080} height={16} fill="#22a873" opacity={0.85} />{[1500, 1720].map((x, i) => <g key={x}><circle cx={x} cy={158} r={46} fill="url(#mt)" /><circle cx={x} cy={158} r={30} fill={['#f2b53a', '#4a8fd0'][i]} /><circle cx={x} cy={158} r={12} fill="#22343a" /></g>)}
      <ellipse cx={cx + 50} cy={620} rx={270} ry={470} fill="url(#sh)" /><circle cx={cx} cy={160} r={64} fill="url(#mt)" /><circle cx={cx} cy={160} r={44} fill="#22a873" /><rect x={cx - 46} y={160} width={92} height={90} fill="url(#mt)" />
      <g transform={`translate(${cx + 170} 610)`}><rect x={-60} y={-22} width={80} height={44} fill="url(#mt)" /><g><rect x={14} y={-70} width={66} height={140} rx={20} fill="url(#cp)" />{N(8).map((i) => { const q = mod(i / 8 + 0.12 * wave(t, 1)); return <rect key={i} x={14} y={-62 + q * 118} width={66} height={5} fill="#0b4a31" opacity={0.6 * Math.sin(Math.PI * q)} />; })}</g></g>
      <rect x={cx - 74} y={190} width={148} height={390} rx={34} fill="url(#tb)" /><rect x={cx - 74} y={190} width={148} height={390} rx={34} fill="#fff" opacity={0.3} />{N(15).map((i) => <path key={i} d={`M${cx + 22} ${520 - i * 21}H${cx + (i % 2 ? 42 : 56)}`} stroke="#1c6a49" strokeWidth={i % 2 ? 4 : 6} strokeLinecap="round" />)}
      <path d={`M${cx - 13} 530L${cx - 30} 210H${cx + 12}L${cx - 1} 530Z`} fill="#c9efdc" stroke="#7fbf9f" strokeWidth={3} />{N(7).map((i) => { const q = mod(i / 7 + t * 5); return <path key={i} d={`M${cx - 16} ${526 - q * 300}l7 -9l7 9`} stroke="#22a873" strokeWidth={3.500} fill="none" opacity={0.6 * Math.sin(Math.PI * q)} />; })}<circle cx={cx - 8 + 1.6 * wave(t, 13)} cy={by} r={21} fill="url(#bl)" />
      <rect x={cx - 74} y={190} width={148} height={390} rx={34} fill="url(#gs)" stroke="#fff" strokeWidth={5} /><rect x={cx - 66} y={570} width={132} height={80} rx={12} fill="url(#mt)" />
      <rect x={cx - 182} y={640} width={364} height={76} rx={20} fill="url(#cp)" />{N(22).map((i) => <rect key={i} x={cx - 170 + i * 16} y={648} width={6} height={60} rx={3} fill="#0b4a31" opacity={0.35} />)}
      <g clipPath="url(#bt)"><rect x={cx - 170} y={700} width={340} height={320} fill="#eafaf4" opacity={0.7} /><path d={`M${cx - 170} 1020` + N(35).map((i) => `L${cx - 170 + i * 10} ${800 + 5 * wave(t, 6, i / 11) + 3 * wave(t, 9, -i / 7)}`).join('') + `V1020Z`} fill="url(#wt)" /><rect x={cx - 9} y={690} width={18} height={272} fill="#fff" opacity={0.85} /><rect x={cx - 24} y={952} width={48} height={24} rx={9} fill="#dff3ea" />
        {L(52, 5, (r, i) => { const k = 2 + Math.floor(r() * 3), p = mod(r() + t * k), d = (r() - 0.5) * 2, s = r(); return <circle key={i} cx={cx + d * (24 + 130 * Math.pow(p, 0.7)) + 7 * wave(t, 5, s)} cy={960 - p * 158} r={(4 + s * 13) * (0.5 + p * 0.6) * Math.min(1, (1 - p) * 12, p * 12)} fill="#fff" fillOpacity={0.4} stroke="#fff" strokeOpacity={0.9} strokeWidth={2.500} />; })}</g>
      <path d={`M${cx - 176} 700V960Q${cx - 176} 1016 ${cx - 120} 1016H${cx + 120}Q${cx + 176} 1016 ${cx + 176} 960V700Z`} fill="url(#gs)" stroke="#fff" strokeWidth={6} /><path d={`M${cx - 136} 750V950`} stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.75} />
      <path d={`M${cx - 176} 676H${cx - 260}Q${cx - 330} 676 ${cx - 330} 760V1090`} stroke="#22a873" strokeOpacity={0.35} strokeWidth={40} fill="none" /><path d={`M${cx - 176} 676H${cx - 260}Q${cx - 330} 676 ${cx - 330} 760V1090`} stroke="#eafff4" strokeWidth={28} fill="none" /><path d={`M${cx - 176} 676H${cx - 260}Q${cx - 330} 676 ${cx - 330} 760V1090`} stroke="#22a873" strokeWidth={9} strokeDasharray="2 30" strokeLinecap="round" strokeDashoffset={-t * 32 * 16} fill="none" />
      <circle cx={360} cy={420} r={210} fill="#fff" opacity={0.35} />
    </Sv>
  );
};
