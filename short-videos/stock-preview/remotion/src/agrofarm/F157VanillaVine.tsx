import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Orkid vanila memanjat tiang lumut; lengai berayun, bunga krim membuka bergilir. Pastel botani. */
const moss = (() => { const r = mulberry32(2); return Array.from({length: 190}, () => ({x: (r() - 0.5) * 118, y: r() * 1120 - 20, r: 6 + r() * 16, c: ['#8a9c6a', '#a5b581', '#6f8258', '#c3cda0', '#7a6a52'][Math.floor(r() * 5)]})); })();
const vx = (y: number) => 620 + Math.sin(y / 118) * 82;
const VINE = Array.from({length: 57}, (_, i) => [vx(i * 20), i * 20 - 20]);
const seg = (back: boolean) => VINE.slice(1).map((p, i) => ({a: VINE[i], b: p, k: Math.cos((p[1] - 10) / 118) > 0})).filter((s) => s.k !== back);
const Leaf: React.FC<{x: number; y: number; a: number; s: number; t: number; p: number; c: string}> = ({x, y, a, s, t, p, c}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, p) * 4}) scale(${s})`}>
    <path d="M0 0C40 -66 150 -84 268 -14C170 40 60 46 0 0Z" fill={c} /><path d="M0 0C70 -12 170 -22 268 -14C170 40 60 46 0 0Z" fill="#3f6b4a" opacity={0.3} />
    <path d="M6 -1C90 -14 180 -20 258 -14" stroke="#e8f0c8" strokeWidth={4} fill="none" opacity={0.8} />
  </g>
);
const Bloom: React.FC<{o: number; t: number}> = ({o, t}) => (
  <g>
    {[-126, -54, -90, 24, 156].map((a, i) => (
      <g key={i} transform={`rotate(${-90 + (a + 90) * (0.22 + 0.78 * o)})`}>
        <path d="M0 0C30 -32 110 -38 172 -4C112 34 34 30 0 0Z" fill={i > 2 ? '#f0edb4' : '#f8f5cd'} stroke="#c9cb86" strokeWidth={3} /><path d="M10 0C60 -8 110 -8 160 -3" stroke="#d6d692" strokeWidth={3} fill="none" />
      </g>
    ))}
    <g transform={`scale(${0.6 + 0.4 * o})`}>
      <path d="M-34 -10C-60 30 -66 76 -38 98C-20 84 -12 104 0 106C12 104 20 84 38 98C66 76 60 30 34 -10Z" fill="#f7dc7a" stroke="#d9a93e" strokeWidth={3} />
      <path d="M-20 0C-28 36 -18 62 0 70C18 62 28 36 20 0Z" fill="#e8a93c" /><path d="M0 8V60M-9 12L-10 50M9 12L10 50" stroke="#b46f1c" strokeWidth={3} />
      <circle cy={-8} r={17} fill="#fffbe2" stroke="#d9cf8e" strokeWidth={3} />
    </g>
    <circle r={4} cx={wave(t, 2) * 3} cy={-8} fill="#e7c65a" />
  </g>
);
const PODS = [{l: 420, c: '#6d8f4f', p: 0}, {l: 470, c: '#8aa457', p: 0.1}, {l: 440, c: '#7a5b34', p: 0.2}, {l: 500, c: '#58391f', p: 0.3}, {l: 400, c: '#9ab065', p: 0.42}, {l: 455, c: '#6a4526', p: 0.5}];
const Cluster: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 -34C-20 -40 6 -26 0 6" stroke="#6b8a52" strokeWidth={16} fill="none" strokeLinecap="round" />
    {PODS.map((q, i) => {
      const off = (i - 2.5) * 20, sw = wave(t, 1, p + q.p * 0.3) * 13 + wave(t, 3, q.p) * 2, bx = off * 3.2 + sw * 9;
      const d = `M${off * 0.5} 0C${off * 1.5} ${q.l * 0.35} ${bx * 0.75} ${q.l * 0.65} ${bx} ${q.l}`;
      return <g key={i} strokeLinecap="round" fill="none"><path d={d} stroke="#2f3b26" strokeWidth={27} opacity={0.25} transform="translate(8 6)" /><path d={d} stroke={q.c} strokeWidth={25} /><path d={d} stroke="#fff6d8" strokeWidth={5} opacity={0.4} transform="translate(-6 0)" /><circle cx={bx} cy={q.l + 4} r={9} fill="#c9b27a" /></g>;
    })}
    <circle r={26} fill="#7c9a5c" />
  </g>
);
const dots = (() => { const r = mulberry32(44); return Array.from({length: 44}, () => ({x: r() * W, y: r(), r: 3 + r() * 7, k: 1 + Math.floor(r() * 2), p: r()})); })();

export const F157VanillaVine: React.FC = () => {
  const t = useT(), o = (p: number) => 0.5 + 0.5 * Math.cos(TAU * (t + p));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe8d2" /><stop offset="0.55" stopColor="#f6efdc" /><stop offset="1" stopColor="#f1dfc7" /></linearGradient>
          <linearGradient id="pole" x1="0" x2="1"><stop offset="0" stopColor="#b9a27c" /><stop offset="0.4" stopColor="#8d7452" /><stop offset="1" stopColor="#5b4732" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[1480, 300, 330, '#e8eed8'], [1660, 760, 250, '#f3dcc0'], [180, 830, 300, '#cfdcc0']].map(([x, y, r, c], i) => <circle key={i} cx={(x as number) + wave(t, 1, i / 3) * 24} cy={y as number} r={r as number} fill={c as string} opacity={0.7} />)}
        <g opacity={0.35} transform={`translate(${wave(t, 1) * 8} 0)`}>{[[80, 180, 20], [140, 560, -30], [60, 980, -20], [1000, 1010, -160], [1080, 90, 160]].map(([x, y, a], i) => <Leaf key={i} x={x} y={y} a={a} s={1.5} t={t} p={i * 0.2} c="#a9c09a" />)}</g>
        {dots.map((d, i) => { const y = (((d.y - t * d.k) % 1) + 1) % 1; return <circle key={i} cx={d.x + wave(t, 1, d.p) * 30} cy={y * H} r={d.r * Math.sin(Math.PI * y)} fill="#fff" opacity={0.7} />; })}
        <g strokeLinecap="round">{seg(true).map((s, i) => <path key={i} d={`M${s.a}L${s.b}`} stroke="#4d6f45" strokeWidth={26} />)}</g>
        <rect x={556} y={-10} width={128} height={1100} fill="url(#pole)" />
        {moss.map((m, i) => <circle key={i} cx={620 + m.x} cy={m.y} r={m.r} fill={m.c} opacity={0.9} />)}
        <rect x={556} y={-10} width={128} height={1100} fill="#3c3220" opacity={0.12} />
        <g strokeLinecap="round">{seg(false).map((s, i) => <path key={i} d={`M${s.a[0] + 7} ${s.a[1] + 9}L${s.b[0] + 7} ${s.b[1] + 9}`} stroke="#33402a" opacity={0.3} strokeWidth={28} />)}{seg(false).map((s, i) => <path key={i} d={`M${s.a}L${s.b}`} stroke="#7fa35f" strokeWidth={27} />)}{seg(false).map((s, i) => <path key={i} d={`M${s.a[0] - 6} ${s.a[1]}L${s.b[0] - 6} ${s.b[1]}`} stroke="#c4d99a" strokeWidth={6} />)}</g>
        <Leaf x={700} y={150} a={-26} s={1.2} t={t} p={0.1} c="#8fb573" /><Leaf x={545} y={330} a={196} s={1.25} t={t} p={0.3} c="#7ca468" /><Leaf x={702} y={860} a={18} s={1.25} t={t} p={0.5} c="#86ad6c" /><Leaf x={548} y={690} a={158} s={1.05} t={t} p={0.7} c="#99bd7c" /><Leaf x={545} y={1010} a={190} s={1.15} t={t} p={0.9} c="#7ca468" />
        <Cluster x={850} y={440} s={0.98} t={t} p={0} /><Cluster x={392} y={470} s={0.72} t={t} p={0.5} />
        <path d="M640 470C700 380 780 380 806 410" stroke="#7fa35f" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M600 540C520 420 420 420 370 446" stroke="#7fa35f" strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M850 440C856 400 868 370 880 336M392 470C396 440 408 410 420 384M690 520C705 540 722 556 742 560" stroke="#7fa35f" strokeWidth={13} fill="none" strokeLinecap="round" />
        <g transform={`translate(880 330) rotate(${12 + wave(t, 1, 0.1) * 3}) scale(1.22)`}><Bloom o={o(0)} t={t} /></g>
        <g transform={`translate(742 560) rotate(${-14 + wave(t, 1, 0.3) * 3}) scale(0.9)`}><Bloom o={o(0.7)} t={t} /></g>
        <g transform={`translate(420 380) rotate(${-24 + wave(t, 1, 0.6) * 3}) scale(0.95)`}><Bloom o={o(0.38)} t={t} /></g>
      </svg>
    </AbsoluteFill>
  );
};
