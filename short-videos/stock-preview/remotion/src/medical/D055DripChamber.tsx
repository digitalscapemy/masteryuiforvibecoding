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

/** Makro kebuk titisan: titisan membesar, putus, jatuh dan membentuk riak pada cecair di bawah. */
export const D055DripChamber: React.FC = () => {
  const t = useT(), p = mod(t * 5), cx = 760, tip = 318, sf = 690, gr = Math.min(1, p / 0.55), fl = p > 0.55 ? (p - 0.55) / 0.2 : -1, yy = tip + 62 + (sf - tip - 62) * fl * fl, after = mod(p - 0.75);
  const rp = (o: number) => { const q = after * 1.15 - o; return q > 0 && q < 1 ? q : -1; };
  return (
    <Sv bg="#bfe3f4">
      <defs><G id="bg" d="0 0 1 1" s="0 #e9f8fd, .5 #a9d8ee, 1 #4f9cc6" /><R id="bk" s="0 #fff .7, .8 #fff .35, 1 #fff 0" /><R id="bk2" s="0 #7fe0d8 .6, .8 #5fc8d0 .35, 1 #5fc8d0 0" /><G id="gl" s="0 #fff .85, .05 #fff .25, .14 #e6f8ff .1, .5 #fff .02, .86 #cdeefa .18, .95 #fff .4, 1 #fff .85" /><G id="wt" v s="0 #a9e6f8 .85, .1 #5fc2e6 .75, 1 #1f86ba .9" /><R id="dp" cx={0.38} cy={0.3} r={0.8} s="0 #fff, .3 #d9f6ff, .65 #6fcbea, 1 #1f86ba" /><G id="cp" s="0 #7f9fb0, .2 #f2fafd, .5 #b9d0dc, .8 #f4fbfd, 1 #6c8fa1" /><G id="tb" s="0 #fff .8, .3 #bfe8f6 .5, .7 #e6f8ff .5, 1 #fff .9" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{L(26, 7, (r, i) => <circle key={i} cx={r() * W + 18 * wave(t, 1, r())} cy={r() * H + 14 * wave(t, 1, r())} r={40 + r() * 120} fill={i % 3 ? 'url(#bk)' : 'url(#bk2)'} opacity={0.2 + r() * 0.35} />)}
      <rect x={cx - 34} y={-20} width={68} height={130} fill="url(#tb)" /><rect x={cx - 36} y={900} width={72} height={200} fill="url(#tb)" /><rect x={cx - 13} y={900} width={26} height={200} fill="#5fc2e6" opacity={0.7} />{N(4).map((i) => <rect key={i} x={cx - 13} y={900 + mod(i / 4 + t * 5) * 200} width={26} height={16} fill="#dff7ff" opacity={0.6} />)}
      <path d={`M${cx - 236} ${sf}Q${cx} ${sf + 44} ${cx + 236} ${sf}V800Q${cx + 230} 880 ${cx + 60} 900H${cx - 60}Q${cx - 230} 880 ${cx - 236} 800Z`} fill="url(#wt)" />
      <ellipse cx={cx} cy={sf} rx={236} ry={36} fill="#c9f1fc" opacity={0.9} /><ellipse cx={cx} cy={sf + 3} rx={222} ry={31} fill="#8fd9f0" opacity={0.7} />
      {[0, 0.13, 0.27].map((o) => { const q = rp(o); return q > 0 ? <ellipse key={o} cx={cx} cy={sf + 2} rx={16 + q * 206} ry={3 + q * 28} fill="none" stroke="#fff" strokeWidth={6 * (1 - q) + 1} opacity={0.9 * (1 - q)} /> : null; })}
      {after < 0.32 && <g><path d={`M${cx - 22} ${sf + 4}Q${cx - 8} ${sf - 30 * Math.sin((after / 0.32) * Math.PI)} ${cx} ${sf - 84 * Math.sin((after / 0.32) * Math.PI)}Q${cx + 8} ${sf - 30 * Math.sin((after / 0.32) * Math.PI)} ${cx + 22} ${sf + 4}Z`} fill="url(#dp)" />{[-1, 1, -0.5, 0.6].map((s, i) => { const q = after / 0.32; return <circle key={i} cx={cx + s * 90 * q} cy={sf - 4 * (90 + i * 24) * q * (1 - q)} r={8 * (1 - q) + 1} fill="#e9fbff" />; })}</g>}
      {N(9).map((i) => { const q = mod(i / 9 + t * (1 + (i % 2))); return <circle key={i} cx={cx - 170 + i * 42 + 8 * wave(t, 2, i / 5)} cy={850 - q * 150} r={(4 + (i % 4) * 2.6) * Math.sin(Math.PI * q)} fill="#eafbff" opacity={0.6} stroke="#fff" strokeWidth={1.5} />; })}
      <path d={`M${cx - 30} 190H${cx + 30}L${cx + 22} ${tip - 16}Q${cx + 20} ${tip} ${cx} ${tip}Q${cx - 20} ${tip} ${cx - 22} ${tip - 16}Z`} fill="url(#cp)" />
      {p < 0.55 && <path d={`M${cx - 15 - 8 * gr} ${tip - 6}Q${cx - 16 - 26 * gr} ${tip + 34 * gr} ${cx - 10 - 20 * gr} ${tip + 20 + 52 * gr}Q${cx} ${tip + 28 + 84 * gr} ${cx + 10 + 20 * gr} ${tip + 20 + 52 * gr}Q${cx + 16 + 26 * gr} ${tip + 34 * gr} ${cx + 15 + 8 * gr} ${tip - 6}Z`} fill="url(#dp)" />}
      {fl >= 0 && fl < 1 && <g transform={`translate(${cx} ${yy})`}><path d="M0 -62C10 -30 34 -8 34 16A34 34 0 0 1 -34 16C-34 -8 -10 -30 0 -62Z" fill="url(#dp)" /><ellipse cx={-12} cy={6} rx={7} ry={13} fill="#fff" opacity={0.9} /></g>}
      <path d={`M${cx - 250} 190V800Q${cx - 244} 896 ${cx - 64} 916H${cx + 64}Q${cx + 244} 896 ${cx + 250} 800V190Z`} fill="url(#gl)" /><path d={`M${cx - 206} 250V780`} stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.75} /><path d={`M${cx + 214} 300V640`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
      <path d={`M${cx - 262} 196V150Q${cx - 262} 104 ${cx - 210} 104H${cx + 210}Q${cx + 262} 104 ${cx + 262} 150V196Q${cx} 236 ${cx - 262} 196Z`} fill="url(#cp)" />{N(19).map((i) => <path key={i} d={`M${cx - 244 + i * 27} 124V${196 + 12 * Math.sin((i / 18) * Math.PI)}`} stroke="#5b7f92" strokeWidth={5} opacity={0.3} />)}<path d={`M${cx - 78} 912H${cx + 78}V950Q${cx + 74} 966 ${cx + 50} 966H${cx - 50}Q${cx - 74} 966 ${cx - 78} 950Z`} fill="url(#cp)" />
    </Sv>
  );
};
