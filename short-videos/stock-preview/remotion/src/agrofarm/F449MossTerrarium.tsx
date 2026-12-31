import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Terarium kubah kaca: paku pakis membuka gulungan, embun mengumpul dan meluncur turun pada kaca. */
const r = mulberry32(449);
const CX = 690, FY = 800;
const dome = `M${CX - 285} ${FY}V430C${CX - 285} 230 ${CX - 170} 120 ${CX} 120C${CX + 170} 120 ${CX + 285} 230 ${CX + 285} 430V${FY}C${CX + 285} ${FY + 46} ${CX - 285} ${FY + 46} ${CX - 285} ${FY}Z`;
const hw = (y: number) => (y > 430 ? 285 : 285 * Math.sqrt(Math.max(0, 1 - ((430 - y) / 310) ** 2)));
const mounds = [[-190, 742, 110, 64], [170, 736, 140, 80], [-40, 760, 150, 70], [60, 790, 190, 54], [-150, 796, 160, 50]];
const tufts = mounds.map(([x, y, a, b], k) => Array.from({length: 190}, () => { const q = r() * TAU, d = Math.sqrt(r()), u = Math.cos(q) * d, v = Math.sin(q) * d; return {x: x + u * a, y: y + v * b, l: 8 + r() * 13, g: (r() - 0.5) * 10 + u * 9, c: Math.max(0, Math.min(4, Math.floor(2.4 - v * 1.9 - u * 0.8 + (r() - 0.5) * 1.6))), p: r()}; }).sort((m, n) => m.y - n.y).filter(() => k >= 0));
const MC = ['#1c4a2c', '#2f6e36', '#4f9440', '#7fbf4c', '#b5e06a'];
const dew = Array.from({length: 120}, () => { const y = 175 + r() * 560, x = (r() * 2 - 1) * (hw(y) - 16); return {x, y, s: 1.8 + r() * r() * 7, p: r()}; });
const slide = Array.from({length: 9}, (_, i) => ({x: -230 + i * 57 + (r() - 0.5) * 20, p: (i * 0.37) % 1, s: 8 + r() * 5, y0: 230 + Math.abs(i - 4) * 32 + r() * 40}));
const spores = Array.from({length: 26}, () => ({x: (r() - 0.5) * 420, y: 400 + r() * 300, p: r()}));
const fronds = [{x: -30, a: -8, L: 470, b: 0.5, p: 0, d: 1}, {x: 10, a: 22, L: 380, b: 0.9, p: 0.12, d: 1}, {x: -60, a: -34, L: 360, b: -0.9, p: 0.2, d: -1}, {x: 50, a: 46, L: 270, b: 1.0, p: 0.3, d: 1}, {x: -90, a: -56, L: 250, b: -1.0, p: 0.38, d: -1}];

