import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Titisan susu slow motion: jatuh, mahkota, jet tengah, riak. Dua pusingan 5 s dengan bentuk mahkota sama. */
const CX = 1180, CY = 730, F = 0.3;
const sm = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const NS = 17;
const SP = (() => { const r = mulberry32(9); return Array.from({length: NS}, (_, i) => ({a: (i + 0.5 + (r() - 0.5) * 0.35) / NS, h: 0.72 + r() * 0.5, w: 0.8 + r() * 0.4, d: r()})); })();
const hh = (th: number) => { let v = 0; const u = (((th / TAU) % 1) + 1) % 1; for (const s of SP) { let d = Math.abs(u - s.a); d = Math.min(d, 1 - d); v = Math.max(v, s.h * Math.exp(-((d * NS * 2.5 / s.w) ** 2))); } return v; };

const Half: React.FC<{back: boolean; r: number; rt: number; h: number; o: number; fill: string}> = ({back, r, rt, h, o, fill}) => {
  const n = 170, top: string[] = [], bot: string[] = [];
  for (let i = 0; i <= n; i++) {
    const th = (back ? Math.PI : 0) + (i / n) * Math.PI, c = Math.cos(th), s = Math.sin(th), k = hh(th), hy = h * (0.42 + 0.58 * k), rr = rt + 26 * k * (h / 260);
    top.push(`${(CX + rr * c).toFixed(1)} ${(CY + rr * F * s - hy).toFixed(1)}`);
    bot.push(`${(CX + (r + 34) * c).toFixed(1)} ${(CY + (r + 34) * F * s).toFixed(1)}`);
  }
  // dinding melengkung: pangkal lebar, tengah menyempit
  const mid = (i: number, q: number) => { const th = (back ? Math.PI : 0) + i * Math.PI; return `${(CX + (r - 4) * Math.cos(th)).toFixed(1)} ${(CY + r * F * Math.sin(th) - h * q).toFixed(1)}`; };
  return <path d={`M${top.join('L')}Q${mid(1, 0.12)} ${bot[n]}L${bot.reverse().join('L')}Q${mid(0, 0.12)} ${top[0]}Z`} fill={fill} stroke={back ? '#d3e5f4' : '#ffffff'} strokeWidth={9} strokeLinejoin="round" opacity={o} />;
};

