import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hirisan bawang merah dari atas: setiap cincin alir harmoniknya berputar lawan arah jirannya. */
const ring = (R: number, m: number, a: number, ph: number, sq = 0.985) => {
  const n = 72, p: string[] = [];
  for (let i = 0; i < n; i++) {
    const th = (i / n) * TAU, r = R * (1 + a * Math.cos(m * th + ph) + a * 0.5 * Math.cos((m + 2) * th - ph));
    p.push(`${(Math.cos(th) * r).toFixed(1)} ${(Math.sin(th) * r * sq).toFixed(1)}`);
  }
  return `M${p.join('L')}Z`;
};
const RAD = [600, 548, 488, 424, 362, 300, 240, 182, 126, 76, 36];
const rays = (() => { const r = mulberry32(5); return Array.from({length: 150}, (_, i) => ({a: (i / 150) * TAU + r() * 0.03, s: r(), o: 0.05 + r() * 0.16})); })();
const drops = (() => { const r = mulberry32(19); return Array.from({length: 34}, () => { const a = r() * TAU, d = 640 + r() * 420; return {x: Math.cos(a) * d, y: Math.sin(a) * d * 0.8, r: 5 + r() ** 2 * 22, p: r()}; }); })();
const grain = (() => { const r = mulberry32(3); return Array.from({length: 60}, () => ({y: r() * H, w: 0.6 + r() * 2.4, o: 0.05 + r() * 0.13, b: (r() - 0.5) * 90})); })();

const Slice: React.FC<{t: number; id: string; det?: boolean}> = ({t, id, det}) => (
  <g>
    {RAD.map((R0, i) => {
      const m = 3 + (i % 3), dir = i % 2 ? 1 : -1, ph = TAU * t * dir + i * 1.9;
      const R = R0 * (1 + 0.016 * wave(t, 2, -i * 0.09)), a = 0.012 + i * 0.0032;
      const nx = wave(t, 1, i * 0.12) * i * 1.3, ny = wave(t, 1, 0.25 + i * 0.12) * i * 1.3;
      return (
        <g key={i} transform={`translate(${nx} ${ny})`}>
          <path d={ring(R + 9, m, a, ph)} fill="#7a1450" opacity={0.42} transform={`translate(${5 + i * 0.3} 8)`} />
          <path d={ring(R, m, a, ph)} fill={`url(#${id}sk)`} />
          <path d={ring(R - 9 - (i < 2 ? 4 : 0), m, a, ph)} fill="#d24a94" />
          <path d={ring(R - 15 - (i < 2 ? 5 : 0), m, a, ph)} fill={`url(#${id}fl)`} />
          {det && i < 9 && (
            <g transform={`rotate(${wave(t, 1, i * 0.1) * 5 * dir})`} stroke="#fff" strokeLinecap="round">
              {rays.filter((_, k) => k % (i < 5 ? 1 : 2) === 0).map((q, k) => {
                const r1 = R - 24, r2 = (RAD[i + 1] ?? 20) + 10 + q.s * 14;
                return <path key={k} strokeWidth={1.6} opacity={q.o * 2.2} d={`M${Math.cos(q.a) * r1} ${Math.sin(q.a) * r1}L${Math.cos(q.a) * r2} ${Math.sin(q.a) * r2}`} />;
              })}
            </g>
          )}
          <path d={ring(R - 20, m, a, ph)} fill="none" stroke="#fff" strokeWidth={4.5} opacity={0.75} strokeDasharray={`${R * 0.9} ${R * 5.6}`} strokeDashoffset={-R * (3.5 + 0.35 * wave(t, 1, i * 0.05))} strokeLinecap="round" />
        </g>
      );
    })}
    <path d="M-14 -4C-6 -24 14 -20 15 0C12 18 -12 16 -14 -4Z" fill="#b9cf74" />
    <path d="M-6 -3C-2 -14 9 -10 8 1C6 9 -6 8 -6 -3Z" fill="#6f9440" />
  </g>
);

export const F151OnionRings: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1c0a1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.66" cy="0.42" r="0.9"><stop offset="0" stopColor="#6b2350" /><stop offset="0.5" stopColor="#371030" /><stop offset="1" stopColor="#140612" /></radialGradient>
          {['a', 'b'].map((id) => (
            <React.Fragment key={id}>
              <linearGradient id={`${id}sk`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b0246f" /><stop offset="0.5" stopColor="#7c1350" /><stop offset="1" stopColor="#4b0835" /></linearGradient>
              <radialGradient id={`${id}fl`} cx="0.38" cy="0.32" r="0.75"><stop offset="0" stopColor="#fffafc" /><stop offset="0.55" stopColor="#f6d5e4" /><stop offset="0.9" stopColor="#e39cc1" /><stop offset="1" stopColor="#cf6aa3" /></radialGradient>
            </React.Fragment>
          ))}
          <radialGradient id="sh"><stop offset="0.7" stopColor="#0b020a" stopOpacity="0.85" /><stop offset="1" stopColor="#0b020a" stopOpacity="0" /></radialGradient>
          <radialGradient id="dr" cx="0.35" cy="0.3"><stop offset="0" stopColor="#ffd9ec" stopOpacity="0.95" /><stop offset="0.3" stopColor="#c15a92" stopOpacity="0.5" /><stop offset="1" stopColor="#2a0820" stopOpacity="0.7" /></radialGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#120512" stopOpacity="0.75" /><stop offset="0.45" stopColor="#120512" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {grain.map((g, i) => <path key={i} d={`M0 ${g.y}Q${W / 2} ${g.y + g.b} ${W} ${g.y + g.b * 0.3}`} stroke="#e58fc0" strokeWidth={g.w} opacity={g.o} fill="none" />)}
        <g transform="translate(330 1010) scale(0.4)"><circle r={690} cx={20} cy={40} fill="url(#sh)" /><Slice t={t} id="a" /></g>
        <g transform="translate(1290 545)">
          <circle r={735} cx={26} cy={46} fill="url(#sh)" />
          {drops.filter((d) => d.x > -960 || d.y < 200).map((d, i) => <g key={i} transform={`translate(${d.x} ${d.y}) scale(${1 + 0.1 * wave(t, 2, d.p)})`}><ellipse cx={3} cy={5} rx={d.r} ry={d.r} fill="#0d020b" opacity={0.6} /><circle r={d.r} fill="url(#dr)" /><circle cx={-d.r * 0.35} cy={-d.r * 0.4} r={d.r * 0.18} fill="#fff" /></g>)}
          <Slice t={t} id="b" det />
        </g>
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
