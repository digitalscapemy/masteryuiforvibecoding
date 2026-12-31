import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Perangkap tikus tanah liat, umpan kad kredit. Palang mengatup laju, bergetar, kemudian dibuka perlahan. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const r = mulberry32(8);
const DENT = Array.from({length: 40}, () => ({x: r() * 1000, y: r() * 500, a: r() * 180, s: 10 + r() * 26}));
// satah papan: u kanan, v dalam, z atas -> skrin
const P = (u: number, v: number, z = 0) => ({x: 560 + u * 1.08 + v * 0.46, y: 860 - v * 0.62 - z});
const s = (a: {x: number; y: number}) => `${a.x} ${a.y}`;
const quad = (q: number[][]) => 'M' + q.map(([a, b, c]) => s(P(a, b, c ?? 0))).join('L') + 'Z';

export const W102MousetrapCard: React.FC = () => {
  const t = useT();
  // sudut palang: 0 = terbuka ke kiri, 180 = tertutup ke kanan atas kad
  const snap = t < 0.3 ? 0 : t < 0.325 ? ((t - 0.3) / 0.025) ** 2 : 1 - ss(0.62, 0.95, t);
  const buzz = t > 0.325 && t < 0.6 ? Math.exp(-(t - 0.325) * 26) * Math.sin((t - 0.325) * TAU * 34) : 0;
  const tease = t < 0.3 ? Math.sin((t / 0.3) * Math.PI * 4) * 3 * (t / 0.3) * (1 - t / 0.3) * 4 : 0;
  const an = ((snap * 172 + 4 + buzz * 9 + tease) * TAU) / 360, L = 360;
  const bu = 440 - Math.cos(an) * L, bz = 30 + Math.sin(an) * L;
  const A = P(440, 60, 30), B = P(440, 440, 30), C = P(bu, 440, bz), D = P(bu, 60, bz);
  const hop = t > 0.325 ? Math.exp(-(t - 0.325) * 14) * Math.abs(Math.sin((t - 0.325) * TAU * 7)) * 46 : 0;
  const cardTilt = -8 + hop * 0.18;
  const bar = `M${s(A)}L${s(D)}L${s(C)}L${s(B)}`;
  const sha = `M${s(P(440, 60))}L${s(P(bu, 60))}L${s(P(bu, 440))}L${s(P(440, 440))}`;
  return (
    <AbsoluteFill style={{background: '#f2b632'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".68" cy=".5" r=".85"><stop offset="0" stopColor="#ffd566" /><stop offset=".6" stopColor="#f2b22c" /><stop offset="1" stopColor="#d48d16" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6dcb6" /><stop offset="1" stopColor="#d9a873" /></linearGradient>
          <linearGradient id="cd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff93b0" /><stop offset="1" stopColor="#e64f7c" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#8a4d00" stopOpacity=".6" /><stop offset=".6" stopColor="#8a4d00" stopOpacity=".28" /><stop offset="1" stopColor="#8a4d00" stopOpacity="0" /></radialGradient>
          <clipPath id="top"><path d={quad([[0, 0], [960, 0], [960, 500], [0, 500]])} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={120 + i * 220} cy={i % 2 ? 1010 : 130} rx={70} ry={26} fill="#fff" opacity={0.07} transform={`rotate(${i * 31} ${120 + i * 220} ${i % 2 ? 1010 : 130})`} />)}
        <ellipse cx={1180} cy={880} rx={760} ry={150} fill="url(#sh)" />
        <path d={`M${s(P(0, 0))}Q${P(480, 0).x} ${P(480, 0).y + 14} ${s(P(960, 0))}L${P(960, 0).x} ${P(960, 0).y + 58}Q${P(480, 0).x} ${P(480, 0).y + 76} ${P(0, 0).x} ${P(0, 0).y + 58}Z`} fill="#b57b45" stroke="#b57b45" strokeWidth={26} strokeLinejoin="round" />
        <path d={`M${s(P(960, 0))}L${s(P(960, 500))}l0 58L${P(960, 0).x} ${P(960, 0).y + 58}Z`} fill="#95602f" stroke="#95602f" strokeWidth={26} strokeLinejoin="round" />
        <path d={quad([[0, 0], [960, 0], [960, 500], [0, 500]])} fill="url(#wd)" stroke="#eccb9c" strokeWidth={26} strokeLinejoin="round" />
        <g clipPath="url(#top)">
          {DENT.map((d, i) => { const p = P(d.x, d.y); return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${d.a * 0.2 - 18})`}><ellipse rx={d.s} ry={d.s * 0.4} fill="#b9824c" opacity={0.18} /><path d={`M${-d.s} 3q${d.s} ${d.s * 0.5} ${d.s * 2} 0`} stroke="#fff3da" strokeWidth={3} fill="none" opacity={0.5} /></g>; })}
          {[80, 210, 330, 440].map((v) => <path key={v} d={`M${s(P(0, v))}Q${s(P(480, v + 26))} ${s(P(960, v - 8))}`} stroke="#c08c56" strokeWidth={5} fill="none" opacity={0.35} />)}
          <path d={sha} stroke="#7b4a1d" strokeWidth={30} fill="none" opacity={0.28} strokeLinejoin="round" />
        </g>
        {/* pedal + kad */}
        <path d={quad([[610, 120], [860, 120], [860, 380], [610, 380]])} fill="#5aa9a0" stroke="#5aa9a0" strokeWidth={24} strokeLinejoin="round" />
        <path d={quad([[620, 130], [850, 130], [850, 370], [620, 370]])} fill="#7cc7bb" stroke="#7cc7bb" strokeWidth={12} strokeLinejoin="round" />
        <g transform={`translate(0 ${-hop}) rotate(${cardTilt + 8} ${P(735, 250).x} ${P(735, 250).y})`}>
          <path d={quad([[600, 150], [880, 150], [880, 345], [600, 345]])} transform={`translate(0 ${4 + hop})`} fill="#28665f" opacity={0.4} />
          <path d={quad([[600, 150, 22], [880, 150, 22], [880, 345, 40], [600, 345, 40]])} fill="#b93760" stroke="#b93760" strokeWidth={22} strokeLinejoin="round" transform="translate(0 12)" />
          <path d={quad([[600, 150, 22], [880, 150, 22], [880, 345, 40], [600, 345, 40]])} fill="url(#cd)" stroke="#f9799b" strokeWidth={22} strokeLinejoin="round" />
          <path d={quad([[592, 285, 34], [888, 285, 34], [888, 325, 38], [592, 325, 38]])} fill="#5b2140" />
          <path d={quad([[625, 205, 28], [680, 205, 28], [680, 250, 32], [625, 250, 32]])} fill="#ffd75e" stroke="#ffd75e" strokeWidth={9} strokeLinejoin="round" />
          <circle cx={P(820, 185, 26).x} cy={P(820, 185, 26).y} r={22} fill="#fff" opacity={0.9} /><circle cx={P(848, 185, 26).x} cy={P(848, 185, 26).y} r={22} fill="#ffc24d" opacity={0.9} />
        </g>
        {/* spring */}
        {Array.from({length: 17}, (_, i) => { const v = 90 + i * 20, p = P(440, v, 26); return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${-14 + snap * 22})`}><ellipse rx={36} ry={33} fill="none" stroke="#3d5a8a" strokeWidth={15} /><path d="M-30 -16A36 33 0 0 1 18 -29" stroke="#a9c4ef" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
        {/* palang */}
        <path d={bar} stroke="#304a75" strokeWidth={34} fill="none" strokeLinejoin="round" strokeLinecap="round" transform="translate(4 7)" />
        <path d={bar} stroke="#5d83bf" strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d={bar} stroke="#b4cdf3" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" transform="translate(-4 -8)" />
        {[60, 440].map((v) => { const p = P(440, v, 26); return <g key={v}><circle cx={p.x} cy={p.y} r={30} fill="#e2563f" /><circle cx={p.x - 8} cy={p.y - 10} r={10} fill="#ffab95" /></g>; })}
        {buzz !== 0 && Array.from({length: 7}, (_, i) => { const q = Math.min(1, (t - 0.325) * 9), a = -2.7 + i * 0.4, c = P(790, 250, 60); return <path key={i} d={`M${c.x + Math.cos(a) * (210 + q * 70)} ${c.y + Math.sin(a) * (170 + q * 70)}l${Math.cos(a) * 50 * (1 - q)} ${Math.sin(a) * 50 * (1 - q)}`} stroke="#fff" strokeWidth={14 * (1 - q)} strokeLinecap="round" />; })}
        <g transform={`translate(${P(120, 250).x} ${P(120, 250).y})`}><ellipse rx={54} ry={32} cy={8} fill="#a8431f" /><ellipse rx={54} ry={32} fill="#f0714c" /><path d="M-24 -9L24 9M24 -9L-24 9" stroke="#a8431f" strokeWidth={9} strokeLinecap="round" /></g>
        <ellipse cx={1500 + wave(t, 1) * 10} cy={200} rx={330} ry={90} fill="#fff" opacity={0.08} />
      </svg>
    </AbsoluteFill>
  );
};
