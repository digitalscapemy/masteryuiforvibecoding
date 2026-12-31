import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran sepia: dandang, jarum tekanan naik, injap keselamatan melompat dan wap memancut keluar. */
const INK = '#3a2415', PAP = '#f3e4c5';
const S = (x: number) => 1 / (1 + Math.exp(-x));
const vh = (x0: number, x1: number, y0: number, y1: number, n: number, f: (u: number) => number) => Array.from({length: n}, (_, i) => { const u = (i + 0.5) / n, w = f(u) * ((x1 - x0) / n) * 0.95; return w > 0.4 ? <rect key={i} x={x0 + (x1 - x0) * u - w / 2} y={y0} width={w} height={y1 - y0} fill={INK} /> : null; });
const hh = (x0: number, x1: number, y0: number, y1: number, n: number, f: (u: number) => number) => Array.from({length: n}, (_, i) => { const u = (i + 0.5) / n, w = f(u) * ((y1 - y0) / n) * 0.95; return w > 0.4 ? <rect key={i} x={x0} y={y0 + (y1 - y0) * u - w / 2} width={x1 - x0} height={w} fill={INK} /> : null; });
const cyl = (u: number) => 0.12 + 0.86 * Math.abs(u - 0.3) ** 1.3 * 1.5;
const PUFF = (() => { const r = mulberry32(8); return Array.from({length: 26}, (_, i) => ({p: i / 26, a: (r() - 0.5) * 0.5, s: 46 + r() * 50, k: r()})); })();
export const W425SafetyValveSteam: React.FC = () => {
  const t = useT(), pr = t < 0.42 ? (t / 0.42) ** 0.8 : Math.max(0, 1 - ((t - 0.42) / 0.5) ** 0.7 * 1.06), op = S((t - 0.42) * 120) * (1 - S((t - 0.86) * 50)), buzz = op * wave(t, 60) * 3, sh = Math.max(0, pr - 0.75) * 4 * (1 - op);
  const lift = 62 * op + buzz, ang = -130 + 250 * pr + wave(t, 21) * 2.5 * pr;
  const wig = sh * wave(t, 45) * 2.5;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="p" cx="0.45" cy="0.45" r="0.8"><stop offset="0" stopColor="#f9eed4" /><stop offset="1" stopColor="#dcc397" /></radialGradient><clipPath id="dome"><path d="M250 1080V760C250 640 420 590 640 590C860 590 1030 640 1030 760V1080Z" /></clipPath><clipPath id="g"><circle cx={960} cy={420} r={150} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#p)" />
      {/* dinding bata */}
      <g stroke={INK} strokeWidth={2} opacity={0.2} fill="none">{Array.from({length: 18}, (_, r) => <path key={r} d={`M0 ${r * 60}H1920` + Array.from({length: 17}, (_, c) => `M${c * 120 + (r % 2) * 60} ${r * 60}v60`).join('')} />)}</g><g opacity={0.12}>{hh(0, W, 0, H, 150, () => 0.3)}</g>
      <circle cx={640} cy={330} r={330} fill={PAP} opacity={0.75} />
      <g transform="translate(-20 205) scale(0.82)">{/* wap */}
      {PUFF.map((f, i) => { const u = (t * 5 + f.p) % 1, a = -Math.PI / 2 + f.a * (0.6 + u), d = 40 + u * 640, s = f.s * (0.35 + u * 1.7) * op, x = 640 + Math.cos(a) * d + u * u * 180, y = 230 + Math.sin(a) * d * 0.62; return s > 4 ? <g key={i} transform={`translate(${x} ${y}) scale(${s / 60})`} opacity={Math.min(1, 3 * (1 - u))}><path d="M-58 16C-78 -8 -50 -40 -28 -32C-20 -62 26 -62 32 -34C62 -40 78 -4 56 14C48 38 -40 40 -58 16Z" fill="#fffaf0" stroke={INK} strokeWidth={3.4} /><path d="M-40 14q-10 -18 10 -26M-10 20q-8 -22 14 -28M22 18q12 -8 8 -24M-46 2q-4 -10 4 -16M40 8q8 -8 4 -18" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" /></g> : null; })}
      {/* dandang */}
      <g clipPath="url(#dome)"><rect x={250} y={580} width={780} height={500} fill="#c67b45" />{vh(250, 1030, 580, 1080, 86, (u) => cyl(u) * 0.85)}<g opacity={0.5}>{hh(250, 1030, 600, 700, 16, (u) => 0.5 * (1 - u))}</g></g>
      <path d="M250 1080V760C250 640 420 590 640 590C860 590 1030 640 1030 760V1080" fill="none" stroke={INK} strokeWidth={9} />{[770, 1010].map((y, k) => <g key={k}><path d={`M240 ${y}Q640 ${y + 70} 1040 ${y}V${y + 44}Q640 ${y + 114} 240 ${y + 44}Z`} fill="#dd9a5e" stroke={INK} strokeWidth={6} />{Array.from({length: 17}, (_, i) => { const u = i / 16, x = 264 + u * 752, yy = y + 22 + 35 * 4 * u * (1 - u) * 1; return <g key={i}><circle cx={x} cy={yy} r={12} fill={PAP} stroke={INK} strokeWidth={4} /><path d={`M${x + 2} ${yy + 8}a8 8 0 0 0 7 -9`} stroke={INK} strokeWidth={4} fill="none" /></g>; })}</g>)}
      {/* tolok */}
      <path d="M860 640V520H960V470" stroke={INK} strokeWidth={44} fill="none" /><path d="M860 650V520H960V470" stroke="#dd9a5e" strokeWidth={30} fill="none" /><path d="M850 650V514H948V470" stroke={PAP} strokeWidth={5} fill="none" />
      <g transform={`translate(${wig} ${wig * 0.5})`}><circle cx={960} cy={330} r={172} fill="#dd9a5e" stroke={INK} strokeWidth={9} /><g>{Array.from({length: 90}, (_, i) => { const a = i * 4 / 57.3, w = 1 + 4 * Math.abs(Math.sin(a / 2 - 0.4)); return <path key={i} d={`M${960 + Math.cos(a) * 146} ${330 + Math.sin(a) * 146}L${960 + Math.cos(a) * 168} ${330 + Math.sin(a) * 168}`} stroke={INK} strokeWidth={w} />; })}</g><circle cx={960} cy={330} r={142} fill="#fffaf0" stroke={INK} strokeWidth={6} />
        <path d={`M${960 + 118 * Math.cos(0.18)} ${330 + 118 * Math.sin(-0.55)}A130 130 0 0 1 ${960 + 118 * Math.cos(0.75)} ${330 + 118 * Math.sin(0.75)}`} stroke="#b8351f" strokeWidth={22} fill="none" />{Array.from({length: 26}, (_, i) => { const a = (-130 + i * 10 - 90) / 57.3, b = i % 5 === 0; return <path key={i} d={`M${960 + Math.cos(a) * (b ? 92 : 106)} ${330 + Math.sin(a) * (b ? 92 : 106)}L${960 + Math.cos(a) * 126} ${330 + Math.sin(a) * 126}`} stroke={INK} strokeWidth={b ? 7 : 3} />; })}
        <g transform={`translate(960 330) rotate(${ang})`}><path d="M-6 30L-3 -108L0 -118L3 -108L6 30Z" fill={INK} /><circle cy={34} r={11} fill={INK} /></g><circle cx={960} cy={330} r={15} fill="#dd9a5e" stroke={INK} strokeWidth={5} /></g>
      {/* injap keselamatan */}
      <g><path d="M560 600V470H720V600Z" fill="#dd9a5e" stroke={INK} strokeWidth={8} />{vh(564, 716, 474, 600, 22, cyl)}<path d="M530 470H750V430H530Z" fill="#efb981" stroke={INK} strokeWidth={8} />{[552, 596, 684, 728].map((x) => <circle key={x} cx={x} cy={450} r={9} fill={PAP} stroke={INK} strokeWidth={4} />)}
        <path d="M596 430V330H684V430" fill="#dd9a5e" stroke={INK} strokeWidth={8} />{vh(600, 680, 334, 426, 12, cyl)}
        <g transform={`translate(${op * wave(t, 40) * 2} ${-lift})`}><path d="M572 332C572 270 604 246 640 246C676 246 708 270 708 332Z" fill="#b8351f" stroke={INK} strokeWidth={8} /><path d="M600 318C600 286 616 268 634 264" stroke="#ffb596" strokeWidth={9} fill="none" strokeLinecap="round" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${650 + i * 6} ${258 + i * 5}V328`} stroke={INK} strokeWidth={1.5 + i * 0.35} />)}<rect x={630} y={206} width={20} height={42} fill="#dd9a5e" stroke={INK} strokeWidth={6} /><circle cx={640} cy={196} r={17} fill="#efb981" stroke={INK} strokeWidth={6} /></g>
        {op > 0.3 && [-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${640 + s * 80} ${300 + i * 12}q${s * (50 + i * 10)} ${-16 + i * 16} ${s * (100 + 24 * wave(t, 20, i * 0.3))} ${-30 + i * 34}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" opacity={op} />))}</g>
      {/* paip kanan */}
      <path d="M1030 860H1240V1080" stroke={INK} strokeWidth={90} fill="none" /><path d="M1030 860H1240V1090" stroke="#c67b45" strokeWidth={74} fill="none" />{hh(1034, 1204, 824, 896, 12, cyl)}{vh(1204, 1276, 896, 1080, 12, cyl)}<rect x={1070} y={806} width={36} height={108} fill="#efb981" stroke={INK} strokeWidth={7} /><rect x={1186} y={940} width={108} height={36} fill="#efb981" stroke={INK} strokeWidth={7} />
      </g><rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke={INK} strokeWidth={5} opacity={0.7} /><rect x={48} y={48} width={W - 96} height={H - 96} fill="none" stroke={INK} strokeWidth={2} opacity={0.7} /><path d="M0 0" strokeWidth={TAU} />
    </svg></AbsoluteFill>
  );
};
