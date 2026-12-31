import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Biri-biri mela berhias: tanduk berbalut jalur, corak henna di muka menyala berturutan, manik dan jumbai berayun. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const X = 1250, MR = '#7a1230', GD = '#f0b63c', CR = '#fff1d8', GN = '#0f7a5a', PK = '#f0568a', OR = '#f28a2e', HN = '#8a3418';
const HD: Pt[] = [[34, -232], [112, -208], [150, -120], [136, 0], [104, 120], [96, 200], [56, 250]];
const mirror = [...HD, ...[...HD].reverse().map(([x, y]): Pt => [-x, y])];
const HP = (i: number): Pt => { const a = -2.5 + i * 0.37, r = 206 - i * 9; return [262 + Math.cos(a) * r, -120 + Math.sin(a) * r]; };
const Tassel: React.FC<{x: number; y: number; l: number; c: string; t: number; ph: number; s?: number}> = ({x, y, l, c, t, ph, s = 1}) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(wave(t, 2, ph) * 11 + wave(t, 4, ph) * 3)}) scale(${s})`}><path d={`M0 0V${l}`} stroke={GD} strokeWidth={5} />{Array.from({length: Math.floor(l / 20)}, (_, i) => <circle key={i} cy={12 + i * 20} r={8} fill={[PK, GD, GN, CR][i % 4]} stroke="#4a0a1c" strokeWidth={2} />)}<circle cy={l} r={12} fill={GD} /><path d={`M-14 ${l + 8}Q0 ${l - 4} 14 ${l + 8}L20 ${l + 66}Q0 ${l + 76} -20 ${l + 66}Z`} fill={c} />{[-10, -3, 4, 11].map((q) => <path key={q} d={`M${q * 0.7} ${l + 10}L${q * 1.4} ${l + 68}`} stroke="#4a0a1c" strokeWidth={2} opacity={0.4} />)}<rect x={-13} y={l + 8} width={26} height={8} rx={3} fill={GD} /></g>;
export const K042HennaRam: React.FC = () => {
  const t = useT(), nod = wave(t, 1) * 2.2, br = wave(t, 2) * 5, gl = (u: number) => Math.max(0, wave(t, 1, -u)) ** 4, bl = 1 - 0.94 * Math.max(pulse(t, 0.24, 0.011), pulse(t, 0.7, 0.011));
  const hn = (d: string, u: number, w = 4.5) => <path d={d} stroke={HN} strokeWidth={w + gl(u) * 1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{stroke: gl(u) > 0.5 ? '#d9571e' : HN}} />;
  const petal = (n: number, r: number, c: string, c2: string, w = 0.34) => Array.from({length: n}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / n})`} d={`M0 0C${r * w} ${-r * 0.35} ${r * w} ${-r * 0.8} 0 ${-r}C${-r * w} ${-r * 0.8} ${-r * w} ${-r * 0.35} 0 0Z`} fill={i % 2 ? c2 : c} stroke={GD} strokeWidth={3} />);
  const mandala = (x: number, y: number, s: number, d: number, o: number) => <g transform={`translate(${x} ${y}) rotate(${d * t * 90}) scale(${s})`} opacity={o}>{petal(16, 420, MR, '#94183c')}{petal(16, 300, GN, '#0b5f47')}{petal(8, 190, OR, PK)}<circle r={64} fill={GD} />{Array.from({length: 32}, (_, i) => <circle key={i} cx={Math.cos((i / 32) * TAU) * 446} cy={Math.sin((i / 32) * TAU) * 446} r={9} fill={GD} />)}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".64" cy=".5" r=".85"><stop offset="0" stopColor="#a3203f" /><stop offset=".6" stopColor="#6b0f2a" /><stop offset="1" stopColor="#3a0717" /></radialGradient><linearGradient id="fc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#ecd2ac" /></linearGradient><linearGradient id="hz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6b5040" /><stop offset="1" stopColor="#2e1f18" /></linearGradient>
          <pattern id="jl" width="96" height="96" patternUnits="userSpaceOnUse"><path d="M48 6L90 48L48 90L6 48Z" fill="none" stroke={GD} strokeWidth={2.4} opacity={0.26} /><circle cx={48} cy={48} r={7} fill={GD} opacity={0.26} /><circle r={5} fill={PK} opacity={0.3} /><circle cx={96} r={5} fill={PK} opacity={0.3} /><circle cy={96} r={5} fill={PK} opacity={0.3} /><circle cx={96} cy={96} r={5} fill={PK} opacity={0.3} /></pattern><clipPath id="fcl"><path d={curve(mirror)} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#jl)" />
        {mandala(X, 470, 1.18, 1, 0.9)}{mandala(80, 1000, 0.62, -1, 0.75)}
        {/* badan berselimut kain cermin */}
        <g transform={`translate(${X} ${br})`}><path d="M-120 520C-210 600 -330 660 -390 780C-440 880 -460 1000 -460 1120H460C460 1000 440 880 390 780C330 660 210 600 120 520Z" fill="#fff6e4" />{Array.from({length: 7}, (_, j) => Array.from({length: 13}, (_, i) => { const u = (i - 6) / 6, x = u * (220 + j * 44), y = 700 + j * 60 + Math.abs(u) * 50; return <path key={i + '-' + j} d={`M${f1(x - 26)} ${f1(y)}a24 24 0 1 1 30 22`} stroke="#dcc09a" strokeWidth={7} fill="none" strokeLinecap="round" />; }))}
          <path d="M-250 730Q0 900 250 730L300 800Q0 1010 -300 800Z" fill={GN} stroke={GD} strokeWidth={8} />{Array.from({length: 15}, (_, i) => { const u = (i - 7) / 7.6, x = u * 268, y = 768 + (1 - u * u) * 130; return <g key={i} transform={`translate(${f1(x)} ${f1(y - 14)})`}><circle r={21} fill={i % 2 ? PK : OR} stroke={GD} strokeWidth={4} /><circle r={10} fill="#e9f6ff" opacity={0.65 + 0.35 * wave(t, 3, i * 0.13)} /></g>; })}{Array.from({length: 13}, (_, i) => { const u = (i - 6) / 6.4; return <Tassel key={i} x={u * 280} y={806 + (1 - u * u) * 148} l={26} c={[PK, OR, GD][i % 3]} t={t} ph={i * 0.07} s={0.9} />; })}</g>
        <g transform={`translate(${X} ${470 + br}) rotate(${nod} 0 230)`}>
          {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}>
            <path d={tube(Array.from({length: 19}, (_, i) => HP(i)), Array.from({length: 19}, (_, i) => 112 - i * 5.4))} fill="url(#hz)" stroke={GD} strokeWidth={5} />
            {Array.from({length: 26}, (_, i) => { const k = 1 + i * 0.62, [x, y] = HP(k), a = -2.5 + k * 0.37, w = 54 - k * 2.6; return <path key={i} d={`M${f1(x - Math.cos(a) * w)} ${f1(y - Math.sin(a) * w)}Q${f1(x - Math.sin(a) * 14)} ${f1(y + Math.cos(a) * 14)} ${f1(x + Math.cos(a) * w)} ${f1(y + Math.sin(a) * w)}`} stroke={[PK, GD, GN, GD, OR, GD][i % 6]} strokeWidth={i % 2 ? 5 : 15} fill="none" />; })}
            <g transform={`rotate(${wave(t, 3, s * 0.1) * 6} 140 -40)`}><path d={curve([[126, -66], [214, -46], [290, 20], [226, 44], [138, 4]])} fill="#ecd2ac" stroke={HN} strokeWidth={4} /><path d={curve([[156, -40], [214, -24], [254, 12], [206, 18], [160, -8]])} fill={PK} opacity={0.75} /><Tassel x={272} y={24} l={34} c={GD} t={t} ph={s * 0.12} s={0.85} /></g></g>)}
          <path d={curve(mirror)} fill="url(#fc)" stroke={HN} strokeWidth={4} />
          <g clipPath="url(#fcl)">
            {/* henna */}
            <g transform="translate(0 -96)">{petal(8, 50, 'none', 'none')}{Array.from({length: 8}, (_, i) => <g key={i} transform={`rotate(${i * 45})`}>{hn('M0 -14C16 -26 14 -42 0 -52C-14 -42 -16 -26 0 -14Z', i / 8, 4)}</g>)}<circle r={9} fill={HN} />{Array.from({length: 16}, (_, i) => <circle key={i} cx={Math.cos((i / 16) * TAU) * 64} cy={Math.sin((i / 16) * TAU) * 64} r={4 + gl(i / 16) * 3} fill={HN} />)}</g>
            {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}>{hn('M0 -20C22 0 26 34 0 60', 0.1)}{hn('M12 80C44 70 46 110 20 112C6 112 6 96 20 96', 0.3)}{hn('M120 -190C84 -170 78 -140 98 -130C116 -124 120 -146 106 -150', 0.5)}{hn('M96 40C64 50 58 84 82 92C100 94 102 74 88 72', 0.65)}{hn('M40 -40C54 -26 54 -10 40 6', 0.2)}{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={112 - i * 6} cy={-6 + i * 24} r={4 + gl(i / 6 + 0.3) * 3} fill={HN} />)}{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${30 + i * 4} ${130 + i * 17}) rotate(${40 - i * 8})`}>{hn('M0 0C10 -8 22 -6 28 0C22 6 10 8 0 0Z', 0.4 + i * 0.1, 3)}</g>)}</g>)}
            <path d="M-120 196C-60 168 60 168 120 196V280H-120Z" fill="#f0a996" /><path d="M-54 212q16 -14 32 4M54 212q-16 -14 -32 4M0 222V250M-30 250Q0 266 30 250" stroke="#6b2a20" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 88} -62)`}><path d="M-38 4Q-4 -34 40 -6Q12 26 -38 4Z" fill="#fff" stroke="#22100a" strokeWidth={7} transform={`scale(${s} 1)`} /><g transform={`scale(1 ${bl})`}><circle r={16} cy={-3} fill="#3a1c10" /><circle cx={-5} cy={-8} r={5} fill="#fff" /></g><path d={`M${s * 38} -8q18 -8 26 -24`} stroke="#22100a" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
          {[[-84, -214, 34], [84, -214, 34], [-46, -238, 40], [46, -238, 40], [0, -248, 44]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="#fff6e4" stroke="#dcc09a" strokeWidth={4} /><path d={`M${x - r * 0.4} ${y}a${r * 0.4} ${r * 0.4} 0 1 1 ${r * 0.5} ${r * 0.3}`} stroke="#dcc09a" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
          {/* tali kepala + permata */}
          <path d="M-142 -160Q0 -66 142 -160" stroke={MR} strokeWidth={22} fill="none" transform="translate(0 -44)" /><path d="M-142 -160Q0 -66 142 -160" stroke={GD} strokeWidth={5} fill="none" strokeDasharray="3 13" strokeLinecap="round" transform="translate(0 -44)" />
          {[-2, -1, 0, 1, 2].map((i) => <Tassel key={i} x={i * 56} y={-162 - Math.abs(i) * 20 + 4} l={i ? 6 : 22} c={i % 2 ? PK : GN} t={t} ph={i * 0.06 + 0.2} s={i ? 0.62 : 0.8} />)}
          <g transform="translate(0 -214)">{petal(8, 44, PK, OR)}<circle r={15} fill="#e9f6ff" stroke={GD} strokeWidth={5} /></g>
        </g>
        {/* marigold jatuh */}
        {Array.from({length: 18}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1; return <g key={i} transform={`translate(${f1(60 + ((i * 211) % 1840) + Math.sin(u * TAU + i) * 46)} ${f1(-40 + u * 1170)}) rotate(${f1(u * 360 + i * 40)}) scale(${0.32 + (i % 3) * 0.12})`}>{petal(8, 50, OR, GD, 0.5)}<circle r={12} fill={MR} /></g>; })}
        {[0, 1].map((k) => <g key={k}>{Array.from({length: 26}, (_, i) => <path key={i} transform={`translate(${i * 76 - 10} ${k ? H : 0}) scale(1 ${k ? -1 : 1})`} d="M-38 0H38Q38 44 0 58Q-38 44 -38 0Z" fill={i % 2 ? GN : PK} stroke={GD} strokeWidth={5} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
