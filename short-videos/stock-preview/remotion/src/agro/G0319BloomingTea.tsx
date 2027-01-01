import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0319BloomingTea: React.FC = () => {
  const t = useT(), k = hold(t + 0.38, 0.05, 0.46, 0.64, 0.96), K = 'M330 420C230 520 220 740 330 850C400 910 860 910 930 850C1040 740 1030 520 930 420C860 350 400 350 330 420Z';
  const petal = (n: number, L: number, w: number, c: string[], ph: number, y: number, sp: number) => R(n).map((i) => { const a = (i - (n - 1) / 2) / ((n - 1) / 2); return {z: -Math.abs(a), el: <path key={`${ph}${i}`} d={`M0 0C${-w} ${-L * 0.3} ${-w * 0.8} ${-L * 0.8} 0 ${-L}C${w * 0.8} ${-L * 0.8} ${w} ${-L * 0.3} 0 0Z`} transform={`translate(630 ${y}) rotate(${a * sp * (0.12 + 0.88 * k) + wave(t, 1, ph + i * 0.07) * 3}) scale(${0.5 + 0.5 * k})`} fill={c[i % c.length]} stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />}; }).sort((p, q) => p.z - q.z).map((o) => o.el);
  return (
    <Svg>
      <defs><Lg id="b" c={['#fbeee0', '#f3d9c4']} /><Lg id="w" c={['#ffe9b8', '#f6b85c', '#d98430']} /><Lg id="ed" c={['#fff', '#fff', '#fff', '#fff']} h o={[0.55, 0.05, 0.02, 0.4]} /><clipPath id="c"><path d={K} /></clipPath><Rg id="sh" c={['#b06a3c', '#b06a3c']} o={[0.4, 0]} /><Rg id="ca" c={['#ffd08a', '#ffd08a']} o={[0.7, 0]} /></defs><rect width={W} height={H} fill="url(#b)" />
      <circle cx={640} cy={520} r={480} fill="#fff8ec" opacity={0.75} /><path d="M0 890H1920V1080H0Z" fill="#e6bd9c" /><path d="M0 890H1920V898H0Z" fill="#fff" opacity={0.4} /><ellipse cx={660} cy={950} rx={480} ry={60} fill="url(#sh)" /><ellipse cx={900} cy={964} rx={320} ry={34} fill="url(#ca)" opacity={0.7 + 0.3 * wave(t, 1)} />
      <path d="M930 560C1060 560 1070 430 1180 400L1210 440C1130 480 1110 660 960 700" fill="#fff" fillOpacity={0.35} stroke="#c9a890" strokeWidth={6} /><path d="M322 480C150 440 130 780 320 780" stroke="#fff" strokeOpacity={0.6} strokeWidth={36} fill="none" strokeLinecap="round" /><path d="M322 480C150 440 130 780 320 780" stroke="#c9a890" strokeWidth={5} fill="none" strokeLinecap="round" transform="translate(-16 0)" />
      <g clipPath="url(#c)"><rect x={200} y={340} width={860} height={580} fill="#fff" opacity={0.35} /><path d={`M200 470` + R(11).map((i) => `q40 ${(i % 2 ? 1 : -1) * (7 + 3 * wave(t, 2))} 80 0`).join('') + 'V920H200Z'} fill="url(#w)" opacity={0.72} />
        {R(6).map((i) => { const q = fr(t + i / 6); return <path key={i} d={sm(R(7).map((j) => [420 + i * 84 + Math.sin(j * 0.9 + q * 6 + i) * 40, 860 - j * 50]))} stroke="#c96a1c" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.13 * k} />; })}
        {petal(13, 270, 26, ['#4f8a3c', '#6fa84a', '#3f7434'], 0.1, 850, 104)}{petal(9, 210, 46, ['#f58aa6', '#f9aebf', '#ee6c90'], 0.3, 790, 84)}{petal(7, 160, 40, ['#ffd0d8', '#fbb3c4'], 0.5, 770, 58)}
        <g transform={`translate(630 ${730 - k * 110})`}>{R(3).map((j) => <g key={j} transform={`translate(0 ${-j * 44 * k})`}>{R(9).map((i) => <ellipse key={i} cx={0} cy={-13} rx={6} ry={14} transform={`rotate(${i * 40}) scale(${0.3 + k * 0.9})`} fill={j % 2 ? '#fff6d0' : '#ffdf6b'} />)}<circle r={7 * k + 3} fill="#e0942c" /></g>)}</g>
        <ellipse cx={630} cy={856} rx={96} ry={26} fill="#3c5f2c" />{R(18).map((i) => { const q = fr(t * 2 + i * 0.173); return <circle key={i} cx={360 + (i * 97) % 540 + Math.sin(q * 8 + i) * 10} cy={880 - q * 400} r={4 + (i % 4) * 3} fill="#fff" fillOpacity={0.25} stroke="#fff" strokeWidth={2.4} opacity={Math.sin(q * Math.PI)} />; })}</g>
      <path d={K} fill="url(#ed)" stroke="#c9a890" strokeWidth={6} /><path d="M300 520C270 600 276 700 318 780" stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.85} /><path d="M940 480C968 520 980 570 980 620" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.7} />
      <path d="M440 372C470 310 790 310 820 372C760 392 500 392 440 372Z" fill="#fff" fillOpacity={0.55} stroke="#c9a890" strokeWidth={5} /><circle cx={630} cy={306} r={25} fill="#fff" fillOpacity={0.7} stroke="#c9a890" strokeWidth={5} /><circle cx={622} cy={298} r={7} fill="#fff" />
      {R(4).map((i) => { const q = fr(t * 2 + i / 4); return <path key={i} d={sm(R(8).map((j) => [1196 + Math.sin(j * 0.8 + q * 5 + i) * 22 + j * 5, 380 - q * 120 - j * 26]))} stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.7 * Math.sin(q * Math.PI)} />; })}
    </Svg>
  );
};
