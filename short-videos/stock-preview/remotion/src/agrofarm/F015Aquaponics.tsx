import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas akuaponik: tangki ikan di bawah, katil salad di atas; paras air katil naik turun, pam dan sifon mengalir. */
const TX = 520, TW = 1080, TY = 640, TB = 1010, GY = 330, GB = 500;
const PEB = (() => { const r = mulberry32(15), o: {x: number; y: number; r: number; c: string; e: number}[] = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 48; i++) o.push({x: TX + 74 + i * 20 + (j % 2) * 10 + r() * 6, y: GB - 18 - j * 17 + r() * 5, r: 9 + r() * 5, c: ['#c97b55', '#b5673f', '#d9946e', '#a75a38'][Math.floor(r() * 4)], e: r() * 0.4}); return o; })();
const FISH = (() => { const r = mulberry32(29); return Array.from({length: 11}, (_, i) => ({y: TY + 90 + (i % 4) * 66 + r() * 26, a: 300 + r() * 150, b: 14 + r() * 24, p: i / 11 + r() * 0.05, s: 0.62 + r() * 0.42, c: i % 3, d: i % 2 ? 1 : -1, z: r()})); })();
const LET = [0, 1, 2, 3, 4, 5].map((i) => ({x: TX + 150 + i * 156, p: i * 0.17, k: i % 2}));

const Lettuce: React.FC<{t: number; p: number; k: number}> = ({t, p, k}) => {
  const c = k ? ['#7a2f4f', '#a34467', '#8fae4a'] : ['#4c9a3a', '#74c04a', '#b6e06f'];
  const leaf = (a: number, l: number, w: number, f: string, i: number) => <g key={i} transform={`rotate(${a + 2.500 * wave(t, 2, p + i * 0.11)})`}><path d={`M-5 0C${-w} ${-l * 0.3} ${-w * 1.3} ${-l * 0.6} ${-w * 0.8} ${-l * 0.82}Q${-w * 0.7} ${-l * 0.98} ${-w * 0.3} ${-l * 0.94}Q0 ${-l * 1.1} ${w * 0.3} ${-l * 0.94}Q${w * 0.7} ${-l * 0.98} ${w * 0.8} ${-l * 0.82}C${w * 1.3} ${-l * 0.6} ${w} ${-l * 0.3} 5 0Z`} fill={f} /><path d={`M0 0V${-l * 0.86}M0 ${-l * 0.35}L${-w * 0.6} ${-l * 0.6}M0 ${-l * 0.35}L${w * 0.6} ${-l * 0.6}`} stroke={c[2]} strokeWidth={3.500} fill="none" opacity={0.7} /></g>;
  return <g>{[-78, 78, -56, 56].map((a, i) => leaf(a, 112, 40, c[0], i))}{[-36, 36].map((a, i) => leaf(a, 126, 42, c[1], i + 4))}{[-16, 18, 0].map((a, i) => leaf(a, 112 - i * 14, 36, i === 2 ? c[2] : c[1], i + 6))}</g>;
};
const Fish: React.FC<{c: number; t: number; p: number}> = ({c, t, p}) => { const f = [['#ff8a4c', '#ffd0a2', '#e2622a'], ['#5b7f95', '#c6dbe2', '#3d5d73'], ['#f2c14e', '#fff0bd', '#cf9527']][c], tail = 18 * wave(t, 11, p); return (
  <g><path d={`M-66 0C-92 ${-28 + tail} -112 ${-34 + tail} -122 ${-26 + tail}C-112 ${tail * 0.8} -112 ${tail * 0.8} -122 ${30 + tail}C-104 ${32 + tail} -88 ${22 + tail * 0.6} -66 0Z`} fill={f[2]} /><path d="M-30 -26C-14 -56 26 -54 40 -26Z" fill={f[2]} /><path d="M-74 0C-40 -38 50 -44 84 -4C88 2 86 8 80 12C44 40 -40 34 -74 0Z" fill={f[0]} /><path d="M-60 8C-20 14 40 20 80 10C44 40 -30 34 -60 8Z" fill={f[1]} /><path d={`M10 8C-6 ${22 + tail * 0.5} -18 ${30 + tail * 0.5} -26 ${28 + tail * 0.5}C-16 18 -8 8 4 0Z`} fill={f[2]} /><path d="M48 -24Q36 0 48 22" stroke={f[2]} strokeWidth={3.500} fill="none" /><circle cx={62} cy={-7} r={7} fill="#fff" /><circle cx={64} cy={-7} r={4} fill="#182b33" /></g>); };

