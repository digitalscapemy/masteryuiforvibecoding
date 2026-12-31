import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tegak atas: jalur pastri menganyam sendiri di atas pai ceri, jalur masuk bergilir dari dua arah lalu ditarik semula. */
const CX = 700, CY = 540, R = 390, N = 7, GAP = 108, BW = 66;
const ss = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * x * (x * (6 * x - 15) + 10); };
const CH = (() => { const r = mulberry32(478), o: {x: number; y: number; a: number; s: number}[] = []; let i = 0; while (o.length < 90 && i++ < 4000) { const a = r() * TAU, q = Math.sqrt(r()) * 356, x = Math.cos(a) * q, y = Math.sin(a) * q; if (o.some((k) => Math.hypot(k.x - x, k.y - y) < 56)) continue; o.push({x, y, a: r() * 360, s: 0.9 + r() * 0.25}); } return o; })();
const FL = (() => { const r = mulberry32(9); return Array.from({length: 130}, () => [r() * W, r() * H, 1.5 + r() * 5, r()] as const); })();
const Strip: React.FC<{len: number; from: number}> = ({len, from}) => <g><rect x={-len / 2} y={-BW / 2} width={len} height={BW} rx={9} fill="#d9a05a" /><rect x={-len / 2} y={-BW / 2} width={len} height={BW - 7} rx={9} fill="url(#dg)" /><path d={`M${-len / 2} ${-BW / 2 + 9}H${len / 2}M${-len / 2} ${BW / 2 - 15}H${len / 2}`} stroke="#c98a44" strokeWidth={3} strokeDasharray="9 9" opacity={0.7} />{Array.from({length: Math.floor(len / 74)}, (_, i) => <ellipse key={i} cx={-len / 2 + 40 + i * 74 + ((i * 31 + from * 17) % 20)} cy={-6 + ((i * 23) % 16)} rx={12} ry={5} fill="#fff6dc" opacity={0.5} />)}</g>;

