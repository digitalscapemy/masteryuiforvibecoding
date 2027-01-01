import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
/** Hablur salji enam lengan (garis). */
const flake = (x: number, y: number, r: number, a = 0) => ar(6, (i) => { const q = a + (i * TAU) / 6, c = Math.cos(q), s = Math.sin(q), P = (u: number, v: number) => `${f1(x + (c * u - s * v) * r)} ${f1(y + (s * u + c * v) * r)}`; return `M${P(0, 0)}L${P(1, 0)}M${P(0.45, 0)}L${P(0.68, 0.2)}M${P(0.45, 0)}L${P(0.68, -0.2)}M${P(0.7, 0)}L${P(0.88, 0.15)}M${P(0.7, 0)}L${P(0.88, -0.15)}`; }).join('');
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

export const X0495BlueprintFlake: React.FC = () => {
  const t = useT(), X = 640, Y = 540, L = '#e4f2ff', vis = (a: number) => ss(a, a + 0.09, t) * (1 - ss(0.86, 0.96, t)), dash = (d: string, len: number, k: number, w: number, o = 1, key?: any, c = L) => <path key={key} d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${f1(len * k)} ${len * 1.2}`} opacity={k <= 0 ? 0 : o} />, P = (r: number, a: number) => [X + Math.cos(a) * r, Y + Math.sin(a) * r], A = (i: number) => (i / 6) * TAU - Math.PI / 2;
  const armD = (i: number) => { const a = A(i), q = (r: number, d: number) => { const p = P(r, a), n = a + Math.PI / 2; return `${f1(p[0] + Math.cos(n) * d)} ${f1(p[1] + Math.sin(n) * d)}`; }; return `M${q(54, -14)}L${q(150, -14)}L${q(206, -70)}L${q(226, -50)}L${q(190, -14)}L${q(236, -14)}L${q(302, -80)}L${q(322, -60)}L${q(276, -14)}L${q(360, -14)}L${q(392, 0)}L${q(360, 14)}L${q(276, 14)}L${q(322, 60)}L${q(302, 80)}L${q(236, 14)}L${q(190, 14)}L${q(226, 50)}L${q(206, 70)}L${q(150, 14)}L${q(54, 14)}`; };
  const pa = TAU * ss(0.05, 0.3, t) - Math.PI / 2, tip = P(400, pa), co = ss(0.01, 0.05, t) * (1 - ss(0.31, 0.37, t)), apex = [(X + tip[0]) / 2 + 30, Math.min(Y, tip[1]) - 250];
  return (
    <Svg bg="#0d3f7f">
      <defs><Rg id="bg" a={[0.4, 0.5, 0.85]} s={[[0, '#1a5cab'], [0.6, '#0e4486'], [1, '#082a5a']]} /></defs><Full f="url(#bg)" />
      {ar(65, (i) => <path key={i} d={`M${i * 30} 0V1080`} stroke="#9ccbff" strokeWidth={i % 5 ? 0.9 : 2} opacity={0.2} />)}{ar(37, (i) => <path key={i} d={`M0 ${i * 30}H1920`} stroke="#9ccbff" strokeWidth={i % 5 ? 0.9 : 2} opacity={0.2} />)}
      <path d="M36 36H1884V1044H36Z" stroke={L} strokeWidth={4} fill="none" opacity={0.75} /><path d="M1390 880H1884M1390 880V1044M1390 962H1884M1640 880V1044" stroke={L} strokeWidth={3} opacity={0.6} />{ar(4, (i) => <path key={i} d={`M${1412 + (i % 2) * 250} ${924 + Math.floor(i / 2) * 82}h${140 + (i % 3) * 26}`} stroke={L} strokeWidth={8} opacity={0.35} />)}
      <g opacity={0.75}><path d={`M${X - 480} ${Y}H${X + 480}M${X} ${Y - 480}V${Y + 480}`} stroke={L} strokeWidth={1.8} strokeDasharray="26 7 5 7" opacity={f1(0.25 + 0.75 * vis(0))} /></g>
      <path d={`M${X} ${Y - 400}A400 400 0 0 1 ${X} ${Y + 400}A400 400 0 0 1 ${X} ${Y - 400}`} stroke={L} strokeWidth={2.6} fill="none" strokeDasharray={`${f1(2513 * ss(0.05, 0.3, t))} 3000`} opacity={f1(ss(0.04, 0.06, t) * (1 - ss(0.86, 0.96, t)))} />
      {[310, 212, 120, 54].map((r, i) => dash(`M${X} ${Y - r}A${r} ${r} 0 0 1 ${X} ${Y + r}A${r} ${r} 0 0 1 ${X} ${Y - r}`, TAU * r, vis(0.14 + i * 0.04), 1.8, 0.7, r))}
      {ar(6, (i) => { const p = P(440, A(i)); return dash(`M${X} ${Y}L${f1(p[0])} ${f1(p[1])}`, 440, vis(0.28 + i * 0.015), 1.8, 0.65, i); })}{ar(6, (i) => { const a = P(400, A(i)), b = P(400, A(i + 2)); return dash(`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`, 693, vis(0.33 + i * 0.012), 1.4, 0.45, i); })}
      {ar(6, (i) => <g key={i}>{dash(armD(i), 1150, vis(0.42 + i * 0.045), 6)}<path d={armD(i) + 'Z'} fill="#bfe0ff" opacity={f1(0.16 * vis(0.5 + i * 0.045))} /></g>)}{dash(star(X, Y, 62, 6, 0.87, -90), 400, vis(0.68), 5)}{ar(6, (i) => { const p = P(400, A(i)); return <circle key={i} cx={f1(p[0])} cy={f1(p[1])} r={f1(8 * vis(0.31 + i * 0.015))} fill="#0d3f7f" stroke={L} strokeWidth={3} />; })}
      {dash(`M${X - 400} ${Y + 444}H${X + 400}M${X - 400} ${Y + 430}v28M${X + 400} ${Y + 430}v28`, 860, vis(0.56), 2.6, 0.85)}<path d={`M${X - 400} ${Y + 444}l20 -7v14ZM${X + 400} ${Y + 444}l-20 -7v14Z`} fill={L} opacity={f1(vis(0.6))} />{dash(`M${f1(P(170, A(0))[0])} ${f1(P(170, A(0))[1])}A170 170 0 0 1 ${f1(P(170, A(1))[0])} ${f1(P(170, A(1))[1])}`, 178, vis(0.6), 3.4, 1, 'an', '#ffe08a')}
      <g transform="translate(1330 300)" stroke={L} fill="none"><g opacity={f1(0.3 + 0.7 * vis(0.5))}><circle r={150} strokeWidth={2.4} /><path d="M-176 0H176M0 -176V176" strokeWidth={1.5} strokeDasharray="16 5 4 5" /></g><g transform={`rotate(${f1(t * 60)})`} opacity={f1(0.3 + 0.7 * vis(0.54))}><path d={flake(0, 0, 130)} strokeWidth={5} strokeLinecap="round" /></g></g>
      <g transform="translate(1690 300)" stroke={L} fill="none" opacity={f1(0.3 + 0.7 * vis(0.6))}><path d="M0 -110L96 -55V55L0 110L-96 55V-55ZM0 -110V110M-96 -55L96 55M96 -55L-96 55" strokeWidth={3} /><circle r={f1(40 + 6 * wave(t, 2))} strokeWidth={4} /></g>
      {co > 0 && <g opacity={f1(co)} strokeLinecap="round"><path d={`M${f1(apex[0])} ${f1(apex[1])}L${X} ${Y}`} stroke="#dfe9f5" strokeWidth={15} /><path d={`M${f1(apex[0])} ${f1(apex[1])}L${f1(tip[0])} ${f1(tip[1])}`} stroke="#a9bbd0" strokeWidth={15} /><circle cx={f1(apex[0])} cy={f1(apex[1])} r={27} fill="#e9b94a" /><path d={`M${f1(apex[0])} ${f1(apex[1] - 24)}v-44`} stroke="#dfe9f5" strokeWidth={13} /><circle cx={f1(tip[0])} cy={f1(tip[1])} r={8} fill="#ffe08a" /></g>}
    </Svg>
  );
};