export const F015Aquaponics: React.FC = () => {
  const t = useT(), lv = 0.5 + 0.42 * wave(t, 1, -0.05), wl = GB - 22 - 100 * lv, tl = TY + 44 - 12 * lv + 0;
  const surf = (y: number, x0: number, x1: number, a: number, k: number) => { let d = ''; for (let i = 0; i <= 60; i++) { const x = x0 + (x1 - x0) * i / 60; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(y + a * wave(t, 3, -i / 60 * k) + a * 0.5 * wave(t, 5, i / 60 * k * 1.7)).toFixed(1)}`; } return d; };
  const fl = FISH.map((f) => { const th = TAU * (f.d * t + f.p), x = TX + TW / 2 + f.a * Math.cos(th), dx = -Math.sin(th) * f.d, dep = Math.sin(th); return {f, x, y: f.y + f.b * Math.sin(2 * th), sx: Math.sign(dx) * Math.max(0.16, Math.min(1, Math.abs(dx) * 1.6)), dep}; }).sort((a, b) => a.dep - b.dep);
  const Pipe: React.FC<{d: string; dir: number; w?: number}> = ({d, dir, w = 34}) => <g fill="none" strokeLinejoin="round"><path d={d} stroke="#9bb8c0" strokeWidth={w} /><path d={d} stroke="#e6f3f5" strokeWidth={w - 7} /><path d={d} stroke="#55bcd6" strokeWidth={w - 14} /><path d={d} stroke="#c9f1fa" strokeWidth={w - 22} strokeDasharray="26 24" strokeDashoffset={-dir * 50 * 14 * t} strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#eef6f3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f15bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbfffd" /><stop offset="1" stopColor="#cfe5de" /></linearGradient>
          <linearGradient id="f15w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5e6ee" /><stop offset="0.5" stopColor="#4fb9cf" /><stop offset="1" stopColor="#1f7f9f" /></linearGradient>
          <linearGradient id="f15r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <linearGradient id="f15f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9b98d" /><stop offset="1" stopColor="#a97e4e" /></linearGradient>
          <clipPath id="f15t"><path d={`M${TX + 12} ${TY}H${TX + TW - 12}V${TB - 34}Q${TX + TW - 12} ${TB - 12} ${TX + TW - 34} ${TB - 12}H${TX + 34}Q${TX + 12} ${TB - 12} ${TX + 12} ${TB - 34}Z`} /></clipPath>
          <clipPath id="f15g"><rect x={TX + 52} y={GY + 10} width={TW - 104} height={GB - GY - 20} rx={12} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#f15bg)" />
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 170} 0V${1010}`} stroke="#c4ddd6" strokeWidth={2} opacity={0.6} />)}{Array.from({length: 7}, (_, i) => <path key={i} d={`M0 ${i * 170 - 10}H${W}`} stroke="#c4ddd6" strokeWidth={2} opacity={0.6} />)}
        <path d={`M0 1010H${W}V${H}H0Z`} fill="#b9d3ca" /><path d={`M0 1010H${W}`} stroke="#fff" strokeWidth={5} />
        <ellipse cx={TX + TW / 2 + 30} cy={1024} rx={660} ry={26} fill="#4d7c74" opacity={0.35} />
        {/* lampu tanaman */}
        <path d={`M${TX + 270} -10V60M${TX + TW - 270} -10V60`} stroke="#7b99a0" strokeWidth={7} /><rect x={TX + 90} y={54} width={TW - 180} height={34} rx={17} fill="#4a6a74" /><rect x={TX + 110} y={78} width={TW - 220} height={12} rx={6} fill="#fff7cf" />
        <path d={`M${TX + 110} 90H${TX + TW - 110}L${TX + TW - 20} ${GY + 20}H${TX + 20}Z`} fill="#fff3b8" opacity={0.3 + 0.06 * wave(t, 2)} />
        {/* rangka kayu */}
        <path d={`M${TX - 22} ${GY + 60}H${TX + 16}V1012H${TX - 22}ZM${TX + TW - 16} ${GY + 60}H${TX + TW + 22}V1012H${TX + TW - 16}ZM${TX - 40} ${GB + 6}H${TX + TW + 40}V${GB + 40}H${TX - 40}Z`} fill="url(#f15f)" />
        {/* katil media */}
        <rect x={TX + 34} y={GY} width={TW - 68} height={GB - GY + 6} rx={22} fill="#dff0f3" stroke="#8fb3bb" strokeWidth={7} />
        <g clipPath="url(#f15g)"><rect x={TX + 40} y={GY} width={TW - 80} height={200} fill="#f5fbfb" />
          <path d={surf(wl, TX + 40, TX + TW - 40, 4, 4) + `V${GB + 10}H${TX + 40}Z`} fill="#6fcbdc" opacity={0.85} />
          {PEB.map((p, i) => <g key={i}><ellipse cx={p.x} cy={p.y} rx={p.r} ry={p.r * (0.75 + p.e * 0.4)} fill={p.c} /><ellipse cx={p.x - 3} cy={p.y - 4} rx={p.r * 0.4} ry={p.r * 0.25} fill="#ffe3cf" opacity={0.55} />{p.y > wl ? <ellipse cx={p.x} cy={p.y} rx={p.r} ry={p.r * (0.75 + p.e * 0.4)} fill="#1b7f9b" opacity={0.36} /> : null}</g>)}
          {LET.map((l, i) => [-34, -18, -4, 12, 28].map((d, k) => <path key={`${i}-${k}`} d={`M${l.x + d * 0.2} ${GY + 66}C${l.x + d} ${GY + 90} ${l.x + d * 1.4 + 5 * wave(t, 2, l.p + k * 0.2)} ${GY + 110} ${l.x + d * 1.5 + 9 * wave(t, 2, l.p + k * 0.2)} ${GY + 128 + (k % 2) * 16}`} stroke="#fffaf0" strokeWidth={4.500} fill="none" strokeLinecap="round" />))}
          <path d={surf(wl, TX + 40, TX + TW - 40, 4, 4)} stroke="#e9fcff" strokeWidth={5} fill="none" /></g>
        {LET.map((l, i) => <g key={i} transform={`translate(${l.x} ${GY + 72}) scale(1.02)`}><Lettuce t={t} p={l.p} k={l.k} /></g>)}
        {/* paip sifon turun dan air terjun */}
        <Pipe d={`M${TX + TW - 120} ${GB - 40}V${TY + 8}`} dir={1} />
        {/* tangki */}
        <g clipPath="url(#f15t)"><rect x={TX} y={TY} width={TW} height={400} fill="#f2fbfb" opacity={0.7} /><path d={surf(tl, TX, TX + TW, 5, 3) + `V${TB}H${TX}Z`} fill="url(#f15w)" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${TX + 100 + i * 210 + 24 * wave(t, 1, i * 0.2)} ${tl}h90l${-90 + 20 * wave(t, 1, i * 0.3)} 380h-130Z`} fill="url(#f15r)" opacity={0.5} />)}
          {Array.from({length: 54}, (_, i) => <ellipse key={i} cx={TX + 10 + i * 20.500} cy={TB - 14 - (i % 3) * 5} rx={16} ry={11} fill={['#8fa7a0', '#c9d6cf', '#6f8a86'][i % 3]} />)}
          {[[60, 0], [150, 1], [930, 0], [1010, 1], [840, 1]].map(([x, k], i) => <path key={i} d={`M${TX + x - 9} ${TB - 14}C${TX + x - 20 + 18 * wave(t, 2, i * 0.2)} ${TB - 90} ${TX + x + 16 + 16 * wave(t, 2, i * 0.2 + 0.2)} ${TB - 130} ${TX + x + 22 * wave(t, 2, i * 0.2 + 0.3)} ${TB - 190 - k * 34}C${TX + x + 24} ${TB - 120} ${TX + x + 2} ${TB - 80} ${TX + x + 9} ${TB - 14}Z`} fill={k ? '#2f8f63' : '#4bb07a'} />)}
          {fl.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.sx * q.f.s * (0.86 + 0.16 * q.dep)} ${q.f.s * (0.86 + 0.16 * q.dep)})`} opacity={0.8 + 0.2 * q.dep}><Fish c={q.f.c} t={t} p={q.f.p} /></g>)}
          {Array.from({length: 26}, (_, i) => { const u = (3 * t + i * 0.137) % 1, x = i % 2 ? TX + TW - 120 : TX + 210; return <circle key={i} cx={x + (((i * 47) % 80) - 40) * (0.4 + u) + 6 * Math.sin(TAU * (u * 2 + i * 0.3))} cy={i % 2 ? tl + 10 + 140 * Math.sin(Math.PI * u) * 0.9 : TB - 70 - (TB - 70 - tl) * u} r={(3 + (i % 4) * 2) * Math.sin(Math.PI * u) ** 0.5} fill="none" stroke="#f3fdff" strokeWidth={2.600} />; })}
          <path d={surf(tl, TX, TX + TW, 5, 3)} stroke="#f1fdff" strokeWidth={6} fill="none" /></g>
        <path d={`M${TX + 6} ${TY - 8}V${TB - 34}Q${TX + 6} ${TB} ${TX + 38} ${TB}H${TX + TW - 38}Q${TX + TW - 6} ${TB} ${TX + TW - 6} ${TB - 34}V${TY - 8}`} fill="none" stroke="#9ec4cc" strokeWidth={12} opacity={0.9} /><path d={`M${TX + 28} ${TY + 60}V${TB - 90}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
        {/* pam + paip naik */}
        <g><rect x={TX + 160} y={TB - 82} width={100} height={64} rx={14} fill="#33505a" /><circle cx={TX + 210} cy={TB - 50} r={20} fill="#6f929b" /><g transform={`rotate(${360 * 6 * t} ${TX + 210} ${TB - 50})`}><path d={`M${TX + 210} ${TB - 68}V${TB - 32}M${TX + 192} ${TB - 50}H${TX + 228}`} stroke="#33505a" strokeWidth={7} /></g></g>
        <Pipe d={`M${TX + 186} ${TB - 80}V${TB - 110}H${TX - 80}V${GY - 40}H${TX + 84}V${GY + 34}`} dir={1} />
        <path d={`M${TX + 74} ${GY + 48}C${TX + 70} ${GY + 70} ${TX + 72} ${GY + 90} ${TX + 74} ${GY + 104}H${TX + 94}C${TX + 98} ${GY + 90} ${TX + 98} ${GY + 70} ${TX + 94} ${GY + 48}Z`} fill="#8fdceb" opacity={0.9} />
        {[0, 1].map((i) => <g key={i} transform={`translate(${TX - 80} ${520 + i * 200}) rotate(${360 * t * (i ? -1 : 1)})`}>{null}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
