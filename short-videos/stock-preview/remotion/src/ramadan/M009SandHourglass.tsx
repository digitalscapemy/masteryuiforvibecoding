import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jam pasir: pasir turun membina kota kecil, kota runtuh, jam terbalik, kitar semula. */
const CX = 960, CY = 540, NK = 13, LEN = 372, RAD = 232;
// profil balang: s 0 (leher) .. LEN (tapak)
const half = (s: number) => { const u = Math.max(0, Math.min(1, s / LEN)); return NK + (RAD - NK) * Math.pow(Math.sin(Math.min(1, u * 1.28) * Math.PI / 2), 1.7) * (u > 0.8 ? Math.sqrt(Math.max(0, 1 - ((u - 0.8) / 0.2) ** 2)) * 0.32 + 0.68 : 1); };
const BULB = (() => { const l: string[] = [], r: string[] = []; for (let i = 0; i <= 60; i++) { const s = (i / 60) * LEN, w = half(s); l.push(`${-w.toFixed(1)} ${s.toFixed(1)}`); r.unshift(`${w.toFixed(1)} ${s.toFixed(1)}`); } return `M${l.join('L')}L${r.join('L')}Z`; })();
const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
// kota: [x, lebar, tinggi, jenis] 0 kotak 1 kubah 2 menara 3 kubah besar
const CITY: [number, number, number, number][] = [[-168, 34, 46, 0], [-134, 40, 76, 1], [-100, 15, 150, 2], [-72, 46, 66, 0], [-34, 26, 104, 0], [0, 84, 128, 3], [-52, 14, 196, 2], [52, 14, 196, 2], [36, 28, 96, 0], [76, 42, 72, 1], [106, 15, 146, 2], [136, 42, 62, 0], [170, 30, 42, 1]];
const GR = (() => { const r = mulberry32(3); return Array.from({length: 420}, () => ({x: (r() - 0.5) * 470, y: r() * 380, o: r(), s: 0.9 + r() * 1.5})); })();
const FAL = (() => { const r = mulberry32(5); return Array.from({length: 70}, () => ({p: r(), x: (r() - 0.5) * 12, s: 1.4 + r() * 2.2})); })();
const STAR = (() => { const r = mulberry32(9); return Array.from({length: 120}, () => ({x: r() * W, y: r() * 900, s: 0.8 + r() * 2, p: r()})); })();

const city = (g: number, base: number) => CITY.map(([x, w, h, k], i) => {
  const d = 0.05 + (Math.abs(x) / 180) * 0.32, q = ease((g - d) / 0.55), hh = h * q, y = base - hh + 4, a = x - w / 2, b = x + w / 2; if (q <= 0) return '';
  if (k === 0) return `M${a} ${base + 9}V${y}H${a + w * 0.2}V${y - 6 * q}H${a + w * 0.4}V${y}H${a + w * 0.6}V${y - 6 * q}H${a + w * 0.8}V${y}H${b}V${base + 9}Z`;
  if (k === 2) return `M${a} ${base + 9}V${y + 18 * q}H${a - 4}V${y + 10 * q}H${a}C${a} ${y - 2} ${x} ${y - 8} ${x} ${y - 26 * q}C${x} ${y - 8} ${b} ${y - 2} ${b} ${y + 10 * q}H${b + 4}V${y + 18 * q}H${b}V${base + 9}Z`;
  const r = w * 0.56 * q; return `M${a} ${base + 9}V${y + r}H${a - 2}C${a - 5} ${y + r * 0.2} ${x - w * 0.18} ${y - r * 0.2} ${x} ${y - r * 0.62}C${x + w * 0.18} ${y - r * 0.2} ${b + 5} ${y + r * 0.2} ${b + 2} ${y + r}H${b}V${base + 9}Z`;
}).join('');

