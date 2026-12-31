import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tingkap kaca warna bergambar bank: cahaya menyapu panel, beberapa kepingan tertanggal dan tersusun semula. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const CX = 960, CY = 540, LD = '#15121c';
const JC = ['#1d5fb8', '#2f86d9', '#174a94', '#3fa3e0', '#2c6fc9'], RJ = ['#b8233a', '#d9405a', '#951a30', '#e86a5a'], AM = ['#f0a52e', '#ffd05a', '#e0862a', '#ffe08f'];
type PG = {p: number[][]; c: string; f: boolean; s: number};
const PN: PG[] = (() => {
  const r = mulberry32(12), o: PG[] = [], R0 = [0, 130, 250, 370, 500, 640], pick = (a: string[]) => a[Math.floor(r() * a.length)];
  const pt = (R: number, a: number) => [CX + Math.cos(a) * R * 1.5, CY + Math.sin(a) * R];
  for (let k = 1; k < 5; k++) { const n = [0, 0, 14, 20, 26][k]; for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU, j = 0; o.push({p: [pt(R0[k], a + j), pt(R0[k + 1], a), pt(R0[k + 1], b), pt(R0[k], b)], c: Math.sin(a) > 0.35 ? pick(['#1f7a5a', '#2f9a6a', '#166048']) : k === 4 ? pick(RJ) : pick(JC), f: r() > 0.86, s: r()}); } }
  return o;
})();
const BK: PG[] = (() => { const r = mulberry32(5), o: PG[] = [], add = (p: number[][], c: string, f = false) => o.push({p, c, f, s: r()});
  add([[600, 860], [1320, 860], [1290, 810], [630, 810]], '#d9cba6'); add([[640, 810], [1280, 810], [1280, 776], [640, 776]], '#f0e4c0');
  [660, 790, 920, 1050, 1180].forEach((x, i) => { add([[x, 776], [x + 80, 776], [x + 72, 600], [x + 8, 600]], i % 2 ? '#fff3d0' : '#f0dfb0', i === 3); add([[x + 8, 600], [x + 72, 600], [x + 80, 440], [x, 440]], i % 2 ? '#f0dfb0' : '#fff3d0', i === 1); if (i < 4) add([[x + 80, 776], [x + 130, 776], [x + 130, 440], [x + 80, 440]], i === 1 || i === 2 ? '#ffb93a' : '#5a3a86', i === 0); });
  add([[620, 440], [960, 440], [960, 392], [620, 392]], '#ffe7b0'); add([[960, 440], [1300, 440], [1300, 392], [960, 392]], '#f0d08a');
  add([[590, 392], [820, 392], [820, 306]], '#d9405a'); add([[820, 392], [960, 392], [960, 220], [820, 306]], '#f0a52e', true); add([[960, 392], [1100, 392], [1100, 306], [960, 220]], '#ffd05a'); add([[1100, 392], [1330, 392], [1100, 306]], '#b8233a'); return o; })();

export const W232BankGlassWindow: React.FC = () => {
  const t = useT();
  const off = (q: PG, i: number) => q.f ? ss(0.12 + q.s * 0.28, 0.24 + q.s * 0.28, t) * (1 - ss(0.68 + q.s * 0.14, 0.8 + q.s * 0.14, t)) : 0;
  const Pane = ({q, i}: {q: PG; i: number}) => { const o = off(q, i), cx = q.p.reduce((a, b) => a + b[0], 0) / q.p.length, cy = q.p.reduce((a, b) => a + b[1], 0) / q.p.length, sw = Math.exp(-(((fr((cx + cy * 0.4) / 2400 - t + 0.2) - 0.5) / 0.13) ** 2)), d = pth(q.p);
    return <g><path d={d} fill="#07060c" />{o < 0.995 && <g transform={`translate(0 ${o * o * 620}) rotate(${o * (q.s > 0.5 ? 70 : -60)} ${cx} ${cy})`} opacity={1 - ss(0.6, 1, o)}><path d={d} fill={mix(q.c, '#ffffff', sw * 0.42)} /><path d={pth([q.p[0], q.p[1], [cx, cy]])} fill="#fff" opacity={0.12 + sw * 0.16} /><path d={pth([q.p[2], q.p[q.p.length - 1], [cx, cy]])} fill="#000" opacity={0.13} /></g>}</g>; };
  const all = [...PN, ...BK];
  return (
    <AbsoluteFill style={{background: '#15121c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('wl', 2, '#3a3444', '#221d2b .5', '#141019')}{G('sh', '#ffd98a 0 .3', '#ffd98a 1 0')}{L('ry', 0, '#ffe6b0 0 .2', '#ffe6b0 1 0')}<clipPath id="ar"><path d="M170 1080V620C170 240 520 20 960 20C1400 20 1750 240 1750 620V1080Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />{seq(9).map((j) => seq(9).map((i) => <rect key={`${i}-${j}`} x={i * 230 - (j % 2) * 115} y={j * 124} width={222} height={116} rx={5} fill="#fff" opacity={0.02 + ((i * 7 + j * 5) % 6) * 0.012} />))}
        <path d="M130 1090V620C130 210 500 -20 960 -20C1420 -20 1790 210 1790 620V1090Z" fill="#0d0a13" /><path d="M150 1090V620C150 226 510 0 960 0C1410 0 1770 226 1770 620V1090Z" fill="none" stroke="#5a5066" strokeWidth={14} />
        <g clipPath="url(#ar)"><rect width={W} height={H} fill="#123a6e" />{all.map((q, i) => <Pane key={i} q={q} i={i} />)}
          <g fill="none" stroke={LD} strokeWidth={9} strokeLinejoin="round">{all.map((q, i) => <path key={i} d={pth(q.p)} strokeWidth={i < PN.length ? 9 : 8} />)}</g><g fill="none" stroke="#6a6078" strokeWidth={2} opacity={0.8}>{all.map((q, i) => <path key={i} d={pth(q.p)} transform="translate(-1 -2)" />)}</g>
          <circle cx={960} cy={326} r={32} fill={AM[3]} stroke={LD} strokeWidth={8} />
        </g>
        {seq(4).map((i) => <path key={i} d={`M${500 + i * 260} 300L${-200 + i * 330 + wave(t, 1, i * 0.2) * 50} 1080h230L${640 + i * 260} 300Z`} fill="#ffe6b0" opacity={0.05 + 0.03 * wave(t, 1, i * 0.27)} />)}
      </svg>
    </AbsoluteFill>
  );
};
