import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0393MonsteraUnfurl: React.FC = () => {
  const t = useT();
  const half = (k: number) => { const P: number[][] = [[0, 40]]; const E = (u: number) => [Math.sin(Math.PI * Math.pow(u, 0.72)) * 290 * (1 - u * 0.16) * k, 70 - u * 590 + Math.pow(1 - u, 3) * 60]; let d = `M0 0C${40 * k} 66 ${90 * k} 110 ${E(0.1)[0]} ${E(0.1)[1]}`; const c = [0.1, 0.2, 0.23, 0.36, 0.39, 0.52, 0.55, 0.67, 0.7, 0.81, 0.84, 1]; void P; for (let i = 0; i < 6; i++) { const a = E(c[i * 2]), b = E(c[i * 2 + 1]), m = E((c[i * 2] + c[i * 2 + 1]) / 2); d += `L${a[0]} ${a[1]}Q${m[0] * 1.07} ${m[1] - 16} ${b[0]} ${b[1]}`; if (i < 5) { const n = E(c[i * 2 + 2]); d += `Q${b[0] * 0.5} ${b[1] + 50} ${b[0] * 0.3} ${b[1] + 64}Q${b[0] * 0.56} ${b[1] + 22} ${n[0]} ${n[1]}`; } } return d + 'L0 -500Z'; };
  const Mo = ({k, c}: {k: number; c: string[]}) => <g>{[-1, 1].map((m) => <g key={m} transform={`scale(${m} 1)`}><path d={half(k)} fill={c[m > 0 ? 1 : 0]} />{R(5).map((i) => <path key={i} d={`M0 ${-i * 84}Q${100 * k} ${-i * 84 - 18} ${[214, 236, 214, 166, 106][i] * k} ${-i * 88 - 56}`} stroke={c[2]} strokeWidth={6} fill="none" strokeLinecap="round" />)}{R(4).map((i) => <ellipse key={i} cx={46 * k} cy={-62 - i * 84} rx={19 * k} ry={10} transform={`rotate(-24 ${46 * k} ${-62 - i * 84})`} fill="#04120c" opacity={0.75} />)}</g>)}<path d="M0 40V-496" stroke={c[2]} strokeWidth={9} strokeLinecap="round" /></g>;
  const k = hold(t, 0.06, 0.46, 0.72, 0.96), C = [['#0f6b45', '#14805a', '#4fbf82'], ['#0a4a34', '#0f5c40', '#2f9468'], ['#158a58', '#1fa268', '#8fe0a0']];
  const Bg = ({x, y, a, s, c, p}: {x: number; y: number; a: number; s: number; c: number; p: number}) => { const q = a + wave(t, 1, p) * 3.5; return <g><g transform={`translate(${x + 34} ${y + 44}) rotate(${q}) scale(${s})`} opacity={0.55}>{[-1, 1].map((m) => <path key={m} d={half(1)} transform={`scale(${m} 1)`} fill="#020a07" />)}</g><g transform={`translate(${x} ${y}) rotate(${q}) scale(${s})`}><Mo k={1} c={C[c]} /></g></g>; };
  const kk = 0.06 + 0.94 * k, rl = 1 - ss(0.15, 0.8, k);
  return (
    <Svg bg="#06251a">
      <defs><Rg id="b" c={['#0f4a34', '#06251a', '#031610']} x={0.72} y={0.45} r={0.8} /></defs><rect width={W} height={H} fill="url(#b)" />{R(8).map((i) => <path key={i} d={`M${-200 + i * 110} 1100L${260 + i * 110} -20`} stroke="#0a3324" strokeWidth={30} opacity={0.5} />)}
      <Bg x={1010} y={300} a={-64} s={0.86} c={1} p={0.1} /><Bg x={1880} y={330} a={34} s={1.0} c={1} p={0.4} /><Bg x={1130} y={1010} a={-76} s={1.0} c={0} p={0.7} /><Bg x={1830} y={1120} a={62} s={1.1} c={0} p={0.25} /><Bg x={1690} y={60} a={150} s={0.8} c={0} p={0.55} />
      <g transform={`translate(1440 760) rotate(${-7 + k * 4 + wave(t, 1, 0.2) * 1.5}) scale(1.16)`}><g transform="translate(40 52)" opacity={0.6}>{[-1, 1].map((m) => <path key={m} d={half(kk)} transform={`scale(${m} 1)`} fill="#010705" />)}</g><path d="M0 0C6 140 -30 260 -60 400" stroke="#8fe0a0" strokeWidth={22} strokeLinecap="round" fill="none" /><Mo k={kk} c={[mix('#c9f27a', '#35b86a', k), mix('#b0e85c', '#27a45f', k), mix('#efffc0', '#c5f5a8', k)]} />{rl > 0.01 ? <g opacity={rl}><path d={`M${-24 - k * 60} 20C${-34 - k * 90} -160 ${-26 - k * 60} -380 0 -506C${26 + k * 60} -380 ${34 + k * 90} -160 ${24 + k * 60} 20Z`} fill="#b5ea62" />{R(8).map((i) => <path key={i} d={`M${-26 - k * 60} ${-20 - i * 56}Q0 ${-10 - i * 56} ${24 + k * 50} ${-62 - i * 54}`} stroke="#6fb53c" strokeWidth={6} strokeLinecap="round" fill="none" opacity={1 - i * 0.05} />)}<path d="M-10 0C-18 -160 -12 -360 0 -480" stroke="#f0ffc9" strokeWidth={7} strokeLinecap="round" fill="none" /></g> : null}</g>
      {R(18).map((i) => { const q = fr(t + i / 18); return <circle key={i} cx={100 + (i * 227) % 1760} cy={1060 - q * 1000} r={3 + (i % 3)} fill="#c9f27a" opacity={0.5 * Math.sin(q * Math.PI)} />; })}
    </Svg>
  );
};