export const M009SandHourglass: React.FC = () => {
  const t = (useT() + 0.4) % 1;
  const run = Math.min(1, t / 0.7), fall = ease((t - 0.7) / 0.09), flip = ease((t - 0.8) / 0.19), rot = flip * 180, th = (rot * Math.PI) / 180;
  const flowing = t < 0.7 ? Math.min(1, t / 0.02, (0.7 - t) / 0.02) : 0;
  const Hb = 96; // paras akhir pasir di tapak
  // pasir dalam balang yang berpusing (asal bawah): satah mendatar dunia
  const lowest = Math.max(...Array.from({length: 61}, (_, i) => { const s = (i / 60) * LEN, w = half(s); return Math.max(s * Math.cos(th) + w * Math.abs(Math.sin(th)), 0); }), -99999);
  const lowTop = flip > 0.98 ? 0 : lowest, depth = flip === 0 ? Hb * Math.sqrt(run) : Hb + (232 - Hb) * flip;
  const level = (Math.cos(th) < 0 ? Math.max(lowTop, -999) : lowest) - depth;
  const topDepth = 232 * Math.pow(1 - run, 0.6);
  const g = run * (1 - fall), base = LEN - Hb * Math.sqrt(run) + 6;
  const mound = 40 * run * (1 - fall) + 14 * (1 - flip) * run;
  const sand = (id: string) => <g>{GR.map((q, i) => <circle key={id + i} cx={q.x} cy={q.y} r={q.s} fill={q.o > 0.5 ? '#fff0c4' : '#9c5a1c'} opacity={0.5} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#0d1636'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#3c4f92" /><stop offset="0.45" stopColor="#1d2a60" /><stop offset="1" stopColor="#0a1029" /></radialGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffdf95" /><stop offset="0.5" stopColor="#eeaa4a" /><stop offset="1" stopColor="#b26a24" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e6f0ff" stopOpacity="0.5" /><stop offset="0.25" stopColor="#c6d8ff" stopOpacity="0.08" /><stop offset="0.75" stopColor="#c6d8ff" stopOpacity="0.06" /><stop offset="1" stopColor="#e6f0ff" stopOpacity="0.42" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2c27a" /><stop offset="0.4" stopColor="#a8672c" /><stop offset="1" stopColor="#4b260e" /></linearGradient>
          <linearGradient id="wv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d3a17" /><stop offset="0.4" stopColor="#f2c27a" /><stop offset="1" stopColor="#4b260e" /></linearGradient>
          <radialGradient id="hal"><stop offset="0" stopColor="#ffd58a" stopOpacity="0.42" /><stop offset="1" stopColor="#ffd58a" stopOpacity="0" /></radialGradient>
          <clipPath id="cb"><path d={BULB} /></clipPath><clipPath id="cw"><path d={BULB} transform={`rotate(${rot})`} /></clipPath><clipPath id="ct"><path d={BULB} transform="rotate(180)" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#dfe8ff" opacity={0.3 + 0.3 * wave(t, 1 + (i % 3), s.p)} />)}
        <circle cx={CX} cy={CY + 120} r={560} fill="url(#hal)" />
        {/* bukit pasir lantai */}
        <path d="M0 1010C300 960 620 1000 960 990C1300 980 1640 950 1920 1000V1080H0Z" fill="#c07f36" /><path d="M0 1036C400 1000 760 1040 1100 1022C1440 1004 1700 1016 1920 1040V1080H0Z" fill="#7c4719" />
        <ellipse cx={CX} cy={1002} rx={330} ry={18} fill="#2a1408" opacity={0.55 * (1 - Math.sin(Math.PI * flip) * 0.6)} />
        <g transform={`translate(${CX} ${CY})`}>
          {/* pasir atas (sedang habis) */}
          {flip === 0 && topDepth > 1 && <g clipPath="url(#ct)"><path d={`M-260 ${-topDepth}C-120 ${-topDepth + 4} -40 ${-topDepth + 26 * run + 4} 0 ${-topDepth + 54 * flowing * Math.min(1, topDepth / 80)}C40 ${-topDepth + 26 * run + 4} 120 ${-topDepth + 4} 260 ${-topDepth}V20H-260Z`} fill="url(#sd)" /><g transform="translate(0 -380)" clipPath="none"><g style={{clipPath: `inset(${Math.max(0, 380 - topDepth + 10)}px 0 0 0)`}} /></g>
            {GR.filter((q) => q.y < topDepth - 6 - 40 * (1 - Math.abs(q.x) / 235)).map((q, i) => <circle key={i} cx={q.x} cy={-q.y} r={q.s} fill={q.o > 0.5 ? '#fff0c4' : '#9c5a1c'} opacity={0.5} />)}</g>}
          {/* aliran */}
          {flowing > 0 && <g><path d={`M${-5 * flowing} -14L${-3.4 * flowing} ${base - 100 * g}H${3.4 * flowing}L${5 * flowing} -14Z`} fill="#ffd98c" />{FAL.map((f, i) => { const u = (t * 40 + f.p) % 1; return <circle key={i} cx={f.x * (0.4 + u)} cy={u * u * (base - 100 * g)} r={f.s * 0.8} fill="#fff0c4" opacity={flowing} />; })}</g>}
          {/* pasir bawah + kota */}
          {flip === 0 ? <g clipPath="url(#cb)">
            <path d={`M-260 ${base + 14}C-140 ${base + 6} -70 ${base - mound * 0.4} 0 ${base - mound * 0.55}C70 ${base - mound * 0.4} 140 ${base + 6} 260 ${base + 14}V400H-260Z`} fill="url(#sd)" />
            <path d={city(g, base + 2)} fill="url(#sd)" /><path d={city(g, base + 2)} fill="none" stroke="#fff1c9" strokeWidth={1.6} opacity={0.6} />
            {g > 0.3 && CITY.map(([x, w, h], i) => w > 24 && <path key={i} d={`M${x - 4} ${base - h * 0.2 * g}v${-9 * g}q4 -7 8 0v${9 * g}Z`} fill="#7c4313" opacity={ease((g - 0.5) * 3)} />)}
            {GR.filter((q) => q.y < Hb * Math.sqrt(run) - 8).map((q, i) => <circle key={i} cx={q.x} cy={LEN - q.y} r={q.s} fill={q.o > 0.5 ? '#fff0c4' : '#9c5a1c'} opacity={0.5} />)}
          </g> : <g clipPath="url(#cw)"><rect x={-460} y={level} width={920} height={900} fill="url(#sd)" /><path d={`M-460 ${level}H460`} stroke="#fff1c9" strokeWidth={6} opacity={0.6} /></g>}
          {fall > 0 && fall < 1 && GR.slice(0, 90).map((q, i) => <circle key={i} cx={q.x * 0.72} cy={base - 120 * q.o * (1 - fall * fall) - 6} r={q.s * 1.8} fill="#ffd98c" opacity={Math.sin(Math.PI * fall)} />)}
          {/* kaca + rangka */}
          <g transform={`rotate(${rot})`}>
            {[0, 180].map((a) => <g key={a} transform={`rotate(${a})`}><path d={BULB} fill="url(#gl)" stroke="#dbe8ff" strokeWidth={5} strokeOpacity={0.75} /></g>)}
            {[-268, 268].map((x) => <path key={x} d={`M${x - 11} -388H${x + 11}L${x + 7} -200L${x + 13} 0L${x + 7} 200L${x + 11} 388H${x - 11}L${x - 7} 200L${x - 13} 0L${x - 7} -200Z`} fill="url(#wv)" />)}
            {[-1, 1].map((k) => <g key={k} transform={`scale(1 ${k})`}><rect x={-312} y={384} width={624} height={34} rx={12} fill="url(#wd)" /><rect x={-286} y={362} width={572} height={24} rx={10} fill="url(#wd)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-270 + i * 45} 401l9 -9l9 9l-9 9Z`} fill="#ffe2a6" />)}</g>)}
          </g>
          <path d="M-196 -262C-214 -210 -206 -150 -168 -110M-196 262C-214 210 -200 160 -170 130" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.42 * (1 - Math.sin(Math.PI * flip))} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
