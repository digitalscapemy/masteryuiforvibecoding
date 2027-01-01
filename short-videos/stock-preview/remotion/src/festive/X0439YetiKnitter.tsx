import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;
/** Topi merah berbulu putih; asas di (0,0), lebar ~100. */
const Hat: React.FC<{x: number; y: number; s?: number; r?: number; w?: number; c?: string}> = ({x, y, s = 1, r = 0, w = 0, c = '#d3222f'}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
    <path d={`M-50 -6C-46 -60 -12 -98 26 -96C58 -92 ${78 + w} -66 ${82 + w} -32C64 -52 50 -56 40 -52C48 -36 50 -20 50 -6Z`} fill={c} />
    <path d={`M40 -52C22 -62 4 -58 -8 -44C10 -52 26 -44 34 -6L50 -6C50 -20 48 -36 40 -52Z`} fill="#000" opacity={0.18} />
    <circle cx={82 + w} cy={-26} r={15} fill="#fff" /><circle cx={85 + w} cy={-22} r={11} fill="#dfe6f2" />
    <rect x={-60} y={-18} width={120} height={28} rx={14} fill="#fff" /><rect x={-52} y={-2} width={106} height={10} rx={5} fill="#d9e1ee" />
  </g>
);

export const X0439YetiKnitter: React.FC = () => {
  const t = useT(), n = wave(t, 8), b = wave(t, 2) * 5, bl = pulse(t, 0.27, 0.014) + pulse(t, 0.71, 0.014), pan = mod(t * 2) * 240;
  const fur = (x: number, y: number, rx: number, ry: number, m: number, s: number, c: string[], l: number) => <g>{[1, 0.74, 0.48, 0.22].map((k, j) => rng(s + j, Math.round(m * (0.3 + k * 0.7)), (r, i) => { const a = (i / Math.round(m * (0.3 + k * 0.7))) * TAU + r() * 0.12, px = x + Math.cos(a) * rx * k, py = y + Math.sin(a) * ry * k, d = Math.PI / 2 + (Math.cos(a) * -0.75) * (Math.sin(a) < 0.3 ? 1 : 0.7), h = l * (0.8 + r() * 0.5), w = 15 + r() * 9, q = wave(t, 2, a * 0.1 + k) * 4; return <path key={j + '-' + i} d={`M${f1(px - w)} ${f1(py)}Q${f1(px + Math.cos(d) * h * 0.5 - w * 0.7)} ${f1(py + Math.sin(d) * h * 0.6)} ${f1(px + Math.cos(d) * h + q)} ${f1(py + Math.sin(d) * h)}Q${f1(px + Math.cos(d) * h * 0.5 + w * 0.7)} ${f1(py + Math.sin(d) * h * 0.5)} ${f1(px + w)} ${f1(py)}Z`} fill={c[(i + j) % c.length]} />; }))}</g>;
  const B = ['#a9dcf0', '#8fcbe6', '#c3e9f7', '#79b9da'], path = [[1500, 640], [1540, 770], [1490, 860], [1340, 900], [1160, 905], [980, 890], [820, 925], [640, 905], [460, 935], [260, 910], [60, 940], [-160, 920]];
  const need = (x: number, a: number, k: number) => <g key={k} transform={`translate(${x} ${f1(606 + (k ? -n : n) * 11)}) rotate(${f1(a + (k ? n : -n) * 9)})`}><path d="M0 110L0 -150" stroke="#c98d4f" strokeWidth={15} strokeLinecap="round" /><circle cy={-156} r={17} fill="#e2394e" /></g>;
  return (
    <Svg>
      <defs><Rg id="bg" a={[0.3, 0.35, 0.9]} s={[[0, '#dff4fb'], [0.5, '#8cc4e2'], [1, '#34668f']]} /></defs><Full f="url(#bg)" />
      <path d="M0 0H1920V1080H1760C1800 800 1760 420 1560 240C1300 60 620 40 320 190C140 300 90 520 130 760L0 820Z" fill="#4d87b0" /><path d="M0 0H1920V90C1500 -10 500 0 180 130C60 240 30 400 40 640L0 660Z" fill="#35658f" />{ar(13, (i) => { const x = 250 + i * 118, y = 205 - Math.sin((i / 12) * Math.PI) * 118, h = 90 + (i * 47) % 110; return <path key={i} d={`M${x - 24} ${y - 20}L${x} ${y + h}L${x + 24} ${y - 20}Z`} fill={i % 2 ? '#c8ecf8' : '#9fd3ea'} opacity={0.9} />; })}
      <Snow t={t} n={70} seed={7} r={[3, 8]} />
      <path d="M0 860C300 800 800 850 1200 830C1500 810 1750 840 1920 820V1080H0Z" fill="#eefaff" /><path d="M0 860C300 800 800 850 1200 830" stroke="#b8dcec" strokeWidth={7} strokeDasharray="18 14" fill="none" /><Shade x={1420} y={950} w={430} h={54} />
      <g>{fur(1310, 920, 110, 54, 15, 31, B, 46)}{fur(1560, 920, 110, 54, 15, 41, B, 46)}{[1310, 1560].map((x) => <g key={x}>{[-58, -18, 22, 60].map((u) => <ellipse key={u} cx={x + u} cy={958} rx={21} ry={17} fill="#5f8fb0" />)}</g>)}</g>
      <g transform={`translate(0 ${f1(b)})`}>{fur(1430, 660, 250, 250, 46, 3, B, 84)}
        {fur(1430, 380, 168, 142, 32, 17, B, 60)}<path d="M1310 372C1310 300 1380 290 1430 316C1480 290 1550 300 1550 372C1550 450 1500 470 1430 470C1360 470 1310 450 1310 372Z" fill="#f2dcc8" /><path d="M1310 372C1310 300 1380 290 1430 316C1480 290 1550 300 1550 372C1550 450 1500 470 1430 470C1360 470 1310 450 1310 372Z" stroke="#caa68c" strokeWidth={4} strokeDasharray="11 9" fill="none" />
        {[1384, 1476].map((x) => <g key={x}><circle cx={x} cy={366} r={25} fill="#fff" /><circle cx={x - 4} cy={373} r={f1(14)} fill="#2b2740" /><circle cx={x - 9} cy={367} r={4.5} fill="#fff" />{bl > 0.4 && <circle cx={x} cy={366} r={27} fill="#f2dcc8" />}<path d={`M${x - 24} ${328}q24 -14 48 0`} stroke="#5f8fb0" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}<path d="M1408 402C1408 388 1452 388 1452 402C1452 418 1408 418 1408 402Z" fill="#7a86b8" /><path d="M1390 430Q1430 458 1470 430" stroke="#7a4a4a" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M1402 436l7 17l9 -12ZM1444 441l9 12l7 -17Z" fill="#fff" />
        <path d="M1262 290C1230 250 1236 210 1262 196C1290 210 1306 240 1306 274ZM1598 290C1630 250 1624 210 1598 196C1570 210 1554 240 1554 274Z" fill="#e9d7b0" stroke="#bfa777" strokeWidth={4} strokeDasharray="9 8" /><Hat x={1434} y={262} s={1.9} r={3} w={wave(t, 2) * 4} />
      </g>
      <path d={sm(path)} stroke="#9f1f36" strokeWidth={128} fill="none" strokeLinejoin="round" opacity={0.35} transform="translate(5 14)" /><path d={sm(path)} stroke="#e2394e" strokeWidth={118} fill="none" strokeLinejoin="round" /><path d={sm(path)} stroke="#fff3df" strokeWidth={118} fill="none" strokeDasharray="60 180" strokeDashoffset={f1(-pan)} /><path d={sm(path)} stroke="#2f7f6a" strokeWidth={118} fill="none" strokeDasharray="34 206" strokeDashoffset={f1(-pan - 130)} />{ar(8, (i) => <path key={i} d={sm(path)} stroke="#5c1022" strokeWidth={4} fill="none" strokeDasharray="9 7" opacity={0.3} strokeDashoffset={f1(-pan + i * 5)} transform={`translate(${(i - 3.5) * 1} ${(i - 3.5) * 14})`} />)}
      {need(1420, 32, 0)}{need(1560, -32, 1)}
      {[[1330, 690, n], [1620, 690, -n]].map(([x, y, q], i) => <g key={i} transform={`translate(${(i ? -1 : 1) * 38} ${f1(-46 + q * 12)})`}>{fur(x, y, 62, 48, 13, 51 + i * 9, B, 44)}{[-34, 0, 34].map((u) => <ellipse key={u} cx={x + u} cy={y + 6} rx={18} ry={22} fill="#f2dcc8" stroke="#caa68c" strokeWidth={3} />)}</g>)}
      <g transform={`translate(1780 940) rotate(${f1(t * 360)})`}><circle r={82} fill="#e2394e" />{ar(7, (i) => <path key={i} d={`M${-78 + i * 8} ${-30 + i * 6}Q0 ${-90 + i * 26} ${78 - i * 7} ${-26 + i * 8}`} stroke="#9f1f36" strokeWidth={5} fill="none" />)}{ar(5, (i) => <path key={i} d={`M${-50 + i * 24} -62Q${-10 + i * 14} 0 ${-40 + i * 22} 66`} stroke="#ff7c86" strokeWidth={5} fill="none" />)}</g><path d={`M1716 900C1660 820 1690 760 1610 ${f1(690 + n * 8)}`} stroke="#e2394e" strokeWidth={8} fill="none" />
    </Svg>
  );
};
