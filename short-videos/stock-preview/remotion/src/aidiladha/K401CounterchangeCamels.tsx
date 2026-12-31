import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';
export {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';
export {Cv, Grain, Px} from '../ramadan/M201CompassConstruct';

/** Alat kecil yang dikongsi oleh scene K401–K500 (tiada bentuk subjek di sini kecuali unta K401). */
export type G2 = CanvasRenderingContext2D;
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const mod = (x: number, m = 1) => ((x % m) + m) % m;
export const sm = (x: number) => { const k = clamp(x); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d (fasa loop). */
export const upDown = (t: number, a: number, b: number, c: number, d: number) => sm((t - a) / (b - a)) * (1 - sm((t - c) / (d - c)));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (v: number[]) => '#' + v.map((x) => Math.round(clamp(x, 0, 255)).toString(16).padStart(2, '0')).join('');
export const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), u = clamp(k); return hex(p.map((x, i) => x + (q[i] - x) * u)); };
/** k<0 gelap, k>0 terang. */
export const lit = (c: string, k: number) => (k < 0 ? mix(c, '#000000', -k) : mix(c, '#ffffff', k));
export const times = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
export const pol = (r: number, a: number, cx = 0, cy = 0): [number, number] => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
export const f1 = (x: number) => Math.round(x * 100) / 100;
export const poly = (p: number[][], close = true) => 'M' + p.map((q) => `${f1(q[0])} ${f1(q[1])}`).join('L') + (close ? 'Z' : '');
type Stops = [number, string, number?][];
export const Lg: React.FC<{id: string; s: Stops; x1?: number; y1?: number; x2?: number; y2?: number; u?: boolean}> = ({id, s, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}) => (
  <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
export const Rg: React.FC<{id: string; s: Stops; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => (
  <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</radialGradient>
);
export const Svg: React.FC<{bg?: string; children: React.ReactNode}> = ({bg = '#000', children}) => (
  <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>{children}</svg></AbsoluteFill>
);
export const Vig: React.FC<{c?: string; o?: number; cx?: number; cy?: number}> = ({c = '#000000', o = 0.4, cx = 0.5, cy = 0.5}) => (
  <g><defs><Rg id="vigx" cx={cx} cy={cy} r={0.78} s={[[0.55, c, 0], [1, c, o]]} /></defs><rect width={W} height={H} fill="url(#vigx)" /></g>
);

/** Unta satu warna, tapak di y=0, menghadap kanan. ph = fasa langkah, st = panjang langkah. */
export const Camel: React.FC<{c: string; ph: number; st?: number; load?: string; load2?: string}> = ({c, ph, st = 160, load, load2}) => {
  const leg = (hx: number, p: number, k: number) => {
    const q = mod(ph + p), s = st * 0.3, x = q < 0.6 ? lerp(s, -s, q / 0.6) : lerp(-s, s, sm((q - 0.6) / 0.4)), y = q < 0.6 ? 0 : -26 * Math.sin(((q - 0.6) / 0.4) * Math.PI);
    const kx = hx + x * 0.42 + (q >= 0.6 ? 14 : 4) * k, ky = -74 + y * 0.5;
    return <path key={hx + p} d={`M${hx} -150L${f1(kx)} ${f1(ky)}L${f1(hx + x)} ${f1(y - 6)}l12 2`} fill="none" stroke={c} strokeWidth={15} strokeLinejoin="round" strokeLinecap="round" />;
  };
  const n = 3 * Math.sin(TAU * 2 * ph);
  return (
    <g>
      {leg(-66, 0.5, -1)}{leg(74, 0.75, 1)}
      {leg(-86, 0, -1)}{leg(90, 0.25, 1)}
      <g transform={`translate(0 ${f1(-Math.abs(n) * 0.8)})`}>
        <path d={`M-98 -178Q-122 -150 ${-116 + n} -108`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d={`M-104 -150C-120 -190 -92 -206 -62 -209C-40 -214 -32 -264 0 -268C34 -264 42 -216 68 -203C92 -196 102 -182 118 -181C138 -180 ${148 + n} -212 ${152 + n} -244C${154 + n} -272 ${160 + n} -288 ${180 + n} -291L${216 + n} -280C${229 + n} -274 ${228 + n} -259 ${215 + n} -257L${190 + n} -254C${181 + n} -250 180 -236 177 -220C172 -168 150 -136 112 -131C82 -118 -58 -116 -84 -128C-96 -134 -102 -142 -104 -150Z`} fill={c} />
        <path d={`M${168 + n} -286l-4 -17l13 12z`} fill={c} />
        {load && <g><path d="M-52 -214C-46 -258 -30 -274 0 -277C32 -274 46 -250 58 -210L46 -160L-44 -160Z" fill={load} /><path d="M-48 -188H52M-46 -172H48" stroke={load2} strokeWidth={6} /><path d={times(9, (i) => `M${-40 + i * 10} -160v14`).join('')} stroke={load2} strokeWidth={4} /></g>}
      </g>
    </g>
  );
};

const PW = 480, C = ['#0f4a5a', '#f3e4c4', '#e2a22e'];
export const K401CounterchangeCamels: React.FC = () => {
  const t = useT();
  // tiga baris; petak berselang tukar warna latar dan unta
  const rows = [{y: 470, h: 290, s: 0.86, d: 1, k: 6}, {y: 760, h: 290, s: 0.86, d: -1, k: 6}, {y: 1050, h: 290, s: 0.86, d: 1, k: 6}];
  const r = mulberry32(4), specks = times(260, () => [r() * W, r() * H, 0.8 + r() * 1.6]);
  return (
    <Svg bg={C[1]}>
      <defs>
        <Lg id="top" s={[[0, '#f8edd4'], [1, '#efdcb4']]} />
        {[0, 1].map((e) => <clipPath key={e} id={`cl${e}`}>{times(5, (i) => <rect key={i} x={(i * 2 + e) * PW - PW} y={0} width={PW} height={H} />)}</clipPath>)}
        <Lg id="sh" x2={1} y2={0} s={[[0, '#000000', 0.16], [0.06, '#000000', 0], [1, '#000000', 0]]} />
      </defs>
      <rect width={W} height={180} fill="url(#top)" />
      <g transform="translate(960 92)">{times(9, (i) => <path key={i} transform={`translate(${(i - 4) * 120} 0) rotate(${45 + 90 * sm(mod(t * 2 - i / 9) * 3)})`} d="M-15 -15h30v30h-30z" fill={i % 2 ? C[2] : C[0]} />)}</g>
      {rows.map((q, j) => {
        const off = q.d * t * PW * 2;
        const herd = (c: string) => times(8, (i) => { const x = mod(i * PW + off + 200 * j, 8 * PW) - PW * 1.4; return <g key={i} transform={`translate(${f1(x)} ${q.y}) scale(${q.d * q.s} ${q.s})`}><Camel c={c} ph={t * q.k + (i % 2) * 0.4} st={186} /></g>; });
        const cols = j === 1 ? [C[2], C[0]] : [C[0], C[1]];
        return (
          <g key={j}>
            {[0, 1].map((e) => {
              const a = cols[(e + j) % 2], b = cols[(e + j + 1) % 2];
              return (
                <g key={e} clipPath={`url(#cl${e})`}>
                  <rect y={q.y - q.h} width={W} height={q.h} fill={a} />
                  <circle cx={q.d > 0 ? 1560 - j * 220 : 420} cy={q.y - 214} r={34} fill={b} opacity={0.9} />
                  <path d={`M-40 ${q.y}V${q.y - 24}` + times(9, (i) => `q120 ${-22 - (i % 3) * 8} 240 0`).join('') + `V${q.y}Z`} fill={b} />
                  <g transform="translate(0 -14)">{herd(b)}</g>
                </g>
              );
            })}
            {times(4, (i) => <rect key={i} x={i * PW} y={q.y - q.h} width={PW} height={q.h} fill="url(#sh)" />)}
          </g>
        );
      })}
      {specks.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={p[2]} fill={i % 2 ? '#ffffff' : '#0a2a33'} opacity={0.13} />)}
      <rect y={1050} width={W} height={30} fill={C[2]} />
      <Vig c="#0a2a33" o={0.22} />
    </Svg>
  );
};
