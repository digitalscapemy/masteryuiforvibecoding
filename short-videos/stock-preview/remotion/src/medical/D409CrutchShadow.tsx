import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Still life: sepasang tongkat ketiak bersandar pada dinding terakota, bayang tingkap dan dedaun menyapu perlahan. Ruang kiri. */
const PLAS = (() => { const r = mulberry32(4); return Array.from({length: 260}, () => ({x: r() * W, y: r() * 850, w: 40 + r() * 160, h: 3 + r() * 9, a: -30 + r() * 60, o: 0.04 + r() * 0.08, d: r() > 0.5})); })();
const Crutch: React.FC<{sh?: string}> = ({sh}) => {
  const w = sh ?? 'url(#wd)', d = sh ?? '#7a4a28', p = sh ?? 'url(#pd)', g = sh ?? '#2f3d46';
  return <g strokeLinecap="round" fill="none"><path d="M-50 -690C-50 -500 -46 -380 -9 -210" stroke={w} strokeWidth={22} /><path d="M50 -690C50 -500 46 -380 9 -210" stroke={d} strokeWidth={22} /><path d="M46 -690C46 -500 42 -380 5 -210" stroke={w} strokeWidth={15} /><path d="M0 -270V-30" stroke={w} strokeWidth={24} />{!sh && <path d="M8 -260V-34" stroke="#8a5530" strokeWidth={6} opacity={0.6} />}
    <path d="M-48 -460H48" stroke={g} strokeWidth={34} />{!sh && <path d="M-40 -468H40" stroke="#5d727d" strokeWidth={7} />}<path d="M-70 -704C-30 -686 30 -686 70 -704" stroke={p} strokeWidth={46} />{!sh && <path d="M-68 -716C-30 -700 30 -700 68 -716" stroke="#f0a98a" strokeWidth={9} opacity={0.8} />}
    <path d="M0 -34V-4" stroke={g} strokeWidth={40} />{!sh && [-262, -226, -120, -86].map((y) => <circle key={y} cy={y} r={7} fill="#e9d9b8" stroke="#6b4022" strokeWidth={3} />)}</g>;
};
const Frond: React.FC<{x: number; y: number; r: number; s: number; t: number; ph: number}> = ({x, y, r, s, t, ph}) => <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 2, ph) * 4}) scale(${s})`}>{Array.from({length: 13}, (_, i) => { const u = i / 12, px = u * 420, py = -Math.sin(u * 2) * 70, l = 150 * Math.sin(0.35 + u * 2.4); return <g key={i} transform={`translate(${px} ${py}) rotate(${u * 34 + wave(t, 3, ph + u * 0.3) * 3})`}><path d={`M0 0C${l * 0.3} ${-l * 0.36} ${l * 0.8} ${-l * 0.66} ${l} ${-l * 0.86}C${l * 0.7} ${-l * 0.36} ${l * 0.4} ${-l * 0.06} 0 0ZM0 0C${l * 0.3} ${l * 0.36} ${l * 0.8} ${l * 0.66} ${l} ${l * 0.86}C${l * 0.7} ${l * 0.36} ${l * 0.4} ${l * 0.06} 0 0Z`} /></g>; })}<path d="M-60 0Q200 -110 420 -64" stroke="#8f3f28" strokeWidth={8} fill="none" /></g>;
export const D409CrutchShadow: React.FC = () => {
  const t = useT(), s = wave(t, 1), sk = -18 + s * 7, dx = s * 130;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e58b62" /><stop offset="0.6" stopColor="#d3704a" /><stop offset="1" stopColor="#b9573a" /></linearGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c99a72" /><stop offset="1" stopColor="#a87350" /></linearGradient>
        <linearGradient id="wd" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="60" y2="0"><stop offset="0" stopColor="#f0c68c" /><stop offset="0.6" stopColor="#d79f5f" /><stop offset="1" stopColor="#b77a42" /></linearGradient>
        <linearGradient id="pd" gradientUnits="userSpaceOnUse" x1="-90" y1="0" x2="90" y2="0"><stop offset="0" stopColor="#d96f52" /><stop offset="1" stopColor="#8f3a2c" /></linearGradient>
        <linearGradient id="pt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fbf1e2" /><stop offset="0.55" stopColor="#e6cfb4" /><stop offset="1" stopColor="#b08c6e" /></linearGradient>
        <clipPath id="wc"><rect width={W} height={866} /></clipPath><clipPath id="fc"><rect y={866} width={W} height={214} /></clipPath>
      </defs>
      <rect width={W} height={866} fill="url(#wl)" />
      {PLAS.map((p, i) => <ellipse key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`} rx={p.w} ry={p.h} fill={p.d ? '#fff' : '#7d2f1c'} opacity={p.o} />)}
      <rect y={866} width={W} height={214} fill="url(#fl)" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${i * 300 - 100} 1080L${i * 210 + 180} 866`} stroke="#8a5a3a" strokeWidth={3} opacity={0.4} />)}<rect y={838} width={W} height={30} fill="#f2ddc4" /><rect y={862} width={W} height={7} fill="#9a5b3d" opacity={0.6} />
      {/* cahaya tingkap di dinding */}
      <g clipPath="url(#wc)"><g transform={`translate(${900 + dx} 0) skewX(${sk})`} fill="#ffe0a8" opacity={0.62}>{[0, 1, 2].map((i) => [0, 1, 2].map((j) => <rect key={`${i}${j}`} x={i * 270} y={60 + j * 262} width={246} height={240} />))}</g>
        <g fill="#c9623f" opacity={0.85}><Frond x={1010 + dx * 0.8} y={60} r={34} s={1} t={t} ph={0} /><Frond x={1900 + dx * 0.8} y={120} r={150} s={0.95} t={t} ph={0.4} /></g>
        {/* bayang tongkat pada dinding */}
        <g opacity={0.4} transform={`translate(${1310 + 60 + s * 26} 868) skewX(${-8 - s * 5}) rotate(5)`}><Crutch sh="#5e1f14" /></g><g opacity={0.4} transform={`translate(${1550 + 60 + s * 26} 868) skewX(${-8 - s * 5}) rotate(8)`}><Crutch sh="#5e1f14" /></g></g>
      <g clipPath="url(#fc)"><path d={`M${760 + dx} 1080L${880 + dx} 866H${1140 + dx}L${1080 + dx} 1080ZM${1110 + dx} 1080L${1166 + dx} 866H${1430 + dx}L${1430 + dx} 1080ZM${1460 + dx} 1080L${1456 + dx} 866H${1716 + dx}L${1770 + dx} 1080Z`} fill="#ffe0a8" opacity={0.5} /></g>
      {/* pasu */}
      <g transform="translate(1790 960)"><ellipse cx={34} cy={6} rx={130} ry={18} fill="#5e2f1c" opacity={0.45} />{[-60, -34, -10, 14, 40, 66].map((a, i) => <g key={i} transform={`translate(0 -190) rotate(${a + wave(t, 2, i * 0.15) * 2.5})`}><path d="M0 0C-34 -80 -30 -190 0 -260C30 -190 34 -80 0 0Z" fill={i % 2 ? '#3f6b4b' : '#578a5e'} /><path d="M0 -4V-230" stroke="#2f5239" strokeWidth={4} /></g>)}<path d="M-92 -200H92L66 0H-66Z" fill="url(#pt)" /><path d="M-100 -214H100V-182H-100Z" fill="#fff6e8" /><path d="M20 -182H100V-196H30Z" fill="#c5a486" opacity={0.6} /></g>
      <ellipse cx={1260} cy={962} rx={90} ry={11} fill="#5e2f1c" opacity={0.45} /><ellipse cx={1510} cy={974} rx={90} ry={11} fill="#5e2f1c" opacity={0.45} />
      <g transform={`translate(1240 958) rotate(${5})`}><Crutch /></g><g transform={`translate(1490 970) rotate(${8})`}><Crutch /></g>
      {/* topi & kasut kain */}
      <g transform="translate(960 960)"><ellipse cx={20} cy={8} rx={170} ry={14} fill="#5e2f1c" opacity={0.4} />{[[-70, 0], [70, 6]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-66 0C-74 -56 -40 -76 -12 -66C16 -34 66 -40 78 -6V4H-66Z" fill={i ? '#eef0e6' : '#fdfbf1'} /><path d="M-68 -2H80V12H-68Z" fill="#cfd6cb" /><path d="M-10 -62L10 -44M2 -66L24 -42M-30 -40L-14 -20" stroke="#2f3d46" strokeWidth={5} strokeLinecap="round" /><path d="M-60 -34C-50 -26 -40 -22 -28 -4" stroke="#d96f52" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}</g>
      {Array.from({length: 30}, (_, i) => { const r = mulberry32(i + 70), u = (r() + t) % 1; return <circle key={i} cx={760 + r() * 1000 + wave(t, 1, r()) * 40} cy={820 - u * 700} r={1.6 + r() * 2.6} fill="#fff0c9" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
    </svg></AbsoluteFill>
  );
};
