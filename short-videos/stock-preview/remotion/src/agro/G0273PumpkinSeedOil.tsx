import React, {useMemo} from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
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

export const G0273PumpkinSeedOil: React.FC = () => {
  const t = useT();
  const seeds = useMemo(() => { const r = mulberry32(61); return R(34).map(() => ({x: 150 + r() * 1150, y: 850 + r() * 190, a: r() * 360, s: 0.55 + r() * 0.5})).filter((q) => Math.hypot((q.x - 640) / 430, (q.y - 830) / 130) > 1); }, []);
  const ph = t * 6, fy = 610;
  const fold = (k: number) => { const u = k - fr(ph), y = fy + u * 26, w = 60 + Math.min(1, u / 4) * 150, d = (Math.floor(ph) + k) % 2 ? 1 : -1; return {u, y, w, d, k}; };
  const L = R(8).map(fold).filter((q) => q.u > -1).reverse();
  return (
    <Svg>
      <defs><Lg id="b" c={['#eef1ef', '#d9dfdc', '#f4f6f5']} /><Lg id="rb" c={['#06160c', '#2f7a3c', '#0c2a16', '#5fae52', '#0a2412']} h /><Lg id="rb2" c={['#0a2412', '#4a9a44', '#082012', '#2c6e36', '#06160c']} h /><Rg id="pl" c={['#3f8f44', '#14421f', '#071a0d']} x={0.42} y={0.3} r={0.75} /><Rg id="sh" c={['#5c6b62', '#5c6b62']} o={[0.5, 0]} /><Lg id="se" c={['#8fb06a', '#4f7040', '#2c4426']} /></defs><rect width={W} height={H} fill="url(#b)" />
      <ellipse cx={660} cy={880} rx={560} ry={130} fill="url(#sh)" />
      <path d={`M${210 + wave(t, 1) * 8} 830C220 750 430 722 640 722S1060 748 ${1076 + wave(t, 1, 0.3) * 8} 826C1086 900 860 944 640 944S200 910 ${210 + wave(t, 1) * 8} 830Z`} fill="url(#pl)" /><path d="M270 810C330 762 470 744 600 742" stroke="#dff5d0" strokeWidth={11} strokeLinecap="round" opacity={0.75} fill="none" /><path d="M930 900C980 884 1022 862 1036 838" stroke="#a5d98c" strokeWidth={7} strokeLinecap="round" opacity={0.6} fill="none" />
      {R(3).map((i) => { const q = fr(t * 2 + i / 3); return <ellipse key={i} cx={640} cy={816} rx={200 + q * 220} ry={42 + q * 52} fill="none" stroke="#8fd07a" strokeWidth={5 * (1 - q)} opacity={0.6 * (1 - q)} />; })}
      {L.map((q) => { const o = Math.max(0, 1 - ss(5, 6.6, q.u)), h = 30, y = q.y + Math.max(0, q.u - 1) * 6; return <g key={q.k} opacity={o}><path d={`M${640 - q.w} ${y}C${640 - q.w - 46} ${y} ${640 - q.w - 46} ${y + h} ${640 - q.w} ${y + h}C${640 - q.w * 0.3} ${y + h + 18} ${640 + q.w * 0.3} ${y + h + 18} ${640 + q.w} ${y + h}C${640 + q.w + 46} ${y + h} ${640 + q.w + 46} ${y} ${640 + q.w} ${y}C${640 + q.w * 0.3} ${y + 18} ${640 - q.w * 0.3} ${y + 18} ${640 - q.w} ${y}Z`} fill={`url(#${q.d > 0 ? 'rb' : 'rb2'})`} /><path d={`M${640 - q.w} ${y + 3}C${640 - q.w * 0.3} ${y + 21} ${640 + q.w * 0.3} ${y + 21} ${640 + q.w} ${y + 3}`} stroke="#9fdc86" strokeWidth={4} opacity={0.7} fill="none" /></g>; })}
      {(() => { const s = Math.sin(Math.PI * ph) * 1, x = 640 + s * 66, pts = (m: number) => R(13).map((i) => { const u = i / 12, a = u * u; return [640 + a * s * 66 + Math.sin(u * 5 + ph * Math.PI) * 9 * u + m * lerp(44, 62, Math.sin(u * 3.1)) * (1 - 0.25 * a), -40 + u * (fy + 70)]; }); void x; const A = pts(-1), B2 = pts(1); return <g><path d={sm([...A, ...B2.reverse()], true)} fill="url(#rb)" /><path d={sm(pts(-0.62))} stroke="#dff5d0" strokeWidth={6} opacity={0.65} fill="none" strokeLinecap="round" /><path d={sm(pts(0.55))} stroke="#8fd07a" strokeWidth={9} opacity={0.4} fill="none" strokeLinecap="round" /></g>; })()}
      {seeds.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a + wave(t, 1, i * 0.1) * 3}) scale(${q.s})`}><path d="M0 -46C36 -22 36 30 0 50C-36 30 -36 -22 0 -46Z" transform="translate(7 10)" fill="#4c5a50" opacity={0.3} /><path d="M0 -46C36 -22 36 30 0 50C-36 30 -36 -22 0 -46Z" fill="url(#se)" stroke="#24381f" strokeWidth={3} /><path d="M-14 -14C-16 6 -12 24 -4 36" stroke="#d8eab4" strokeWidth={6} strokeLinecap="round" opacity={0.7} fill="none" /></g>)}
    </Svg>
  );
};
