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

/** Topeng oksigen lembut: wap nafas muncul di dalam, beg simpanan kembang, gelembung aliran di tiub. */
export const D061MaskBreath: React.FC = () => {
  const t = useT(), b = 0.5 - 0.5 * Math.cos(TAU * mod(t * 3)), bag = 1 - b, cx = 760, cy = 440;
  return (
    <Sv bg="#dff2ea">
      <defs><R id="bg" cx={0.4} cy={0.38} r={0.95} s="0 #fbfffd, .5 #cdebdf, 1 #7fbfa9" /><R id="mk" cx={0.36} cy={0.26} r={0.9} s="0 #ffffff .85, .35 #dffaf0 .55, .75 #8fd8bf .5, 1 #3f9a80 .7" /><R id="in" cx={0.5} cy={0.5} r={0.55} s="0 #2f7f6a .28, 1 #2f7f6a 0" /><R id="fg" s="0 #fff .95, .55 #fff .5, 1 #fff 0" /><G id="bg2" s="0 #a9e8d2 .75, .3 #f4fffb .85, .7 #9fdcc6 .75, 1 #4fa58b .85" /><R id="sh" s="0 #1f5a48 .4, 1 #1f5a48 0" /><G id="nt" s="0 #2a9a7a, .35 #8ff0cf, 1 #1b7059" /><G id="st" v s="0 #fff, 1 #a9dcc8" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{L(12, 9, (r, i) => <circle key={i} cx={r() * W} cy={r() * H + 20 * wave(t, 1, r())} r={50 + r() * 130} fill="#fff" opacity={0.16} />)}
      <path d={`M${cx - 330} ${cy - 40}Q60 ${cy - 170} -60 ${cy - 60}M${cx + 330} ${cy - 40}Q1300 ${cy - 200} 1500 ${cy - 330}T1980 ${cy - 330}`} stroke="#3f9a80" strokeWidth={30} strokeOpacity={0.25} fill="none" transform="translate(10 26)" /><path d={`M${cx - 330} ${cy - 40}Q60 ${cy - 170} -60 ${cy - 60}M${cx + 330} ${cy - 40}Q1300 ${cy - 200} 1500 ${cy - 330}T1980 ${cy - 330}`} stroke="url(#st)" strokeWidth={26} fill="none" /><path d={`M${cx - 330} ${cy - 40}Q60 ${cy - 170} -60 ${cy - 60}M${cx + 330} ${cy - 40}Q1300 ${cy - 200} 1500 ${cy - 330}T1980 ${cy - 330}`} stroke="#7fc9b0" strokeWidth={3} fill="none" strokeDasharray="14 10" />
      <ellipse cx={cx + 30} cy={cy + 60} rx={420} ry={360} fill="url(#sh)" />
      <g transform={`translate(${cx} ${cy + 236})`}><path d="M-60 60V96H60V60Z" fill="url(#nt)" /><g transform={`translate(0 90) scale(${0.72 + 0.3 * bag} 1)`}><path d="M-52 0H52Q70 20 150 70Q176 180 150 300Q100 340 0 340Q-100 340 -150 300Q-176 180 -150 70Q-70 20 -52 0Z" fill="url(#bg2)" stroke="#fff" strokeOpacity={0.8} strokeWidth={5} /><path d="M-112 100Q-128 190 -108 276M0 40V322M86 96Q104 180 90 280" stroke="#fff" strokeWidth={9} fill="none" opacity={0.5} strokeLinecap="round" /></g></g>
      <path d={`M${cx + 70} ${cy + 282}Q${cx + 300} ${cy + 320} ${cx + 420} ${cy + 420}T1960 ${cy + 470}`} stroke="#3f9a80" strokeOpacity={0.35} strokeWidth={40} fill="none" /><path d={`M${cx + 70} ${cy + 282}Q${cx + 300} ${cy + 320} ${cx + 420} ${cy + 420}T1960 ${cy + 470}`} stroke="#c9f7e6" strokeWidth={30} strokeOpacity={0.85} fill="none" /><path d={`M${cx + 70} ${cy + 282}Q${cx + 300} ${cy + 320} ${cx + 420} ${cy + 420}T1960 ${cy + 470}`} pathLength={100} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" strokeDasharray=".1 4.9" strokeDashoffset={t * 5 * 12} />
      <g transform={`translate(${cx} ${cy}) scale(${1 + 0.012 * b})`}>
        <path d="M0 -330C70 -330 96 -250 130 -170C180 -70 350 -30 350 90C350 220 180 280 0 280C-180 280 -350 220 -350 90C-350 -30 -180 -70 -130 -170C-96 -250 -70 -330 0 -330Z" fill="url(#mk)" stroke="#fff" strokeWidth={13} /><ellipse cx={0} cy={60} rx={240} ry={190} fill="url(#in)" />
        {L(9, 4, (r, i) => { const x = (r() - 0.5) * 300, y = 40 + (r() - 0.5) * 200; return <circle key={i} cx={x} cy={y - 20 * b} r={(80 + r() * 90) * (0.75 + 0.35 * b)} fill="url(#fg)" opacity={0.75 * Math.pow(b, 1.3)} />; })}
        <path d="M0 -300C52 -300 76 -230 108 -154C158 -44 312 -10 312 90" stroke="#fff" strokeWidth={10} fill="none" opacity={0.35} /><path d="M-60 -250C-100 -150 -140 -90 -210 -44C-280 0 -310 40 -300 110" stroke="#fff" strokeWidth={26} fill="none" opacity={0.8} strokeLinecap="round" /><path d="M-70 -216Q0 -250 70 -216L78 -188Q0 -220 -78 -188Z" fill="#dfe9ec" stroke="#9fb8b8" strokeWidth={3} />
        {[-196, 196].map((x) => <g key={x} transform={`translate(${x} 92)`}><circle r={58} fill="#f4fffb" stroke="#7fc9b0" strokeWidth={5} /><circle r={42} fill="#ff9f6a" opacity={0.9} /><g transform={`scale(1 ${1 - 0.1 * b})`}><circle r={42} fill="none" stroke="#fff" strokeWidth={5} /></g>{N(6).map((i) => <circle key={i} cx={26 * Math.cos((i / 6) * TAU)} cy={26 * Math.sin((i / 6) * TAU)} r={6.5} fill="#c9602c" />)}<circle r={7} fill="#c9602c" /></g>)}
        <path d="M-74 196H74L62 290H-62Z" fill="url(#nt)" /><path d="M-70 222H70M-66 250H66" stroke="#12604a" strokeWidth={6} opacity={0.6} />
      </g>
    </Sv>
  );
};
