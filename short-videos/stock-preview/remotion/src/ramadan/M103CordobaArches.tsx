import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Hutan gerbang Cordoba: kamera melintasi arked merah putih bertingkat tanpa henti (dua ruang setiap loop). */
const SP = 420, ROWS = 11, D = 1, N = 9; // jarak tiang, baris arked, jarak ruang, bilangan gerbang
const sector = (cx: number, cy: number, r0: number, r1: number, a: number, b: number) => {
  const p = (r: number, q: number) => `${(cx + Math.cos(q) * r).toFixed(1)} ${(cy - Math.sin(q) * r).toFixed(1)}`;
  return `M${p(r0, a)}L${p(r1, a)}A${r1} ${r1} 0 0 0 ${p(r1, b)}L${p(r0, b)}A${r0} ${r0} 0 0 1 ${p(r0, a)}Z`;
};
const arcs = (n: number, cy: number, r0: number, r1: number, from: number, k: number, odd: number) => {
  let d = '';
  for (let i = -n; i <= n; i++) for (let j = 0; j < k; j++) if (j % 2 === odd) {
    const a = from + ((Math.PI - 2 * from) * j) / k, b = from + ((Math.PI - 2 * from) * (j + 1)) / k;
    d += sector(i * SP, cy, r0, r1, a, b);
  }
  return d;
};
// koordinat: y=0 paras mata, lantai +230, siling -560. Laluan dibina ikut bilangan gerbang yang nampak sahaja.
const make = (n: number) => {
  const xs = Array.from({length: 2 * n + 2}, (_, i) => (i - n - 0.5) * SP), j = (f: (x: number) => string) => xs.map(f).join('');
  const low = [arcs(n, -120, 158, 214, -0.2, 13, 0), arcs(n, -120, 158, 214, -0.2, 13, 1)], up = [arcs(n, -318, 166, 226, 0.02, 13, 1), arcs(n, -318, 166, 226, 0.02, 13, 0)];
  const shaft = j((x) => `M${x - 17} -30L${x - 20} 205H${x + 20}L${x + 17} -30Z`), cap = j((x) => `M${x - 19} -28L${x - 40} -78H${x + 40}L${x + 19} -28ZM${x - 46} -96H${x + 46}V-76H${x - 46}ZM${x - 34} 230L${x - 26} 204H${x + 26}L${x + 34} 230Z`);
  const pier = j((x) => `M${x - 36} -96H${x + 36}V-330H${x - 36}Z`);
  const wall = 'M' + -(n + 0.5) * SP + ' -600H' + (n + 0.5) * SP + 'V-318' + Array.from({length: 2 * n + 1}, (_, i) => { const x = (n - i) * SP; return `H${x + 196}A196 196 0 0 0 ${x - 196} -318`; }).join('') + 'Z';
  return {n, xs, low, up, shaft, cap, pier, wall, hl: j((x) => `M${x - 12} -30L${x - 14} 205H${x - 5}L${x - 4} -30Z`)};
};
const SETS = Array.from({length: N + 1}, (_, n) => make(n));

const mx = (h: string, k: number) => { const v = parseInt(h.slice(1), 16), c = [v >> 16, (v >> 8) & 255, v & 255], d = [42, 15, 16]; return `rgb(${c.map((q, i) => Math.round(q + (d[i] - q) * k)).join(' ')})`; };

const Row: React.FC<{dark: number; s: number; back?: boolean}> = ({dark, s, back}) => {
  const p = SETS[Math.min(N, Math.max(1, Math.ceil(960 / (s * SP) + 0.1)))], e = (p.n + 0.5) * SP;
  return (
    <g>
      <path d={p.wall} fill={mx('#d8b48a', dark)} /><path d={`M${-e} -560H${e}`} stroke={mx('#7a4a2a', dark)} strokeWidth={26} />
      <path d={p.pier} fill={mx('#d3ab7e', dark)} /><path d={p.up[0]} fill={mx('#f3e3c4', dark)} /><path d={p.up[1]} fill={mx('#b2432c', dark)} /><path d={p.low[0]} fill={mx('#b83f28', dark)} /><path d={p.low[1]} fill={mx('#f7e8cb', dark)} />
      <path d={p.shaft} fill={back ? mx('#8d6f78', dark) : 'url(#shaft)'} />{!back && <path d={p.hl} fill="#fff" opacity={0.28} />}<path d={p.cap} fill={mx('#c9a77c', dark)} stroke={mx('#6b4a30', dark)} strokeWidth={2} />
    </g>
  );
};