export const F449MossTerrarium: React.FC = () => {
  const t = useT();
  const frond = (f: (typeof fronds)[0], i: number) => {
    const o = 0.28 + 0.72 * (0.5 - 0.5 * Math.cos(TAU * (t - f.p))), N = 34, st = f.L / N; let x = 0, y = 0, a = ((f.a - 90) * Math.PI) / 180 + 0.03 * wave(t, 2, i * 0.2); const p: [number, number, number][] = [[0, 0, a]];
    for (let k = 1; k <= N; k++) { const u = k / N, coil = Math.max(0, (u - o) / (1.001 - o * 0.9)); a += (f.b * 1.1) / N + f.d * coil * 0.62; const q = st * (1 - 0.72 * Math.min(1, coil * 1.6)); x += Math.cos(a) * q; y += Math.sin(a) * q; p.push([x, y, a]); }
    return <g key={i} transform={`translate(${CX + f.x} ${FY - 40})`}>
      {p.map(([px, py, pa], k) => { if (k < 4 || k > N - 1) return null; const u = k / N, coil = Math.max(0, (u - o)), l = 92 * Math.sin(Math.PI * (0.12 + 0.86 * u) ** 0.8) ** 0.9 * (f.L / 470) * Math.max(0.1, 1 - coil * 5); return [-1, 1].map((d) => <g key={`${k}${d}`} transform={`translate(${px} ${py}) rotate(${(pa * 180) / Math.PI + d * (72 - 20 * u)})`}><path d={`M0 -4C${l * 0.3} -13 ${l * 0.75} -9 ${l} 0C${l * 0.75} 7 ${l * 0.3} 9 0 4Z`} fill={d * f.d > 0 ? '#79c04a' : '#3f8f45'} />{l > 30 && <path d={`M4 0H${l * 0.86}`} stroke="#d5f09a" strokeOpacity={0.65} strokeWidth={1.8} />}</g>); })}
      <path d={'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')} stroke="#2a5f30" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={'M' + p.map((q) => `${(q[0] - 1.6).toFixed(1)} ${q[1].toFixed(1)}`).join('L')} stroke="#b9e07a" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>;
  };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="0.7"><stop offset="0" stopColor="#1f4a42" /><stop offset="0.45" stopColor="#173a37" /><stop offset="1" stopColor="#0c2224" /></linearGradient>
          <radialGradient id="lt" cx="0.3" cy="0.3" r="0.6"><stop offset="0" stopColor="#d9f0b0" stopOpacity="0.42" /><stop offset="1" stopColor="#d9f0b0" stopOpacity="0" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d4f30" /><stop offset="1" stopColor="#2e1a10" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a4322" /><stop offset="0.16" stopColor="#ffcfa0" /><stop offset="0.34" stopColor="#d97f48" /><stop offset="0.7" stopColor="#7a3819" /><stop offset="0.9" stopColor="#e39a62" /><stop offset="1" stopColor="#6b2f14" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.08" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.02" /><stop offset="0.92" stopColor="#d9fff0" stopOpacity="0.1" /><stop offset="1" stopColor="#fff" stopOpacity="0.42" /></linearGradient>
          <linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a2f20" /><stop offset="1" stopColor="#22140e" /></linearGradient>
          <radialGradient id="dw" cx="0.4" cy="0.3"><stop offset="0" stopColor="#ffffff" stopOpacity="0.95" /><stop offset="0.5" stopColor="#cfeee0" stopOpacity="0.4" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.75" /></radialGradient>
          <radialGradient id="fg"><stop offset="0" stopColor="#eaffd0" stopOpacity="0.32" /><stop offset="1" stopColor="#eaffd0" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#0a0503" stopOpacity="0.8" /><stop offset="1" stopColor="#0a0503" stopOpacity="0" /></radialGradient>
          <clipPath id="dc"><path d={dome} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[1500, 260, 130], [1700, 480, 90], [1240, 180, 70], [1820, 210, 60], [1420, 560, 60], [160, 240, 80]].map(([x, y, s], i) => <circle key={i} cx={x + 14 * wave(t, 1, i * 0.2)} cy={y} r={s} fill="#8fd0a0" opacity={0.07 + 0.025 * wave(t, 1, i * 0.3)} />)}
        <rect width={W} height={H} fill="url(#lt)" />
        <rect y={860} width={W} height={220} fill="url(#tb)" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M0 ${872 + i * 13}C500 ${866 + i * 13 + (i % 4) * 5} 1300 ${878 + i * 13 - (i % 3) * 5} 1920 ${870 + i * 13}`} stroke={i % 2 ? '#c98f5e' : '#1b0e08'} strokeOpacity={0.2} strokeWidth={2.6} fill="none" />)}<rect y={860} width={W} height={4} fill="#e0a878" opacity={0.6} />
        <ellipse cx={CX + 70} cy={942} rx={480} ry={52} fill="url(#sh)" /><path d="M960 890L1500 930L1420 990L900 940Z" fill="#cdf0b0" opacity={0.08} />
        <g clipPath="url(#dc)">
          <ellipse cx={CX} cy={560} rx={300} ry={330} fill="url(#fg)" />
          <path d={`M${CX - 300} 780C${CX - 180} 730 ${CX - 60} 770 ${CX + 40} 750C${CX + 160} 726 ${CX + 240} 760 ${CX + 300} 750V880H${CX - 300}Z`} fill="url(#so)" />
          {fronds.slice().reverse().map((f, i) => frond(f, 4 - i))}
          <g transform={`translate(${CX + 150} 716)`}><path d="M-70 30C-84 -20 -40 -60 10 -58C60 -56 92 -10 76 32Z" fill="#8a8f8a" /><path d="M10 -58C60 -56 92 -10 76 32H20C50 0 40 -36 10 -58Z" fill="#525a5a" /><path d="M-46 -20C-34 -40 -10 -50 8 -48" stroke="#d5dcd2" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
          {tufts.map((g, k) => <g key={k}><ellipse cx={CX + mounds[k][0]} cy={mounds[k][1] + 8} rx={mounds[k][2]} ry={mounds[k][3]} fill="#1c4a2c" />{g.map((m, i) => <path key={i} d={`M${CX + m.x - 3} ${m.y}Q${CX + m.x} ${m.y - m.l * 0.6} ${CX + m.x + m.g * 0.6 + 1.6 * wave(t, 2, m.p)} ${m.y - m.l}`} stroke={MC[m.c]} strokeWidth={4.6} strokeLinecap="round" fill="none" />)}</g>)}
          {[[-214, 700, 1], [-184, 716, 0.72], [96, 700, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${CX + x} ${y}) scale(${s * (1 + 0.04 * wave(t, 2, i * 0.3))})`}><path d="M-6 26C-8 0 -6 -14 -4 -26H5C6 -12 8 2 8 26Z" fill="#f3e2c0" /><path d="M-32 -20C-28 -54 28 -54 32 -20C14 -12 -14 -12 -32 -20Z" fill="#e0703c" /><path d="M4 -46C20 -42 30 -32 32 -20C24 -16 14 -14 6 -14Z" fill="#a8431f" />{[[-14, -30], [2, -36], [14, -26]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={3.4} fill="#ffe6c4" />)}</g>)}
          {spores.map((s, i) => <circle key={i} cx={CX + s.x + 26 * wave(t, 1, s.p)} cy={s.y + 34 * wave(t, 1, s.p + 0.25)} r={2.4} fill="#f2ffcf" opacity={0.5 + 0.4 * wave(t, 2, s.p)} />)}
        </g>
        <path d={dome} fill="url(#gl)" />
        {dew.map((d, i) => { const g = 0.45 + 0.55 * (((t + d.p) % 1) < 0.94 ? ((t + d.p) % 1) / 0.94 : 1 - (((t + d.p) % 1) - 0.94) / 0.06); return <g key={i} opacity={0.9}><ellipse cx={CX + d.x} cy={d.y} rx={d.s * g} ry={d.s * g * 1.12} fill="url(#dw)" /></g>; })}
        {slide.map((s, i) => { const p = (t * (1 + (i % 2)) + s.p) % 1, hold = 0.38, u = p < hold ? 0 : (p - hold) / (1 - hold), e = u * u * (3 - 2 * u), y0 = s.y0, y = y0 + (735 - y0) * e, g = p < hold ? 0.4 + 0.6 * (p / hold) : 1 - 0.55 * Math.max(0, (u - 0.85) / 0.15), o = Math.min(1, p * 12) * Math.min(1, (1 - p) * 14), x = CX + Math.max(-hw(y0) + 24, Math.min(hw(y0) - 24, s.x)) + 5 * Math.sin(y / 34 + i); return <g key={i} opacity={o}>{u > 0.02 && <path d={`M${CX + Math.max(-hw(y0) + 24, Math.min(hw(y0) - 24, s.x)) + 5 * Math.sin(y0 / 34 + i)} ${y0}L${x} ${y}`} stroke="#eafff2" strokeOpacity={0.28 * (1 - u * 0.6)} strokeWidth={s.s * 0.9} strokeLinecap="round" />}<g transform={`translate(${x} ${y}) scale(${(s.s * g) / 10})`}><path d="M0 -17C7 -6 11 0 11 6A11 11 0 0 1 -11 6C-11 0 -7 -6 0 -17Z" fill="url(#dw)" stroke="#fff" strokeOpacity={0.8} strokeWidth={1.4} /><circle cx={-3.6} cy={2} r={2.8} fill="#fff" /></g></g>; })}
        <path d={dome} fill="none" stroke="#f3fff6" strokeOpacity={0.72} strokeWidth={5} /><path d={`M${CX - 250} 700V440C${CX - 250} 290 ${CX - 180} 200 ${CX - 96} 172`} stroke="#fff" strokeOpacity={0.6} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${CX - 220} 640V480`} stroke="#fff" strokeOpacity={0.35} strokeWidth={7} strokeLinecap="round" /><path d={`M${CX + 252} 720V560`} stroke="#fff" strokeOpacity={0.35} strokeWidth={9} strokeLinecap="round" />
        <circle cx={CX} cy={92} r={32} fill="url(#cu)" /><path d={`M${CX - 22} 114H${CX + 22}V130H${CX - 22}Z`} fill="url(#cu)" /><circle cx={CX - 10} cy={82} r={9} fill="#fff1dc" opacity={0.85} />
        <path d={`M${CX - 312} 808C${CX - 312} 862 ${CX + 312} 862 ${CX + 312} 808V850C${CX + 312} 906 ${CX - 312} 906 ${CX - 312} 850Z`} fill="url(#cu)" /><path d={`M${CX - 330} 872C${CX - 330} 926 ${CX + 330} 926 ${CX + 330} 872V896C${CX + 330} 954 ${CX - 330} 954 ${CX - 330} 896Z`} fill="url(#cu)" /><path d={`M${CX - 306} 818C${CX - 300} 866 ${CX + 300} 866 ${CX + 306} 818`} stroke="#ffe6cc" strokeOpacity={0.75} strokeWidth={4} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};
