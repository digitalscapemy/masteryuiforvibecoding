import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gelang sulam: jarum menjahit buruj tanglung dengan benang emas, jahitan muncul satu demi satu lalu ditarik semula. */
const CX = 1220, CY = 540;
const NODES = [[0, -330], [0, -250], [-74, -196], [-132, -96], [-104, 96], [-56, 160], [56, 160], [104, 96], [132, -96], [74, -196], [0, -250]];
const EXTRA = [[-132, -96], [0, -40], [132, -96], [104, 96], [0, 40], [-104, 96]];
type ST = {x0: number; y0: number; x1: number; y1: number};
const stitch = (pts: number[][], L: number) => { const o: ST[] = []; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / L)); for (let j = 0; j < n; j++) { const f = (u: number) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], p = f((j + 0.12) / n), q = f((j + 0.88) / n); o.push({x0: p[0], y0: p[1], x1: q[0], y1: q[1]}); } } return o; };
const MAIN = [...stitch(NODES, 27), ...stitch(EXTRA, 27)], N = MAIN.length;
const rn = mulberry32(50);
const FRN = Array.from({length: 40}, () => { const a = rn() * TAU, r = 230 + rn() * 170; return {x: r * Math.cos(a), y: r * Math.sin(a), s: 7 + rn() * 12, p: rn(), c: rn(), a: rn() * 90}; }).filter((s) => Math.abs(s.x) > 175 || Math.abs(s.y) > 340);
const Sat: React.FC<{s: number; c: string; n?: number}> = ({s, c, n = 8}) => <g stroke={c} strokeWidth={s * 0.22} strokeLinecap="round">{Array.from({length: n}, (_, i) => { const a = (i * TAU) / n, r = i % 2 ? s * 0.6 : s; return <path key={i} d={`M${Math.cos(a) * s * 0.12} ${Math.sin(a) * s * 0.12}L${Math.cos(a) * r} ${Math.sin(a) * r}`} />; })}</g>;

