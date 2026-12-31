import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kepingan kaca warna atas meja cahaya bergerak masuk dan mengunci jadi bunga dalam bingkai segi lapan; jalur timah menyala. */
const CX = 1300, CY = 540;
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const P = (r: number, a: number) => [Math.sin(a) * r, -Math.cos(a) * r];
const s = (p: number[]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
type G = {d: string; c: string; a: number; r: number; ord: number; sx: number; sy: number; rot: number};
const PC: G[] = (() => {
  const r = mulberry32(14), o: G[] = [], add = (d: string, c: string, a: number, rad: number, ord: number) => o.push({d, c, a, r: rad, ord, sx: (r() - 0.5) * 150, sy: (r() - 0.5) * 150, rot: (r() - 0.5) * 150});
  const N = 8, st = TAU / N, h = st / 2;
  for (let i = 0; i < N; i++) { const a = i * st;
    add(`M${s(P(66, a - h))}A66 66 0 0 1 ${s(P(66, a + h))}L0 0Z`, i % 2 ? '#ffc93c' : '#ff9a2e', a, 36, 0);
    add(`M${s(P(66, a - h))}C${s(P(120, a - h * 1.25))} ${s(P(190, a - h * 0.95))} ${s(P(236, a))}C${s(P(190, a + h * 0.95))} ${s(P(120, a + h * 1.25))} ${s(P(66, a + h))}A66 66 0 0 0 ${s(P(66, a - h))}Z`, i % 2 ? '#e3203f' : '#f2548c', a, 150, 0.2);
    const b = a + h; add(`M${s(P(66, b))}C${s(P(120, b - h + h * 1.25))} ${s(P(190, b - h + h * 0.95))} ${s(P(236, a))}L${s(P(330, b))}L${s(P(236, a + st))}C${s(P(190, a + st - h * 0.95))} ${s(P(120, a + st - h * 1.25))} ${s(P(66, b))}Z`, i % 2 ? '#1fa36b' : '#3cc98a', b, 240, 0.45);
    const q = (rad: number, an: number) => { const k = ((an - (a - h) + 10 * TAU) % st) - h; return P((rad * Math.cos(h)) / Math.cos(k), an); };
    add(`M${s(P(236, a))}L${s(P(330, a + h))}L${s(P(440, a + h))}L${s(P(440 * Math.cos(h), a))}Z`, '#2456d6', a + h * 0.55, 350, 0.68); add(`M${s(P(236, a))}L${s(P(330, a - h))}L${s(P(440, a - h))}L${s(P(440 * Math.cos(h), a))}Z`, '#4f8cff', a - h * 0.55, 350, 0.72); void q;
  }
  return o;
})();
const TX = (() => { const r = mulberry32(3); return Array.from({length: 16}, () => ({x: (r() - 0.5) * 700, y: (r() - 0.5) * 700, a: r() * 60 - 30, l: 60 + r() * 160})); })();

export const M187LightTableGlass: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.55) % 1, lead = sm((t - 0.52) / 0.1) * (1 - sm((t - 0.84) / 0.06));
  return (
    <AbsoluteFill style={{background: '#1a1d26'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="tb" cx="0.62" cy="0.5" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f3f7fb" /><stop offset="1" stopColor="#cddae8" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f4a2f" /><stop offset="1" stopColor="#3b2415" /></linearGradient>
          <linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8edf2" /><stop offset="1" stopColor="#7d8894" /></linearGradient>
          {[...new Set(PC.map((p) => p.c))].map((c, i) => <radialGradient key={c} id={`g${i}`} gradientUnits="userSpaceOnUse" cx={-60} cy={-90} r={560}><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.4" stopColor={c} stopOpacity="0" /></radialGradient>)}
        </defs>
        <rect width={W} height={H} fill="url(#wd)" /><rect x={34} y={34} width={W - 68} height={H - 68} rx={26} fill="#0d1016" /><rect x={48} y={48} width={W - 96} height={H - 96} rx={18} fill="url(#tb)" />
        <g stroke="#b7c7d8" strokeWidth={2} opacity={0.35}>{Array.from({length: 23}, (_, i) => <path key={i} d={`M${48 + i * 80} 48V${H - 48}`} />)}{Array.from({length: 12}, (_, i) => <path key={`h${i}`} d={`M48 ${60 + i * 80}H${W - 48}`} />)}</g>
        {/* lakaran panduan */}
        <g transform={`translate(${CX} ${CY}) scale(0.84)`}>
          <g stroke="#8aa0b6" strokeWidth={2.5} strokeDasharray="7 8" fill="none" opacity={0.75}>{PC.map((p, i) => <path key={i} d={p.d} />)}</g>
          {PC.map((p, i) => { const k = sm((t - 0.02 - p.ord * 0.36 - (i % 5) * 0.012) / 0.16) * (1 - sm((t - 0.86 - (1 - p.ord) * 0.04) / 0.1)), e = 1 - k, rad = p.r * 0.2 + 46, dx = Math.sin(p.a) * rad * e + p.sx * e * 0.8, dy = -Math.cos(p.a) * rad * e + p.sy * e * 0.8, cx = Math.sin(p.a) * p.r, cy = -Math.cos(p.a) * p.r, ci = [...new Set(PC.map((q) => q.c))].indexOf(p.c), tw = Math.max(0, wave(t0, 2, i * 0.137)); return (
            <g key={i} transform={`translate(${dx} ${dy}) rotate(${p.rot * e} ${cx} ${cy})`}>
              <path d={p.d} fill={p.c} opacity={0.2} transform={`translate(${10 + 16 * e} ${14 + 20 * e})`} /><path d={p.d} fill={p.c} opacity={0.9} /><path d={p.d} fill={`url(#g${ci})`} /><path d={p.d} fill="#fff" opacity={0.2 * tw} /><path d={p.d} fill="none" stroke="#fff" strokeWidth={3} strokeOpacity={0.55} /><path d={p.d} fill="none" stroke="#1c222c" strokeOpacity={0.35} strokeWidth={1.6} />
            </g>); })}
          {/* timah */}
          <g opacity={lead} fill="none" strokeLinejoin="round">{PC.map((p, i) => <path key={i} d={p.d} stroke="#20262f" strokeWidth={11} />)}{PC.map((p, i) => <path key={`l${i}`} d={p.d} stroke="#8793a1" strokeWidth={3} />)}<circle r={16} fill="#8793a1" stroke="#20262f" strokeWidth={4} /></g>
          {lead > 0.2 && TX.map((x, i) => <path key={i} transform={`translate(${x.x * 0.8} ${x.y * 0.8}) rotate(${x.a})`} d={`M0 0q${x.l / 2} -8 ${x.l} 0`} stroke="#fff" strokeWidth={4} opacity={0.28 * lead} fill="none" strokeLinecap="round" />)}
        </g>
        {/* pemotong kaca + tang */}
        <g transform="translate(250 880) rotate(-18)"><path d="M-150 14H180V34H-150Z" fill="#5a6c80" opacity={0.25} /><path d="M-160 0L-140 -9H-90V9H-140Z" fill="url(#pl)" stroke="#59636e" strokeWidth={2} /><circle cx={-160} cy={2} r={9} fill="#d9a53a" stroke="#7a5210" strokeWidth={2} /><rect x={-90} y={-17} width={260} height={34} rx={15} fill="#d8433b" /><path d="M-74 -8H150" stroke="#ff9b92" strokeWidth={6} strokeLinecap="round" /><circle cx={176} cy={0} r={18} fill="#d9a53a" /></g>
        {[[470, 950, '#ffc93c', 0], [560, 905, '#2456d6', 40], [610, 975, '#e3203f', 80]].map(([x, y, c, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(a as number) + wave(t0, 1, i / 3) * 5})`}><path d="M-34 18L-14 -30L36 -10L20 26Z" fill={c as string} opacity={0.25} transform="translate(8 11)" /><path d="M-34 18L-14 -30L36 -10L20 26Z" fill={c as string} opacity={0.88} stroke="#fff" strokeWidth={3} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
