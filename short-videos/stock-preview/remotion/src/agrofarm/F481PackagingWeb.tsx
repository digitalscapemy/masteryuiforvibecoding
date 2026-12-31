import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Risograph: filem pembungkus turun melalui tiga penggelek cetak; setiap penggelek menambah satu warna pada corak sayur. */
const PK = '#ff6f91', GR = '#1f9d6b', NV = '#253a7a', PP = '#fbf4e4', YE = '#ffc83d';
const X = 860, WW = 860, PER = 300, RY = [250, 560, 870];
type L = 0 | 1 | 2; // 0 merah jambu, 1 hijau, 2 biru tua
const Motif: React.FC<{k: number; l: L}> = ({k, l}) => {
  if (k === 0) return l === 0 ? <path d="M-36 -34C-42 10 -14 70 0 92C14 70 42 10 36 -34C20 -50 -20 -50 -36 -34Z" fill={PK} /> : l === 1 ? <path d="M0 -44C-34 -70 -40 -96 -34 -112C-14 -100 -6 -84 -2 -66C-6 -96 0 -116 8 -126C20 -106 16 -84 8 -64C18 -84 30 -92 44 -94C42 -70 26 -52 0 -44Z" fill={GR} /> : <path d="M-28 -10h26M4 20h24M-18 48h20M-36 -34C-42 10 -14 70 0 92C14 70 42 10 36 -34" stroke={NV} strokeWidth={5} fill="none" strokeLinecap="round" />;
  if (k === 1) return l === 0 ? <circle r={56} fill={PK} /> : l === 1 ? <path d="M0 -44L-34 -62L-16 -38L-30 -14L0 -32L30 -14L16 -38L34 -62Z" fill={GR} /> : <path d="M-36 6A38 38 0 0 1 -20 -22M56 0A56 56 0 1 1 -10 -55M0 -44V-66" stroke={NV} strokeWidth={5} fill="none" strokeLinecap="round" />;
  return l === 0 ? <path d="M0 40C-20 30 -20 6 0 0C20 6 20 30 0 40Z" fill={PK} /> : l === 1 ? <path d="M0 78C-64 40 -62 -40 0 -86C62 -40 64 40 0 78Z" fill={GR} /> : <path d="M0 96V-60M0 40L-34 12M0 40L34 12M0 4L-28 -20M0 4L28 -20M0 -28L-16 -42M0 -28L16 -42" stroke={NV} strokeWidth={5} fill="none" strokeLinecap="round" />;
};
const Web: React.FC<{y0: number; y1: number; n: number; o: number; id: string}> = ({y0, y1, n, o, id}) => (
  <g clipPath={`url(#${id})`}><clipPath id={id}><rect x={X} y={y0} width={WW} height={y1 - y0} /></clipPath><rect x={X} y={y0} width={WW} height={y1 - y0} fill="#fffdf4" />
    {([0, 1, 2] as L[]).filter((l) => l < n).map((l) => <g key={l} style={{mixBlendMode: 'multiply'}} transform={`translate(${[4, -3, 0][l]} ${[-3, 4, 0][l]})`}>{Array.from({length: 13}, (_, r) => Array.from({length: 4}, (_, c) => { const y = (r - 1) * (PER / 2) * 1 - PER + o * PER + 0, x = X + 110 + c * 214 + (r % 2 ? 107 : 0); return y > y0 - 150 && y < y1 + 150 && x < X + WW + 70 && <g key={`${r}${c}`} transform={`translate(${x} ${y}) rotate(${r % 2 ? 14 : -10}) scale(0.82)`}><Motif k={(c + (r % 2) * 2) % 3} l={l} /></g>; }))}</g>)}
  </g>
);
export const F481PackagingWeb: React.FC = () => {
  const t = useT(), K = 6, o = (t * K) % 1; // K tile setiap loop
  // corak berulang setiap 2 baris = PER
  const Roller: React.FC<{y: number; c: string; l: L}> = ({y, c, l}) => (
    <g><rect x={X - 60} y={y - 54} width={WW + 120} height={108} rx={16} fill={NV} opacity={0.22} transform="translate(0 22)" style={{mixBlendMode: 'multiply'}} />
      <rect x={X - 120} y={y - 18} width={WW + 240} height={36} rx={18} fill={NV} /><rect x={X - 60} y={y - 54} width={WW + 120} height={108} rx={16} fill={c} />
      <clipPath id={`r${l}`}><rect x={X - 60} y={y - 54} width={WW + 120} height={108} rx={16} /></clipPath><g clipPath={`url(#r${l})`}>
        {Array.from({length: 10}, (_, i) => { const a = (i / 10 + t * 2) % 1, th = a * Math.PI * 2; if (Math.cos(th) < 0) return null; const yy = y - 54 * Math.sin(-th) , s = Math.cos(th); return <g key={i} opacity={0.4 + 0.4 * s}>{Array.from({length: 5}, (_, q) => <g key={q} transform={`translate(${X + 60 + q * 195 + (i % 2) * 96} ${yy}) scale(0.5 ${0.5 * s})`}><Motif k={(q + i) % 3} l={2} /></g>)}</g>; })}
        <rect x={X - 60} y={y - 54} width={WW + 120} height={108} fill="url(#cyl)" /><rect x={X - 60} y={y - 54} width={WW + 120} height={108} fill="url(#ht)" opacity={0.5} /></g>
      <rect x={X - 60} y={y - 38} width={WW + 120} height={12} fill="#fff" opacity={0.4} />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d < 0 ? X - 96 : X + WW + 96} ${y})`}><circle r={52} fill={PP} stroke={NV} strokeWidth={9} /><g transform={`rotate(${t * 360 * 2})`}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cy={-29} r={7} fill={NV} transform={`rotate(${i * 72})`} />)}</g><circle r={11} fill={c} stroke={NV} strokeWidth={5} /></g>)}</g>
  );
  return (
    <AbsoluteFill style={{background: PP}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="cyl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={NV} stopOpacity="0.55" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.25" /><stop offset="1" stopColor={NV} stopOpacity="0.6" /></linearGradient>
          <pattern id="ht" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="5" cy="5" r="1.8" fill={NV} opacity="0.5" /></pattern><pattern id="h2" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="9" cy="9" r="4.4" fill={YE} /></pattern>
          <pattern id="gr" width="200" height="200" patternUnits="userSpaceOnUse">{Array.from({length: 150}, (_, i) => <circle key={i} cx={(i * 61.7) % 200} cy={(i * 127.3) % 200} r={0.7 + (i % 4) * 0.4} fill={i % 3 ? PP : NV} opacity={0.35} />)}</pattern>
        </defs>
        <circle cx={330} cy={860} r={430} fill="url(#h2)" /><path d="M0 980H1920V1080H0Z" fill={YE} style={{mixBlendMode: 'multiply'}} />
        <path d={`M${X - 170} 60H${X + WW + 170}V1080H${X - 170}Z`} fill={PK} opacity={0.16} />
        {[X - 150, X + WW + 110].map((x) => <rect key={x} x={x} y={40} width={40} height={1040} fill={NV} />)}
        <rect x={X} y={-20} width={WW} height={1120} fill={NV} opacity={0.2} transform="translate(20 0)" style={{mixBlendMode: 'multiply'}} />
        <Web id="w0" y0={-10} y1={RY[0]} n={0} o={o} /><Web id="w1" y0={RY[0]} y1={RY[1]} n={1} o={o} /><Web id="w2" y0={RY[1]} y1={RY[2]} n={2} o={o} /><Web id="w3" y0={RY[2]} y1={1090} n={3} o={o} />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${X + 12} ${((i * 160 + o * PER * 1) % 1120) - 20}v36M${X + WW - 12} ${((i * 160 + o * PER) % 1120) - 20}v36`} stroke={NV} strokeWidth={0} />)}
        <Roller y={RY[0]} c={PK} l={0} /><Roller y={RY[1]} c={GR} l={1} /><Roller y={RY[2]} c="#5b78cf" l={2} />
        {/* tin dakwat kiri */}
        {[[150, PK, 0], [330, GR, 0.33], [510, '#5b78cf', 0.66]].map(([x, c, p], i) => <g key={i} transform={`translate(${x} 980)`}><rect x={-70} y={-150} width={140} height={150} rx={8} fill={NV} transform="translate(9 0)" opacity={0.35} /><rect x={-70} y={-150} width={140} height={150} rx={8} fill={PP} stroke={NV} strokeWidth={7} /><rect x={-66} y={-100} width={132} height={60} fill={c as string} /><path d="M0 -50C-24 -66 -20 -88 0 -96C20 -88 24 -66 0 -50Z" fill={PP} /><ellipse cy={-150} rx={70} ry={18} fill={c as string} stroke={NV} strokeWidth={7} /><path d={`M-40 ${-152}q20 ${8 * wave(t, 2, p as number)} 40 0t40 0`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} /></g>)}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
