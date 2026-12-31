import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Corak Memphis: grid gajet rata menatal pepenjuru, tanda amaran merah timbul bergilir pada peranti. */
const K = '#1b1b1f', C = {p: '#ffb8c9', m: '#a8e6cf', y: '#ffe27a', b: '#a9c9ff', l: '#d5c2ff', o: '#ffbf91', w: '#fffdf8'};
const o = {stroke: K, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const CW = 320, CH = 270, NX = 6, NY = 4;
const Icon: React.FC<{k: number; t: number; q: number}> = ({k, t, q}) => {
  switch (k) {
    case 0: return <g><rect x={-42} y={-76} width={84} height={152} rx={16} fill={C.b} {...o} /><rect x={-30} y={-58} width={60} height={104} rx={4} fill={C.w} {...o} strokeWidth={5} /><path d="M-16 -36H10M-16 -18H16M-16 0H4" {...o} /><circle cy={61} r={5} fill={K} /></g>;
    case 1: return <g><path d="M-72 -56H72V32H-72Z" fill={C.m} {...o} /><path d="M-58 -42H58V18H-58Z" fill={C.w} {...o} strokeWidth={5} /><path d="M-94 32H94L78 54H-78Z" fill={C.y} {...o} /><path d="M-36 -8L-14 -26L6 -4L36 -28" fill="none" {...o} /></g>;
    case 2: return <g><path d="M-24 -44L-18 -80H18L24 -44ZM-24 44L-18 80H18L24 44Z" fill={C.p} {...o} /><rect x={-48} y={-48} width={96} height={96} rx={28} fill={C.w} {...o} /><g transform={`rotate(${t * 360})`}><path d="M0 0V-26" {...o} /></g><path d="M0 0H18" {...o} /></g>;
    case 3: return <g><path d="M-70 -34H-34L-22 -54H22L34 -34H70V48H-70Z" fill={C.l} {...o} /><circle cy={6} r={30} fill={C.w} {...o} /><circle cy={6} r={14} fill={K} /><circle cx={52} cy={-16} r={6} fill={C.o} {...o} strokeWidth={4} /></g>;
    case 4: return <g><path d="M-56 -6H56Q66 -6 66 6V42H-66V6Q-66 -6 -56 -6Z" fill={C.o} {...o} /><path d="M-44 -6V-62M44 -6V-62" {...o} /><circle cx={-36} cy={20} r={6} fill={K} /><circle cx={-12} cy={20} r={6} fill={K} /><path d="M14 20H46" {...o} />{[0, 1].map((i) => <path key={i} d={`M${-14 - i * 14} ${-34 - i * 16}A${20 + i * 20} ${20 + i * 20} 0 0 1 ${14 + i * 14} ${-34 - i * 16}`} fill="none" {...o} opacity={0.35 + 0.65 * Math.max(0, wave(t, 4, q - i * 0.25))} />)}</g>;
    case 5: return <g><path d="M-54 -42C-78 -42 -92 40 -72 52C-54 60 -42 26 -28 24H28C42 26 54 60 72 52C92 40 78 -42 54 -42Z" fill={C.y} {...o} /><path d="M-44 -20V8M-58 -6H-30" {...o} /><circle cx={38} cy={-16} r={6} fill={K} /><circle cx={54} cy={0} r={6} fill={K} /></g>;
    case 6: return <g><path d="M-58 14C-62 -86 62 -86 58 14" fill="none" {...o} strokeWidth={20} /><path d="M-58 14C-62 -86 62 -86 58 14" fill="none" stroke={C.b} strokeWidth={8} /><rect x={-76} y={2} width={34} height={60} rx={15} fill={C.p} {...o} /><rect x={42} y={2} width={34} height={60} rx={15} fill={C.p} {...o} /></g>;
    default: return <g transform="rotate(-38)"><path d="M-30 -30H44V30H-30Q-52 30 -52 10V-10Q-52 -30 -30 -30Z" fill={C.m} {...o} /><path d="M44 -20H84V20H44Z" fill={C.w} {...o} /><path d="M58 -7H68M58 7H68" {...o} strokeWidth={6} /><circle cx={-26} r={8} fill={K} /></g>;
  }
};
const BITS = (() => { const r = mulberry32(77); return Array.from({length: NX * NY}, (_, i) => ({k: Math.floor(r() * 6), a: r() * 360, c: [C.p, C.m, C.y, C.b, C.l, C.o][i % 6], q: r()})); })();
const Bit: React.FC<{k: number; c: string; w: number}> = ({k, c, w}) => k === 0 ? <path d="M-44 0Q-33 -26 -22 0T0 0T22 0T44 0" fill="none" {...o} strokeWidth={8} /> : k === 1 ? <path d="M0 -26L25 18H-25Z" fill={c} {...o} strokeWidth={6} /> : k === 2 ? <g>{[0, 1, 2].map((i) => [0, 1, 2].map((j) => <circle key={`${i}${j}`} cx={-18 + i * 18} cy={-18 + j * 18} r={5} fill={K} />))}</g> : k === 3 ? <circle r={20 + 2 * w} fill="none" stroke={K} strokeWidth={9} /> : k === 4 ? <path d="M-24 0H24M0 -24V24" stroke={c} strokeWidth={17} strokeLinecap="round" /> : <path d="M-34 16A34 34 0 0 1 34 16Z" fill={c} {...o} strokeWidth={6} />;

export const Y350GadgetPattern: React.FC = () => {
  const t = useT(), dx = t * CW * NX, dy = t * CH * NY, TW = CW * NX, TH = CH * NY;
  return (
    <AbsoluteFill style={{background: '#fff3e2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#fff6e9" />
        {Array.from({length: NX * NY}, (_, n) => {
          const i = n % NX, j = Math.floor(n / NX), bx = i * CW + (j % 2) * (CW / 2), by = j * CH, k = (i * 3 + j * 5) % 8, q = ((i * 5 + j * 7) % 12) / 12, hot = Math.min(1, pulse(t, q, 0.055) * 1.35), b = BITS[n];
          const X = (v: number, m: number) => ((v % m) + m) % m, x0 = X(bx + dx, TW), y0 = X(by - dy, TH);
          return [[0, 0], [-TW, 0], [0, -TH], [-TW, -TH], [0, TH], [-TW, TH]].map(([ox, oy], z) => { const x = x0 + ox + 60, y = y0 + oy + 60; if (x < -190 || x > W + 190 || y < -170 || y > H + 170) return null; return <g key={`${n}-${z}`}>
            <g transform={`translate(${x} ${y}) rotate(${(i % 2 ? 9 : -9) + 7 * wave(t, 2, q)}) scale(${1 + 0.1 * hot})`}><circle r={104} fill={[C.p, C.m, C.y, C.b, C.l, C.o][(n * 5 + 2) % 6]} opacity={0.5} />{hot > 0.05 && <circle r={104 + 20 * hot} fill="none" stroke="#ff3b3b" strokeWidth={9 * hot} />}<Icon k={k} t={t} q={q} /><g transform={`translate(62 -66) scale(${hot})`}><path d="M0 -42L42 32H-42Z" fill="#ff3b3b" {...o} /><path d="M0 -12V9M0 19v1" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g></g>
            <g transform={`translate(${x + CW / 2} ${y + 20}) rotate(${b.a + 40 * wave(t, 1, b.q)})`}><Bit k={b.k} c={b.c} w={wave(t, 3, b.q)} /></g></g>; });
        })}
      </svg>
    </AbsoluteFill>
  );
};