export const M103CordobaArches: React.FC = () => {
  const t = useT(), f = (t * 2) % 1, VX = 960, VY = 610;
  const rows = Array.from({length: ROWS}, (_, i) => ROWS - i - f + 0.12).filter((z) => z > 0.16);
  const pj = (z: number) => 1.02 / (z * D);
  return (
    <AbsoluteFill style={{background: '#1a0c0c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d6f78" /><stop offset="0.5" stopColor="#a98892" /><stop offset="1" stopColor="#5d434c" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3c98c" /><stop offset="0.25" stopColor="#a8683f" /><stop offset="1" stopColor="#3b1c18" /></linearGradient>
          <linearGradient id="ce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#200d0a" /><stop offset="1" stopColor="#c98b54" /></linearGradient>
          <radialGradient id="end"><stop offset="0" stopColor="#fff4d2" /><stop offset="0.35" stopColor="#ffdc9a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb866" stopOpacity="0" /></radialGradient>
          <radialGradient id="lp"><stop offset="0" stopColor="#fff3c9" /><stop offset="0.2" stopColor="#ffd27a" stopOpacity="0.8" /><stop offset="1" stopColor="#ff9d3a" stopOpacity="0" /></radialGradient>
          <radialGradient id="vig" cx="0.5" cy="0.56" r="0.72"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0b0304" stopOpacity="0.75" /></radialGradient>
        </defs>
        <rect width={W} height={VY} fill="url(#ce)" /><rect y={VY} width={W} height={H - VY} fill="url(#fl)" />
        <ellipse cx={VX} cy={VY - 20} rx={420} ry={260} fill="url(#end)" />
        {/* jubin lantai */}
        <g stroke="#f7d9a8" strokeOpacity={0.2} strokeWidth={2}>
          {Array.from({length: 41}, (_, i) => <path key={i} d={`M${VX + (i - 20) * 10} ${VY + 20}L${VX + (i - 20) * 420} ${H + 300}`} />)}
          {Array.from({length: 34}, (_, i) => { const z = (i + 1 - ((t * 6) % 1)) / 3; return z > 0.2 ? <path key={i} d={`M0 ${VY + 230 * pj(z)}H${W}`} strokeOpacity={0.3 / (0.6 + z)} /> : null; })}
        </g>
        {rows.map((z, i) => {
          const s = pj(z), near = Math.min(1, Math.max(0, (z - 0.16) / 0.3)), fog = Math.max(0, Math.min(1, (z - 1.2) / (ROWS - 1.6)));
          return (
            <g key={i} opacity={near * Math.min(1, (ROWS + 0.12 - z) / 0.9) < 0.999 ? near * Math.min(1, (ROWS + 0.12 - z) / 0.9) : undefined}>
              <g transform={`translate(${VX} ${VY}) scale(${pj(z + 0.13)})`}><Row dark={0.62} s={pj(z + 0.13)} back /></g>
              <g transform={`translate(${VX} ${VY}) scale(${s})`}>
                {SETS[Math.min(N, Math.max(1, Math.ceil(960 / (s * SP))))].xs.map((x) => <ellipse key={x} cx={x + 40} cy={232} rx={92} ry={11} fill="#1a0a0a" opacity={0.42} />)}
                <Row dark={Math.max(0, 0.3 - fog)} s={s} />
                {[-2, -1, 0, 1, 2].map((q) => <g key={q} transform={`translate(${q * SP} -170)`}><path d="M0 -150V0" stroke="#3a2210" strokeWidth={3} /><circle r={78} fill="url(#lp)" opacity={0.75} /><path d="M-16 -8H16L11 18H-11Z" fill="#ffe7ac" stroke="#7a4d1c" strokeWidth={3} /></g>)}
              </g>
              <rect width={W} height={H} fill="#f1b979" opacity={0.07 + fog * 0.1} />
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#vig)" />
      </svg>
    </AbsoluteFill>
  );
};
