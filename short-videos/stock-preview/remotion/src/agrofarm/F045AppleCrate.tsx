import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cel-shaded top-down: epal merah dan hijau hanyut mengelilingi tab kayu; pancutan air, buih, kaustik; tengah tab lapang. */
const CX = 960, CY = 560, INK = '#3a1220';
const AP = (() => { const r = mulberry32(45), o: {rx: number; a: number; s: number; sp: number; c: number; p: number; ph: number; ring: number}[] = []; [[14, 1], [12, 1]].forEach(([n], ring) => { const h: typeof o = []; for (let i = 0; i < n / 2; i++) h.push({ring, a: i / n, rx: ring ? 352 + r() * 22 : 478 + r() * 14, s: ring ? 0.86 + r() * 0.1 : 0.96 + r() * 0.12, sp: r() > 0.5 ? 1 : -1, c: r() > 0.3 ? 0 : r() > 0.4 ? 1 : 2, p: r(), ph: r()}); for (const q of h) o.push(q); for (const q of h) o.push({...q, a: q.a + 0.5}); }); return o; })();
const BUB = (() => { const r = mulberry32(46); return Array.from({length: 45}, () => ({a: r() * TAU, d: Math.sqrt(r()) * 545, s: 5 + r() * 19, p: r(), k: 1 + Math.floor(r() * 3)})).flatMap((b) => [b, {...b, a: b.a + Math.PI}]); })();
const COL = [['#e2263a', '#a3122e', '#ff6a5e', '#ffd9a0'], ['#8cc63a', '#5a9a2c', '#c3ea6a', '#f4ffb8'], ['#f2a93a', '#d2571f', '#ffd36a', '#fff0b8']];
const CAUS = (() => { const r = mulberry32(47); return Array.from({length: 22}, () => ({a: r() * TAU, d: 60 + r() * 460, w: 60 + r() * 90, p: r(), k: 1 + Math.floor(r() * 2)})).flatMap((b) => [b, {...b, a: b.a + Math.PI}]); })();
const blob = (R: number, n: number, amp: number, t: number, p: number) => 'M' + Array.from({length: 72}, (_, i) => { const a = (i / 72) * TAU, r = R + amp * Math.sin(n * a + TAU * (2 * t + p)) + amp * 0.6 * Math.sin((n + 3) * a - TAU * (3 * t - p)); return `${(CX + r * Math.cos(a)).toFixed(1)} ${(CY + r * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';

const Apple: React.FC<{c: number; rot: number; hl: number}> = ({c, rot, hl}) => { const k = COL[c], B = 'M0 -58C34 -74 74 -50 74 0C74 48 40 76 4 68C-2 66 -6 66 -10 68C-46 74 -76 44 -74 -2C-72 -50 -34 -74 0 -58Z'; return (
  <g><g transform={`rotate(${rot})`}><path d={B} fill={k[0]} stroke={INK} strokeWidth={7} strokeLinejoin="round" />{[20, 70, 130, 200, 250, 320].map((a, i) => <path key={a} d={`M0 ${-26 - (i % 2) * 5}V-50`} stroke={k[3]} strokeWidth={4} strokeLinecap="round" opacity={0.65} transform={`rotate(${a})`} />)}{Array.from({length: 12}, (_, i) => <circle key={i} cx={52 * Math.cos(i * 2.4) * (0.7 + (i % 3) * 0.12)} cy={52 * Math.sin(i * 2.4) * (0.7 + (i % 3) * 0.12)} r={2.800} fill={k[3]} opacity={0.8} />)}</g>
    <path d="M58 -34C76 8 52 66 4 66C-22 68 -48 58 -60 36C-20 56 44 36 58 -34Z" fill={k[1]} opacity={0.85} />
    <g transform={`rotate(${rot})`}><path d="M-20 -8C-14 -22 14 -22 20 -8C14 8 -14 8 -20 -8Z" fill={k[1]} stroke={INK} strokeWidth={4} /><path d="M0 -8C4 -26 14 -36 26 -42" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M0 -8C4 -26 14 -36 25 -41" stroke="#8a5a2c" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M10 -26C24 -58 66 -54 78 -32C60 -14 28 -10 10 -26Z" fill="#5fae3c" stroke={INK} strokeWidth={5.500} strokeLinejoin="round" /><path d="M16 -27L62 -34" stroke={INK} strokeWidth={3} /></g>
    <path d="M-52 -18C-48 -38 -34 -50 -18 -52" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.9 * hl} /><circle cx={-54} cy={2} r={6} fill="#fff" opacity={0.9 * hl} /></g>); };

export const F045AppleCrate: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f4c988'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="f45c"><circle cx={CX} cy={CY} r={568} /></clipPath></defs>
        {/* lantai papan cel */}
        {Array.from({length: 7}, (_, i) => <g key={i}><rect y={i * 160 - 20} width={W} height={160} fill={i % 2 ? '#e3a35f' : '#d99650'} /><path d={`M0 ${i * 160 - 20}H${W}`} stroke={INK} strokeWidth={6} opacity={0.75} />{[0, 1, 2].map((q) => <path key={q} d={`M${((i * 370 + q * 660) % 1900)} ${i * 160 + 40 + q * 26}q90 -12 200 0`} stroke="#b5703a" strokeWidth={5} fill="none" strokeLinecap="round" />)}<path d={`M${(i * 530 + 240) % 1900} ${i * 160 - 20}v160`} stroke={INK} strokeWidth={6} opacity={0.75} /></g>)}
        {/* tab */}
        <circle cx={CX + 40} cy={CY + 46} r={672} fill="#7a3a24" opacity={0.5} />
        <circle cx={CX} cy={CY} r={662} fill="#b06a34" stroke={INK} strokeWidth={9} />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${CX + 584 * Math.cos((i / 40) * TAU)} ${CY + 584 * Math.sin((i / 40) * TAU)}L${CX + 658 * Math.cos((i / 40) * TAU)} ${CY + 658 * Math.sin((i / 40) * TAU)}`} stroke={INK} strokeWidth={6} />)}
        {Array.from({length: 40}, (_, i) => { const a = ((i + 0.5) / 40) * TAU, l = Math.cos(a + 2.3); return <path key={i} d={`M${CX + 604 * Math.cos(a)} ${CY + 604 * Math.sin(a)}L${CX + 644 * Math.cos(a)} ${CY + 644 * Math.sin(a)}`} stroke={l > 0 ? '#e9b06c' : '#7f4422'} strokeWidth={34} opacity={0.6} />; })}
        <circle cx={CX} cy={CY} r={662} fill="none" stroke="#5f6470" strokeWidth={15} /><path d={`M${CX - 610} ${CY - 256}A662 662 0 0 1 ${CX - 200} ${CY - 630}`} stroke="#dfe6ee" strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={CX} cy={CY} r={580} fill="#1f6f9a" stroke={INK} strokeWidth={9} />
        <g clipPath="url(#f45c)">
          <circle cx={CX} cy={CY} r={572} fill="#2f9cc0" /><path d={blob(520, 7, 12, t, 0)} fill="#49b6d2" /><path d={blob(400, 6, 14, t, 0.3)} fill="#66cbdf" /><path d={blob(240, 5, 15, t, 0.6)} fill="#8bdeea" />
          {CAUS.map((c, i) => { const a = c.a + Math.PI * t, x = CX + c.d * Math.cos(a), y = CY + c.d * Math.sin(a), s = 0.7 + 0.3 * wave(t, c.k * 2, c.p); return <path key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90}) scale(${s} 1)`} d={`M${-c.w / 2} 0Q${-c.w / 4} -14 0 0T${c.w / 2} 0`} stroke="#e4fbff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />; })}
          {AP.map((p, i) => { const a = TAU * (p.a + 0.5 * t), x = CX + p.rx * Math.cos(a) + 7 * wave(t, 3, p.p), y = CY + p.rx * Math.sin(a) + 7 * wave(t, 3, p.p + 0.25), b = 1 + 0.035 * wave(t, 4, p.p); return <g key={i} transform={`translate(${x} ${y}) scale(${p.s * b})`}>
            <path d="M0 -84C50 -96 100 -60 96 6C92 66 50 96 0 92C-54 96 -98 60 -96 0C-94 -62 -48 -98 0 -84Z" fill="#17608a" opacity={0.5} transform="translate(16 20)" /><circle r={86 + 5 * wave(t, 4, p.p + 0.2)} fill="none" stroke="#e4fbff" strokeWidth={5} strokeDasharray="70 26 34 18" transform={`rotate(${360 * t * p.sp})`} opacity={0.9} /><Apple c={p.c} rot={360 * p.ph + 360 * p.sp * t} hl={1} /></g>; })}
          {BUB.map((b, i) => { const u = (b.k * t + b.p) % 1, a = b.a + Math.PI * t, x = CX + b.d * Math.cos(a), y = CY + b.d * Math.sin(a), s = b.s * Math.min(1, u * 5) * (u > 0.93 ? 1.3 : 1); return <g key={i} opacity={u > 0.93 ? (1 - u) / 0.07 : 1}><circle cx={x} cy={y} r={s} fill="#f3fdff" fillOpacity={0.5} stroke="#fff" strokeWidth={3.500} /><circle cx={x - s * 0.35} cy={y - s * 0.35} r={s * 0.24} fill="#fff" /></g>; })}
          {/* percikan pancutan */}
          {[0, 1, 2, 3].map((i) => { const u = (6 * t + i / 4) % 1; return <circle key={i} cx={CX + 330} cy={CY - 360} r={36 + 150 * u} fill="none" stroke="#fff" strokeWidth={11 * (1 - u)} opacity={1 - u} />; })}
          <path d={'M' + Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, r = (i % 2 ? 84 : 52) + 12 * wave(t, 12, i * 0.37); return `${CX + 330 + r * Math.cos(a)} ${CY - 360 + r * Math.sin(a)}`; }).join('L') + 'Z'} fill="#f6feff" stroke="#9fe0ee" strokeWidth={6} strokeLinejoin="round" />
        </g>
        {/* paip air */}
        <g><path d={`M1960 -80L${CX + 470} ${CY - 452}`} stroke={INK} strokeWidth={92} strokeLinecap="round" transform="translate(16 20)" opacity={0.3} /><path d={`M1960 -80L${CX + 460} ${CY - 446}`} stroke={INK} strokeWidth={92} strokeLinecap="round" /><path d={`M1960 -80L${CX + 460} ${CY - 446}`} stroke="#7d93a8" strokeWidth={76} strokeLinecap="round" /><path d={`M1954 -104L${CX + 452} ${CY - 470}`} stroke="#dfeaf2" strokeWidth={15} strokeLinecap="round" />
          <path d={`M${CX + 434} ${CY - 452}L${CX + 346} ${CY - 376}`} stroke="#9fe0ee" strokeWidth={58} strokeLinecap="round" /><path d={`M${CX + 434} ${CY - 452}L${CX + 346} ${CY - 376}`} stroke="#f6feff" strokeWidth={42} strokeLinecap="round" /><path d={`M${CX + 440} ${CY - 446}L${CX + 340} ${CY - 370}`} stroke="#66cbdf" strokeWidth={9} strokeDasharray="22 20" strokeDashoffset={-42 * 26 * t} strokeLinecap="round" /></g>
        {/* daun + epal di lantai */}
        <g transform="translate(150 900) scale(1.500)"><path d="M-70 26C-30 80 60 84 88 30Z" fill="#7a3a24" opacity={0.5} /><Apple c={0} rot={20 + 3 * wave(t, 1)} hl={1} /></g><g transform="translate(150 190) scale(1.250)"><Apple c={1} rot={-50} hl={1} /></g>
        {[[330, 1010, 20], [80, 520, 80], [1800, 960, -30], [1700, 1030, 60]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + 6 * wave(t, 1, i / 4)})`}><path d="M-60 0C-34 -40 34 -40 62 0C34 36 -34 36 -60 0Z" fill={i % 2 ? '#7cc24a' : '#4f9a3a'} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-78 2L44 0M-20 0l18 -18M-20 0l18 18M10 0l16 -14M10 0l16 14" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
