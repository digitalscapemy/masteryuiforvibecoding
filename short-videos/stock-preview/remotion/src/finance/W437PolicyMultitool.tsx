import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kolaj majalah: pisau serbaguna membuka alatnya satu demi satu (kotak peralatan dasar). */
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)), k = 1 - c; return 1 - k * k * k * (1 - 2.2 * c); };
const torn = (seed: number, w: number, h: number, j = 9) => { const r = mulberry32(seed), p: string[] = [], n = (l: number) => Math.round(l / 26); for (let i = 0; i <= n(w); i++) p.push(`${(-w / 2 + (i / n(w)) * w).toFixed(0)} ${(-h / 2 + (r() - 0.5) * j).toFixed(0)}`); for (let i = 1; i <= n(h); i++) p.push(`${(w / 2 + (r() - 0.5) * j).toFixed(0)} ${(-h / 2 + (i / n(h)) * h).toFixed(0)}`); for (let i = 1; i <= n(w); i++) p.push(`${(w / 2 - (i / n(w)) * w).toFixed(0)} ${(h / 2 + (r() - 0.5) * j).toFixed(0)}`); for (let i = 1; i < n(h); i++) p.push(`${(-w / 2 + (r() - 0.5) * j).toFixed(0)} ${(h / 2 - (i / n(h)) * h).toFixed(0)}`); return 'M' + p.join('L') + 'Z'; };
const Cut: React.FC<{d: string; f: string; b?: number; children?: React.ReactNode}> = ({d, f, b = 14, children}) => <g strokeLinejoin="round"><path d={d} fill="#2a1a14" opacity={0.22} transform="translate(9 14)" stroke="#2a1a14" strokeWidth={b} /><path d={d} fill="#fffdf6" stroke="#fffdf6" strokeWidth={b} /><path d={d} fill={f} />{children}</g>;
const TOOLS: {x: number; a0: number; a1: number; at: number; el: React.ReactNode}[] = [
  {x: 330, a0: 180, a1: 52, at: 0.06, el: <Cut d="M-22 0C-30 -140 -26 -300 20 -390C42 -300 40 -120 26 0Z" f="url(#st)"><path d="M-12 -20C-18 -150 -14 -270 14 -350" stroke="#fff" strokeWidth={9} fill="none" opacity={0.8} /><path d="M26 -20C36 -140 38 -280 22 -370" stroke="#5f6b78" strokeWidth={5} fill="none" /></Cut>},
  {x: 250, a0: 180, a1: 12, at: 0.13, el: <Cut d="M-17 0L-13 -250L-28 -276V-330H-8V-296H12V-330H30V-276L15 -250L19 0Z" f="url(#st)"><path d="M0 -10V-240" stroke="#5f6b78" strokeWidth={8} /><path d="M-9 -10V-240" stroke="#fff" strokeWidth={5} /></Cut>},
  {x: -330, a0: -180, a1: -50, at: 0.2, el: <Cut d="M-16 0L-14 -250C-60 -262 -76 -330 -34 -366L-26 -318L4 -308L26 -332L18 -378C74 -362 72 -280 20 -252L18 0Z" f="url(#st)"><path d="M-6 -12V-250" stroke="#fff" strokeWidth={6} /></Cut>},
  {x: -250, a0: -180, a1: -14, at: 0.27, el: <Cut d="M-13 0V-110C-40 -120 -40 -146 -4 -152C30 -158 36 -182 0 -190C-34 -196 -36 -224 0 -230C32 -236 34 -260 6 -268L2 -330L16 -334L26 -262C52 -240 44 -216 20 -208C48 -190 46 -158 18 -148C34 -140 28 -120 15 -110V0Z" f="url(#st)" />},
  {x: 0, a0: 180, a1: 0, at: 0.34, el: <Cut d="M-14 0V-190A74 74 0 1 1 14 -190V0Z" f="#d9b25a"><circle cy={-262} r={56} fill="#cfeaf0" /><circle cy={-262} r={56} fill="none" stroke="#8b6a22" strokeWidth={9} /><path d="M-34 -276A40 40 0 0 1 -6 -300" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M-26 -246L-8 -262L6 -250L28 -278" stroke="#c0392b" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" /></Cut>},
];
export const W437PolicyMultitool: React.FC = () => {
  const t = useT(), bg = [torn(1, 620, 880, 16), torn(2, 560, 500, 16), torn(3, 760, 300, 16), torn(4, 380, 380, 14)], j = Math.floor(t * 60) % 60;
  const jx = (k: number) => wave(t, 3, k * 0.2) * 0.8; void j;
  const body = 'M-400 -76H400C470 -76 500 -40 500 0S470 76 400 76H-400C-470 76 -500 40 -500 0S-470 -76 -400 -76Z';
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8e99a6" /><stop offset="0.45" stopColor="#e6ecf1" /><stop offset="1" stopColor="#8692a0" /></linearGradient><pattern id="ht" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={7} cy={7} r={4} fill="#1f3a63" /></pattern><pattern id="hr" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={9} cy={9} r={5} fill="#b8322a" /></pattern><pattern id="gr" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M46 0H0V46" fill="none" stroke="#7fa3b8" strokeWidth={2.4} opacity={0.7} /></pattern><pattern id="ln" width="40" height="26" patternUnits="userSpaceOnUse"><path d="M0 13H40" stroke="#5c5148" strokeWidth={8} opacity={0.35} strokeDasharray="30 10" /></pattern></defs>
      <rect width={W} height={H} fill="#efe3c9" />{Array.from({length: 60}, (_, i) => <path key={i} d={`M${(i * 337) % 1920} ${(i * 211) % 1080}l${14 - (i % 7) * 4} ${(i % 5) * 4 - 8}`} stroke="#b7a177" strokeWidth={2} opacity={0.5} />)}
      <g transform={`translate(1560 470) rotate(${7 + wave(t, 1) * 0.7})`}><Cut d={bg[0]} f="#dfeaea"><path d={bg[0]} fill="url(#gr)" /></Cut></g>
      <g transform={`translate(1010 250) rotate(${-6 + wave(t, 1, 0.3) * 0.8})`}><Cut d={bg[1]} f="#f4b942"><path d={bg[1]} fill="url(#hr)" opacity={0.35} /></Cut></g>
      <g transform={`translate(1100 900) rotate(${3 + wave(t, 1, 0.6) * 0.6})`}><Cut d={bg[2]} f="#fbf6ea"><path d={bg[2]} fill="url(#ln)" /></Cut></g>
      <g transform={`translate(1240 470) rotate(${-10 + t * 0})`}><Cut d={'M0 -250A250 250 0 1 1 -0.1 -250Z'} f="#2f5f9a"><path d="M0 -250A250 250 0 1 1 -0.1 -250Z" fill="url(#ht)" opacity={0.75} /></Cut></g>
      <g transform={`translate(330 880) rotate(${-8 + wave(t, 1, 0.8)})`}><Cut d={bg[3]} f="#2f8f86"><path d="M-120 110V20H-66V110ZM-34 110V-30H20V110ZM52 110V-100H106V110Z" fill="#fff6de" /></Cut></g>
      {/* pisau */}
      <g transform={`translate(1200 690) rotate(${-7 + wave(t, 1, 0.1) * 1.2})`}>
        {TOOLS.map((o, i) => { const u = ez((t - o.at) / 0.12) - ez((t - 0.76 - i * 0.03) / 0.1), a = o.a0 + (o.a1 - o.a0) * u; return <g key={i} transform={`translate(${o.x + jx(i)} ${-30}) rotate(${a})`}>{o.el}</g>; })}
        <Cut d={body} f="#c0332b" b={18}><path d="M-400 -76H400C470 -76 500 -40 500 0S470 76 400 76H-400C-470 76 -500 40 -500 0S-470 -76 -400 -76Z" fill="url(#hr)" opacity={0.0} /><path d="M-400 30H470C455 62 430 76 400 76H-400C-440 76 -466 60 -480 36Z" fill="#8f1f1b" opacity={0.6} /><path d="M-430 -44C-380 -60 200 -60 400 -54" stroke="#ff9a8a" strokeWidth={12} strokeLinecap="round" fill="none" />{[-420, -160, 160, 420].map((x) => <g key={x}><circle cx={x} r={17} fill="#e6ecf1" stroke="#7a8592" strokeWidth={5} /><path d={`M${x - 8} -8L${x + 8} 8`} stroke="#7a8592" strokeWidth={5} /></g>)}
          <g transform="translate(0 0)"><path d="M-56 34V6H-26V34ZM-14 34V-12H16V34ZM28 34V-34H58V34Z" fill="#fff6de" /></g></Cut>
      </g>
      {[[640, 180, 18], [1780, 880, -30], [560, 640, 60]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.33) * 5})`}><Cut d="M0 -54L14 -16L54 -14L22 10L34 50L0 26L-34 50L-22 10L-54 -14L-14 -16Z" f={['#c0332b', '#f4b942', '#2f5f9a'][i]} b={12} /></g>)}
      <g transform={`translate(1000 60) rotate(-4)`}><rect x={-90} y={-22} width={180} height={44} fill="#f7efc8" opacity={0.8} /></g><g transform={`translate(1660 60) rotate(9)`}><rect x={-80} y={-22} width={160} height={44} fill="#f7efc8" opacity={0.8} /></g>
    </svg></AbsoluteFill>
  );
};
