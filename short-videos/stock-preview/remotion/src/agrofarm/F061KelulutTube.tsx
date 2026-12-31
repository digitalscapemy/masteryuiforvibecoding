import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Corong resin sarang kelulut pada batang log: lebah kecil hitam terbang keluar masuk, pengawal berbaris di bibir corong. */
type P = [number, number];
const r = mulberry32(61);
const MX = 1080, MY = 470, RX = 78, RY = 168, TILT = -12;
const BOK = Array.from({length: 44}, () => ({x: 300 + r() * 1700, y: r() * H, s: 40 + r() * 150, c: ['#8fb84a', '#c6d76a', '#5c8f3d', '#e6e69a', '#3f7340'][Math.floor(r() * 5)], o: 0.1 + r() * 0.24, ph: r()}));
const BARK = Array.from({length: 150}, () => ({x: -30 + r() * 520, y: r() * H, l: 60 + r() * 260, w: 3 + r() * 15, c: ['#2a1b14', '#5d4231', '#80604a', '#a78363', '#3a261b'][Math.floor(r() * 5)], b: r() * 30 - 15, o: 0.35 + r() * 0.5}));
const MOSS = Array.from({length: 420}, () => ({x: 40 + r() * 430, y: 700 + r() * 380 + (r() > 0.6 ? -520 * r() : 0), s: 4 + r() * 13, c: ['#5d7d2f', '#7fa03f', '#45611f', '#a3bd5a'][Math.floor(r() * 4)]}));
/** Paksi corong: lengkung dari log ke mulut; jejari membesar macam trompet. */
const ax = (u: number): P => { const v = 1 - u; return [v * v * 400 + 2 * u * v * 760 + u * u * MX, v * v * 640 + 2 * u * v * 640 + u * u * MY]; };
const rad = (u: number) => 74 + 20 * (1 - u) ** 3 * 4 - 26 * Math.sin(u * Math.PI) + (RY - 74) * Math.pow(u, 3.2);
const LUMPS = Array.from({length: 520}, () => { const u = Math.pow(r(), 0.8), a = r() * Math.PI, c = ax(u), R = rad(u), k = Math.cos(a); return {u, k, x: c[0] + k * R * 0.22 * u + (r() - 0.5) * 16, y: c[1] + k * R, s: (5 + r() * 15) * (0.6 + 0.5 * Math.sin(a)), h: k}; }).sort((a, b) => a.u - b.u);
const TUBE = (() => { const top: P[] = [], bot: P[] = []; for (let i = 0; i <= 24; i++) { const u = i / 24, c = ax(u), R = rad(u), s = Math.sin((TILT * Math.PI) / 180) * u, k = Math.cos((TILT * Math.PI) / 180 * u); top.push([c[0] + R * s, c[1] - R * k]); bot.unshift([c[0] - R * s, c[1] + R * k]); } return 'M' + [...top, ...bot].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'; })();

const Bee: React.FC<{t: number; ph: number; walk?: boolean}> = ({t, ph, walk}) => {
  const fl = Math.sin(TAU * (t * 90 + ph)), fold = walk ? 0 : 1;
  return (
    <g>
      {[-1, 1].map((s) => <path key={s} d={`M6 ${10}q${s * 10 - 4} 16 ${s * 18 - 8} ${28 + wave(t, 6, ph + s * 0.2) * 3}M-6 10q${s * 6 - 8} 14 ${s * 12 - 18} 30`} stroke="#120c0a" strokeWidth={3.4} fill="none" strokeLinecap="round" />)}
      <circle cx={-15} cy={36} r={4.5} fill="#f1b22f" />
      <path d="M-4 -4C-22 -16 -54 -12 -62 4C-54 18 -22 16 -4 8Z" fill="url(#abd)" /><path d="M-22 -10V12M-34 -11V13M-46 -8V11" stroke="#8a6238" strokeWidth={3} opacity={0.7} />
      <ellipse cx={8} cy={0} rx={18} ry={15} fill="#1c1310" /><ellipse cx={6} cy={-6} rx={12} ry={6} fill="#6b5140" opacity={0.8} />
      <ellipse cx={30} cy={3} rx={12} ry={12.5} fill="#150e0c" /><ellipse cx={34} cy={-1} rx={6} ry={8} fill="#4c3a36" /><circle cx={35} cy={-4} r={2} fill="#fff" />
      <path d={`M36 -6q12 -10 ${20} ${-16 + wave(t, 5, ph) * 4}M38 0q14 -4 22 ${-8 + wave(t, 5, ph + 0.3) * 4}`} stroke="#120c0a" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      {fold ? <g opacity={0.62}><path transform={`rotate(${-24 + fl * 34} 4 -10)`} d="M4 -10C-6 -40 -38 -72 -58 -66C-62 -42 -26 -14 4 -10Z" fill="#f4f6e6" stroke="#8d8a6c" strokeWidth={1.6} /><path transform={`rotate(${14 - fl * 30} 4 -10)`} d="M4 -10C-6 -40 -38 -72 -58 -66C-62 -42 -26 -14 4 -10Z" fill="#fffdea" stroke="#8d8a6c" strokeWidth={1.6} /></g>
        : <path d="M8 -12C-20 -26 -66 -20 -78 -4C-60 6 -20 2 8 -8Z" fill="#fffbe2" opacity={0.6} stroke="#8d8a6c" strokeWidth={1.4} />}
    </g>
  );
};
/** Laluan terbang: masuk (dir 1) atau keluar (dir -1) antara mulut corong dan tepi kanan. */
const FLY = Array.from({length: 10}, (_, i) => ({ph: i / 10 + r() * 0.03, dir: i % 5 < 3 ? 1 : -1, ex: 1500 + r() * 560, ey: -60 + ((i * 3) % 10) * 122 + r() * 60, bx: 1330 + r() * 160, by: (r() - 0.5) * 760, s: 0.78 + r() * 0.6, k: 2 + (i % 3)}));

export const F061KelulutTube: React.FC = () => {
  const t = useT(), sway = wave(t, 1) * 0.5;
  const bee = (f: (typeof FLY)[0], i: number) => {
    const p = (t * 2 + f.ph) % 1, u = f.dir > 0 ? 1 - p : p, e = Math.pow(u, 0.9);
    const at = (v: number): P => { const w = 1 - v; return [w * w * (MX + 14) + 2 * v * w * f.bx + v * v * f.ex + 90, w * w * MY + 2 * v * w * (MY + f.by) + v * v * f.ey + Math.sin(TAU * (v * f.k + f.ph)) * 34 * Math.sin(v * Math.PI)]; };
    const a = at(e), b = at(Math.max(0, e - 0.02)), an = Math.atan2(a[1] - b[1], a[0] - b[0]) * f.dir, face = f.dir > 0 ? -1 : 1, sc = f.s * Math.min(1, 0.25 + u * 6) * Math.min(1, u * 14);
    return u > 0.004 && <g key={i} transform={`translate(${a[0] - 90 * Math.min(1, u * 0 + 1)} ${a[1]}) scale(${face * sc} ${sc}) rotate(${Math.max(-40, Math.min(40, (an * 180) / Math.PI * (f.dir > 0 ? 1 : 1)))})`}><Bee t={t} ph={f.ph} /></g>;
  };
  return (
    <AbsoluteFill style={{background: '#3b5a2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#aac65c" /><stop offset="0.45" stopColor="#6f9b46" /><stop offset="1" stopColor="#23462c" /></linearGradient>
          <radialGradient id="bk"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f130d" /><stop offset="0.5" stopColor="#5d412f" /><stop offset="0.85" stopColor="#8b6a4e" /><stop offset="1" stopColor="#3a271b" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0.1" y2="1"><stop offset="0" stopColor="#d9a45c" /><stop offset="0.25" stopColor="#8a4f22" /><stop offset="0.7" stopColor="#3c1e10" /><stop offset="1" stopColor="#1b0d08" /></linearGradient>
          <radialGradient id="mo" cx="0.35" cy="0.5" r="0.7"><stop offset="0" stopColor="#050202" /><stop offset="0.65" stopColor="#1d0d07" /><stop offset="1" stopColor="#6e3a16" /></radialGradient>
          <linearGradient id="abd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b4030" /><stop offset="1" stopColor="#120b08" /></linearGradient>
          <radialGradient id="lum" cx="0.35" cy="0.25" r="0.8"><stop offset="0" stopColor="#ffd08a" /><stop offset="0.3" stopColor="#b4682c" /><stop offset="1" stopColor="#3a1b0d" /></radialGradient>
          <radialGradient id="lum2" cx="0.35" cy="0.25" r="0.8"><stop offset="0" stopColor="#9a5a2a" /><stop offset="0.4" stopColor="#51290f" /><stop offset="1" stopColor="#1a0b06" /></radialGradient>
          <clipPath id="lc"><path d="M-20 -20H470C500 160 450 320 486 520C512 720 456 880 490 1100H-20Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOK.map((b, i) => <g key={i} opacity={b.o * (1 + 0.35 * wave(t, 1 + (i % 2), b.ph))} transform={`translate(${b.x + wave(t, 1, b.ph) * 26} ${b.y + wave(t, 1, b.ph + 0.3) * 16})`}><circle r={b.s} fill={b.c} /><circle r={b.s} fill="url(#bk)" opacity={0.5} /></g>)}
        <g clipPath="url(#lc)"><rect x={-20} width={540} height={H} fill="url(#lg)" />
          {BARK.map((b, i) => <path key={i} d={`M${b.x} ${b.y}q${b.b} ${b.l / 2} 0 ${b.l}`} stroke={b.c} strokeWidth={b.w} opacity={b.o} fill="none" strokeLinecap="round" />)}
          <ellipse cx={420} cy={660} rx={190} ry={230} fill="#140b07" opacity={0.45} />
          {MOSS.map((m, i) => <ellipse key={i} cx={m.x} cy={m.y} rx={m.s * 1.3} ry={m.s * 0.8} fill={m.c} opacity={0.8} />)}
        </g>
        <path d="M470 -20C500 160 450 320 486 520C512 720 456 880 490 1100" stroke="#d7b487" strokeWidth={6} fill="none" opacity={0.6} />
        <g transform={`rotate(${sway} 420 640)`}>
          <g clipPath="url(#lc)"><path d={TUBE} fill="#0e0604" opacity={0.5} transform="translate(-10 44)" /></g>
          <path d={TUBE} fill="url(#tb)" />
          {LUMPS.map((l, i) => <ellipse key={i} cx={l.x} cy={l.y} rx={l.s * 1.25} ry={l.s * 0.9} fill={l.h < 0.05 ? 'url(#lum)' : 'url(#lum2)'} opacity={0.9} />)}
          <g transform={`translate(${MX} ${MY}) rotate(${TILT})`}>
            <ellipse rx={RX + 10} ry={RY + 12} fill="#2a120a" /><ellipse rx={RX} ry={RY} fill="url(#mo)" />
            {Array.from({length: 54}, (_, i) => { const a = (i / 54) * TAU, s = 11 + ((i * 7) % 5) * 1.8; return <ellipse key={i} cx={Math.cos(a) * (RX + 3)} cy={Math.sin(a) * (RY + 3)} rx={s} ry={s * 0.95} fill={Math.sin(a) < 0.25 ? 'url(#lum)' : 'url(#lum2)'} />; })}
            <path d={`M${-RX * 0.5} ${-RY * 0.86}A${RX} ${RY} 0 0 1 ${RX * 0.82} ${-RY * 0.6}`} stroke="#ffe3ae" strokeWidth={5} opacity={0.35 + 0.25 * wave(t, 1)} fill="none" strokeLinecap="round" />
            {/* pengawal di bibir */}
            {[-150, -112, -60, -18, 28, 66, 108, 150, 188].map((d, i) => { const a = ((d + wave(t, 1, i * 0.23) * 7) * Math.PI) / 180; return <g key={i} transform={`translate(${Math.cos(a) * (RX - 12)} ${Math.sin(a) * (RY - 16)}) rotate(${(i % 2 ? -16 : 12) + wave(t, 3, i * 0.31) * 9}) scale(${Math.cos(a) > 0 ? 0.62 : -0.62} 0.62)`}><Bee t={t} ph={i * 0.19} walk /></g>; })}
          </g>
        </g>
        {[[620, 512, 24], [800, 600, -12]].map(([x, y, a], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.5) * 46} ${y + wave(t, 1, i * 0.5) * -9}) rotate(${a * 0.3}) scale(${(wave(t, 1, i * 0.5 + 0.25) > 0 ? 1 : -1) * 0.9} 0.9)`}><Bee t={t} ph={i * 0.4} walk /></g>)}
        {FLY.map(bee)}
      </svg>
    </AbsoluteFill>
  );
};