const Drop: React.FC<{x: number; y: number; r: number; st?: number}> = ({x, y, r, st = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${1 / Math.sqrt(st)} ${st})`}><circle r={r} fill="url(#f3ball)" /><ellipse cx={-r * 0.36} cy={-r * 0.42} rx={r * 0.24} ry={r * 0.16} fill="#fff" transform="rotate(-35)" /><path d={`M${-r * 0.7} ${r * 0.45}A${r * 0.86} ${r * 0.86} 0 0 0 ${r * 0.7} ${r * 0.45}A${r} ${r} 0 0 1 ${-r * 0.7} ${r * 0.45}Z`} fill="#dff0ff" opacity={0.8} /></g>
);

export const F003MilkDropCrown: React.FC = () => {
  const t = useT(), u = (2 * t + 0.4) % 1; // u: 0..0.3 jatuh, 0.3 hentam
  const HIT = 0.26, k = (u - HIT) / (1 - HIT);
  const fall = u < HIT ? -160 + (CY + 160) * (0.12 * (u / HIT) + 0.88 * (u / HIT) ** 2) : -1;
  const rise = k > 0 ? sm(0, 0.16, k) * (1 - sm(0.24, 0.56, k)) : 0;
  const r = 60 + 175 * (k > 0 ? 1 - Math.exp(-k * 7) : 0), h = 285 * rise;
  const jet = k > 0 ? sm(0.42, 0.62, k) * (1 - sm(0.68, 0.94, k)) : 0;
  const dip = k > 0 ? sm(0, 0.06, k) * (1 - sm(0.3, 0.5, k)) : 0;
  return (
    <AbsoluteFill style={{background: '#8fc3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <clipPath id="f3surf"><path d={`M0 564C500 544 1300 544 ${W} 570V${H}H0Z`} /></clipPath><linearGradient id="f3bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f79c4" /><stop offset="0.75" stopColor="#8cc4ee" /><stop offset="1" stopColor="#cfe8fa" /></linearGradient>
          <radialGradient id="f3spot" cx="0.62" cy="0.42" r="0.5"><stop offset="0" stopColor="#e6f5ff" stopOpacity="0.85" /><stop offset="1" stopColor="#bfe2fb" stopOpacity="0" /></radialGradient>
          <linearGradient id="f3milk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8e9f6" /><stop offset="0.25" stopColor="#f6fbff" /><stop offset="0.6" stopColor="#ffffff" /><stop offset="1" stopColor="#c3dcf0" /></linearGradient>
          <linearGradient id="f3front"><stop offset="0" stopColor="#a9c8e2" /><stop offset="0.2" stopColor="#ffffff" /><stop offset="0.55" stopColor="#f3f9ff" /><stop offset="0.85" stopColor="#c2d9ec" /><stop offset="1" stopColor="#8fb4d4" /></linearGradient>
          <linearGradient id="f3back"><stop offset="0" stopColor="#8fb2d1" /><stop offset="0.5" stopColor="#c6dcee" /><stop offset="1" stopColor="#e9f4fd" /></linearGradient>
          <radialGradient id="f3ball" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#f3f9ff" /><stop offset="0.85" stopColor="#aac9e3" /><stop offset="1" stopColor="#7fa8cc" /></radialGradient>
          <radialGradient id="f3hole"><stop offset="0" stopColor="#8db3d5" /><stop offset="0.7" stopColor="#bcd6ec" /><stop offset="1" stopColor="#e6f2fc" stopOpacity="0" /></radialGradient>
          <radialGradient id="f3sh"><stop offset="0" stopColor="#6f9cc4" stopOpacity="0.55" /><stop offset="1" stopColor="#8db3d5" stopOpacity="0" /></radialGradient>
          <linearGradient id="f3jet"><stop offset="0" stopColor="#a5c5df" /><stop offset="0.3" stopColor="#fff" /><stop offset="0.65" stopColor="#eaf4fd" /><stop offset="1" stopColor="#8fb4d4" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f3bg)" /><rect width={W} height={H} fill="url(#f3spot)" />
        <path d={`M0 560C500 540 1300 540 ${W} 566V${H}H0Z`} fill="url(#f3milk)" /><path d={`M0 560C500 540 1300 540 ${W} 566`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.8} />
        {/* riak: berterusan merentas pusingan */}
        <g clipPath="url(#f3surf)">{Array.from({length: 7}, (_, i) => {
          const age = k * 0.74 - i * 0.055, a2 = age < 0 ? age + 1 : age, q = a2 * 1.35;
          if (q <= 0 || q >= 1) return null;
          const R = 90 + q * 900, o = Math.sin(Math.PI * Math.min(1, q * 1.02)) ** 0.8 * (1 - i * 0.08), w = 16 + 26 * q;
          return <g key={i} fill="none" opacity={o}><ellipse cx={CX} cy={CY + 7} rx={R} ry={R * F} stroke="#a3c4e0" strokeWidth={w} opacity={0.55} /><ellipse cx={CX} cy={CY - w * 0.35} rx={R - w * 0.2} ry={(R - w * 0.2) * F} stroke="#fff" strokeWidth={w * 0.55} /></g>;
        })}</g>
        {u < HIT ? <ellipse cx={CX} cy={CY} rx={40 + 90 * (u / HIT)} ry={(40 + 90 * (u / HIT)) * F} fill="url(#f3sh)" opacity={(u / HIT) ** 2} /> : null}
        {h > 2 ? <g>
          <ellipse cx={CX} cy={CY + 34} rx={r + 190} ry={(r + 170) * F} fill="url(#f3sh)" opacity={rise} />
          <Half back r={r} rt={r + 34 * rise} h={h} o={1} fill="url(#f3back)" />
        </g> : null}
        {dip > 0.01 ? <ellipse cx={CX} cy={CY + 2} rx={r + 8} ry={(r + 8) * F} fill="url(#f3hole)" opacity={dip} /> : null}
        {jet > 0.01 ? <g>
          <ellipse cx={CX} cy={CY + 8} rx={150} ry={40} fill="url(#f3sh)" opacity={jet} />
          <path d={`M${CX - 130} ${CY + 6}C${CX - 50} ${CY - 6} ${CX - 24} ${CY - 60 * jet} ${CX - 19} ${CY - 250 * jet}C${CX - 18} ${CY - 330 * jet} ${CX + 18} ${CY - 330 * jet} ${CX + 19} ${CY - 250 * jet}C${CX + 24} ${CY - 60 * jet} ${CX + 50} ${CY - 6} ${CX + 130} ${CY + 6}C${CX + 60} ${CY + 40} ${CX - 60} ${CY + 40} ${CX - 130} ${CY + 6}Z`} fill="url(#f3jet)" />
          <Drop x={CX} y={CY - 330 * jet - 40 * sm(0.55, 0.75, k)} r={38 * Math.min(1, jet * 1.5)} st={1.08} />
        </g> : null}
        {h > 2 ? <Half back={false} r={r} rt={r + 34 * rise} h={h * 0.94} o={1} fill="url(#f3front)" /> : null}
        {/* titik kecil di hujung duri, terlambung lalu jatuh semula */}
        {k > 0.05 && k < 0.62 ? SP.map((s, i) => {
          const q = (k - 0.05) / 0.57, th = s.a * TAU, rr = r + 60 + q * (90 + 110 * s.d), y = CY + rr * F * Math.sin(th) - (h * 0.9 + 60) * s.h * 0.9 - (330 + 180 * s.d) * q * (1 - q) + q * q * 300 * s.h;
          const gy = CY + rr * F * Math.sin(th); if (y > gy) return null;
          return <Drop key={i} x={CX + rr * Math.cos(th)} y={y} r={(9 + 12 * s.d) * Math.min(1, q * 8) * (1 - sm(0.8, 1, q) * 0.6)} />;
        }) : null}
        {fall > -1 ? <Drop x={CX} y={fall} r={52} st={1 + 0.16 * (u / HIT)} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
