import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Dinding bata berbentuk rumah: bata tergelincir keluar satu demi satu dari puncak, melayang dan kembali membina rumah. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const BW = 92, BHH = 44, X0 = 820, B = 900;
type BR = {x: number; y: number; w: number; r: number; k: number; s: number; d: number; ro: number};
const BRS: BR[] = (() => { const r = mulberry32(8), o: BR[] = []; for (let j = 0; j < 17; j++) { const y = B - (j + 1) * BHH, hw = j < 9 ? 414 : 460 - (j - 9) * 58; if (hw < 30) continue; const off = j % 2 ? BW / 2 : 0; for (let x = -hw; x < hw - 6;) { let nx = Math.min(hw, Math.floor((x - off + BW + 460.001 * 0) / BW + 1e-6) * BW + off); if (nx - x < 12) nx = Math.min(hw, nx + BW); const cx = 1230 + (x + nx) / 2 - 0; const door = j < 5 && Math.abs((x + nx) / 2) < 62, win = j >= 4 && j < 7 && Math.abs(Math.abs((x + nx) / 2) - 240) < 62; if (!door && !win) o.push({x: cx, y: y + BHH / 2, w: nx - x - 4, r: r(), k: j, s: r(), d: r() > 0.5 ? 1 : -1, ro: (r() - 0.5) * 260}); x = nx; } } return o; })();
const SPK = many(4, 700, (r) => ({x: r() * W, y: r() * H, s: 0.7 + r() * 1.8, k: r()}));
const GRT = many(5, 6, (r) => many(Math.floor(r() * 900), 9, (q) => [q(), q(), q()]));
const N = BRS.length;

export const W278BrickByBrick: React.FC = () => {
  const t = useT();
  const od = (b: BR) => (16 - b.k) / 17 * 0.82 + b.s * 0.12, un = (b: BR) => { const d = od(b); return ss(0.06 + d * 0.38, 0.2 + d * 0.38, t) - ss(0.6 + (1 - d) * 0.22, 0.74 + (1 - d) * 0.22, t); };
  return (
    <AbsoluteFill style={{background: '#efe3d0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#f6ecdc', '#e6d3b8')}{G('sd', '#5a3a28 0 .4', '#5a3a28 1 0')}{G('gl', '#fff 0 .7', '#fff 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={1200} cy={440} rx={900} ry={620} fill="url(#gl)" /><path d="M0 900Q900 884 1920 900V1080H0Z" fill="#dcc4a4" /><ellipse cx={1230} cy={912} rx={560} ry={40} fill="url(#sd)" opacity={1 - ss(0.25, 0.48, t) + ss(0.64, 0.84, t)} />
        <path d="M812 902V506L764 506V456L1172 88H1288L1696 456V506L1648 506V902Z" fill="none" stroke="#c9ab88" strokeWidth={5} strokeDasharray="20 14" opacity={0.8} />
        {BRS.filter((b) => un(b) < 0.02).map((b, i) => <rect key={i} x={b.x - b.w / 2 - 4} y={b.y - BHH / 2 - 1} width={b.w + 8} height={BHH + 2} fill="#e3d3bc" />)}
        {[...BRS].map((b, i) => ({b, i, u: un(b)})).sort((p, q) => p.u - q.u).map(({b, i, u}) => { const sc = 1 + Math.sin(u * Math.PI) * 0.16, fx = b.d * u * (190 + b.s * 420) - (b.d > 0 ? u * 90 : 0), fy = u * u * (1120 - b.y) * 0.9 - Math.sin(u * Math.PI) * 120, c = ['#b8553a', '#c96a48', '#a5472f', '#d17a56', '#9a402c'][Math.floor(b.r * 5)], g = GRT[i % 6], h = BHH - 4;
          return u > 0.99 ? null : <g key={i} transform={`translate(${b.x + fx} ${b.y + fy + (u > 0 ? wave(t, 5, b.s) * 4 * Math.min(1, u * 4) : 0)}) rotate(${b.ro * u}) scale(${sc})`} opacity={1 - ss(0.82, 0.99, u)}>{u > 0.02 && <path d={`M${-b.w / 2} ${-h / 2}L${-b.w / 2 + 14} ${-h / 2 - 14}H${b.w / 2 + 14}V${h / 2 - 14}L${b.w / 2} ${h / 2}Z`} fill="#7a3324" />}{u > 0.02 && <path d={`M${-b.w / 2} ${-h / 2}L${-b.w / 2 + 14} ${-h / 2 - 14}H${b.w / 2 + 14}L${b.w / 2} ${-h / 2}Z`} fill="#e09a78" />}<rect x={-b.w / 2} y={-h / 2} width={b.w} height={h} rx={3} fill={c} /><rect x={-b.w / 2} y={-h / 2} width={b.w} height={5} rx={2.5} fill="#f3b898" opacity={0.5} /><rect x={-b.w / 2} y={h / 2 - 5} width={b.w} height={5} rx={2.5} fill="#5a2418" opacity={0.4} />{g.map((q, k) => <circle key={k} cx={(q[0] - 0.5) * (b.w - 12)} cy={(q[1] - 0.5) * (h - 12)} r={1 + q[2] * 2.6} fill={k % 2 ? '#f0b090' : '#6b2c1e'} opacity={0.5} />)}</g>; })}
        {SPK.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.k > 0.5 ? '#fff' : '#6b4a34'} opacity={0.22} />)}
      </svg>
    </AbsoluteFill>
  );
};
