import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dulang tembaga bertukul dari atas: tukul mengetuk mengikut spiral, lekuk berkilat menyusul di belakangnya. */
const CX = 690, CY = 545, R = 470, N = 420, HITS = 14;
const pos = (i: number): [number, number, number] => { const r = 24 + 268 * Math.sqrt(i / N), a = i * 2.399963; return [Math.cos(a) * r, Math.sin(a) * r, r]; };
const DENT = Array.from({length: N}, (_, i) => pos(i));
// spiral licin untuk laluan cahaya
const sp = (u: number): [number, number] => { const a = u * TAU * 4, r = 30 + 245 * u; return [Math.cos(a) * r, Math.sin(a) * r]; };
const PAT = (() => { const r = mulberry32(12); return Array.from({length: 60}, () => { const a = r() * TAU, d = 420 + r() * 46; return {x: Math.cos(a) * d, y: Math.sin(a) * d, r: 8 + r() * 30, o: 0.12 + r() * 0.3}; }); })();
const SC = (() => { const r = mulberry32(6); return Array.from({length: 60}, () => ({x: r() * W, y: r() * H, l: 30 + r() * 190, a: r() * 30 - 15, o: 0.06 + r() * 0.14})); })();

export const M020CopperHammer: React.FC = () => {
  const t = useT();
  // hentakan k pada t=k/HITS; kedudukan tukul ikut spiral, ulang-alik supaya bersambung
  const f = t * HITS + 0.5, k = Math.floor(f), fr = f - k;
  const hp = (n: number) => { const m = ((n % HITS) + HITS) % HITS; return sp(m / HITS + 0.03); };
  const A = hp(k), Bp = hp(k + 1), mv = fr < 0.25 ? 0 : (() => { const u = (fr - 0.25) / 0.65; return u >= 1 ? 1 : u * u * (3 - 2 * u); })();
  const hx = A[0] + (Bp[0] - A[0]) * mv, hy = A[1] + (Bp[1] - A[1]) * mv, up = fr < 0.12 ? 0 : Math.sin(Math.PI * Math.min(1, (fr - 0.12) / 0.88)) ** 0.8;
  const glow = (x: number, y: number) => { let v = 0; for (let n = 0; n < HITS; n++) { const p = hp(n), age = ((f - n) % HITS + HITS) % HITS, d = Math.hypot(x - p[0], y - p[1]); const rr = 26 + age * 26; v += Math.exp(-(((d - rr * 0.6) / (34 + age * 9)) ** 2)) * Math.exp(-age * 0.75) * Math.min(1, (HITS - age)); } return Math.min(1, v); };
  return (
    <AbsoluteFill style={{background: '#3d4a45'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6d857b" /><stop offset="0.6" stopColor="#3f554e" /><stop offset="1" stopColor="#1e2d2a" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd9b8" /><stop offset="0.3" stopColor="#e08a55" /><stop offset="0.65" stopColor="#b25a2e" /><stop offset="1" stopColor="#5f2712" /></linearGradient>
          <linearGradient id="cd" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#f5b184" /><stop offset="0.5" stopColor="#b7622f" /><stop offset="1" stopColor="#6a2d14" /></linearGradient>
          <radialGradient id="bs" cx="0.4" cy="0.36" r="0.72"><stop offset="0" stopColor="#f2a877" /><stop offset="0.5" stopColor="#c97444" /><stop offset="1" stopColor="#86401f" /></radialGradient>
          <radialGradient id="dn" cx="0.62" cy="0.66" r="0.6"><stop offset="0" stopColor="#ffd2a8" /><stop offset="0.6" stopColor="#c06a3a" /><stop offset="1" stopColor="#6e3015" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f7fa" /><stop offset="0.45" stopColor="#9aa6b2" /><stop offset="1" stopColor="#3c4650" /></linearGradient>
          <linearGradient id="hd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e7b176" /><stop offset="0.5" stopColor="#a86a34" /><stop offset="1" stopColor="#57300f" /></linearGradient>
          <filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {SC.map((s, i) => <path key={i} transform={`rotate(${s.a} ${s.x} ${s.y})`} d={`M${s.x} ${s.y}h${s.l}`} stroke={i % 2 ? '#cfe6dc' : '#0f1b19'} strokeWidth={2.4} opacity={s.o} strokeLinecap="round" />)}
        <circle cx={CX + 26} cy={CY + 36} r={R + 8} fill="#0b1412" opacity={0.62} filter="url(#b)" />
        <g transform={`translate(${CX} ${CY})`}>
          {/* bibir beralun */}
          <path d={Array.from({length: 241}, (_, i) => { const a = (i / 240) * TAU, r = R + 9 * Math.cos(a * 24); return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('') + 'Z'} fill="url(#cu)" stroke="#5f2712" strokeWidth={4} />
          <circle r={R - 26} fill="url(#cd)" />
          {PAT.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#5fae9a" opacity={p.o} />)}
          {/* jalur timbul: lengkung + buah titis */}
          {Array.from({length: 24}, (_, i) => <g key={i} transform={`rotate(${i * 15})`}><path d="M0 -432C24 -420 30 -386 0 -352C-30 -386 -24 -420 0 -432Z" fill="url(#bs)" stroke="#5f2712" strokeWidth={3} /><path d="M-8 -418C-18 -404 -16 -388 -6 -374" stroke="#ffe3c8" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} /><circle cx={54} cy={-404} r={8} fill="url(#dn)" /></g>)}
          <circle r={338} fill="none" stroke="#5f2712" strokeWidth={9} /><circle r={341} fill="none" stroke="#ffd2a8" strokeWidth={3} opacity={0.7} />
          <circle r={326} fill="url(#bs)" />
          {DENT.map(([x, y, r], i) => { const g = glow(x, y), s = 8.5 + r * 0.013; return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}><circle r={s} fill="url(#dn)" /><path d={`M${-s * 0.75} ${s * 0.1}A${s * 0.75} ${s * 0.75} 0 0 1 ${s * 0.1} ${-s * 0.75}`} stroke="#5f2712" strokeWidth={2.4} fill="none" opacity={0.7} />{g > 0.03 && <circle r={s * 0.94} fill="#fff1cf" opacity={g * 0.92} />}</g>; })}
          {/* percikan hentakan */}
          {[0, 1].map((q) => { const n = k - q, p = hp(n), age = fr + q; return age < 1.4 && <g key={q} transform={`translate(${p[0]} ${p[1]})`} opacity={Math.max(0, 1 - age / 1.4)}><circle r={14 + age * 90} fill="none" stroke="#fff1cf" strokeWidth={6 * (1 - age / 1.4)} />{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45 + n * 17})`} d={`M${26 + age * 70} 0h${26 * (1 - age / 1.4)}`} stroke="#ffe0a0" strokeWidth={6} strokeLinecap="round" />)}</g>; })}
          {/* tukul */}
          <g transform={`translate(${hx + 20 + up * 60} ${hy + 30 + up * 70}) rotate(${-32 + up * 6}) scale(${1 + up * 0.1})`} opacity={0.42 - up * 0.14} filter="url(#b)"><rect x={-46} y={-70} width={92} height={140} rx={18} fill="#1d0c05" /><rect x={30} y={-18} width={560} height={36} rx={16} fill="#1d0c05" /></g>
          <g transform={`translate(${hx} ${hy - up * 26}) rotate(${-32 + up * 6}) scale(${1 + up * 0.16})`}>
            <path d="M40 -17C200 -22 330 -26 470 -24C560 -24 590 -20 596 0C590 20 560 24 470 24C330 26 200 22 40 17Z" fill="url(#hd)" stroke="#3a1d08" strokeWidth={3} /><path d="M70 -9C220 -13 360 -16 560 -13" stroke="#ffe1b4" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
            <path d="M-34 -84H34C42 -60 40 -40 46 -24V24C40 40 42 60 34 84H-34C-42 60 -40 40 -46 24V-24C-40 -40 -42 -60 -34 -84Z" fill="url(#st)" stroke="#2a323a" strokeWidth={3.5} /><path d="M-40 -96H40V-76H-40ZM-40 76H40V96H-40Z" fill="#cfd7de" stroke="#2a323a" strokeWidth={3.5} /><path d="M-22 -66V66" stroke="#fff" strokeWidth={8} opacity={0.65} strokeLinecap="round" /><rect x={-10} y={-20} width={26} height={40} rx={5} fill="#57300f" stroke="#2a323a" strokeWidth={3} />
          </g>
        </g>
        {/* mangkuk tembaga kecil + pahat di kanan bawah */}
        <g transform="translate(1660 900)"><circle cx={12} cy={16} r={112} fill="#0b1412" opacity={0.5} filter="url(#b)" /><circle r={104} fill="url(#cu)" stroke="#5f2712" strokeWidth={3} /><circle r={84} fill="url(#cd)" />{Array.from({length: 16}, (_, i) => <circle key={i} cx={Math.cos(i * TAU / 16) * 60} cy={Math.sin(i * TAU / 16) * 60} r={8} fill="url(#dn)" opacity={0.8 + 0.2 * wave(t, 1, i / 16)} />)}<circle r={26} fill="url(#bs)" /></g>
        {[[1330, 1000, -8], [1360, 960, -2]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={6} y={10} width={176} height={16} fill="#0b1412" opacity={0.4} filter="url(#b)" /><path d="M0 -4L30 -10H180V10H30L0 4Z" fill="url(#st)" stroke="#2a323a" strokeWidth={2.5} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
