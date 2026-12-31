import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mangkuk tingkat enamel, pandangan terurai: tingkat naik berasingan menunjukkan juadah iftar, kemudian bercantum semula. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(391);
const E1 = '#1f7a68', E2 = '#0f4f47', EL = '#4fb39a', CR = '#fbf0d8', RED = '#d9503c', YE = '#f3b640';
const RX = 176, RY = 48, HT = 104, CX = 720;
const RICE = N(130, () => { const a = r() * TAU, d = Math.sqrt(r()); return {x: Math.cos(a) * d * 140, y: Math.sin(a) * d * 32 - (1 - d) * 34, a: r() * 180, c: r()}; });
const ease = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * u * (u * (u * 6 - 15) + 10); };
const bounce = (x: number) => { const u = Math.min(1, Math.max(0, x)); return 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2; };
const Food: React.FC<{k: number; t: number}> = ({k, t}) => {
  if (k === 0) return <g><ellipse rx={154} ry={39} fill="#e9dcc0" /><path d="M-140 0C-120 -40 -50 -52 0 -52C50 -52 120 -40 140 0C90 24 -90 24 -140 0Z" fill="#fff8e6" />{RICE.map((q, i) => <ellipse key={i} cx={q.x} cy={q.y} rx={8} ry={3} transform={`rotate(${q.a} ${q.x} ${q.y})`} fill={q.c > 0.8 ? '#f3b640' : q.c > 0.4 ? '#ffffff' : '#e6d6b4'} />)}<path d="M20 -44C34 -64 60 -62 70 -48C54 -40 36 -38 20 -44ZM8 -46C-4 -66 -30 -66 -38 -52C-24 -44 -6 -42 8 -46Z" fill="#4f9a4a" /></g>;
  if (k === 1) return <g><ellipse rx={154} ry={39} fill="#a8431c" /><ellipse cx={-10} cy={-3} rx={140} ry={32} fill="#d9692a" />{[[-82, -4, 34], [-14, -14, 40], [62, -6, 36], [16, 12, 30], [-52, 14, 26]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + wave(t, 2, i * 0.2) * 1.5})`}><path d={`M${-s} 4C${-s} ${-s * 0.7} ${s} ${-s * 0.8} ${s} 2C${s * 0.8} ${s * 0.4} ${-s * 0.8} ${s * 0.44} ${-s} 4Z`} fill="#7a3216" /><path d={`M${-s * 0.7} -4C${-s * 0.5} ${-s * 0.5} ${s * 0.4} ${-s * 0.56} ${s * 0.6} -5`} stroke="#c9743c" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}{N(12, (i) => <ellipse key={i} cx={-120 + i * 22} cy={((i * 37) % 40) - 18} rx={6} ry={3} fill={i % 3 ? '#ffb24a' : '#4f9a4a'} />)}</g>;
  if (k === 2) return <g><ellipse rx={154} ry={39} fill="#3f7a3a" />{N(15, (i) => { const a = (i / 15) * TAU, d = i % 2 ? 100 : 58; return <path key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d * 0.25 - 8}) rotate(${a * 57 + 20})`} d="M-34 0C-20 -22 20 -22 34 0C18 14 -18 14 -34 0Z" fill={['#6fb04a', '#4f9440', '#8fc862'][i % 3]} stroke="#356a30" strokeWidth={2} />; })}{N(9, (i) => <g key={i} transform={`translate(${-96 + i * 24} ${((i * 29) % 34) - 26})`}>{i % 2 ? <circle r={13} fill="#e8472f" /> : <ellipse rx={16} ry={9} fill="#ff9a3c" />}<circle cx={-3} cy={-3} r={4} fill="#fff" opacity={0.45} /></g>)}</g>;
  return <g><ellipse rx={154} ry={39} fill="#5a2a1c" />{N(9, (i) => { const x = [-96, -34, 30, 94, -66, 0, 64, -30, 34][i], y = [-4, 4, 4, -4, -22, -18, -22, -40, -40][i]; return <g key={i} transform={`translate(${x} ${y})`}><path d="M-32 6L0 -12L32 6L0 24Z" fill={i % 3 === 0 ? '#f58fa8' : i % 3 === 1 ? '#8fcf8a' : '#fff0cf'} /><path d="M-32 6L0 24V36L-32 18Z" fill={i % 3 === 0 ? '#c95a78' : i % 3 === 1 ? '#559a58' : '#d9b98a'} /><path d="M32 6L0 24V36L32 18Z" fill={i % 3 === 0 ? '#a8405e' : i % 3 === 1 ? '#3f7a45' : '#b8945f'} /></g>; })}</g>;
};
const Tier: React.FC<{y: number; k: number; t: number; o: number; tilt: number}> = ({y, k, t, o, tilt}) => (
  <g transform={`translate(${CX} ${y}) rotate(${tilt})`}>
    {/* mulut belakang + isi */}
    <ellipse rx={RX} ry={RY} fill={E2} /><ellipse rx={RX - 9} ry={RY - 5} fill={CR} /><ellipse cy={4} rx={RX - 17} ry={RY - 8} fill="#d9c8a4" /><g opacity={1}><Food k={k} t={t} /></g>
    {/* wap */}
    {o > 0.3 && k < 2 && N(4, (i) => { const u = (t * 2 + i / 4 + k * 0.13) % 1; return <path key={i} d={`M${-78 + i * 52 + Math.sin(u * 6 + i) * 8} ${-44 - u * 74}q-13 -13 0 -26t0 -26`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.62 * Math.sin(u * Math.PI) * Math.min(1, (o - 0.3) * 2)} />; })}
    {/* badan depan */}
    <path d={`M${-RX} 0A${RX} ${RY} 0 0 0 ${RX} 0L${RX - 8} ${HT}A${RX - 8} ${RY - 2} 0 0 1 ${-RX + 8} ${HT}Z`} fill="url(#en)" /><path d={`M${-RX} 0A${RX} ${RY} 0 0 0 ${RX} 0V9A${RX} ${RY} 0 0 1 ${-RX} 9Z`} fill={CR} /><path d={`M${-RX + 7} ${HT - 12}A${RX - 7} ${RY - 2} 0 0 0 ${RX - 7} ${HT - 12}L${RX - 8} ${HT}A${RX - 8} ${RY - 2} 0 0 1 ${-RX + 8} ${HT}Z`} fill={CR} opacity={0.9} />
    {/* bunga enamel */}
    {N(5, (i) => { const a = (i - 2) * 0.52, x = Math.sin(a) * (RX - 4), yy = 52 + Math.cos(a) * RY * 0.96, s = Math.cos(a); return <g key={i} transform={`translate(${x} ${yy}) scale(${s} 1)`}>{i % 2 ? <path transform="translate(-3 0) scale(0.24) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={YE} /> : <g>{N(6, (q) => <ellipse key={q} cy={-15} rx={8.4} ry={13} transform={`rotate(${q * 60})`} fill={i === 2 ? RED : CR} />)}<circle r={7} fill={YE} /></g>}</g>; })}
    <path d={`M${-RX + 26} ${30}L${-RX + 32} ${HT + 6}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.42} />
    {[-1, 1].map((s) => <path key={s} d={`M${s * (RX - 2)} 26h${s * 26}v44h${-s * 24}`} fill="none" stroke="#c9ccd2" strokeWidth={11} strokeLinejoin="round" />)}
  </g>
);
export const M391TiffinStack: React.FC = () => {
  const t = useT();
  const op = (i: number) => { const d = i * 0.025, a = (t - 0.06 - d + 1) % 1; return a < 0.62 ? bounce(a / 0.2) : 1 - ease((a - 0.62) / 0.2); };
  // indeks 0 = paling bawah
  const G = 74, base = 868 - HT, ys = N(4, (i) => base - i * HT - (N(i, (q) => op(3 - q)).reduce((a, b) => a + b, 0)) * G + 40 - 0), lidY = ys[3] - op(0) * 92, H0 = op(0);
  const fy = 40 - H0 * 150;
  return (
    <AbsoluteFill style={{background: '#f2a63b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="en" x1="0" x2="1"><stop offset="0" stopColor={E2} /><stop offset="0.24" stopColor={EL} /><stop offset="0.5" stopColor={E1} /><stop offset="1" stopColor={E2} /></linearGradient><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc861" /><stop offset="1" stopColor="#ef9428" /></linearGradient><linearGradient id="mt" x1="0" x2="1"><stop offset="0" stopColor="#8f949c" /><stop offset="0.4" stopColor="#f4f5f7" /><stop offset="1" stopColor="#80858e" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={CX} cy={500} r={470 + wave(t, 1) * 8} fill="#ffd98a" opacity={0.75} /><circle cx={CX} cy={500} r={360 + wave(t, 1, 0.2) * 8} fill="#ffe9b8" opacity={0.8} />
        <g transform={`translate(${CX} 500) rotate(${t * 45})`}>{N(24, (i) => <path key={i} transform={`rotate(${i * 15}) translate(0 -512)`} d={i % 3 ? 'M0 -9L9 0L0 9L-9 0Z' : 'M0 -26L7 -7L26 0L7 7L0 26L-7 7L-26 0L-7 -7Z'} fill={i % 3 ? '#fff3d0' : RED} opacity={0.85} />)}</g>
        <rect y={940} width={W} height={150} fill="#b8492c" /><rect y={940} width={W} height={12} fill="#e0745a" />{N(24, (i) => <path key={i} d={`M${i * 84 - 20} 1036l26 -30l26 30l-26 30z`} fill="none" stroke="#e0745a" strokeWidth={6} opacity={0.6} />)}
        <ellipse cx={CX + 14} cy={966} rx={260} ry={30} fill="#5a1c10" opacity={0.5} />
        {/* garis panduan terurai */}
        {[-RX - 24, RX + 24].map((x) => <path key={x} d={`M${CX + x} ${lidY + 20}V${ys[0] + 60}`} stroke="#5a1c10" strokeWidth={4} strokeDasharray="4 16" strokeLinecap="round" opacity={0.55 * H0} />)}
        {/* pemegang belakang */}
        {[-1, 1].map((s) => <path key={s} d={`M${CX + s * (RX + 26)} ${ys[0] + 84}V${ys[0] + 26}`} stroke="url(#mt)" strokeWidth={15} strokeLinecap="round" />)}
        {[0, 1, 2, 3].map((i) => <Tier key={i} y={ys[i]} k={i} t={t} o={op(3 - i)} tilt={wave(t, 2, i * 0.2) * 1.1 * op(3 - i)} />)}
        {/* penutup + bingkai */}
        <g transform={`translate(${CX} ${lidY}) rotate(${wave(t, 2, 0.4) * 1.6 * H0})`}><path d={`M${-RX - 4} 0A${RX + 4} ${RY + 2} 0 0 0 ${RX + 4} 0C${RX - 20} -52 90 -78 0 -78C-90 -78 ${-RX + 20} -52 ${-RX - 4} 0Z`} fill="url(#en)" /><path d={`M${-RX - 4} 0A${RX + 4} ${RY + 2} 0 0 0 ${RX + 4} 0V12A${RX + 4} ${RY + 2} 0 0 1 ${-RX - 4} 12Z`} fill={CR} /><path d="M-116 -30C-80 -58 -30 -64 10 -64" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.45} />{N(5, (i) => <g key={i} transform={`translate(${-92 + i * 46} ${-18 + Math.abs(i - 2) * -7})`}>{N(6, (q) => <ellipse key={q} cy={-9} rx={5} ry={8} transform={`rotate(${q * 60}) `} fill={i % 2 ? CR : RED} />)}<circle r={4} fill={YE} /></g>)}<ellipse cy={-80} rx={22} ry={9} fill={E2} /><circle cy={-94} r={19} fill={YE} /><circle cx={-6} cy={-100} r={6} fill="#fff6dc" /></g>
        {[-1, 1].map((s) => <path key={s} d={`M${CX + s * (RX + 26)} ${lidY + 70}V${lidY - 24 + fy * 0.2}`} stroke="url(#mt)" strokeWidth={15} strokeLinecap="round" />)}
        <path d={`M${CX - RX - 26} ${lidY - 20}C${CX - RX - 26} ${lidY - 140} ${CX - 90} ${lidY - 154} ${CX} ${lidY - 154}C${CX + 90} ${lidY - 154} ${CX + RX + 26} ${lidY - 140} ${CX + RX + 26} ${lidY - 20}`} stroke="url(#mt)" strokeWidth={15} fill="none" strokeLinecap="round" /><rect x={CX - 66} y={lidY - 170} width={132} height={32} rx={16} fill="#8a4a24" /><rect x={CX - 58} y={lidY - 166} width={116} height={9} rx={4} fill="#c98a54" />
        {/* sudu garfu dan gelas di sisi */}
        <g transform="translate(330 940)"><path d="M-46 -150H46L34 0H-34Z" fill="#fff" opacity={0.42} /><path d={`M-41 ${-104 + wave(t, 2) * 3}Q0 ${-96} 41 ${-104 - wave(t, 2) * 3}L33 -4H-33Z`} fill="#e8567a" opacity={0.92} />{N(3, (i) => <rect key={i} x={-26 + i * 18} y={-92 + (i % 2) * 18 + wave(t, 2, i * 0.3) * 4} width={21} height={21} rx={4} fill="#fff" opacity={0.5} transform={`rotate(${i * 22} ${-16 + i * 18} -82)`} />)}<path d="M-34 -138L-27 -20" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.7} /><path d="M14 -128L34 -206" stroke={RED} strokeWidth={9} strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
