// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const WW = 440, HH = 880;
const clip = (P, nx, ny, d) => { const o = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], da = a[0] * nx + a[1] * ny - d, db = b[0] * nx + b[1] * ny - d; if (da <= 0) o.push(a); if (da * db < 0) { const k = da / (da - db); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } } return o; };

/** pelekat tema dikupas dari telefon | pelekat melengkung terkelupas, tema bawah muncul | meja | depan | bayang lembut | merah jambu, hijau | kiri */
export const U0476PeelingSkin: React.FC = () => {
  const t = (useT() + 0.24) % 1;
  const k = t < 0.5 ? ss(0.06, 0.44, t) : ss(0.56, 0.94, t), flip = t >= 0.5, ang = -0.62 + 0.12 * Math.sin(Math.PI * k), nx = Math.cos(ang) , ny = -Math.sin(ang) * 1, cor = [[0, 0], [WW, 0], [WW, HH], [0, HH]], mxd = WW * nx + HH * ny, mnd = 0, d = mxd - (mxd - mnd + 60) * k;
  const keep = clip(cor, nx, ny, d), gone = clip(cor, -nx, -ny, -d).map(([x, y]) => { const e = (x * nx + y * ny - d) * 2 * 0.78; return [x - nx * e, y - ny * e]; });
  const ui = (g) => { const b = g ? '#dff5e6' : '#ffe3ec', a = g ? '#1f9d63' : '#e8477c', m = g ? '#a7dfbd' : '#ffb3cb', x = g ? '#134a33' : '#7a1f42'; return <><rect width={WW} height={HH} fill={b} /><rect x={36} y={80} width={190} height={26} rx={13} fill={x} /><circle cx={380} cy={92} r={26} fill={a} /><rect x={36} y={146} width={368} height={250} rx={34} fill={a} /><path d={g ? 'M220 350C150 330 130 250 220 190C310 250 290 330 220 350Z' : 'M220 350C90 260 150 170 220 230C290 170 350 260 220 350Z'} fill="#fff" />{[0, 1].map((i) => <g key={i}><rect x={36 + i * 192} y={424} width={176} height={170} rx={28} fill="#fff" /><circle cx={86 + i * 192} cy={476} r={24} fill={i ? a : m} /><rect x={62 + i * 192} y={526} width={110} height={14} rx={7} fill={m} /><rect x={62 + i * 192} y={552} width={74} height={12} rx={6} fill={m} /></g>)}{[0, 1].map((i) => <rect key={i} x={36} y={624 + i * 66} width={368} height={50} rx={25} fill={i ? m : '#fff'} />)}<rect x={120} y={776} width={200} height={60} rx={30} fill={x} /></>; };
  return (
    <AbsoluteFill style={{background: '#f6d3de'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.6" cy="0.4" r="0.9" c="#ffeaf0,#f6d3de,#e6b0c2" /><clipPath id="s"><rect width={WW} height={HH} rx={52} /></clipPath><clipPath id="k"><path d={keep.length > 2 ? pts(keep) : 'M0 0'} /></clipPath><linearGradient id="bk" gradientUnits="userSpaceOnUse" x1={nx * d} y1={ny * d} x2={nx * (d - 260)} y2={ny * (d - 260)}><stop offset="0" stopColor="#cfc6cc" /><stop offset="0.14" stopColor="#ffffff" /><stop offset="0.5" stopColor="#f1eaee" /><stop offset="1" stopColor="#dcd2d8" /></linearGradient><linearGradient id="sd" gradientUnits="userSpaceOnUse" x1={nx * d} y1={ny * d} x2={nx * (d + 90)} y2={ny * (d + 90)}><stop offset="0" stopColor="#000" stopOpacity="0.32" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><g transform="translate(1120 96) rotate(4 220 440)"><rect x={-22} y={-22} width={WW + 44} height={HH + 44} rx={72} fill="#7a2f4a" opacity={0.28} transform="translate(26 34)" /><rect x={-22} y={-22} width={WW + 44} height={HH + 44} rx={72} fill="#24222a" /><rect x={-17} y={-17} width={WW + 34} height={HH + 34} rx={68} fill="none" stroke="#6d6a78" strokeWidth={4} />
          <g clipPath="url(#s)">{ui(!flip)}<rect width={WW} height={HH} fill="url(#sd)" opacity={k > 0.001 && k < 0.999 ? 1 : 0} /><g clipPath="url(#k)">{ui(flip)}</g></g>
          {gone.length > 2 && k > 0.001 && k < 0.999 && <><path d={pts(gone)} fill="#5a1f38" opacity={0.2} transform="translate(-14 22)" strokeLinejoin="round" stroke="#5a1f38" strokeWidth={20} /><path d={pts(gone)} fill="url(#bk)" stroke="#fff" strokeWidth={3} strokeLinejoin="round" opacity={1 - ss(0.9, 1, k)} /></>}
          <rect x={160} y={22} width={120} height={30} rx={15} fill="#24222a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
