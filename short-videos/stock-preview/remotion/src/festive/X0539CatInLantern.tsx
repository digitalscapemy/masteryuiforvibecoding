import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;

export const X0539CatInLantern: React.FC = () => {
  const t = useT(), X = 640, Y = 560, s = ss(0.2, 0.42, t) * (1 - ss(0.62, 0.84, t)), tl = wave(t, 2), bl = Math.max(0, 1 - Math.abs(mod(t * 2, 1) - 0.08) * 24), hx = lerp(-150, -196, s), hy = lerp(10, 78, s), rx = lerp(120, 150, s), ry = lerp(50, 4, s), g = 0.92 + 0.05 * wave(t, 3) + 0.03 * wave(t, 7);
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#0f1f4a'], [1, '#33508c']]} /><Rg id="lt" a={[X, Y + 30, 430]} u s={[[0, '#fff3c0'], [0.4, '#ffcf6a'], [0.75, '#ff9a3c'], [1, '#d85a20']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={80} seed={3} h={560} /><circle cx={1580} cy={230} r={100} fill="#fff3d0" /><circle cx={1548} cy={206} r={16} fill="#ecd9a8" /><circle cx={1610} cy={262} r={23} fill="#ecd9a8" /><Glow x={1580} y={230} r={360} c="#fff3d0" o={0.42} />
      <path d="M1000 760C1160 640 1300 690 1420 660C1560 600 1760 640 1920 590V900H1000Z" fill="#1c3468" /><path d="M1100 820C1300 740 1700 780 1920 720V940H1100Z" fill="#152850" />{[1260, 1500, 1740].map((x, i) => <g key={x} transform={`translate(${x} 830)`}><path d={`M0 30C-4 -40 ${f1(wave(t, 1, i * 0.3) * 6)} -100 ${f1(6 + wave(t, 1, i * 0.3) * 12)} -170`} stroke="#0e1c3c" strokeWidth={9} fill="none" strokeLinecap="round" />{ar(6, (j) => <path key={j} d={leaf(64, 12)} transform={`translate(${f1(3 + wave(t, 1, i * 0.3) * 2 * j * 0.3)} ${-30 - j * 26}) rotate(${f1((j % 2 ? 200 : -20) + wave(t, 2, j * 0.1 + i * 0.3) * 6)})`} fill="#1a3a5c" />)}</g>)}
      <path d="M0 0H1920V66H0Z" fill="#3a2030" /><path d="M0 66H1920V82H0Z" fill="#5a3240" />{ar(25, (i) => <path key={i} d={`M${i * 80} 82C${i * 80 + 10} 112 ${i * 80 + 70} 112 ${i * 80 + 80} 82Z`} fill="#4a2838" />)}<rect x={1050} y={82} width={44} height={840} fill="#5a3240" /><rect x={1050} y={82} width={14} height={840} fill="#8a5048" />
      <path d="M0 900H1920V1080H0Z" fill="#5c3438" />{[930, 974, 1030].map((y, i) => <path key={y} d={`M0 ${y}H1920`} stroke="#3a2030" strokeWidth={4 + i} />)}{[200, 760, 1240, 1700, 480, 1480].map((x, i) => <path key={x} d={i < 4 ? `M${x} 902V930` : `M${x} 932V974`} stroke="#3a2030" strokeWidth={4} />)}<ellipse cx={X} cy={950} rx={690} ry={92} fill="#ffb45c" opacity={f1(0.42 * g)} /><Glow x={X} y={Y} r={780} c="#ff9a3c" o={0.6 * g} />
      <path d={`M${X - 180} 900H${X + 180}L${X + 230} 944H${X - 230}Z`} fill="#4a2028" /><path d={`M${X - 150} ${Y - 340}C${X - 540} ${Y - 260} ${X - 540} ${Y + 260} ${X - 150} ${Y + 340}H${X + 150}C${X + 540} ${Y + 260} ${X + 540} ${Y - 260} ${X + 150} ${Y - 340}Z`} fill="url(#lt)" />
      <g transform={`translate(${X + 10} ${Y + 130}) scale(1.24)`} fill="#4a2018" opacity={0.9}>
        <path d={`M${f1(rx - 10)} ${f1(ry + 24)}C${f1(rx + 70)} ${f1(ry + 10)} ${f1(rx + 60 + tl * 20)} ${f1(-60 - s * 60)} ${f1(rx + 20 + tl * 26)} ${f1(-104 - s * 60)}`} stroke="#4a2018" strokeWidth={21} fill="none" strokeLinecap="round" />
        <path d={`M${f1(rx + 20)} ${f1(ry + 40)}C${f1(rx + 20)} ${f1(ry - 46)} ${f1(rx - 50)} ${f1(ry - 78 - s * 34)} ${f1(rx - 100)} ${f1(lerp(-44, -44, s))}C0 ${f1(lerp(-50, 0, s))} ${f1(hx + 60)} ${f1(hy - 36)} ${f1(hx + 10)} ${f1(hy - 6)}L${f1(hx + 10)} ${f1(hy + 40)}C-60 ${f1(lerp(60, 92, s))} 20 ${f1(lerp(64, 66, s))} ${f1(rx - 20)} ${f1(ry + 66)}Z`} />
        {[[rx - 6, 0], [rx - 46, 8]].map(([x, d], i) => <path key={i} d={`M${f1(x)} ${f1(ry + 20)}C${f1(x + 26)} ${f1(ry + 50)} ${f1(x + 4)} 100 ${f1(x + 4)} 128H${f1(x - 30 - d)}C${f1(x - 24)} 100 ${f1(x - 30)} 80 ${f1(x - 36)} ${f1(ry + 50)}Z`} />)}
        {[0, 1].map((i) => { const bx = lerp(-96 + i * 34, -110 + i * 30, s), fx = lerp(-100 + i * 36, -268 + i * 36, s); return <path key={i} d={`M${f1(bx - 18)} ${f1(hy + 10)}C${f1(lerp(bx - 18, bx - 60, s))} 90 ${f1(fx - 10)} 106 ${f1(fx - 18)} 128H${f1(fx + 22)}C${f1(lerp(bx + 18, bx - 20, s))} 124 ${f1(bx + 24)} 90 ${f1(bx + 24)} ${f1(hy + 24)}Z`} />; })}
        <g transform={`translate(${f1(hx - 14)} ${f1(hy - 32)}) rotate(${f1(lerp(-4, 10, s) + wave(t, 1) * 3)})`}><ellipse rx={54} ry={46} /><path d="M-50 -18L-48 -78L-10 -44ZM50 -18L48 -78L10 -44Z" /><path d={`M-26 ${f1(-2 - (1 - bl) * (1 - s) * 3)}Q-18 ${f1(4 + (1 - bl) * (1 - s) * 3)} -10 -2M10 -2Q18 ${f1(4 + (1 - bl) * (1 - s) * 3)} 26 -2`} stroke="#ffcf6a" strokeWidth={4.5} fill="none" strokeLinecap="round" /><path d="M-40 14L-84 6M-40 20L-84 24M40 14L84 6M40 20L84 24" stroke="#4a2018" strokeWidth={3} strokeLinecap="round" /></g>
      </g>
      {[-1, -0.72, -0.38, 0, 0.38, 0.72, 1].map((u) => <path key={u} d={`M${f1(X + u * 148)} ${Y - 340}C${f1(X + u * 540)} ${Y - 220} ${f1(X + u * 540)} ${Y + 220} ${f1(X + u * 148)} ${Y + 340}`} stroke="#a8401c" strokeWidth={Math.abs(u) === 1 ? 13 : 7} fill="none" opacity={Math.abs(u) === 1 ? 1 : 0.5} />)}
      <path d={`M${X - 168} ${Y - 372}H${X + 168}V${Y - 330}H${X - 168}ZM${X - 168} ${Y + 326}H${X + 168}V${Y + 362}H${X - 168}Z`} fill="#7a2c20" stroke="#e9b04a" strokeWidth={6} /><path d={`M${X} ${Y - 372}V82`} stroke="#e9b04a" strokeWidth={9} />{rng(5, 16, (r, i) => { const p = r(); return <circle key={i} cx={f1(1140 + r() * 700 + wave(t, 1, p) * 40)} cy={f1(560 + r() * 300 + wave(t, 2, p) * 24)} r={4.5} fill="#ffe9a0" opacity={f1(0.5 + 0.5 * wave(t, 3, p * 7))} />; })}
    </Svg>
  );
};
