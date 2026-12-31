import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro condong: muncung piping melukis aising pada biskut bintang dan sabit, dulang bergerak ke kiri. */
type Pt = [number, number];
const P = 720, YB = 640, SQ = 0.62;
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const starP = (R: number, r: number, n = 8): Pt[] => { const v: Pt[] = Array.from({length: n * 2 + 1}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, q = i % 2 ? r : R; return [Math.cos(a) * q, Math.sin(a) * q]; }); return v.slice(0, -1).flatMap((p, i) => Array.from({length: 12}, (_, k): Pt => [p[0] + ((v[i + 1][0] - p[0]) * k) / 12, p[1] + ((v[i + 1][1] - p[1]) * k) / 12])).concat([v[0]]); };
const loops = (r: number, a: number, n: number): Pt[] => Array.from({length: 241}, (_, i) => { const q = (i / 240) * TAU, R = r + a * Math.cos(n * q); return [Math.sin(q + 0.32 * Math.sin(n * q)) * R, -Math.cos(q + 0.32 * Math.sin(n * q)) * R]; });
const cres = (R: number): Pt[] => { const o: Pt[] = []; for (let i = 0; i <= 80; i++) { const a = -0.62 + (i / 80) * (TAU - 1.9) + 0.35; o.push([Math.cos(a) * R - 20, Math.sin(a) * R]); } const e = o[80], s = o[0]; for (let i = 1; i <= 50; i++) { const q = i / 50, a0 = Math.atan2(e[1], e[0] - 62), a1 = Math.atan2(s[1], s[0] - 62), A = a0 - q * (a0 - a1 + (a0 < a1 ? TAU : 0)), rr = Math.hypot(e[0] - 62, e[1]) * (1 - q) + Math.hypot(s[0] - 62, s[1]) * q; o.push([62 + Math.cos(A) * rr, Math.sin(A) * rr]); } return o; };
/** Titik sama jarak, supaya muncung bergerak pada laju sekata. */
const even = (p: Pt[], n = 520): Pt[] => { const D0 = [0]; for (let i = 1; i < p.length; i++) D0.push(D0[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); let j = 1; return Array.from({length: n + 1}, (_, i) => { const d = (i / n) * D0[D0.length - 1]; while (j < p.length - 1 && D0[j] < d) j++; const f = (d - D0[j - 1]) / (D0[j] - D0[j - 1] || 1); return [p[j - 1][0] + (p[j][0] - p[j - 1][0]) * f, p[j - 1][1] + (p[j][1] - p[j - 1][1]) * f]; }); };
const SH = [{edge: starP(268, 186), ice: even([...starP(218, 150), ...loops(96, 34, 8)])}, {edge: cres(262), ice: even(cres(206))}];
const D = (p: Pt[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rn = mulberry32(5), SPR = Array.from({length: 34}, () => ({a: rn() * TAU, r: 0.2 + rn() * 0.75, c: ['#ffd46a', '#fff', '#f59ab5'][Math.floor(rn() * 3)], d: rn()}));
const CR = Array.from({length: 40}, () => ({x: rn() * P * 2, y: 480 + rn() * 420, s: 2 + rn() * 6}));
const Cookie: React.FC<{k: number; pr: number}> = ({k, pr}) => {
  const s = SH[k], n = Math.max(1, Math.floor(s.ice.length * pr)), d = D(s.ice.slice(0, n + 1), false);
  return (
    <g transform={`scale(1 ${SQ})`}>
      <path d={D(s.edge)} transform="translate(26 62)" fill="#12405a" opacity={0.35} strokeLinejoin="round" stroke="#12405a" strokeWidth={30} />
      {[44, 30, 15].map((y, i) => <path key={i} d={D(s.edge)} transform={`translate(0 ${y})`} fill={['#8c4f1f', '#a9652c', '#c07e3e'][i]} stroke={['#8c4f1f', '#a9652c', '#c07e3e'][i]} strokeWidth={34} strokeLinejoin="round" />)}
      <path d={D(s.edge)} fill="#e6ad66" stroke="#e6ad66" strokeWidth={34} strokeLinejoin="round" /><path d={D(s.edge)} fill="url(#bk)" stroke="#f3c585" strokeWidth={12} strokeLinejoin="round" />
      {pr > 0 && <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#6e3c17" strokeWidth={25} opacity={0.35} transform="translate(5 14)" /><path d={d} stroke="#b9d5e6" strokeWidth={25} transform="translate(0 5)" /><path d={d} stroke="#f7fcff" strokeWidth={22} /><path d={d} stroke="#fff" strokeWidth={6} transform="translate(-4 -6)" /></g>}
    </g>
  );
};

export const M460IcingCookies: React.FC = () => {
  const t = (useT() + 0.2) % 1, u = t * 2, k0 = Math.floor(u), f = u - k0, sh = k0 + sm((f - 0.8) / 0.2), pr = sm((f - 0.05) / 0.68), cx = 1010;
  const cur = k0 % 2, ice = SH[cur].ice, q = pr * (ice.length - 1), i0 = Math.floor(q), a = ice[i0], b = ice[Math.min(ice.length - 1, i0 + 1)], nx = a[0] + (b[0] - a[0]) * (q - i0), ny = a[1] + (b[1] - a[1]) * (q - i0);
  const st = SH[cur].ice[0], ne = SH[1 - cur].ice[0], up = sm((f - 0.73) / 0.09) * (1 - sm((f - 0.96) / 0.09)) + (f < 0.05 ? 1 - sm((f + 0.04) / 0.09) : 0), back = sm((f - 0.76) / 0.22);
  const px = cx + (f > 0.73 ? ice[ice.length - 1][0] * (1 - back) + ne[0] * back : f < 0.05 ? st[0] : nx), py = YB + (f > 0.73 ? ice[ice.length - 1][1] * (1 - back) + ne[1] * back : f < 0.05 ? st[1] : ny) * SQ - 8 - up * 130;
  return (
    <AbsoluteFill style={{background: '#5aa9c9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d7eef4" /><stop offset=".34" stopColor="#a9d6e4" /><stop offset=".36" stopColor="#6db6d1" /><stop offset="1" stopColor="#2f7fa3" /></linearGradient>
          <radialGradient id="bk" cx=".4" cy=".3" r=".8"><stop offset="0" stopColor="#ffdfa6" /><stop offset="1" stopColor="#e4a75d" /></radialGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8b96a3" /><stop offset=".35" stopColor="#fdfefe" /><stop offset=".6" stopColor="#c3ccd4" /><stop offset="1" stopColor="#6c7884" /></linearGradient>
          <linearGradient id="pb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9d3ea" /><stop offset=".4" stopColor="#ffffff" /><stop offset="1" stopColor="#b9b0d4" /></linearGradient>
          <radialGradient id="lt" cx=".2" cy=".1" r=".9"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={`M0 388H${W}V400H0Z`} fill="#fff" opacity={0.6} /><path d={`M0 962H${W}V976H0Z`} fill="#d9f1f8" opacity={0.7} /><rect y={976} width={W} height={104} fill="#23688a" />
        <g stroke="#fff" opacity={0.14} strokeWidth={3}>{Array.from({length: 26}, (_, i) => { const x = i * 120 - ((sh * P) % 120) - 300; return <path key={i} d={`M${x + 130} 400L${x} 962`} />; })}</g>
        {[-1, 0, 1, 2].flatMap((m) => CR.map((c, i) => { const x = c.x + m * P * 2 - sh * P; return x > -20 && x < W + 20 ? <ellipse key={m + '-' + i} cx={x} cy={c.y} rx={c.s} ry={c.s * 0.6} fill="#c98844" opacity={0.7} /> : null; }))}
        {[-2, -1, 0, 1, 2, 3].map((j) => {
          const i = k0 + j, x = cx + (i - sh) * P, k = ((i % 2) + 2) % 2, p = j < 0 ? 1 : j > 0 ? 0 : pr;
          return <g key={i} transform={`translate(${x} ${YB})`}><Cookie k={k} pr={p} />
            {k === 0 && j < 0 && SPR.map((s, z) => { const vis = j === -1 ? sm((f - 0.1 - s.d * 0.4) / 0.12) : 1, r = s.r * 150; return <circle key={z} cx={Math.cos(s.a) * r} cy={Math.sin(s.a) * r * SQ - 8 - (1 - vis) * 260} r={8} fill={s.c} stroke="#c98a3a" strokeOpacity={0.35} strokeWidth={1.5} opacity={vis > 0 ? 1 : 0} />; })}</g>;
        })}
        <ellipse cx={px + 34 + up * 40} cy={py + 20 + up * 130} rx={40 - up * 10} ry={14} fill="#5a2f10" opacity={0.28 - up * 0.1} />
        <g transform={`translate(${px} ${py}) rotate(${16 + 3 * wave(t, 8)})`}>
          <path d="M-9 0L-46 -150H46L9 0Z" fill="url(#mt)" /><path d="M-9 0L-46 -150M0 0V-150M9 0L46 -150M-5 0L-24 -150M5 0L24 -150" stroke="#75818d" strokeWidth={2} opacity={0.6} /><rect x={-54} y={-176} width={108} height={32} rx={8} fill="url(#mt)" />
          <path d="M-50 -172C-90 -330 -150 -470 -130 -760H150C160 -470 92 -330 50 -172Z" fill="url(#pb)" /><path d="M-40 -190C-60 -340 -70 -480 -40 -760M28 -190C52 -340 80 -480 60 -760M-90 -420Q0 -390 100 -430" stroke="#a79ccb" strokeWidth={5} fill="none" opacity={0.5} />
          <path d="M-14 0Q0 14 14 0L9 -12H-9Z" fill="#fff" />
        </g>
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
