import React, {useMemo} from 'react';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0283BlackEyedPea: React.FC = () => {
  const t = useT(), lk = [[0, 0], [1, 0.1], [0.7, 0.8], [-0.9, 0.5], [-1, -0.3], [0.2, -0.9]], n = 6, s = t * n, i0 = Math.floor(s) % n, e = ss(0.1, 0.32, fr(s));
  const g0 = lk[i0], g1 = lk[(i0 + 1) % n], LX = lerp(g0[0], g1[0], e), LY = lerp(g0[1], g1[1], e);
  const B = useMemo(() => { const r = mulberry32(16), o: number[][] = []; for (let k = 0; k < 4000 && o.length < 62; k++) { const q = 62 + r() * 46, x = r() * W, y = r() * H; if (o.every((b) => Math.hypot(b[0] - x, b[1] - y) > (b[2] + q) * 1.02)) o.push([x, y, q, r() * 50 - 25, r()]); } return o; }, []);
  return (
    <Svg bg="#8fe0c0">
      {R(13).map((i) => <circle key={i} cx={960} cy={540} r={90 + i * 100} fill="none" stroke="#7ed4b2" strokeWidth={44} />)}
      {B.map(([x, y, q, a, k], i) => { const h = Math.abs(wave(t, 3, k)) * (k > 0.5 ? 10 : 4), bl = pulse(t, k, 0.008), fx = LX + (Math.abs(x - 960) < 400 ? 0.1 : 0), bx = fx * q * 0.34, by = LY * q * 0.26, rot = a + LX * 9; return <g key={i} transform={`translate(${x} ${y - h})`}><ellipse cx={8} cy={q * 0.62 + h} rx={q * 1.0} ry={q * 0.34} fill="#4fae8c" opacity={0.55} /><g transform={`rotate(${rot})`}><path d={`M${-q * 1.08} ${q * 0.06}C${-q * 1.08} ${-q * 0.66} ${-q * 0.5} ${-q * 0.84} 0 ${-q * 0.72}C${q * 0.5} ${-q * 0.84} ${q * 1.08} ${-q * 0.66} ${q * 1.08} ${q * 0.06}C${q * 1.08} ${q * 0.66} ${q * 0.5} ${q * 0.8} 0 ${q * 0.78}C${-q * 0.5} ${q * 0.8} ${-q * 1.08} ${q * 0.66} ${-q * 1.08} ${q * 0.06}Z`} fill="#fff3d6" /><path d={`M${-q * 1.0} ${q * 0.3}C${-q * 0.6} ${q * 0.72} ${q * 0.6} ${q * 0.72} ${q * 1.0} ${q * 0.3}C${q * 0.8} ${q * 0.74} ${q * 0.4} ${q * 0.79} 0 ${q * 0.78}C${-q * 0.4} ${q * 0.79} ${-q * 0.8} ${q * 0.74} ${-q * 1.0} ${q * 0.3}Z`} fill="#e6cf9e" /></g>
        <g transform={`translate(${bx} ${by}) scale(1 ${1 - bl * 0.95})`}><ellipse rx={q * 0.5} ry={q * 0.44} fill="#1f1a22" /><ellipse cx={LX * q * 0.06} cy={LY * q * 0.05} rx={q * 0.2} ry={q * 0.19} fill="#fff8ea" /><ellipse cx={LX * q * 0.12} cy={LY * q * 0.1} rx={q * 0.085} ry={q * 0.085} fill="#1f1a22" /><circle cx={-q * 0.24} cy={-q * 0.2} r={q * 0.07} fill="#fff" /></g></g>; })}
    </Svg>
  );
};