export const F478PieLattice: React.FC = () => {
  const t = (useT() + 0.52) % 1;
  const inn = (k: number) => { const a = ss((t - 0.02 - k * 0.03) / 0.09), b = ss((t - 0.7 - (13 - k) * 0.014) / 0.09); return a - b; };
  const P = (i: number) => (i - (N - 1) / 2) * GAP, len = (i: number) => 2 * Math.sqrt(Math.max(0, (R - 14) ** 2 - P(i) ** 2));
  const h = Array.from({length: N}, (_, i) => ({i, off: (1 - inn(i * 2)) * (i % 2 ? 1 : -1) * 1700})), v = Array.from({length: N}, (_, i) => ({i, off: (1 - inn(i * 2 + 1)) * (i % 2 ? 1 : -1) * 1300}));
  const Hs: React.FC<{o: (typeof h)[number]}> = ({o}) => <g transform={`translate(${o.off} ${P(o.i)})`}><Strip len={len(o.i)} from={o.i} /></g>, Vs: React.FC<{o: (typeof v)[number]}> = ({o}) => <g transform={`translate(${P(o.i)} ${o.off}) rotate(90)`}><Strip len={len(o.i)} from={o.i + 3} /></g>;
  return (
    <AbsoluteFill style={{background: '#5f86a8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffeec4" /><stop offset="0.6" stopColor="#f7d596" /><stop offset="1" stopColor="#e8b76c" /></linearGradient>
          <radialGradient id="fi"><stop offset="0" stopColor="#c4183a" /><stop offset="1" stopColor="#7a0a22" /></radialGradient><radialGradient id="ch" cx="0.36" cy="0.32" r="0.8"><stop offset="0" stopColor="#ff6a78" /><stop offset="0.5" stopColor="#d41f3c" /><stop offset="1" stopColor="#7a0a22" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fb3cc" /><stop offset="1" stopColor="#4a6f92" /></linearGradient><radialGradient id="sh"><stop offset="0.8" stopColor="#12283c" stopOpacity="0.6" /><stop offset="1" stopColor="#12283c" stopOpacity="0" /></radialGradient>
          <clipPath id="ov">{Array.from({length: N * N}, (_, k) => { const i = k % N, j = Math.floor(k / N); return (i + j) % 2 ? <rect key={k} x={P(i) - GAP / 2} y={P(j) - GAP / 2} width={GAP} height={GAP} /> : null; })}</clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />{Array.from({length: 7}, (_, i) => <g key={i}><path d={`M0 ${i * 170 + 60}H1920`} stroke="#33587a" strokeWidth={5} opacity={0.5} /><path d={`M0 ${i * 170 + 66}H1920`} stroke="#c4dcea" strokeWidth={2} opacity={0.4} />{[0, 1, 2].map((k) => <path key={k} d={`M0 ${i * 170 + 100 + k * 36}C600 ${i * 170 + 92 + k * 36} 1200 ${i * 170 + 112 + k * 36} 1920 ${i * 170 + 98 + k * 36}`} stroke="#33587a" strokeWidth={2} fill="none" opacity={0.2} />)}</g>)}
        {FL.map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.25 + o * 0.45} />)}
        <circle cx={CX + 26} cy={CY + 34} r={540} fill="url(#sh)" />
        <g transform={`translate(${CX} ${CY})`}>
          <circle r={486} fill="#c94f3f" /><circle r={474} fill="#e8705a" /><circle r={440} fill="#b8432f" />
          {Array.from({length: 40}, (_, i) => <g key={i} transform={`rotate(${i * 9}) translate(0 ${-428})`}><ellipse cy={6} rx={38} ry={36} fill="#c98a44" /></g>)}
          <circle r={R + 6} fill="url(#fi)" />{CH.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y + 1.6 * wave(t, 3, i * 0.17)}) scale(${c.s})`}><circle cx={5} cy={7} r={31} fill="#4a0414" opacity={0.6} /><circle r={31} fill="url(#ch)" /><path d="M-17 -8A20 20 0 0 1 -4 -19" stroke="#ffd3d6" strokeWidth={6} strokeLinecap="round" fill="none" /></g>)}
          {/* jalur: menegak di bawah, mendatar, kemudian menegak dipapar semula pada silang berselang */}
          <g transform="translate(7 12)" opacity={0.32}>{v.map((o) => <rect key={o.i} x={P(o.i) - BW / 2} y={o.off - len(o.i) / 2} width={BW} height={len(o.i)} rx={9} />)}</g>{v.map((o) => <Vs key={o.i} o={o} />)}
          <g transform="translate(5 9)" opacity={0.28}>{h.map((o) => <rect key={o.i} x={o.off - len(o.i) / 2} y={P(o.i) - BW / 2} width={len(o.i)} height={BW} rx={9} />)}</g>{h.map((o) => <Hs key={o.i} o={o} />)}
          <g clipPath="url(#ov)">{v.map((o) => <g key={o.i}><rect x={P(o.i) + BW / 2 - 6} y={o.off - len(o.i) / 2} width={12} height={len(o.i)} fill="#5a2a0c" opacity={0.25} /><Vs o={o} /></g>)}</g>
          {/* tepi berkerut */}
          {Array.from({length: 40}, (_, i) => <g key={i} transform={`rotate(${i * 9}) translate(0 ${-422})`}><ellipse cy={0} rx={35} ry={37} fill="#e8b76c" /><ellipse cx={-4} cy={-5} rx={27} ry={28} fill="#f7d596" /><ellipse cx={-7} cy={-11} rx={14} ry={12} fill="#fff0cc" opacity={0.8} /></g>)}
        </g>
        {/* penggelek + ceri di kanan */}
        <g transform="translate(1560 850) rotate(-24)"><rect x={-250} y={-46} width={500} height={104} rx={40} fill="#12283c" opacity={0.3} transform="translate(12 20)" /><rect x={-340} y={-19} width={680} height={38} rx={19} fill="#a8622c" /><rect x={-250} y={-50} width={500} height={100} rx={36} fill="#d9985a" /><rect x={-230} y={-38} width={460} height={20} rx={10} fill="#f7cf98" opacity={0.75} />{[-14, 10, 28].map((y) => <path key={y} d={`M-220 ${y}C-60 ${y - 6} 80 ${y + 8} 220 ${y}`} stroke="#a8622c" strokeWidth={3} fill="none" opacity={0.5} />)}</g>
        {[[1700, 190, 10], [1800, 260, -20], [1640, 280, 30]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 4 * wave(t, 1, i * 0.3)})`}><path d="M0 -20C6 -70 30 -100 62 -112" stroke="#4f7a3a" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={9} cy={13} r={40} fill="#12283c" opacity={0.3} /><circle r={40} fill="url(#ch)" /><path d="M-22 -10A25 25 0 0 1 -6 -25" stroke="#ffd3d6" strokeWidth={7} strokeLinecap="round" fill="none" /></g>)}<path d="M1762 78C1800 40 1860 50 1880 80C1850 110 1790 112 1762 78Z" fill="#5f9a4a" /><path d="M1766 79L1868 80" stroke="#bfe0a0" strokeWidth={4} />
      </svg>
    </AbsoluteFill>
  );
};
