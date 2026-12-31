import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiyo-e: kapal layar menunggang ombak ribut yang mercunya menurun seperti graf jatuh; buih bercakar dan hujan condong. */
const N = '#1d3461', NL = '#4a6fa5', P = '#9db9cf', C = '#f3ead3', K = '#141d33', R = '#c2432f';
const r = mulberry32(351);
const RAIN = Array.from({length: 90}, () => ({x: r() * (W + 500), p: r(), l: 60 + r() * 90, k: 3 + Math.floor(r() * 2)}));
const SPR = Array.from({length: 60}, () => ({u: r(), p: r(), a: r(), s: 2.5 + r() * 6}));
/** permukaan ombak: jumlah sinus berkala atas lebar Λ, trend menurun */
const surf = (x: number, t: number, L: number, k: number, A: number, y0: number, sl: number, ph: number) => y0 + sl * (x - 960) - A * Math.pow(0.5 + 0.5 * Math.sin(TAU * (x / L - k * t + ph)), 1.7) - A * 0.16 * Math.sin(TAU * (2 * x / L - 2 * k * t + ph * 3));
const Wv: React.FC<{t: number; L: number; k: number; A: number; y0: number; sl: number; ph: number; f: string; b: string; foam: number}> = ({t, L, k, A, y0, sl, ph, f, b, foam}) => {
  const Y = (x: number) => surf(x, t, L, k, A, y0, sl, ph), pts = Array.from({length: 81}, (_, i) => -40 + i * 25);
  const crest: number[] = []; for (let n = -3; n < 8; n++) crest.push((n + 0.25 - ph + k * t) * L);
  return <g><path d={`M-40 1100L${pts.map((x) => `${x} ${Y(x).toFixed(1)}`).join('L')}L1960 1100Z`} fill={f} />
    {[34, 74, 122, 178].map((d, i) => <path key={d} d={`M${pts.map((x) => `${x + d * 0.35} ${(Y(x) + d + 9 * Math.sin(TAU * (x / L - k * t + ph + 0.2))).toFixed(1)}`).join('L')}`} fill="none" stroke={b} strokeWidth={11 - i * 2} opacity={0.75} strokeLinecap="round" />)}
    <path d={`M${pts.map((x) => `${x} ${Y(x).toFixed(1)}`).join('L')}`} fill="none" stroke={C} strokeWidth={foam * 0.62} strokeLinejoin="round" />
    {crest.filter((x) => x > -260 && x < W + 260).map((x) => <g key={Math.round((x - k * t * L) / L)}>{Array.from({length: 17}, (_, i) => { const u = (i - 5) / 11, X = x + u * L * 0.21, y = Y(X), s = foam * (1.15 - Math.abs(u) * 0.6); return <g key={i}><circle cx={X} cy={y + 3} r={s} fill={C} /><path d={`M${X} ${y - s * 0.4}C${X + s * 1.2} ${y - s * 1.7} ${X + s * 2.4} ${y - s * 0.6} ${X + s * 2.1} ${y + s * 0.8}C${X + s * 1.5} ${y} ${X + s} ${y + s * 0.3} ${X + s * 0.5} ${y + s}Z`} fill={C} stroke={f} strokeWidth={2.4} /></g>; })}</g>)}</g>;
};
export const W351StormGalleon: React.FC = () => {
  const t = useT(), sx = 1180, q = [980, 1, 205, 700, 0.09, 0.1] as const, Y = (x: number) => surf(x, t, q[0], q[1], q[2], q[3], q[4], q[5]), sy = Y(sx), an = (Math.atan2(Y(sx + 110) - Y(sx - 110), 220) * 360) / TAU;
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s351" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a5684" /><stop offset=".28" stopColor="#a9bdc6" /><stop offset=".62" stopColor="#f0e2c2" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s351)" /><circle cx={1580} cy={250} r={92} fill={R} opacity={0.9} />
      {[[0, 110, 640], [0.35, 190, 860], [0.66, 70, 520]].map(([p, y, w], i) => { const x = ((p + t) % 1) * (W + 1900) - 950; return <g key={i} fill={i === 1 ? '#5d7898' : '#40597f'} opacity={0.85}><rect x={x} y={y} width={w} height={44} rx={22} /><rect x={x + 90} y={y + 34} width={w * 0.75} height={36} rx={18} /><rect x={x - 70} y={y - 28} width={w * 0.6} height={36} rx={18} /><path d={`M${x + 40} ${y + 16}h${w * 0.7}`} stroke={C} strokeWidth={4} opacity={0.5} /></g>; })}
      <Wv t={t} L={640} k={1} A={90} y0={640} sl={0.07} ph={0.45} f={P} b="#7fa0bd" foam={11} />
      <Wv t={t} L={q[0]} k={q[1]} A={q[2]} y0={q[3]} sl={q[4]} ph={q[5]} f={NL} b="#6f92bf" foam={19} />
      {/* kapal */}
      <g transform={`translate(${sx} ${sy + 22}) rotate(${an * 0.85})`} stroke={K} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
        <path d="M-40 -70V-360M60 -70V-310M-120 -60V-250" strokeWidth={11} /><path d="M112 -66L212 -120" strokeWidth={9} />
        {[[-40, -350, 92, 100], [-40, -236, 116, 120], [60, -300, 74, 84], [60, -204, 92, 98], [-120, -240, 58, 118]].map(([x, y, w, h], i) => { const b = 26 + 7 * wave(t, 3, i * 0.14); return <g key={i}><path d={`M${x - w * 0.7} ${y}H${x + w * 0.7}C${x + w * 0.7 + b} ${y + h * 0.4} ${x + w * 0.7 + b} ${y + h * 0.7} ${x + w * 0.8} ${y + h}Q${x + b} ${y + h - 16} ${x - w * 0.8} ${y + h}C${x - w * 0.7 + b * 0.8} ${y + h * 0.7} ${x - w * 0.7 + b * 0.8} ${y + h * 0.4} ${x - w * 0.7} ${y}Z`} fill={C} /><path d={`M${x - w * 0.5 + b * 0.5} ${y + h * 0.45}H${x + w * 0.62 + b * 0.8}`} stroke={R} strokeWidth={h * 0.13} /></g>; })}
        <path d={`M-40 -360q26 ${-10 + 9 * wave(t, 5)} 52 0t46 0v20q-26 10 -48 0t-50 0Z`} fill={R} strokeWidth={4} /><path d="M206 -118L64 -300L100 -96Z" fill={C} />
        <path d="M-190 -112L-176 -70H120L190 -84C176 -20 130 24 90 30H-120C-160 20 -186 -40 -190 -112Z" fill="#6b4029" /><path d="M-182 -84L-172 -48H150L174 -60" fill="none" stroke="#d6a860" strokeWidth={9} />{[-120, -70, -20, 30, 80].map((x) => <rect key={x} x={x - 9} y={-32} width={18} height={17} fill="#d6a860" strokeWidth={4} />)}<path d="M-190 -112H-120V-72" fill="#6b4029" /></g>
      <Wv t={t} L={1280} k={1} A={235} y0={1010} sl={0.05} ph={0.42} f={N} b={NL} foam={27} />
      {SPR.map((s, i) => { const x0 = ((s.u + t) % 1) * (W + 200) - 100, u = (t * 4 + s.p) % 1, y = surf(x0, t, 1280, 1, 235, 1010, 0.05, 0.42); return <circle key={i} cx={x0 + u * 60} cy={y - 20 - Math.sin(u * Math.PI) * (60 + s.a * 120)} r={s.s} fill={C} opacity={Math.min(1, (1 - u) * 3)} />; })}
      {RAIN.map((d, i) => { const u = (t * d.k + d.p) % 1, y = -160 + u * 1360; return <path key={i} d={`M${d.x - u * 420} ${y}l${-d.l * 0.31} ${d.l}`} stroke={K} strokeWidth={2.4} opacity={0.32} strokeLinecap="round" />; })}
      <path d="M18 18H1902V1062H18Z" fill="none" stroke={C} strokeWidth={36} /><path d="M38 38H1882V1042H38Z" fill="none" stroke={K} strokeWidth={4} />
    </svg></AbsoluteFill>
  );
};
