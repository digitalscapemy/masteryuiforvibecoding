import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kurma terbelah seperti buku: dua belahan berengsel di bawah, benang karamel meregang. */
const L = 800; // panjang belahan
// profil separuh kurma: u 0 (engsel bawah) .. 1 (hujung atas) -> lebar luar
const prof = (u: number) => 128 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.012 + u * 0.976)), 0.5);
const outer = (k: number, inset = 0) => {
  const p: string[] = [];
  for (let i = 0; i <= 40; i++) { const u = i / 40; p.push(`${(k * Math.max(0, prof(u) * 1.72 - inset)).toFixed(1)} ${(-u * (L - inset) - inset * 0.5).toFixed(1)}`); }
  return `M0 ${-inset * 0.5}L${p.join('L')}L${k * 6} ${-L + inset * 0.6}Z`;
};
const FIB = (() => { const r = mulberry32(4); return Array.from({length: 74}, () => ({u: 0.05 + r() * 0.9, a: 0.16 + r() * 0.7, l: 18 + r() * 60, w: 1 + r() * 3, o: 0.12 + r() * 0.4, d: r() > 0.5})); })();
const WR = (() => { const r = mulberry32(9); return Array.from({length: 20}, () => ({u: r(), k: r()})); })();
const BOK = (() => { const r = mulberry32(31); return Array.from({length: 26}, () => ({x: r() * W, y: r() * 560, r: 14 + r() * 62, p: r(), o: 0.05 + r() * 0.13})); })();

const Half: React.FC<{k: number; t: number}> = ({k, t}) => (
  <g>
    <path d={outer(k)} fill="url(#skin)" />
    <path d={outer(k, 9)} fill="none" stroke="#b9632a" strokeWidth={5} opacity={0.65} />
    <path d={outer(k, 24)} fill="url(#flesh)" />
    <path d={outer(k, 24)} fill="url(#fleshEdge)" />
    <g>
      {FIB.map((f, i) => { const x = k * prof(f.u) * 1.72 * f.a * 0.86, y = -f.u * L * 0.94 - 14; return <path key={i} d={`M${x} ${y}q${k * f.l * 0.3} ${-f.l * 0.5} ${k * f.l * 0.16} ${-f.l}`} stroke={f.d ? '#ffd98d' : '#7a3410'} strokeWidth={f.w} opacity={f.o} fill="none" strokeLinecap="round" />; })}
    </g>
    {/* rongga biji */}
    <g transform={`translate(${k * 92} ${-L * 0.5}) rotate(${k * 1}) scale(0.86 1.18)`}>
      <ellipse rx={74} ry={215} fill="#5a230b" /><ellipse rx={74} ry={215} fill="url(#cav)" />
      <ellipse rx={66} ry={206} cx={k * 6} fill="none" stroke="#f2b866" strokeWidth={4} opacity={0.5} />
      {k > 0 ? (
        <g>
          <ellipse rx={62} ry={196} cx={-8} cy={10} fill="#2a0f05" opacity={0.6} />
          <path d="M0 -198C44 -190 62 -90 60 0C58 100 38 190 0 200C-38 190 -58 100 -60 0C-62 -90 -44 -190 0 -198Z" fill="url(#seed)" />
          <path d="M-4 -178C10 -90 -10 80 4 176" stroke="#3a1a0a" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M8 -170C20 -90 2 80 14 168" stroke="#e0a868" strokeWidth={3.5} fill="none" opacity={0.75} />
          <path d="M-38 -110C-50 -40 -48 40 -36 104" stroke="#ffe3b8" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.42 + 0.16 * wave(t, 2)} />
        </g>
      ) : <path d="M-40 -130C-58 -30 -52 60 -34 140M-14 -172C-24 -40 -20 60 -6 176M22 -160C16 -30 20 70 26 150" stroke="#e79a45" strokeWidth={4} opacity={0.5} fill="none" />}
    </g>
    {/* kilat sirap */}
    <path d={`M${k * 178} -210C${k * 204} -330 ${k * 204} -470 ${k * 176} -600`} stroke="#fff0c9" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.42 + 0.2 * wave(t, 2, 0.2)} />
    <path d={`M${k * 50} -768C${k * 84} -762 ${k * 112} -744 ${k * 134} -716`} stroke="#fff0c9" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.5} />
  </g>
);

const Whole: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={106} rx={250} ry={34} fill="#0b0302" opacity={0.7} />
    <g transform={`rotate(${r})`}>
      <path d="M-230 0C-230 -96 -120 -122 10 -116C140 -110 236 -80 236 4C236 88 120 116 0 112C-140 108 -230 90 -230 0Z" fill="url(#whole)" />
      {WR.map((w, i) => <path key={i} d={`M${-190 + w.u * 300} ${-70 + w.k * 140}q50 ${-14 + w.k * 30} ${90 + w.u * 20} ${-6 + w.u * 12}`} stroke={i % 2 ? '#1d0804' : '#a5572c'} strokeWidth={4} opacity={0.4} fill="none" strokeLinecap="round" />)}
      <path d="M-150 -74C-60 -100 60 -98 150 -70" stroke="#ffc98a" strokeWidth={13} opacity={0.38} fill="none" strokeLinecap="round" />
      <path d="M-232 0l-26 -8l-4 14l28 8Z" fill="#c79a5c" />
    </g></g>
);

