import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dari atas: dulang tembaga berputar, acuan kayu menekan bebola doh jadi maamoul bercorak. */
const TX = 1330, TY = 1190, RR = 700, N = 10, STEP = TAU / N, ST = -Math.PI / 2 - 0.32, PRESS = 5;
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const rnd = mulberry32(3);
const FLOUR = Array.from({length: 260}, () => { const a = rnd() * TAU, q = Math.sqrt(rnd()); return {x: 500 + Math.cos(a) * q * 620, y: 560 + Math.sin(a) * q * 520, r: 1 + rnd() * 5, o: 0.25 + rnd() * 0.5}; });
const PUFF = Array.from({length: 26}, (_, i) => ({a: (i / 26) * TAU + rnd() * 0.2, r: 0.7 + rnd() * 0.6, s: 9 + rnd() * 16}));
const ring = (n: number, r0: number, r1: number, w: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, c = Math.cos(a), s = Math.sin(a), m = (r0 + r1) / 2; return `M${(c * r0).toFixed(1)} ${(s * r0).toFixed(1)}Q${(c * m - s * w).toFixed(1)} ${(s * m + c * w).toFixed(1)} ${(c * r1).toFixed(1)} ${(s * r1).toFixed(1)}Q${(c * m + s * w).toFixed(1)} ${(s * m - c * w).toFixed(1)} ${(c * r0).toFixed(1)} ${(s * r0).toFixed(1)}`; }).join('');
const scal = (n: number, r: number, b: number) => 'M' + Array.from({length: n * 8}, (_, i) => { const a = (i / (n * 8)) * TAU, q = r + b * Math.abs(Math.sin((a * n) / 2)); return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('L') + 'Z';
const PAT = [ring(12, 28, 84, 13) + ring(8, 4, 26, 7), ring(8, 22, 86, 24) + ring(16, 60, 88, 6), ring(16, 40, 86, 9) + ring(6, 4, 38, 13), ring(10, 14, 58, 13) + ring(20, 62, 86, 7), ring(6, 8, 84, 26) + ring(12, 60, 86, 8)];
const Cookie: React.FC<{k: number; q: number}> = ({k, q}) => {
  const R = 62 + 36 * q;
  return (
    <g>
      <circle cx={9} cy={13} r={R + 8} fill="#5b2a10" opacity={0.28} />
      {q < 0.5 ? <><circle r={R} fill="url(#dough)" /><path d="M-34 -18Q-10 -40 22 -30M-20 30Q12 40 36 14" stroke="#caa06a" strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" /></> : (
        <g><path d={scal(16, 94, 9)} fill="#c98f4d" /><path d={scal(16, 90, 8)} fill="url(#ck)" /><path d={PAT[k]} fill="none" stroke="#fff2cf" strokeWidth={5} strokeLinejoin="round" transform="translate(-2 -2.5)" opacity={0.9} /><path d={PAT[k]} fill="#d6a05c" fillOpacity={0.55} stroke="#a86d2f" strokeWidth={3.4} strokeLinejoin="round" /><circle r={11} fill="#7d9b3f" /><circle r={6} cx={-2} cy={-2} fill="#a8c25c" /></g>
      )}
    </g>
  );
};

export const M459MaamoulMold: React.FC = () => {
  const t = useT(), u = t * PRESS, k0 = Math.floor(u), f = u - k0;
  const turn = k0 + sm((f - 0.56) / 0.4), down = sm(f / 0.2) * (1 - sm((f - 0.34) / 0.2)), sx = TX + Math.cos(ST) * RR, sy = TY + Math.sin(ST) * RR;
  const done = f > 0.24;
  const items = Array.from({length: N}, (_, i) => i);
  const lift = 1 - down, pq = (f - 0.24) / 0.4;
  return (
    <AbsoluteFill style={{background: '#efe4d4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="tb" cx=".25" cy=".2" r="1.05"><stop offset="0" stopColor="#8fb0a6" /><stop offset=".6" stopColor="#5e877f" /><stop offset="1" stopColor="#33564f" /></radialGradient>
          <radialGradient id="tr"><stop offset="0" stopColor="#f2b27c" /><stop offset=".8" stopColor="#c9743e" /><stop offset=".94" stopColor="#a9562a" /><stop offset="1" stopColor="#e39b63" /></radialGradient>
          <radialGradient id="dough" cx=".36" cy=".32" r=".8"><stop offset="0" stopColor="#fff4d8" /><stop offset=".6" stopColor="#f0d6a2" /><stop offset="1" stopColor="#cfa468" /></radialGradient>
          <radialGradient id="ck" cx=".36" cy=".32" r=".85"><stop offset="0" stopColor="#fbe4b2" /><stop offset=".7" stopColor="#ecc482" /><stop offset="1" stopColor="#d19a54" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stopColor="#c58447" /><stop offset=".5" stopColor="#a4632d" /><stop offset="1" stopColor="#6d3c17" /></linearGradient>
          <radialGradient id="fl"><stop offset="0" stopColor="#fff" stopOpacity=".8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />
        <g stroke="#dcebe4" strokeWidth={1.6} fill="none" opacity={0.12}>{Array.from({length: 15}, (_, i) => <path key={i} d={`M${-100 + i * 150} 0Q${-40 + i * 150 + (i % 3) * 30} 500 ${-120 + i * 150} 1080`} />)}</g>
        <ellipse cx={470} cy={600} rx={560} ry={430} fill="url(#fl)" opacity={0.34} />{FLOUR.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#fff" opacity={p.o * 0.7} />)}
        {/* pistachio, kurma dan daun */}
        {[[170, 950, 20], [260, 990, 80], [330, 930, 140], [120, 860, 200]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse cx={5} cy={7} rx={38} ry={22} fill="#1d3a34" opacity={0.35} /><ellipse rx={38} ry={22} fill="#e6cf9f" /><path d="M-30 -4Q0 -24 32 -3Q0 10 -30 -4Z" fill="#8fae48" /><path d="M-22 -4Q0 -14 22 -4" stroke="#c9dd86" strokeWidth={3} fill="none" /></g>)}
        {[[1770, 130, 30], [1690, 86, 95], [1820, 230, 160]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse cx={6} cy={9} rx={56} ry={25} fill="#1d3a34" opacity={0.35} /><ellipse rx={56} ry={25} fill="#5b2412" /><path d="M-40 -8Q0 -22 40 -8M-36 6Q0 -4 38 6" stroke="#a8542b" strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={-54} r={6} fill="#c99a5a" /></g>)}
        {/* dulang */}
        <circle cx={TX + 20} cy={TY + 26} r={890} fill="#1a332e" opacity={0.4} /><circle cx={TX} cy={TY} r={880} fill="url(#tr)" />
        {[866, 838, 560, 545].map((r, i) => <circle key={i} cx={TX} cy={TY} r={r} fill="none" stroke={i % 2 ? '#7e3c19' : '#ffd2a2'} strokeWidth={i % 2 ? 3 : 4} opacity={0.6} />)}
        <g transform={`translate(${TX} ${TY}) rotate(${(-turn * 360) / N})`}>
          <g fill="none" stroke="#8a4420" strokeWidth={3} opacity={0.5}>{Array.from({length: 40}, (_, i) => <path key={i} transform={`rotate(${i * 9})`} d="M0 -548Q24 -520 0 -470Q-24 -520 0 -548M0 -850l9 6l-9 6l-9 -6Z" />)}</g>
        </g>
        {items.map((i) => {
          const j = i - turn, w = ((j % N) + N) % N, a = ST + w * STEP, idx = (i % PRESS + PRESS) % PRESS;
          const rel = (((i - k0) % N) + N) % N;
          const fin = rel === 0 ? done : rel > 5;
          const hide = w > 4.4 && w < 5.6;
          return hide ? null : <g key={i} transform={`translate(${TX + Math.cos(a) * RR} ${TY + Math.sin(a) * RR}) rotate(${w * 36})`}><Cookie k={idx} q={fin ? 1 : 0} /></g>;
        })}
        {pq > 0 && pq < 1 && PUFF.map((p, i) => <circle key={i} cx={sx + Math.cos(p.a) * (110 + 90 * p.r * (1 - (1 - pq) ** 2))} cy={sy + Math.sin(p.a) * (110 + 90 * p.r * (1 - (1 - pq) ** 2))} r={p.s * (0.5 + pq)} fill="#fff" opacity={0.5 * (1 - pq)} />)}
        {/* acuan kayu */}
        <g transform={`translate(${sx + 14 - lift * 205} ${sy + 20 - lift * 62})`} opacity={0.36 - lift * 0.14} fill="#2a1206"><path transform={`rotate(${-128 - lift * 16}) scale(${1 + lift * 0.1})`} d="M-120 0A120 120 0 1 1 112 44L330 30Q356 0 330 -30L112 -44" /></g>
        <g transform={`translate(${sx - lift * 250} ${sy - lift * 130}) rotate(${-128 - lift * 16}) scale(${1 + lift * 0.1})`}>
          <path d="M112 -44A120 120 0 1 0 112 44C150 26 180 26 330 34Q372 30 372 0Q372 -30 330 -34C180 -26 150 -26 112 -44Z" fill="url(#wd)" />
          <g fill="none" stroke="#5a2f10" strokeWidth={2.5} opacity={0.5}><path d="M-104 -30Q0 -50 104 -30M-114 0Q20 -14 360 0M-104 34Q0 20 104 32M150 -16Q250 -20 350 -14M150 16Q250 12 350 16" /><circle r={86} /></g>
          <circle cx={344} r={9} fill="#3d1d09" /><path d="M-96 -58A112 112 0 0 1 40 -104" stroke="#f0bd84" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} /><path d={ring(8, 10, 74, 16)} fill="#7e4820" stroke="#4e270c" strokeWidth={3} /><circle r={10} fill="#e0a05e" />
        </g>
        <rect width={W} height={H} fill="#ffdca8" opacity={0.03 + 0.02 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
