// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** robot pembersih dasar kolam | robot zigzag, jubin jadi bersih, kaustik | kolam rumah | atas | pelan infografik | aqua, putih | kanan */
export const U0411PoolRobotMap: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const X0 = 150, Y0 = 170, w = 900, h = 740, n = 6, rw = w / n, L = n * (h - 130) + (n - 1) * rw;
  const pos = (s) => { let d = s * L; for (let i = 0; i < n; i++) { const dn = i % 2 === 0; if (d <= h - 130) return [X0 + rw * (i + 0.5), dn ? Y0 + 65 + d : Y0 + h - 65 - d, dn ? 180 : 0, i]; d -= h - 130; if (i < n - 1 && d <= rw) return [X0 + rw * (i + 0.5) + d, dn ? Y0 + h - 65 : Y0 + 65, 90, i + 0.5]; if (i < n - 1) d -= rw; } return [X0 + w - rw / 2, n % 2 ? Y0 + h - 65 : Y0 + 65, 0, n]; };
  const s = ss(0.02, 0.9, t) * 0.6 + cl((t - 0.02) / 0.88) * 0.4, [rx, ry, ra] = pos(s), tr = A(Math.max(2, Math.floor(s * 240)), (i) => pos(i / 240).slice(0, 2)).concat([[rx, ry]]), fade = hump(t, 0, 0.03, 0.91, 0.99), ro = Math.min(ss(0, 0.02, t), fade);
  return (
    <AbsoluteFill style={{background: '#e9dfcf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="ti" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="#3a9db5" /><rect x="2" y="2" width="46" height="46" rx="4" fill="#47aec4" /></pattern><pattern id="tc" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="#62d8e6" /><rect x="2" y="2" width="46" height="46" rx="4" fill="#8deef2" /></pattern><clipPath id="po"><rect x={X0} y={Y0} width={w} height={h} rx={60} /></clipPath><LG id="dk" d c="#f5ecdd,#dfd0b8" /></defs>
        <rect width={W} height={H} fill="url(#dk)" />{A(14, (i) => <path key={i} d={`M${i * 150} 0V1080M0 ${i * 150}H1920`} stroke="#cdbb9e" strokeWidth={3} opacity={0.5} />)}
        <rect x={X0 - 34} y={Y0 - 34} width={w + 68} height={h + 68} rx={86} fill="#fffaf0" /><rect x={X0 - 34} y={Y0 - 28} width={w + 76} height={h + 76} rx={86} fill="#a38d68" opacity={0.18} /><rect x={X0 - 34} y={Y0 - 34} width={w + 68} height={h + 68} rx={86} fill="#fffaf0" />
        <g clipPath="url(#po)"><rect x={X0} y={Y0} width={w} height={h} fill="url(#ti)" /><path d={pts(tr, false)} fill="none" stroke="url(#tc)" strokeWidth={rw} strokeLinejoin="round" strokeLinecap="square" opacity={fade} />
          {A(11, (i) => <path key={i} d={'M' + A(25, (k) => `${X0 - 20 + k * 40} ${(Y0 + i * 74 + 22 * Math.sin(k * 0.9 + i * 2.1 + TAU * t) + 14 * Math.sin(k * 1.7 - i + TAU * t * 2)).toFixed(1)}`).join('L')} fill="none" stroke="#fff" strokeWidth={5 + 2 * wave(t, 1, i / 7)} strokeLinejoin="round" opacity={0.2} />)}
          <path d={pts(tr, false)} fill="none" stroke="#0b5f78" strokeWidth={5} strokeDasharray="3 15" strokeLinecap="round" opacity={0.75 * fade} /><path d={`M${X0} ${Y0}H${X0 + w}V${Y0 + 46}H${X0}Z`} fill="#0b4f68" opacity={0.22} />
          <g opacity={ro}><ellipse cx={rx + 18} cy={ry + 24} rx={72} ry={66} fill="#07384a" opacity={0.3} /><g transform={`translate(${rx} ${ry}) rotate(${ra})`}><rect x={-64} y={-56} width={24} height={112} rx={10} fill="#24343c" /><rect x={40} y={-56} width={24} height={112} rx={10} fill="#24343c" />{A(7, (i) => <path key={i} d={`M-64 ${-50 + fr(i / 7 + t * 12) * 100}h24M40 ${-50 + fr(i / 7 + t * 12) * 100}h24`} stroke="#5c7480" strokeWidth={4} />)}<rect x={-46} y={-62} width={92} height={124} rx={26} fill="#f7fbfc" /><rect x={-34} y={-50} width={68} height={30} rx={12} fill="#1f8fa8" /><circle cy={22} r={22} fill="#ff7b54" /><circle cx={-5} cy={16} r={8} fill="#ffc0a6" /></g></g></g>
        <g><rect x={1010} y={250} width={70} height={10} rx={5} fill="#b9c6cc" /><rect x={1010} y={330} width={70} height={10} rx={5} fill="#b9c6cc" /></g>
        <g transform="translate(1240 720)"><circle r={84} fill="none" stroke="#d3c3a6" strokeWidth={20} /><circle r={84} fill="none" stroke="#1f9bb5" strokeWidth={20} strokeLinecap="round" strokeDasharray={`${528 * s * fade + 0.1} 600`} transform="rotate(-90)" /><path d="M0 -38C28 -6 34 10 34 20A34 34 0 0 1 -34 20C-34 10 -28 -6 0 -38Z" fill="#1f9bb5" /></g>
      </svg>
    </AbsoluteFill>
  );
};