export const M280EmbroideredConstellation: React.FC = () => {
  const t = (useT() + 0.8) % 1;
  // 0..0.74 jahit, tahan, 0.86..1 benang ditarik keluar dari awal
  const head = Math.min(1, t / 0.74) * N, tail = Math.max(0, (t - 0.86) / 0.14) * N, k = Math.min(N - 1, Math.floor(head)), f = head - k, cur = MAIN[k];
  const over = Math.sin(Math.PI * f), sew = t < 0.74, rest = Math.min(1, Math.max(0, (t - 0.74) / 0.06)), back = Math.max(0, (t - 0.93) / 0.07), first = MAIN[0], e = (x: number) => x * x * (3 - 2 * x);
  const nx = sew ? cur.x0 + (cur.x1 - cur.x0) * f : MAIN[N - 1].x1 + (first.x0 - MAIN[N - 1].x1) * e(back) + 90 * Math.sin(Math.PI * Math.min(1, rest * 0.5 + back * 0.5)), ny = sew ? cur.y0 + (cur.y1 - cur.y0) * f : MAIN[N - 1].y1 + (first.y0 - MAIN[N - 1].y1) * e(back) - 60 * Math.sin(Math.PI * Math.min(1, rest * 0.5 + back * 0.5)), lift = sew ? 8 + over * 30 : 38 - 30 * back;
  return (
    <AbsoluteFill style={{background: '#22305c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ln" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#26366b" /><path d="M0 2.5H5M5 7.5H10" stroke="#3a4d8a" strokeWidth="3.4" /><path d="M2.5 5V10M7.5 0V5" stroke="#1b2850" strokeWidth="3.4" /></pattern>
          <pattern id="ln2" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#c9b594" /><path d="M0 2.500H5M5 7.5H10" stroke="#e2d2b4" strokeWidth="3.4" /><path d="M2.5 5V10M7.5 0V5" stroke="#a8926e" strokeWidth="3.4" /></pattern>
          <linearGradient id="hp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7d9a6" /><stop offset="0.5" stopColor="#cf9857" /><stop offset="1" stopColor="#8a5626" /></linearGradient>
          <radialGradient id="lt" cx="0.42" cy="0.34" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.17" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#060b20" stopOpacity="0.5" /></radialGradient>
          <linearGradient id="nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#b9c2cc" /><stop offset="1" stopColor="#5d6773" /></linearGradient>
          <clipPath id="hc"><circle cx={CX} cy={CY} r={436} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#ln2)" /><rect width={W} height={H} fill="url(#lt)" />
        {/* kain terkeluar gelang */}
        <path d={`M${CX - 520} ${CY - 470}C${CX - 300} ${CY - 560} ${CX + 260} ${CY - 550} ${CX + 560} ${CY - 480}C${CX + 640} ${CY - 200} ${CX + 620} ${CY + 260} ${CX + 560} ${CY + 500}C${CX + 200} ${CY + 570} ${CX - 280} ${CY + 560} ${CX - 540} ${CY + 480}C${CX - 600} ${CY + 200} ${CX - 580} ${CY - 260} ${CX - 520} ${CY - 470}Z`} fill="#3a2b1c" opacity={0.35} transform="translate(12 18)" />
        <path d={`M${CX - 520} ${CY - 470}C${CX - 300} ${CY - 560} ${CX + 260} ${CY - 550} ${CX + 560} ${CY - 480}C${CX + 640} ${CY - 200} ${CX + 620} ${CY + 260} ${CX + 560} ${CY + 500}C${CX + 200} ${CY + 570} ${CX - 280} ${CY + 560} ${CX - 540} ${CY + 480}C${CX - 600} ${CY + 200} ${CX - 580} ${CY - 260} ${CX - 520} ${CY - 470}Z`} fill="url(#ln)" />
        {[-150, -120, -60, -30, 20, 60, 130, 160].map((a, i) => <path key={i} transform={`rotate(${a} ${CX} ${CY})`} d={`M${CX + 470} ${CY}Q${CX + 520} ${CY + 14} ${CX + 580} ${CY + 40}`} stroke="#0d1636" strokeWidth={15} opacity={0.35} fill="none" strokeLinecap="round" />)}
        <circle cx={CX + 8} cy={CY + 12} r={452} fill="none" stroke="#0a1128" strokeWidth={34} opacity={0.4} /><circle cx={CX} cy={CY} r={437} fill="url(#ln)" /><circle cx={CX} cy={CY} r={437} fill="url(#lt)" />
        {/* sulaman siap: taburan bintang dan sempadan */}
        <g clipPath="url(#hc)"><g transform={`translate(${CX} ${CY})`}>
          {Array.from({length: 72}, (_, i) => { const a = (i * TAU) / 72; return <path key={i} transform={`rotate(${i * 5})`} d={`M-9 -408L9 ${i % 2 ? -396 : -420}`} stroke={i % 2 ? '#e8806a' : '#f3c25c'} strokeWidth={5.5} strokeLinecap="round" opacity={0.92 + 0 * a} />; })}
          {FRN.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${1 + 0.12 * wave(t, 2, s.p)})`}><Sat s={s.s} c={s.c > 0.66 ? '#8fe0d6' : s.c > 0.33 ? '#f7e8c6' : '#f2a48c'} /></g>)}
          {/* lubang panduan + jahitan */}
          {MAIN.map((s, i) => <g key={i}><circle cx={s.x0} cy={s.y0} r={1.8} fill="#0d1636" opacity={0.8} />{i < k && i >= tail && <g strokeLinecap="round"><path d={`M${s.x0 + 2} ${s.y0 + 3.5}L${s.x1 + 2} ${s.y1 + 3.5}`} stroke="#0a1230" strokeWidth={7} opacity={0.5} /><path d={`M${s.x0} ${s.y0}L${s.x1} ${s.y1}`} stroke="#b97a1f" strokeWidth={8} /><path d={`M${s.x0} ${s.y0 - 1}L${s.x1} ${s.y1 - 1}`} stroke="#ffd873" strokeWidth={5} strokeDasharray="5 2.4" /></g>}</g>)}
          {NODES.slice(0, 10).concat([[0, -40], [0, 40]]).map(([x, y], i) => { const idx = MAIN.findIndex((s) => Math.hypot(s.x0 - x, s.y0 - y) < 14 || Math.hypot(s.x1 - x, s.y1 - y) < 8), v = Math.min(1, Math.max(0, (head - idx) / 2)) * (1 - Math.min(1, Math.max(0, (tail - idx) / 2))); return <g key={i} transform={`translate(${x} ${y}) scale(${v})`}><circle r={17} fill="#0a1230" opacity={0.35} cx={2} cy={4} /><Sat s={24} c="#fff6d8" /><Sat s={13} c="#ffd873" /></g>; })}
        </g></g>
        {/* gelang kayu dan skru */}
        <circle cx={CX} cy={CY} r={454} fill="none" stroke="#6b3f18" strokeWidth={36} /><circle cx={CX} cy={CY} r={454} fill="none" stroke="url(#hp)" strokeWidth={31} /><circle cx={CX} cy={CY} r={444} fill="none" stroke="#fff0cf" strokeWidth={2.4} opacity={0.6} /><circle cx={CX} cy={CY} r={457} fill="none" stroke="#8a5626" strokeWidth={2.4} opacity={0.6} />
        <g transform={`translate(${CX} ${CY - 470})`}><rect x={-46} y={-30} width={36} height={48} rx={6} fill="#d9a857" stroke="#6b3f18" strokeWidth={3} /><rect x={10} y={-30} width={36} height={48} rx={6} fill="#d9a857" stroke="#6b3f18" strokeWidth={3} /><rect x={-70} y={-14} width={150} height={13} rx={6} fill="#c7ccd2" stroke="#5d6773" strokeWidth={2} /><rect x={74} y={-24} width={28} height={34} rx={8} fill="#e8c275" stroke="#6b3f18" strokeWidth={3} /></g>
        {/* benang dan jarum */}
        <g transform={`translate(${CX} ${CY})`}>
          <path d={`M${sew ? cur.x0 : MAIN[N - 1].x1} ${sew ? cur.y0 : MAIN[N - 1].y1}Q${nx + 40} ${ny - lift - 60} ${nx + 150} ${ny - lift - 118}`} fill="none" stroke="#ffd873" strokeWidth={4.5} strokeLinecap="round" opacity={sew ? 1 : 1 - back} />
          <g transform={`translate(${nx + 8 + lift * 0.5} ${ny + 12 + lift * 0.8}) rotate(-38)`} opacity={0.3}><path d="M0 0L180 -6V6Z" fill="#050a1c" /></g>
          <g transform={`translate(${nx} ${ny - lift}) rotate(${-38 + over * 12})`}><path d="M0 0L60 -4.500H172C190 -4.5 190 4.5 172 4.5H60Z" fill="url(#nd)" stroke="#48525e" strokeWidth={1} /><rect x={150} y={-1.600} width={24} height={3.2} rx={1.6} fill="#26366b" /><path d="M162 0Q200 -30 176 -60" stroke="#ffd873" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
        </g>
        {/* gelendong benang kiri bawah */}
        {[[190, 880, '#f3c25c', '#a86f18'], [350, 930, '#8fe0d6', '#2f8a84'], [90, 1000, '#e8806a', '#9c3d2a']].map(([x, y, c, d], i) => <g key={i} transform={`translate(${x} ${y})`}><circle cx={8} cy={12} r={70} fill="#3a2b1c" opacity={0.35} /><circle r={70} fill="#e7c08a" stroke="#8a5626" strokeWidth={4} /><circle r={54} fill={d as string} />{Array.from({length: 7}, (_, j) => <circle key={j} r={50 - j * 5} fill="none" stroke={c as string} strokeWidth={3} />)}<circle r={16} fill="#8a5626" /><circle r={9} fill="#3a2010" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
