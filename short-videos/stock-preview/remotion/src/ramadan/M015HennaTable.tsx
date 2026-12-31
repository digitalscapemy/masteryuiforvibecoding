import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kon inai melukis sulur atas kertas di meja (tiada tangan): garis basah berkilat ikut hujung kon, kemudian pudar dan dilukis semula. */
type V = [number, number];
const INK = '#6b2410';
// laluan tunggal: bunga pilin -> tangkai beralun -> pilin -> tangkai -> paisley
const PATH: V[] = (() => {
  const o: V[] = [], add = (f: (u: number) => V, n: number) => { for (let i = 0; i <= n; i++) o.push(f(i / n)); };
  const sp = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) => (u: number): V => { const a = a0 + (a1 - a0) * u, r = r0 + (r1 - r0) * u; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const bz = (a: V, b: V, c: V, d: V) => (u: number): V => { const v = 1 - u; return [0, 1].map((k) => v ** 3 * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u ** 3 * d[k]) as V; };
  add(sp(1000, 760, 6, 118, 0, TAU * 2.25), 110);
  const e1 = o[o.length - 1]; add(bz(e1, [e1[0] - 90, e1[1] + 10], [1120, 960], [1240, 800]), 40); add(bz([1240, 800], [1310, 706], [1300, 600], [1210, 560]), 34);
  add(sp(1210, 640, 80, 10, -Math.PI / 2, -Math.PI / 2 - TAU * 1.6), 70);
  return o;
})();
const PATH2: V[] = (() => {
  const o: V[] = []; const bz = (a: V, b: V, c: V, d: V, n: number) => { for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; o.push([0, 1].map((k) => v ** 3 * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u ** 3 * d[k]) as V); } };
  bz([1240, 800], [1400, 700], [1330, 420], [1480, 330], 50); bz([1480, 330], [1600, 262], [1720, 360], [1690, 480], 40); bz([1690, 480], [1660, 610], [1490, 640], [1440, 540], 40); bz([1440, 540], [1404, 450], [1520, 396], [1580, 450], 30); bz([1580, 450], [1620, 500], [1560, 560], [1520, 520], 24);
  return o;
})();
const FULL = [...PATH, ...PATH2];
const CUM = (() => { const c = [0]; for (let i = 1; i < FULL.length; i++) c.push(c[i - 1] + (i === PATH.length ? 0 : Math.hypot(FULL[i][0] - FULL[i - 1][0], FULL[i][1] - FULL[i - 1][1]))); return c; })();
const TOT = CUM[CUM.length - 1];
const at = (s: number) => { let i = CUM.findIndex((c) => c >= s); if (i < 1) i = s <= 0 ? 1 : FULL.length - 1; const f = (s - CUM[i - 1]) / (CUM[i] - CUM[i - 1] || 1), a = FULL[i - 1], b = FULL[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
// hiasan sepanjang laluan: daun dan titik
const DEC = (() => { const o: {s: number; side: number; k: number}[] = []; let n = 0; for (let s = 1040; s < TOT - 60; s += 47) o.push({s, side: n++ % 2 ? 1 : -1, k: n % 3}); return o.map((d) => ({...d, p: at(d.s)})); })();
const PET = Array.from({length: 12}, (_, i) => i);
const FIB = (() => { const r = mulberry32(8); return Array.from({length: 240}, () => ({x: 520 + r() * 1300, y: 60 + r() * 960, l: 10 + r() * 30, a: r() * 180, o: 0.1 + r() * 0.2})); })();
const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

export const M015HennaTable: React.FC = () => {
  const t = (useT() + 0.55) % 1;
  const dr = Math.min(1, t / 0.74), s = TOT * (0.12 * ease(dr) + 0.88 * dr), er = ease((t - 0.8) / 0.19) * TOT;
  const back = ease((t - 0.76) / 0.22), p = at(s), p0 = at(0), tx = p[0] + (p0[0] - p[0]) * back, ty = p[1] + (p0[1] - p[1]) * back - Math.sin(Math.PI * back) * 90, lift = Math.sin(Math.PI * back) * 60 + 0;
  let line = '', gap = true; for (let i = 0; i < FULL.length; i++) { if (CUM[i] < er || CUM[i] > s) { gap = true; continue; } line += `${gap || i === PATH.length ? 'M' : 'L'}${FULL[i][0].toFixed(1)} ${FULL[i][1].toFixed(1)}`; gap = false; } if (!gap) line += `L${p[0]} ${p[1]}`;
  const vis = (q: number) => ease((s - q) / 70) * (1 - ease((er - q) / 90));
  const R = 40 + 4 * wave(t, 4);
  return (
    <AbsoluteFill style={{background: '#c4704a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d98a62" /><stop offset="1" stopColor="#a4502f" /></linearGradient>
          <linearGradient id="pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff4e8" /><stop offset="1" stopColor="#f3d9c6" /></linearGradient>
          <linearGradient id="cn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="0.35" stopColor="#d9a441" /><stop offset="0.7" stopColor="#8f5a1c" /><stop offset="1" stopColor="#5a3410" /></linearGradient>
          <filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />
        {/* jubin tanah liat */}
        {Array.from({length: 40}, (_, i) => { const x = (i % 8) * 260 - 60, y = Math.floor(i / 8) * 260 - 60; return <g key={i}><rect x={x} y={y} width={250} height={250} rx={12} fill={i % 3 ? '#c97751' : '#bd6843'} opacity={0.7} /><path d={`M${x + 8} ${y + 242}V${y + 8}H${x + 242}`} stroke="#f0b08a" strokeWidth={3} fill="none" opacity={0.5} /></g>; })}
        <rect x={650} y={50} width={1180} height={990} fill="#5a2210" opacity={0.42} filter="url(#b)" transform="rotate(-3 1200 540) translate(20 26)" />
        <g transform="rotate(-3 1200 540)"><rect x={640} y={40} width={1180} height={990} rx={5} fill="url(#pp)" />{FIB.map((f, i) => <path key={i} d={`M${640 + f.x * 0.64} ${f.y}l${Math.cos(f.a) * f.l} ${Math.sin(f.a) * f.l}`} stroke="#d9a98a" strokeWidth={1.5} opacity={f.o} />)}</g>
        {/* corak kering sedia ada: separuh mandala penjuru */}
        <g transform="translate(1790 1000)" stroke="#b4562f" fill="none" strokeWidth={5} opacity={0.75}>{[90, 128, 232, 250].map((r) => <circle key={r} r={r} />)}{Array.from({length: 24}, (_, i) => <g key={i} transform={`rotate(${i * 15})`}><path d="M128 0C160 -30 200 -24 226 0C200 24 160 30 128 0Z" /><path d="M146 0H206" /><path d="M250 -24C290 -20 300 0 316 0C300 0 290 20 250 24" /><circle cx={332} r={4} fill="#b4562f" /></g>)}</g>
        {/* kelopak sekeliling pilin pertama, muncul selepas dilukis */}
        {PET.map((i) => { const v = vis(430 + i * 46); return <g key={i} transform={`translate(1000 760) rotate(${i * 30 + 14})`}><path transform={`translate(128 0) scale(${v})`} d="M0 -26C34 -40 66 -22 84 0C66 22 34 40 0 26C12 10 12 -10 0 -26Z" fill="#b4562f" fillOpacity={0.18} stroke={INK} strokeWidth={6} /><path transform={`translate(128 0) scale(${v})`} d="M16 0H58" stroke={INK} strokeWidth={5} strokeLinecap="round" /><circle cx={228} r={6.5 * v} fill={INK} /></g>; })}
        {DEC.map((d, i) => { const v = vis(d.s), a = (d.p[2] * 180) / Math.PI + d.side * 62; return d.k === 0 ? <g key={i} transform={`translate(${d.p[0]} ${d.p[1]}) rotate(${a})`}>{[18, 32, 43].map((q, j) => <circle key={q} cx={q + 4} r={(5.6 - j * 1.4) * v} fill={INK} />)}</g> : <g key={i} transform={`translate(${d.p[0]} ${d.p[1]}) rotate(${a}) scale(${v})`}><path d="M2 0C16 -22 40 -20 58 0C40 16 16 14 2 0Z" fill={INK} fillOpacity={d.k === 1 ? 1 : 0.15} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>; })}
        <path d={line} stroke="#3f1206" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.25} transform="translate(3 5)" />
        <path d={line} stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={line} stroke="#c97a52" strokeWidth={3} fill="none" strokeLinecap="round" transform="translate(-2 -3)" opacity={0.8} />
        {/* kon inai */}
        <g transform={`translate(${tx + 18 + lift * 0.7} ${ty + 34 + lift})`} opacity={0.38} filter="url(#b)"><path transform="rotate(38)" d="M0 0L430 -84V84Z" fill="#3a1206" /></g>
        <g transform={`translate(${tx} ${ty}) rotate(${32 + 7 * Math.sin(TAU * (t * 3)) * (1 - back)})`}>
          <path d="M-2 -3L34 -9L400 -80C424 -50 424 50 400 80L34 9L-2 3Z" fill="url(#cn)" /><path d="M34 -4L392 -46" stroke="#fff6cf" strokeWidth={10} opacity={0.65} strokeLinecap="round" />
          {[110, 170, 230, 290, 350].map((x, i) => <path key={x} d={`M${x} ${-x * 0.205}Q${x + 22} 0 ${x} ${x * 0.205}`} stroke={i % 2 ? '#7e1f3a' : '#fff0b8'} strokeWidth={9} fill="none" opacity={0.85} />)}
          <path d="M396 -80C450 -92 470 -66 454 -40C482 -20 482 20 454 40C470 66 450 92 396 80C416 40 416 -40 396 -80Z" fill="#7e1f3a" /><path d="M412 -60C440 -64 448 -48 440 -34M418 0H456M412 60C440 64 448 48 440 34" stroke="#c9557a" strokeWidth={6} fill="none" strokeLinecap="round" />
          <circle cx={-1} r={6} fill={INK} />
        </g>
        {/* mangkuk inai + bunga di kiri bawah */}
        <g transform="translate(330 860)"><circle cx={14} cy={22} r={R * 0 + 170} fill="#5a2210" opacity={0.35} /><circle r={164} fill="#f2e2d0" /><circle r={140} fill="#3d1608" /><g transform={`rotate(${t * 120})`}>{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C30 -60 90 -70 122 -30C90 -44 50 -30 0 0Z" fill="#7a3418" />)}</g><path d="M-120 -112A164 164 0 0 1 40 -159" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} /></g>
        {[[140, 640, 0.9], [540, 1000, 0.75]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k}) rotate(${wave(t, 1, i * 0.4) * 8})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-40 -30 -34 -84 0 -92C34 -84 40 -30 0 0Z" fill="#fff3ea" stroke="#f0b9a2" strokeWidth={3} />)}<circle r={14} fill="#ffc05a" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
