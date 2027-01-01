import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
/** Titik pada kurva Bezier kubik. */
const bez = (p: A, u: number) => { const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u; return [a * p[0] + b * p[2] + c * p[4] + d * p[6], a * p[1] + b * p[3] + c * p[5] + d * p[7]]; };

export const P0322NetKnotting = () => {
  const t = useT(), DX = 130, DY = 84, n = 6, q = t * n, i = Math.floor(q), u = q % 1, K = '#23406f', L = '#3f63a0', sc = ease(u) * 0, bx = (k: number) => 300 + k * DX, yR = 620, act = 3, px = t * n * DX, off = ((i + ease(cl((u - 0.7) / 0.3))) * DX) % (DX * 2);
  const X = (k: number) => 260 + k * DX - off + (0), kn = (x: number, y: number, s: number, key: A) => <g key={key} transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={23} ry={20} fill="#16294a" opacity={0.3} cx={4} cy={6} /><path d="M-20 -6C-22 -22 20 -22 20 -4C20 12 -20 20 -20 6" stroke={K} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-20 -6C-22 -22 20 -22 20 -4C20 12 -20 20 -20 6" stroke="#6f93cf" strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="5 5" /><path d="M-13 9C-6 -14 8 -14 14 8" stroke={K} strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M-13 9C-6 -14 8 -14 14 8" stroke="#6f93cf" strokeWidth={3.4} fill="none" strokeDasharray="5 5" /></g>, rope = (d: string, key: A, w = 12) => <g key={key} fill="none" strokeLinecap="round"><path d={d} stroke="#16294a" strokeWidth={w} opacity={0.2} transform="translate(5 8)" /><path d={d} stroke={K} strokeWidth={w} /><path d={d} stroke="#6f93cf" strokeWidth={w * 0.34} strokeDasharray="6 7" /></g>;
  const wkI = 6 + (i % 2), wx = X(wkI), w = cl(u / 0.66), np = bez([wx - 70, yR + 130, wx - 220, yR - 40, wx + 250, yR - 210, wx + 60, yR + 130], ease(w)), nx = bez([wx - 70, yR + 130, wx - 220, yR - 40, wx + 250, yR - 210, wx + 60, yR + 130], Math.min(1, ease(w) + 0.02)), an = -128 + 150 * Math.sin(Math.PI * ease(w)) * Math.sin(Math.PI * w * 0.9);
  return <S bg="#eadfc6"><defs><RG id="bg" s={['#f6efdc', '#e2d3b0', '#c4ab7c']} c={[0.5, 0.4, 0.8]} /></defs><R f="url(#bg)" /><path d={arr(60, (k: number) => `M0 ${k * 18}H1920`).join('') + arr(107, (k: number) => `M${k * 18} 0V1080`).join('')} stroke="#a88c58" strokeWidth={2} opacity={0.16} /><path d={speckD(322, 1400, 1, 3)} fill="#7a6030" opacity={0.2} />
    <rect x={-20} y={66} width={1960} height={42} rx={21} fill="#a8743f" /><rect x={-20} y={70} width={1960} height={12} rx={6} fill="#d9a870" />
    {arr(20, (k: number) => { const x = X(k - 2); return rope(`M${x - DX / 2} 92C${x - DX / 2 + 8} 120 ${x - 20} 150 ${x} ${200}M${x + DX / 2} 92C${x + DX / 2 - 8} 120 ${x + 20} 150 ${x} 200`, `t${k}`); })}
    {arr(5, (j: number) => arr(20, (k: number) => { const x = X(k - 2), y = 200 + j * DY, x0 = x + (j % 2 ? DX / 2 : 0); return rope(`M${x0} ${y}C${x0 - 6} ${y + 30} ${x0 - DX / 2 + 8} ${y + DY - 30} ${x0 - DX / 2} ${y + DY}M${x0} ${y}C${x0 + 6} ${y + 30} ${x0 + DX / 2 - 8} ${y + DY - 30} ${x0 + DX / 2} ${y + DY}`, `m${j}${k}`); }))}
    {arr(6, (j: number) => arr(20, (k: number) => kn(X(k - 2) + (j % 2 ? DX / 2 : 0), 200 + j * DY, 1, `k${j}${k}`)))}
    {arr(20, (k: number) => { const x = X(k - 2) + DX / 2, done = k - 2 <= wkI - 2; if (k - 2 === wkI - 1) return <g key={k}>{rope(`M${x} 620C${x - 6} 650 ${x - DX / 2 + 8} 674 ${x - DX / 2} 704`, 'h')}</g>; return done ? <g key={k}>{rope(`M${x} 620C${x - 6} 650 ${x - DX / 2 + 8} 674 ${x - DX / 2} 704M${x} 620C${x + 6} 650 ${x + DX / 2 - 8} 674 ${x + DX / 2} 704`, 'a')}</g> : null; })}{arr(20, (k: number) => { const x = X(k - 2); return k - 2 < wkI ? kn(x, 704, 1, `b${k}`) : null; })}
    {(() => { const ld = `M${wx - DX} 704C${wx - DX + 40} 800 ${np[0] - 140} ${np[1] + 120} ${np[0]} ${np[1]}`; return rope(ld, 'ln'); })()}{w > 0.5 && <g opacity={win(w, 0.5, 0.95)}>{rope(`M${wx - DX / 2} 620C${wx - DX / 2 + 6} 650 ${wx - 8} 674 ${wx} 704`, 'z')}{kn(wx, 704, 1.3 - 0.3 * win(w, 0.5, 1), 'z2')}</g>}
    <g transform={`translate(${np[0]} ${np[1]}) rotate(${an})`}><path d="M-250 -30H-20Q46 -26 84 0Q46 26 -20 30H-250L-216 0Z" fill="#6b4420" opacity={0.3} transform="translate(8 14)" /><path d="M-250 -30H-20Q46 -26 84 0Q46 26 -20 30H-250L-216 0Z" fill="#d99a54" /><path d="M-250 -30H-20Q46 -26 84 0L70 -2Q30 -18 -20 -20H-240Z" fill="#f2c48a" /><path d="M-60 -15H10Q34 -10 50 0Q34 10 10 15H-60Z" fill="#8a5a28" /><path d="M-60 -4H20V4H-60Z" fill="#d99a54" /><path d={arr(11, (k: number) => `M${-204 + k * 14} -32V32`).join('')} stroke={K} strokeWidth={11} strokeLinecap="round" /><path d={arr(11, (k: number) => `M${-207 + k * 14} -28V28`).join('')} stroke={L} strokeWidth={3} strokeLinecap="round" /></g></S>;
};