export const M001DateSplit: React.FC = () => {
  const t = useT();
  const open = 0.5 - 0.5 * Math.cos(Math.PI * 2 * t); // 0 rapat .. 1 terbuka
  const a = 3 + open * 13;
  const rad = (a * Math.PI) / 180, X = 1240, Y = 962;
  return (
    <AbsoluteFill style={{background: '#1a0805'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.7" cy="0.35" r="0.85"><stop offset="0" stopColor="#8a3d18" /><stop offset="0.4" stopColor="#4a1a0c" /><stop offset="1" stopColor="#160604" /></radialGradient>
          <linearGradient id="table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5e2712" /><stop offset="1" stopColor="#1c0805" /></linearGradient>
          <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8d3f1a" /><stop offset="0.5" stopColor="#4a1808" /><stop offset="1" stopColor="#240a04" /></linearGradient>
          <linearGradient id="flesh" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#f3b45a" /><stop offset="0.45" stopColor="#d57f2b" /><stop offset="1" stopColor="#97440f" /></linearGradient>
          <radialGradient id="fleshEdge" cx="0.45" cy="0.5" r="0.6"><stop offset="0.4" stopColor="#5b1f05" stopOpacity="0" /><stop offset="1" stopColor="#5b1f05" stopOpacity="0.75" /></radialGradient>
          <radialGradient id="cav" cx="0.6" cy="0.35" r="0.7"><stop offset="0" stopColor="#c8702a" /><stop offset="1" stopColor="#4b1a07" /></radialGradient>
          <linearGradient id="seed" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stopColor="#d9a26a" /><stop offset="0.5" stopColor="#9a5e30" /><stop offset="1" stopColor="#4c2510" /></linearGradient>
          <linearGradient id="whole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f4220" /><stop offset="0.5" stopColor="#4d1b0c" /><stop offset="1" stopColor="#1b0704" /></linearGradient>
          <linearGradient id="car" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe2a0" /><stop offset="0.5" stopColor="#ee9a35" /><stop offset="1" stopColor="#a34a0e" /></linearGradient>
          <radialGradient id="bk"><stop offset="0.6" stopColor="#ffb867" /><stop offset="1" stopColor="#ffb867" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#080201" stopOpacity="0.9" /><stop offset="1" stopColor="#080201" stopOpacity="0" /></radialGradient>
          <filter id="b" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="7" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOK.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 14} cy={b.y + wave(t, 1, b.p + 0.3) * 10} r={b.r} fill="url(#bk)" opacity={b.o * (1 + 0.5 * wave(t, 1, b.p * 3))} />)}
        <path d="M0 800C500 770 1300 770 1920 804V1080H0Z" fill="url(#table)" />
        <path d="M0 800C500 770 1300 770 1920 804" stroke="#d98142" strokeWidth={3} opacity={0.4} fill="none" />
        <g filter="url(#b)"><Whole x={760} y={764} s={0.55} r={-6} /><Whole x={1770} y={756} s={0.7} r={12} /></g>
        <ellipse cx={X} cy={Y + 22} rx={520} ry={64} fill="url(#sh)" />
        <ellipse cx={X} cy={Y + 18} rx={190 + open * 40} ry={26} fill="#c4641b" opacity={0.75} /><ellipse cx={X - 40} cy={Y + 12} rx={90} ry={7} fill="#ffe0a4" opacity={0.6} />
        <g transform={`translate(${X} ${Y}) rotate(9)`}>
          <g transform={`rotate(${-a})`}><Half k={-1} t={t} /></g>
          <g transform={`rotate(${a})`}><Half k={1} t={t} /></g>
          {/* benang karamel */}
          {[0.17, 0.27, 0.41, 0.52, 0.69, 0.82].map((u, i) => {
            const y = -u * L * Math.cos(rad), x = u * L * Math.sin(rad) + 16, sag = open * (26 + (i % 3) * 26) + wave(t, 3, i * 0.2) * 3, w = (9 + (i % 3) * 5) * (1 - 0.6 * open), e = 34 + (i % 2) * 14, q = x * 0.62;
            return <g key={i}>
              <path d={`M${-x - 14} ${y - e}C${-q} ${y - w} ${-q * 0.7} ${y + sag - w} 0 ${y + sag - w}C${q * 0.7} ${y + sag - w} ${q} ${y - w} ${x + 14} ${y - e}C${x + 34} ${y - e * 0.4} ${x + 34} ${y + e * 0.4} ${x + 14} ${y + e}C${q} ${y + w} ${q * 0.7} ${y + sag + w} 0 ${y + sag + w}C${-q * 0.7} ${y + sag + w} ${-q} ${y + w} ${-x - 14} ${y + e}C${-x - 34} ${y + e * 0.4} ${-x - 34} ${y - e * 0.4} ${-x - 14} ${y - e}Z`} fill="url(#car)" opacity={0.95} />
              <path d={`M${-x - 4} ${y - e * 0.55}C${-q} ${y - w * 0.3} ${-q * 0.7} ${y + sag - w * 0.4} 0 ${y + sag - w * 0.4}C${q * 0.7} ${y + sag - w * 0.4} ${q} ${y - w * 0.3} ${x + 4} ${y - e * 0.55}`} stroke="#fff3cf" strokeWidth={3} fill="none" opacity={0.75} strokeLinecap="round" />
            </g>;
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
