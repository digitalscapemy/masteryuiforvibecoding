import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Noir: jalur cahaya bulan, bayang panjang; ulat melingkar & menjulur ke pangkal anak benih; embun berkelip. */
const r = mulberry32(67), CB2 = R(150, () => [r() * W, 800 + r() ** 1.4 * 280, 8 + r() * 26, r()]), SR = R(120, () => [r() * W, r() * 560, r()]);
export const G0767CutwormNight: React.FC = () => {
  const t = useT();
  const ex = 0.5 - 0.5 * Math.cos(TAU * t), N2 = 17, CX = 900, CY = 850; const P = R(N2, (i) => { const u = i / (N2 - 1), cu = mix(4.6, 0.75, ex), a0 = Math.PI - cu * 0.5; let x = 0, y = 0; const st = 27; for (let k = 0; k < i; k++) { const a = a0 + cu * (k / (N2 - 1)) + Math.PI; x += Math.cos(a) * st; y += Math.sin(a) * st; } void u; return [x, y]; }); const mx = P.reduce((a, p) => a + p[0], 0) / N2, by = Math.max(...P.map((p) => p[1]));
  const Q = P.map((p) => [CX + (p[0] - mx) + 30 * ex, CY + (p[1] - by) * 0.86]), hd = Q[N2 - 1], hp0 = Q[N2 - 2];
  const Sd = (x: number, y: number, s: number, k: number) => { const sw = 3 * wave(t, 1, k); return <g key={k}><path d={`M${x} ${y}L${x - 190 * s} ${y + 150 * s}L${x - 290 * s} ${y + 160 * s}L${x - 170 * s} ${y + 176 * s}Z`} fill="#02040a" opacity={0.55} /><g transform={`translate(${x} ${y}) scale(${s}) rotate(${sw})`}><path d="M0 0C-6 -60 9 -110 0 -170" stroke="#1a2c4a" strokeWidth={19} fill="none" strokeLinecap="round" /><path d="M6 0C0 -60 15 -110 6 -170" stroke="#b9cfec" strokeWidth={6} fill="none" strokeLinecap="round" />{[[-38, 1], [34, 0.94], [-76, 0.8], [72, 0.86]].map(([a, q], i) => <g key={i} transform={`translate(0 -164) rotate(${a}) scale(${q})`}><path d="M0 0C-56 -40 -60 -130 0 -180C60 -130 56 -40 0 0Z" fill="#16263f" stroke="#7f9cc4" strokeWidth={4} /><path d="M0 -6C26 -50 40 -110 2 -172C60 -130 56 -40 0 -6Z" fill="#8fabd4" opacity={0.75} /><path d="M0 0V-160M0 -50l24 -24M0 -90l26 -24" stroke="#dfeaf9" strokeWidth={4} opacity={0.8} /></g>)}</g></g>; };
  return (
    <Sv bg="#070d1c">
      <defs><G id="b" c={['#060a18', '#12203f 1 .5', '#2c4470 1 .76', '#0a1224']} /><G id="m" r c={['#ffffff', '#e6eefb 1 .7', '#b4c6e6']} /><G id="h" r c={['#c9dcff .6', '#8fabe0 .16 .4', '#8fabe0 0']} /><G id="g" c={['#16243f', '#080e1c 1 .5', '#03060c']} /><G id="bo" c={['#dfe8f6', '#7a8fb0 1 .35', '#1f2c44 1 .75', '#0a1120']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{SR.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={1 + s[2] * 2} fill="#dfe9ff" opacity={0.25 + 0.5 * wave(t, 2, s[2] * 5)} />)}
      <circle cx={1430} cy={290} r={480} fill="url(#h)" /><circle cx={1430} cy={290} r={124} fill="url(#m)" />{[[-40, -30, 24], [36, 24, 32], [-20, 54, 15], [50, -46, 13]].map(([x, y, q], i) => <circle key={i} cx={1430 + x} cy={290 + y} r={q} fill="#b9c9e6" opacity={0.6} />)}
      {R(5, (i) => { const x = fr(i / 5 + t) * 2700 - 400; return <ellipse key={i} cx={x} cy={250 + (i % 3) * 90} rx={300} ry={19 + (i % 2) * 9} fill="#0d1830" opacity={0.7} />; })}
      <path d={wl(-10, W + 10, 90, (x) => 700 - 40 * Math.abs(Math.sin(x / 70)) - 30 * Math.sin(x / 300)) + 'V1090H-10Z'} fill="#0a1326" /><path d={`M0 ${640}H${W}M0 690H${W}` + R(16, (i) => `M${i * 128 + 30} 590V780`).join('')} stroke="#050a16" strokeWidth={15} />
      <path d={wl(-10, W + 10, 90, (x) => 790 + 12 * Math.sin(x / 130) + 6 * Math.sin(x / 37)) + 'V1090H-10Z'} fill="url(#g)" /><path d={wl(-10, W + 10, 90, (x) => 790 + 12 * Math.sin(x / 130) + 6 * Math.sin(x / 37))} stroke="#8fabd4" strokeWidth={4} fill="none" opacity={0.7} />
      {Sd(330, 812, 0.72, 0)}{Sd(1560, 808, 0.8, 0.3)}{Sd(1800, 826, 0.62, 0.6)}
      {CB2.map((c, i) => <g key={i}><ellipse cx={c[0] - c[2] * 0.5} cy={c[1] + c[2] * 0.4} rx={c[2] * 1.4} ry={c[2] * 0.4} fill="#02040a" opacity={0.6} /><ellipse cx={c[0]} cy={c[1]} rx={c[2]} ry={c[2] * 0.66} fill="#16233c" /><path d={`M${c[0] - c[2] * 0.3} ${c[1] - c[2] * 0.56}Q${c[0] + c[2] * 0.5} ${c[1] - c[2] * 0.72} ${c[0] + c[2] * 0.9} ${c[1] - c[2] * 0.1}`} stroke="#a9c0e6" strokeWidth={3} fill="none" opacity={0.3 + 0.5 * c[3]} /></g>)}
      {Sd(1150, 866, 1.14, 0.45)}
      <ellipse cx={CX - 50} cy={CY + 48} rx={280} ry={30} fill="#010307" opacity={0.75} />
      {Q.map((p, i) => { const q = 46 - 15 * Math.abs(i / (N2 - 1) - 0.45) ** 1.4 * 1.6 + 3 * Math.sin(TAU * (4 * t - i * 0.12)); return <g key={i}><path d={`M${p[0] - 9} ${p[1] + q * 0.6}l-5 21M${p[0] + 9} ${p[1] + q * 0.6}l5 21`} stroke="#4a5f84" strokeWidth={9} strokeLinecap="round" /><circle cx={p[0]} cy={p[1]} r={q} fill="url(#bo)" stroke="#0a1120" strokeWidth={4} /><circle cx={p[0] + 6} cy={p[1] + 4} r={6} fill="#0a1120" /><path d={`M${p[0] - q * 0.3} ${p[1] - q * 0.78}Q${p[0] + q * 0.3} ${p[1] - q * 0.92} ${p[0] + q * 0.66} ${p[1] - q * 0.5}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.75} /></g>; })}
      <g transform={`translate(${hd[0]} ${hd[1]}) rotate(${Math.atan2(hd[1] - hp0[1], hd[0] - hp0[0]) * 57.3})`}><ellipse cx={26} rx={34} ry={35} fill="#0f1a30" stroke="#a9c0e6" strokeWidth={5} /><circle cx={40} cy={-10} r={7} fill="#fff" /><path d={`M56 8q15 ${4 + 5 * wave(t, 8)} 19 15M58 -2q17 -2 24 ${4 - 4 * wave(t, 8)}`} stroke="#dfe8f6" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
      {R(16, (i) => { const k = Math.max(0, wave(t, 2, i * 0.27)) ** 3 * 21, x = (i * 347 + 60) % W, y = 760 + ((i * 131) % 280); return <path key={i} d={`M${x} ${y - k}Q${x} ${y} ${x + k} ${y}Q${x} ${y} ${x} ${y + k}Q${x} ${y} ${x - k} ${y}Q${x} ${y} ${x} ${y - k}Z`} fill="#fff" />; })}
      {[0.1, 0.26, 0.42].map((x, i) => <path key={i} d={`M1430 290L${W * x - 120} 1100H${W * x + 90}Z`} fill="#c9dcff" opacity={0.045} />)}
    </Sv>
  );
};
