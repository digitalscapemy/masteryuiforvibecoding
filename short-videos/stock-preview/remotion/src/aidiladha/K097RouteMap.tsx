import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peta kertas berlipat: lori ternakan bergerak atas laluan putus-putus dari ladang ke bandar berkubah, pin melantun, sungai mengalir. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const R: Pt[] = [[265, 800], [330, 640], [480, 560], [640, 610], [760, 730], [930, 740], [1020, 600], [960, 440], [1040, 300], [1230, 270], [1390, 350], [1545, 330]];
const PT = (() => { const o: Pt[] = [], n = R.length, g = (i: number) => R[Math.max(0, Math.min(n - 1, i))]; for (let i = 0; i < n - 1; i++) for (let k = 0; k < 40; k++) { const u = k / 40, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], q = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u); o.push([q(0), q(1)]); } const L = [0]; for (let i = 1; i < o.length; i++) L.push(L[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1])); return {o, L, T: L[L.length - 1]}; })();
const at = (u: number) => { const s = Math.max(0, Math.min(0.9999, u)) * PT.T; let i = 1; while (PT.L[i] < s) i++; const k = (s - PT.L[i - 1]) / (PT.L[i] - PT.L[i - 1]), a = PT.o[i - 1], b = PT.o[i]; return {x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k}; };
const RV: Pt[] = [[700, -40], [660, 120], [760, 260], [700, 400], [820, 520], [860, 640], [820, 800], [900, 940], [860, 1120]];
const TR = (() => { const r = mulberry32(14), o: number[][] = []; for (let i = 0; i < 900 && o.length < 95; i++) { const x = 60 + r() * 1800, y = 70 + r() * 960; if (x > 1120 && y > 560) continue; if (PT.o.some((p, k) => k % 6 === 0 && Math.hypot(p[0] - x, p[1] - y) < 74)) continue; if (RV.some((p, k) => k && Math.abs(y - p[1]) < 110 && Math.hypot(p[0] - x, (p[1] - y) * 0.7) < 105)) continue; if (Math.hypot(x - 240, y - 880) < 250 || Math.hypot(x - 1620, y - 260) < 290 || Math.hypot(x - 330, y - 230) < 210) continue; if (o.some((p) => Math.hypot(p[0] - x, p[1] - y) < 50)) continue; o.push([x, y, 0.8 + r() * 0.5, Math.floor(r() * 3)]); } return o.sort((a, b) => a[1] - b[1]); })();
const INK = '#4a3a2c';
export const K097RouteMap: React.FC = () => {
  const t = useT(), route = curve(R, false);
  const truck = (u: number, k: number, c: string) => { const p = at(u), q = at(u + 0.012), z = at(u - 0.012), sc = Math.min(1, Math.min(u, 1 - u) * 14), fl = q.x < z.x - 1 ? -1 : 1, a = (Math.atan2(q.y - z.y, Math.abs(q.x - z.x) + 26) * 180) / Math.PI * 0.42 * 1; return <g key={k} transform={`translate(${f1(p.x)} ${f1(p.y - 12 + Math.abs(wave(t, 16, k * 0.3)) * -4)}) scale(${(sc * 1.12).toFixed(3)}) scale(${fl} 1) rotate(${f1(a)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><ellipse cy={18} rx={82} ry={11} fill={INK} opacity={0.22} stroke="none" /><rect x={-80} y={-54} width={106} height={60} rx={4} fill="#fff3d9" />
    {[-54, -8].map((x, i) => <g key={x} transform={`translate(${x} ${-46 + wave(t, 6, i * 0.3 + k * 0.2) * 2.5})`} strokeWidth={4}><path d="M-14 -8L-20 -24M14 -8L20 -24" fill="none" /><path d="M-15 -10C-15 -20 15 -20 15 -10L10 16H-10Z" fill={i ? '#8a4a26' : '#fff'} /><path d="M-10 6H10L8 18H-8Z" fill="#ffb3a0" strokeWidth={3} /></g>)}<rect x={-80} y={-32} width={106} height={38} fill={c} /><path d="M-80 -14H26M-46 -32V6M-10 -32V6" fill="none" strokeWidth={4} /><path d="M26 -44H54L74 -18V6H26Z" fill="#ffcf4a" /><path d="M36 -36H50L62 -18H36Z" fill="#bfe6f2" strokeWidth={4} />{[-52, 48].map((x) => <g key={x} transform={`translate(${x} 8) rotate(${t * 360 * 14})`}><circle r={14} fill="#3a3030" /><circle r={5} fill="#fff" stroke="none" /><path d="M0 -10V-6M0 10V6" stroke="#fff" strokeWidth={3} /></g>)}</g>; };
  const pin = (x: number, y: number, c: string, p: number) => { const b = Math.abs(wave(t, 2, p)), sq = 1 - 0.1 * Math.max(0, 1 - b * 5); return <g><ellipse cx={x} cy={y} rx={f1(30 - b * 12)} ry={f1(10 - b * 4)} fill={INK} opacity={0.3} /><g transform={`translate(${x} ${f1(y - b * 46)}) scale(${(2 - sq).toFixed(3)} ${sq.toFixed(3)})`}><path d="M0 0C-14 -36 -48 -54 -48 -92C-48 -120 -26 -140 0 -140C26 -140 48 -120 48 -92C48 -54 14 -36 0 0Z" fill={c} stroke={INK} strokeWidth={6} /><circle cy={-92} r={20} fill="#fff8e6" stroke={INK} strokeWidth={5} /></g></g>; };
  const dome = (x: number, y: number, s: number, c: string, b: string) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5 / s} strokeLinejoin="round"><rect x={-44} y={-56} width={88} height={56} fill={b} /><path d="M-46 -56C-54 -100 -14 -112 0 -140C14 -112 54 -100 46 -56Z" fill={c} /><path d="M0 -140V-158" /><path d="M-14 0V-24Q0 -44 14 -24V0Z" fill="#6a4a3a" /><path d="M-32 -20v-14M32 -20v-14" /></g>;
  const tower = (x: number, y: number, s: number, c: string) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5 / s} strokeLinejoin="round"><rect x={-13} y={-170} width={26} height={170} fill="#fff3d9" /><rect x={-20} y={-126} width={40} height={12} fill={c} /><path d="M-18 -170H18L0 -214Z" fill={c} /><path d="M0 -150v14M0 -90v16M0 -46v16" /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="fo" x1="0" x2="1">{[0, 1, 2, 3].flatMap((i) => [<stop key={i + 'a'} offset={i / 4} stopColor={i % 2 ? '#6a4a2a' : '#fff'} stopOpacity={i % 2 ? 0.13 : 0.3} />, <stop key={i + 'b'} offset={(i + 1) / 4 - 0.001} stopColor={i % 2 ? '#fff' : '#6a4a2a'} stopOpacity={i % 2 ? 0.1 : 0.03} />])}</linearGradient><linearGradient id="fv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".12" /><stop offset=".499" stopColor="#6a4a2a" stopOpacity=".07" /><stop offset=".5" stopColor="#fff" stopOpacity=".2" /><stop offset="1" stopColor="#6a4a2a" stopOpacity=".08" /></linearGradient></defs>
        <rect width={W} height={H} fill="#f7ecd0" />
        {/* zon tanah + kontur */}
        <path d={curve([[-60, 560], [220, 470], [470, 480], [600, 640], [620, 860], [520, 1140], [-60, 1140]])} fill="#cfe3a4" /><path d={curve([[900, -60], [900, 160], [1120, 200], [1300, 440], [1620, 480], [1980, 420], [1980, -60]])} fill="#f3d9a0" /><path d={curve([[-60, -60], [-60, 330], [200, 400], [470, 360], [560, 180], [500, -60]])} fill="#bfe0d2" />
        {[0, 1, 2, 3].map((k) => <path key={k} d={curve(Array.from({length: 12}, (_, i): Pt => { const a = (i / 12) * TAU, r = (230 - k * 52) * (1 + 0.13 * Math.sin(a * 3 + k * 0.4)); return [330 + Math.cos(a) * r * 1.15, 220 + Math.sin(a) * r * 0.78]; }))} fill="none" stroke="#7fb5a0" strokeWidth={4} />)}
        <g stroke="#e0cfa4" strokeWidth={3}>{[1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${i * 240} 0V1080`} />)}{[1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${i * 216}H1920`} />)}</g>
        {/* sungai */}
        <path d={curve(RV, false)} stroke={INK} strokeWidth={76} fill="none" opacity={0.75} /><path d={curve(RV, false)} stroke="#6fbfe0" strokeWidth={66} fill="none" />{[-16, 6, 20].map((o, i) => <path key={o} d={curve(RV.map(([x, y]): Pt => [x + o, y]), false)} stroke="#d4f0fa" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray={`${46 + i * 10} ${74 - i * 10}`} strokeDashoffset={f1(-t * 120 * (4 + i) - i * 40)} />)}
        {/* laut kanan bawah lembut utk teks */}
        <path d={curve([[1120, 1140], [1080, 940], [1180, 760], [1420, 660], [1700, 640], [1980, 580], [1980, 1140]])} fill="#9fd6ea" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((k) => <path key={k} d={curve([[1120, 1140], [1080, 940], [1180, 760], [1420, 660], [1700, 640], [1980, 580], [1980, 1140]].map(([x, y]): Pt => [1600 + (x - 1600) * (0.95 - k * 0.055 - 0.01 * wave(t, 2, k * 0.2)), 980 + (y - 980) * (0.92 - k * 0.09 - 0.014 * wave(t, 2, k * 0.2))]))} fill="none" stroke="#e4f6fb" strokeWidth={5} opacity={0.9 - k * 0.25} />)}
        {/* gunung */}
        {[[260, 270, 1.1], [410, 290, 0.85], [330, 330, 1.25]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M-92 0L0 -140L92 0Z" fill="#8fb8a4" /><path d="M0 -140L92 0H20L-6 -60Z" fill="#6d9a88" /><path d="M-30 -94L0 -140L30 -94L12 -80L0 -96L-14 -78Z" fill="#fff" /></g>)}
        {TR.map(([x, y, s, k], i) => { const w = wave(t, 2, x / 700) * 2.4; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(w)}) scale(${s.toFixed(2)})`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M0 0V-16" />{k === 0 ? <path d="M-19 -13L0 -62L19 -13Z" fill="#5fa060" /> : <ellipse cy={-34} rx={19} ry={23} fill={k === 1 ? '#8fc46a' : '#6fb070'} />}<path d={k ? 'M-6 -26v-9M5 -36v-9' : 'M-5 -24l5 -9'} strokeWidth={3} /></g>; })}
        {/* laluan */}
        <path d={route} stroke={INK} strokeWidth={50} fill="none" strokeLinecap="round" opacity={0.85} /><path d={route} stroke="#fff8e6" strokeWidth={40} fill="none" strokeLinecap="round" /><path d={route} stroke="#e0503a" strokeWidth={9} fill="none" strokeDasharray="26 20" strokeLinecap="round" />
        {/* jambatan */}<g transform="translate(850 738) rotate(4)" stroke={INK} strokeWidth={5}><path d="M-62 -30H62M-62 30H62" strokeWidth={9} />{[-50, -25, 0, 25, 50].map((x) => <path key={x} d={`M${x} -38V-22M${x} 22V38`} />)}</g>
        {/* ladang */}
        <g stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M50 850L150 800L440 830L420 1010L80 1000Z" fill="#a8cf6a" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${300 + i * 26} ${880 + i}L${288 + i * 26} 1000`} stroke="#6f9a3a" strokeWidth={7} />)}<path d="M100 930V850L165 800L230 850V930Z" fill="#d9472f" /><path d="M84 856L165 792L246 856" fill="none" strokeWidth={12} /><path d="M140 930V880H190V930ZM140 880L190 930M190 880L140 930" fill="#fff3d9" /><rect x={248} y={820} width={42} height={110} fill="#e8dcc0" /><path d="M246 822C246 786 292 786 292 822Z" fill="#8fa6b5" />{[[130, 972, 0], [230, 968, 0.4], [340, 940, 0.7]].map(([x, y, p], i) => <g key={i} transform={`translate(${x} ${y + Math.abs(wave(t, 3, p)) * -4}) scale(${i % 2 ? -1 : 1} 1)`} strokeWidth={4}><path d="M-24 0V18M-12 0V18M12 0V18M22 0V18" /><path d="M-30 -14C-30 -26 26 -26 30 -14V6H-30Z" fill={['#fff', '#a5633a', '#fff'][i]} /><path d="M26 -18L44 -26L54 -12L44 -4L28 -6Z" fill={['#fff', '#a5633a', '#fff'][i]} /><path d="M-14 -20L4 -20L0 -6L-14 -4Z" fill={i === 1 ? '#fff' : '#4a3a30'} stroke="none" /></g>)}</g>
        {/* bandar */}
        {tower(1530, 236, 0.95, '#2f9f98')}{dome(1690, 190, 0.8, '#e8a13a', '#f7dcae')}{tower(1810, 262, 1.08, '#2f9f98')}{dome(1770, 300, 0.9, '#d9633a', '#fff3d9')}{dome(1650, 306, 1.28, '#2f9f98', '#fff3d9')}{dome(1548, 262, 0.62, '#e8a13a', '#f7dcae')}{dome(1836, 350, 0.66, '#e8a13a', '#f7dcae')}
        {truck((t * 1 + 0.2) % 1, 0, '#e8743a')}{truck((t * 1 + 0.53) % 1, 1, '#3f8fc4')}{truck((t * 1 + 0.86) % 1, 2, '#e8743a')}
        {pin(R[0][0] - 4, R[0][1] - 8, '#3fa35a', 0)}{pin(R[11][0] - 10, R[11][1] + 14, '#e0503a', 0.25)}
        {/* kompas tanpa huruf */}
        <g transform="translate(1745 890)"><circle r={106} fill="#fff8e6" stroke={INK} strokeWidth={6} /><circle r={88} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="4 9.82" /><g transform={`rotate(${f1(wave(t, 2) * 9 + wave(t, 5) * 3)})`}><path d="M0 -84L18 0H-18Z" fill="#e0503a" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M0 84L18 0H-18Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g><circle r={9} fill={INK} /></g>
        {/* perahu */}<g transform={`translate(${f1(1330 + wave(t, 1) * 40)} ${f1(985 + wave(t, 3) * 4)}) rotate(${f1(wave(t, 3, 0.2) * 4)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={1}><path d="M-46 0H48L32 24H-32Z" fill="#a5633a" /><path d="M0 -4V-78L42 -12Z" fill="#fff" /><path d="M-6 -12V-64L-34 -12Z" fill="#ffcf4a" /></g>
        <rect width={W} height={H} fill="url(#fo)" /><rect width={W} height={H} fill="url(#fv)" />
      </svg>
    </AbsoluteFill>
  );
};
