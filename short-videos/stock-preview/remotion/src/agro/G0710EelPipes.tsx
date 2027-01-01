import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Komik: 3 baris paip berselang; belut keluar bergilir mengikut irama, mata berkelip, gelembung. */
const PIP = R(3, (j) => R(7 - (j % 2), (i) => ({x: 180 + i * 262 + (j % 2) * 131, y: 560 + j * 210, n: i * 3 + j * 5, j}))).flat();
export const G0710EelPipes: React.FC = () => {
  const t = useT();
  const K = '#1a2b26';
  return (
    <Sv bg="#ffd93c">
      <rect width={W} height={H} fill="#ffd93c" />{R(16, (i) => <path key={i} d={`M960 640L${960 + Math.cos(i * 0.3927) * 2000} ${640 + Math.sin(i * 0.3927) * 2000}L${960 + Math.cos(i * 0.3927 + 0.196) * 2000} ${640 + Math.sin(i * 0.3927 + 0.196) * 2000}Z`} fill="#ffcb1f" />)}{R(120, (i) => <circle key={i} cx={(i % 20) * 100 + (Math.floor(i / 20) % 2) * 50} cy={Math.floor(i / 20) * 40 + 20} r={11 - Math.floor(i / 20) * 1.6} fill="#ff9f1c" opacity={0.55} />)}
      {/* air tangki */}
      <path d={wl(-10, W + 10, 90, (x) => 400 + 12 * Math.sin(TAU * (x / 320 - 2 * t))) + 'V1090H-10Z'} fill="#2fb5a8" /><path d={wl(-10, W + 10, 90, (x) => 400 + 12 * Math.sin(TAU * (x / 320 - 2 * t)))} stroke={K} strokeWidth={10} fill="none" /><path d={wl(-10, W + 10, 90, (x) => 424 + 10 * Math.sin(TAU * (x / 320 - 2 * t) + 0.5))} stroke="#b9f5e6" strokeWidth={9} fill="none" strokeDasharray="120 60" strokeLinecap="round" />
      {PIP.map((p, q) => { const u = fr(t * 3 - p.n * 0.1373), e = ss(0.05, 0.2, u) * (1 - ss(0.62, 0.76, u)), L = 172 * e, hd = p.n % 3, c = [['#5f9a2f', '#8fd04a', '#eaf7b0'], ['#3f7fb8', '#6fb8e8', '#e0f4ff'], ['#c9583f', '#f2865c', '#ffe3cc']][hd], sw = 22 * Math.sin(TAU * (t * 6 + p.n * 0.2)) * e, bl = u > 0.36 && u < 0.4, x1 = p.x + sw, y1 = p.y - 40 - L; return <g key={q}>
        <ellipse cx={p.x} cy={p.y - 46} rx={84} ry={25} fill="#0f4a44" stroke={K} strokeWidth={9} />
        {e > 0.02 && <g><clipPath id={`c${q}`}><path d={`M${p.x - 200} -100H${p.x + 200}V${p.y - 46}H${p.x + 78}A78 21 0 0 1 ${p.x - 78} ${p.y - 46}H${p.x - 200}Z`} /></clipPath><g clipPath={`url(#c${q})`}><path d={`M${p.x} ${p.y + 40}C${p.x - sw * 0.6} ${p.y - 40} ${p.x - sw * 0.5} ${y1 + 80} ${x1} ${y1}`} stroke={K} strokeWidth={104} fill="none" strokeLinecap="round" /><path d={`M${p.x} ${p.y + 40}C${p.x - sw * 0.6} ${p.y - 40} ${p.x - sw * 0.5} ${y1 + 80} ${x1} ${y1}`} stroke={c[0]} strokeWidth={86} fill="none" strokeLinecap="round" /><path d={`M${p.x + 8} ${p.y + 40}C${p.x - sw * 0.6 + 8} ${p.y - 40} ${p.x - sw * 0.5 + 8} ${y1 + 80} ${x1 + 6} ${y1 + 16}`} stroke={c[2]} strokeWidth={42} fill="none" strokeLinecap="round" />{[0.35, 0.6, 0.85].map((v) => <path key={v} d={`M${p.x - 16 + sw * v * 0.6} ${mix(p.y, y1, v)}q22 9 44 0`} stroke={c[1]} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>
          {e > 0.3 && <g transform={`translate(${x1} ${y1}) rotate(${sw * 0.4})`}>{[-1, 1].map((s) => <path key={s} d={`M${s * 40} 30q${s * 46} ${-10 + 9 * wave(t, 12, p.n * 0.2)} ${s * 40} 30q${-s * 20} 9 ${-s * 40} -4z`} fill={c[1]} stroke={K} strokeWidth={6} />)}{[-20, 20].map((o) => <g key={o}><circle cx={o} cy={-12} r={19} fill="#fff" stroke={K} strokeWidth={6} />{bl ? <path d={`M${o - 15} -12h30`} stroke={K} strokeWidth={7} /> : <circle cx={o + 4 * Math.sin(TAU * t * 3)} cy={-10} r={9} fill={K} />}</g>)}<path d={p.n % 2 ? 'M-16 22Q0 40 16 22Z' : 'M-14 24Q0 34 14 24'} stroke={K} strokeWidth={6} fill={p.n % 2 ? '#e8503a' : 'none'} strokeLinecap="round" strokeLinejoin="round" /></g>}</g>}
        {/* paip depan */}
        <path d={`M${p.x - 84} ${p.y - 46}A84 25 0 0 0 ${p.x + 84} ${p.y - 46}V${p.y - 4}A84 25 0 0 1 ${p.x - 84} ${p.y - 4}Z`} fill="#f4f1e6" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d={`M${p.x - 66} ${p.y + 10}V${p.y + 130}H${p.x + 66}V${p.y + 10}A84 25 0 0 1 ${p.x - 66} ${p.y + 10}Z`} fill="#dcd8c6" stroke={K} strokeWidth={9} /><path d={`M${p.x - 44} ${p.y + 30}V${p.y + 110}M${p.x - 62} ${p.y - 26}V${p.y}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" />
        {u > 0.1 && u < 0.5 && [0, 1, 2].map((k) => { const v = (u - 0.1) / 0.4; return <circle key={k} cx={p.x + (k - 1) * 66} cy={p.y - 90 - (120 + k * 30) * v} r={(9 + k * 3) * hp(v)} fill="none" stroke="#eafff8" strokeWidth={5} />; })}</g>; })}
    </Sv>
  );
};
