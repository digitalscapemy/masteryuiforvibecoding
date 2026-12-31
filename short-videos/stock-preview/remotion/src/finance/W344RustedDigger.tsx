import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Low-poly: jengkaut berkarat tersadai di tapak kerja terbiar; pokok menjalar tumbuh pada lengannya, seekor burung hinggap, cahaya petang bergerak. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(344);
const lerp = (a: string, b: string, k: number) => { const f = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = f(a), B = f(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
/** pecah poligon segi empat kepada segi tiga bertona */
type Q = [number, number];
const facet = (q: [Q, Q, Q, Q], nx: number, ny: number, c0: string, c1: string, j = 0.22) => { const g = Array.from({length: ny + 1}, (_, y) => Array.from({length: nx + 1}, (_, x): Q => { const u = x / nx, v = y / ny, e = x && y && x < nx && y < ny ? 1 : 0; const X = (1 - u) * (1 - v) * q[0][0] + u * (1 - v) * q[1][0] + u * v * q[2][0] + (1 - u) * v * q[3][0], Y = (1 - u) * (1 - v) * q[0][1] + u * (1 - v) * q[1][1] + u * v * q[2][1] + (1 - u) * v * q[3][1], w = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) / nx; return [X + e * (r() - 0.5) * w * j * 2, Y + e * (r() - 0.5) * w * j * 2]; })); const out: {d: string; c: string; k: number}[] = []; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const a = g[y][x], b = g[y][x + 1], c = g[y + 1][x + 1], d = g[y + 1][x]; [[a, b, c], [a, c, d]].forEach((T, i) => { const k = Math.min(1, Math.max(0, (y + (i ? 0.7 : 0.3)) / ny * 0.6 + r() * 0.4)); out.push({d: 'M' + T.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z', c: lerp(c0, c1, k), k: r()}); }); } return out; };
const F: React.FC<{f: ReturnType<typeof facet>}> = ({f}) => <g strokeLinejoin="round">{f.map((p, i) => <path key={i} d={p.d} fill={p.c} stroke={p.c} strokeWidth={1.4} />)}</g>;
const SKY = facet([[-20, -20], [1940, -20], [1940, 720], [-20, 720]], 12, 5, '#f6b26b', '#fde6b8', 0.3), HL = facet([[-20, 610], [1940, 560], [1940, 800], [-20, 800]], 12, 2, '#a9a06a', '#7f8a58'), GRD = facet([[-20, 780], [1940, 770], [1940, 1100], [-20, 1100]], 12, 4, '#c98c56', '#7a4e34', 0.28);
const TRK = facet([[-250, -110], [250, -110], [290, 0], [-290, 0]], 8, 2, '#54433c', '#2a211f'), CAB = facet([[-60, -400], [130, -400], [170, -170], [-90, -170]], 3, 3, '#d9702c', '#9c4018'), ENG = facet([[130, -290], [330, -280], [320, -150], [130, -150]], 4, 2, '#c85f24', '#7a3115'), DECK = facet([[-150, -180], [330, -180], [310, -110], [-160, -110]], 6, 1, '#e08236', '#a4491c');
const BOOM = facet([[-20, -40], [40, -10], [-330, -470], [-380, -440]], 1, 7, '#e88a3a', '#a4491c', 0), BOOM2 = facet([[-380, -450], [-320, -470], [-560, -170], [-600, -190]], 1, 6, '#dc762c', '#8c3a17', 0), BUK = facet([[-650, -200], [-540, -190], [-520, -60], [-690, -90]], 3, 3, '#7d6a60', '#3a2f2b');
const V1 = 'M-20 -120C-70 -190 -30 -230 -110 -250C-150 -300 -120 -340 -210 -350C-260 -400 -230 -440 -330 -450C-400 -450 -400 -390 -450 -360C-470 -320 -430 -290 -510 -260', V2 = 'M150 -120C120 -180 190 -200 170 -260C120 -300 180 -350 130 -400C80 -430 40 -390 -40 -410';
const cub = (d: string, n: number) => { const m = d.match(/-?\d+/g)!.map(Number), P: Q[] = []; for (let i = 0; i < m.length; i += 2) P.push([m[i], m[i + 1]]); const S = (P.length - 1) / 3; return Array.from({length: n}, (_, i): Q => { const u = ((i + 0.5) / n) * S, k = Math.min(S - 1, Math.floor(u)), f = u - k, g = 1 - f, [a, b, c, e] = P.slice(k * 3, k * 3 + 4); return [0, 1].map((j) => g ** 3 * a[j] + 3 * g * g * f * b[j] + 3 * g * f * f * c[j] + f ** 3 * e[j]) as Q; }); };
const LV = [cub(V1, 30), cub(V2, 18)];
export const W344RustedDigger: React.FC = () => {
  const t = useT(), gr = 0.34 + 0.66 * ss((t - 0.05) / 0.5) * (1 - ss((t - 0.82) / 0.18)), bd = ss((t - 0.42) / 0.1) * (1 - ss((t - 0.74) / 0.1)), bx = t < 0.6 ? 1 - bd : -(1 - bd);
  return (
    <AbsoluteFill style={{background: '#f7c688'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <F f={SKY} /><path d="M430 420l86 -50 86 50v100l-86 50 -86 -50Z" fill="#fff3cf" /><path d="M516 470L602 420V520L516 570Z" fill="#ffe3a0" /><path d="M430 420L516 370L516 470Z" fill="#fffbe6" />
      {[0, 1, 2].map((i) => { const x = ((i / 3 + t) % 1) * (W + 600) - 300; return <g key={i} transform={`translate(${x} ${150 + i * 80})`}><path d="M0 0L60 -40L130 -26L190 -50L260 0Z" fill="#fff0d2" /><path d="M0 0L130 -26L260 0L150 16Z" fill="#f7d6a6" /></g>; })}
      {/* rangka bangunan terbiar */}
      <g stroke="#a98a6a" strokeWidth={14} fill="none" opacity={0.75}><path d="M90 720V400H330V720M90 560H330M210 400V720" /><path d="M330 720V500H480V720M330 610H480" /></g><F f={HL} /><F f={GRD} />
      <path d="M760 960L1620 940L1760 1000L700 1020Z" fill="#4c2f22" opacity={0.45} />
      <g transform="translate(1330 960) scale(1.12)">
        <F f={TRK} />{[-200, -100, 0, 100, 200].map((x) => <g key={x} transform={`translate(${x} -52)`}><path d="M-34 0L-17 -30H17L34 0L17 30H-17Z" fill="#6d574d" /><path d="M-34 0L-17 -30H17L0 0Z" fill="#8a7063" /><path d="M-10 -9H10V9H-10Z" fill="#2a211f" /></g>)}<path d="M-272 -112H262L276 -98H-284Z" fill="#7a6256" />
        <F f={DECK} /><F f={ENG} /><path d="M300 -300L322 -300V-360L306 -372Z" fill="#6d574d" /><F f={CAB} /><path d="M-40 -374L46 -374L58 -240L-66 -240Z" fill="#52666b" /><path d="M-40 -374L46 -374L-66 -240Z" fill="#8fb0ae" opacity={0.8} /><path d="M-22 -330L6 -300L-10 -272L20 -250" stroke="#fff3cf" strokeWidth={4} fill="none" /><path d="M66 -374H112L132 -240H78Z" fill="#46585d" />
        <g transform="translate(-120 -140)"><path d="M10 -40L-190 -330" stroke="#c9b9a6" strokeWidth={15} /><path d="M-60 -140L-10 -66" stroke="#5a4840" strokeWidth={27} /><F f={BOOM} /><path d="M-240 -390L-420 -420" stroke="#c9b9a6" strokeWidth={13} /><F f={BOOM2} /><F f={BUK} /><path d="M-690 -90L-700 -50L-664 -76L-650 -40L-618 -70L-596 -36L-574 -66L-546 -30L-520 -60Z" fill="#c9b9a6" /><circle cx={-350} cy={-455} r={21} fill="#54433c" /><circle cx={-575} cy={-185} r={16} fill="#54433c" />
          {/* burung */}<g transform={`translate(${-350 + bx * 900} ${-478 - Math.abs(bx) * 420})`}><path d="M-34 -22L4 -44L30 -30L44 -26L28 -16L6 0L-20 -2L-62 -6Z" fill="#2f3a4a" /><path d="M4 -44L30 -30L6 0Z" fill="#46566b" /><path d="M30 -30L48 -25L30 -20Z" fill="#f2b04a" />{bd > 0.98 ? <path d="M-24 -20L6 -26L-10 -4L-46 -6Z" fill="#1d2532" /> : <path d={`M-20 -20L8 -26L-10 ${-26 - 66 * wave(t, 24)}Z`} fill="#1d2532" />}</g></g>
        {/* pokok menjalar */}
        {[V1, V2].map((d, k) => <g key={k} transform={k ? undefined : 'translate(-120 -140) translate(-10 -20)'}><path d={d} fill="none" stroke="#3f5f2e" strokeWidth={9} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - gr} strokeLinecap="round" />{LV[k].map((p, i) => { const s = Math.min(1, Math.max(0, (gr - (i + 0.5) / LV[k].length) * 9)); return s > 0 ? <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${(i % 2 ? 60 : 240) + i * 17 + 7 * wave(t, 2, i * 0.09)}) scale(${s * (0.8 + (i % 3) * 0.24)})`}><path d="M0 0L-17 -22L0 -48Z" fill={i % 3 ? '#6f9a45' : '#8fb857'} /><path d="M0 0L17 -22L0 -48Z" fill={i % 3 ? '#4c7534' : '#668f3e'} /></g> : null; })}</g>)}
      </g>
      {/* lalang */}
      {Array.from({length: 44}, (_, i) => { const x = i * 45 + ((i * 37) % 30), y = 1020 + ((i * 53) % 60), h = 60 + ((i * 29) % 80), b = 14 * wave(t, 2, -x / 1500); return <g key={i}><path d={`M${x - 10} ${y}L${x + b} ${y - h}L${x} ${y}Z`} fill="#8a9a4c" /><path d={`M${x} ${y}L${x + b} ${y - h}L${x + 11} ${y}Z`} fill="#5f7436" /></g>; })}
      {Array.from({length: 24}, (_, i) => { const q = (t + i * 0.381) % 1; return <path key={i} d={`M${(i * 311) % W + q * 160} ${880 - ((i * 97) % 500) - q * 60}l6 -5 5 6 -6 5Z`} fill="#fff3cf" opacity={Math.sin(q * Math.PI) * 0.8} />; })}
    </svg></AbsoluteFill>
  );
};
