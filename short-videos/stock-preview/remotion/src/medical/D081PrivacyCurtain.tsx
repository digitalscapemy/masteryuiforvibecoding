import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);

/** Tirai privasi ditarik merentas rel dan dibuka semula; lipatan dikira daripada jarak kelim. */
export const D081PrivacyCurtain: React.FC = () => {
  const t = useT(), o = win(t, 0.05, 0.42, 0.55, 0.92), n = 26, x0 = 210, wd = 330 + 1090 * o, tp = 190, bt = 890;
  const ed = N(n + 1).map((i) => { const u = i / n, lg = 12 * wave(t, 2, u * 1.4) + 60 * (seg(t, 0.05, 0.25) * (1 - seg(t, 0.3, 0.5)) - seg(t, 0.55, 0.75) * (1 - seg(t, 0.8, 0.98))) * u; return {a: x0 + u * wd, b: x0 + u * wd - lg}; });
  return (
    <Sv bg="#e9efe9">
      <defs><G id="wl" v s="0 #f8fbf7, 1 #d5e2da" /><G id="fl" v s="0 #cdbfa6, 1 #a08e70" />{[0, 1].map((k) => <G key={k} id={`c${k}`} s={k ? '0 #5fb39b, .5 #8fdcc4, 1 #6fc2aa' : '0 #6fc2aa, .5 #3f9880, 1 #5fb39b'} />)}<G id="tp" v s="0 #fff .5, .2 #fff 0, .85 #0f4a3a 0, 1 #0f4a3a .35" /><R id="sh" s="0 #3a3020 .4, 1 #3a3020 0" /><G id="mt" v s="0 #fff, .5 #a9b8b4, 1 #dfe8e5" /></defs>
      <rect width={W} height={920} fill="url(#wl)" /><rect y={560} width={W} height={12} fill="#c9b48f" /><rect y={572} width={W} height={348} fill="#dfe9e1" /><rect y={920} width={W} height={160} fill="url(#fl)" /><path d="M0 924H1920" stroke="#fff" strokeWidth={9} />
      <g><rect x={1340} y={260} width={330} height={210} rx={14} fill="#fff" /><rect x={1356} y={276} width={298} height={178} fill="#bfe3ee" /><path d="M1356 420Q1430 370 1500 410T1654 390V454H1356Z" fill="#8cc6a0" /></g><rect x={560} y={270} width={560} height={46} rx={14} fill="#fff" stroke="#b9ccc3" strokeWidth={3} />{N(6).map((i) => <circle key={i} cx={620 + i * 88} cy={293} r={13} fill={['#2fa87a', '#f2b53a', '#4a8fd0'][i % 3]} />)}
      <ellipse cx={940} cy={946} rx={520} ry={26} fill="url(#sh)" /><path d="M560 930V720M1330 930V740" stroke="#8fa39b" strokeWidth={22} strokeLinecap="round" /><rect x={530} y={690} width={830} height={42} rx={16} fill="#b9c9c2" /><rect x={545} y={630} width={800} height={66} rx={26} fill="#fff" /><path d="M790 700V636Q800 606 840 604H1320Q1346 606 1346 640V700Z" fill="#f3b27a" /><path d="M790 700V636Q800 606 840 604H900V700Z" fill="#fbd5b0" /><rect x={560} y={580} width={180} height={66} rx={30} fill="#fff" stroke="#d5e2da" strokeWidth={4} /><rect x={510} y={540} width={30} height={260} rx={14} fill="#c9b48f" /><rect x={1350} y={600} width={28} height={200} rx={14} fill="#c9b48f" />
      <rect x={1440} y={700} width={190} height={226} rx={12} fill="#f7f3e8" /><path d="M1440 800H1630" stroke="#d5c7a6" strokeWidth={5} /><rect x={1510} y={740} width={50} height={9} rx={4} fill="#a08e70" /><path d="M1510 700V640H1560V700Z" fill="#bfe3ee" /><g transform={`translate(1535 650) rotate(${3 * wave(t, 2)})`}><path d="M0 0Q-10 -60 0 -110M0 -30Q34 -60 40 -96" stroke="#4d9a6a" strokeWidth={7} fill="none" /><circle cy={-118} r={25} fill="#f58a78" /><circle cx={42} cy={-102} r={19} fill="#ffcf5c" /></g>
      <ellipse cx={x0 + wd / 2} cy={936} rx={wd * 0.53} ry={20} fill="url(#sh)" />
      {ed.slice(0, n).map((e, i) => { const f = ed[i + 1], k = i % 2, yb = bt + (k ? 9 : -5); return <g key={i}><path d={`M${e.a} ${tp}L${f.a} ${tp}C${f.a} ${tp + 260} ${f.b} ${bt - 300} ${f.b} ${bt + (k ? -5 : 9)}L${e.b} ${yb}C${e.b} ${bt - 300} ${e.a} ${tp + 260} ${e.a} ${tp}Z`} fill={`url(#c${k})`} stroke={k ? '#6fc2aa' : '#5fb39b'} strokeWidth={0.8} /></g>; })}
      <path d={`M${ed[0].a} ${tp}L${ed[n].a} ${tp}C${ed[n].a} ${tp + 260} ${ed[n].b} ${bt - 300} ${ed[n].b} ${bt}L${ed[0].b} ${bt}Z`} fill="url(#tp)" /><path d={`M${ed[0].a} ${tp + 60}H${ed[n].a - 4}`} stroke="#fff" strokeWidth={5} opacity={0.4} strokeDasharray="8 8" />
      <rect x={120} y={120} width={1680} height={26} rx={12} fill="url(#mt)" />{[200, 960, 1720].map((x) => <rect key={x} x={x - 9} y={-10} width={18} height={134} fill="url(#mt)" />)}{ed.filter((_, i) => i % 2 === 0).map((e, i) => <g key={i}><path d={`M${e.a} 142V${tp + 8}`} stroke="#8fa39b" strokeWidth={6} /><circle cx={e.a} cy={148} r={9} fill="#fff" stroke="#8fa39b" strokeWidth={4} /></g>)}
    </Sv>
  );
};
