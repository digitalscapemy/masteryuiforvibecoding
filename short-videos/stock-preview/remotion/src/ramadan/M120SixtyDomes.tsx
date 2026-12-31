import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Masjid banyak kubah Bagerhat, Bangladesh: grid kubah tanah liat isometrik naik turun seperti gelombang, dikelilingi sawah dan kolam. */
const NX = 10, NY = 7, S = 74, OX = 990, OY = 262;
const I = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const q = (...p: [number, number][]) => 'M' + p.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + 'Z';
const X1 = NX * S, Y1 = NY * S, HW = 132;
const r = mulberry32(14);
const FIELDS = Array.from({length: 13}, (_, a) => Array.from({length: 12}, (_, b) => ({x: -560 + a * 170, y: -560 + b * 170, c: ['#7fa348', '#91b354', '#6d9440', '#a5bd5c', '#5f8839'][Math.floor(r() * 5)], k: r()}))).flat();
const TREES = [[-120, 640], [-60, 760], [460, 1000], [900, 120], [960, 300], [880, 560], [-180, 120], [-170, 330], [500, -160], [760, -130], [960, 700], [340, 740], [1080, 480], [-330, 480]].map(([x, y]) => ({x, y, s: 0.75 + r() * 0.5, p: r()}));
const RIDGE = (w: number, h: number) => `M${-w} 0C${-w} ${-h * 0.72} ${-w * 0.5} ${-h} 0 ${-h}C${w * 0.5} ${-h} ${w} ${-h * 0.72} ${w} 0A${w} ${w * 0.56} 0 0 1 ${-w} 0Z`;

const Dome: React.FC<{x: number; y: number; z: number; mid: boolean}> = ({x, y, z, mid}) => {
  const [cx, cy] = I(x, y, HW), w = 27;
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <ellipse cx={13} cy={7} rx={36} ry={20} fill="#5c2616" opacity={0.4} /><ellipse rx={w + 5} ry={(w + 5) * 0.56} fill="#8d4529" />
      <path d={`M${-w} 0V${-z}A${w} ${w * 0.56} 0 0 0 ${w} ${-z}V0A${w} ${w * 0.56} 0 0 1 ${-w} 0Z`} fill="url(#dr)" />
      {z > 5 && <path d={`M${-w} ${-z + 5}A${w} ${w * 0.56} 0 0 0 ${w} ${-z + 5}`} stroke="#f7d7a8" strokeWidth={3} fill="none" opacity={Math.min(1, (z - 5) / 8)} />}
      <g transform={`translate(0 ${-z})`}>{mid ? <><path d={`M${-w - 2} 0L-6 -38H6L${w + 2} 0A${w} ${w * 0.56} 0 0 1 ${-w - 2} 0Z`} fill="url(#dm)" /><path d={`M0 ${w * 0.56}L4 -38H6L${w + 2} 0A${w} ${w * 0.56} 0 0 1 0 ${w * 0.56}Z`} fill="#8a3f26" opacity={0.55} /></> : <><path d={RIDGE(w, 38)} fill="url(#dm)" /><path d={`M${-w * 0.62} -8C${-w * 0.66} -22 ${-w * 0.36} -32 -5 -34C-13 -26 -15 -16 -13 -5Z`} fill="#ffdcae" opacity={0.65} /></>}<circle cy={-39} r={3.6} fill="#f7d7a8" /></g>
    </g>
  );
};
const Tower: React.FC<{x: number; y: number}> = ({x, y}) => { const [cx, cy] = I(x, y, 0), w = 38; return <g transform={`translate(${cx} ${cy})`}><ellipse cx={26} cy={14} rx={62} ry={30} fill="#3b4a1c" opacity={0.35} /><path d={`M${-w - 4} 0L${-w + 3} -210A${w} ${w * 0.5} 0 0 0 ${w - 3} -210L${w + 4} 0A${w} ${w * 0.56} 0 0 1 ${-w - 4} 0Z`} fill="url(#dr)" />{[-60, -120, -176].map((v) => <path key={v} d={`M${-w} ${v}A${w} ${w * 0.52} 0 0 0 ${w} ${v}`} stroke="#f1c48e" strokeWidth={6} fill="none" />)}<path d={`M-9 -86V-108Q0 -124 9 -108V-86Z`} fill="#5c2616" transform="translate(0 20)" /><g transform="translate(0 -210)"><path d={RIDGE(w - 1, 48)} fill="url(#dm)" /><path d="M-24 -10C-26 -28 -14 -40 -6 -43C-16 -30 -18 -18 -16 -6Z" fill="#ffdcae" opacity={0.6} /><circle cy={-50} r={5} fill="#f7d7a8" /></g></g>; };

export const M120SixtyDomes: React.FC = () => {
  const t = useT();
  const arches = (n: number, f: (u: number, z: number) => [number, number], big: number) => Array.from({length: n}, (_, i) => { const u = (i + 0.5) * S, w = i === big ? 25 : 20, h = i === big ? 92 : 74; const p = (a: number, z: number) => f(u + a, z).map((v) => v.toFixed(1)).join(' '); return <g key={i}><path d={`M${p(-w - 5, 0)}L${p(-w - 5, h - 20)}Q${p(-w, h + 2)} ${p(0, h + 14)}Q${p(w, h + 2)} ${p(w + 5, h - 20)}L${p(w + 5, 0)}Z`} fill="#eab27a" /><path d={`M${p(-w, 0)}L${p(-w, h - 24)}Q${p(-w + 4, h - 6)} ${p(0, h + 4)}Q${p(w - 4, h - 6)} ${p(w, h - 24)}L${p(w, 0)}Z`} fill="#4b1f15" /></g>; });
  const trees = (back: boolean) => TREES.map((o, i) => { if ((o.x + o.y < 660 && (o.x < 0 || o.y < 0)) !== back) return null; const a = I(o.x, o.y), w = wave(t, 2, o.p) * 3; return <g key={i} transform={`translate(${a[0]} ${a[1]}) scale(${o.s})`}><ellipse cx={26} cy={6} rx={46} ry={16} fill="#24381a" opacity={0.35} /><path d="M-5 0L-3 -96H4L6 0Z" fill="#7a5432" />{[-175, -145, -112, -80, -48, -18, 12].map((k) => <path key={k} d="M0 0C24 -16 54 -10 72 16C48 4 24 4 0 8Z" fill={k < -90 ? '#7fb04a' : '#3f7a35'} transform={`translate(0 -96) rotate(${k + w})`} />)}<path d="M0 -96m-6 6a7 7 0 1 0 12 0" fill="#c98a2f" /></g>; });
  const cs = (i: number) => { const p = (t + i / 3) % 1; return {x: -500 + p * 2900, o: Math.sin(p * Math.PI)}; };
  return (
    <AbsoluteFill style={{background: '#7fa348'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="dm" x1="0" y1="0" x2="1" y2="0.5"><stop offset="0" stopColor="#f2a469" /><stop offset="0.5" stopColor="#cf6d3f" /><stop offset="1" stopColor="#8a3f26" /></linearGradient>
          <linearGradient id="dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e0905c" /><stop offset="0.45" stopColor="#c46a3e" /><stop offset="1" stopColor="#7c3821" /></linearGradient>
          <radialGradient id="cl"><stop offset="0" stopColor="#1d3312" stopOpacity="0.36" /><stop offset="0.7" stopColor="#1d3312" stopOpacity="0.2" /><stop offset="1" stopColor="#1d3312" stopOpacity="0" /></radialGradient>
          <pattern id="rice" width="26" height="15" patternUnits="userSpaceOnUse"><path d="M4 12L2 4M4 12L7 5M17 8L15 1M17 8L20 2" stroke="#e8efa0" strokeWidth="1.8" opacity="0.5" /></pattern>
          <linearGradient id="sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1b8" stopOpacity="0.4" /><stop offset="0.5" stopColor="#fff1b8" stopOpacity="0" /><stop offset="1" stopColor="#20304a" stopOpacity="0.3" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#6d9440" />
        {FIELDS.map((f, i) => { const d = q(I(f.x, f.y), I(f.x + 164, f.y), I(f.x + 164, f.y + 164), I(f.x, f.y + 164)); return <g key={i}><path d={d} fill={f.c} stroke="#c9b67a" strokeWidth={6} /><path d={d} fill="url(#rice)" transform={`translate(${wave(t, 2, f.k) * 1.5} 0)`} /></g>; })}
        {/* kolam (dighi) kiri bawah */}
        <path d={q(I(20, 640), I(420, 640), I(420, 1010), I(20, 1010))} fill="#a9854e" /><path d={q(I(38, 658), I(402, 658), I(402, 992), I(38, 992))} fill="#2f7f8c" />
        {Array.from({length: 12}, (_, i) => { const u = 60 + ((i * 97) % 280), v = 690 + ((i * 61) % 270), a = I(u, v), l = 30 + (i % 4) * 14; return <path key={i} d={`M${a[0] - l + wave(t, 1, i / 12) * 14} ${a[1]}h${l * 2}`} stroke="#c6efe6" strokeWidth={3.4} strokeLinecap="round" opacity={0.35 + 0.3 * wave(t, 2, i * 0.29)} />; })}
        {[[120, 760], [180, 800], [330, 900], [280, 720]].map(([u, v], i) => { const a = I(u, v); return <g key={i} transform={`translate(${a[0]} ${a[1] + wave(t, 2, i / 4) * 1.5})`}><ellipse rx={19} ry={10} fill="#5fa050" />{[-30, 0, 30].map((k) => <path key={k} d="M0 0Q-6 -10 0 -20Q6 -10 0 0" fill="#f38fb0" transform={`rotate(${k})`} />)}</g>; })}
        {/* halaman */}
        <path d={q(I(-70, -70), I(X1 + 80, -70), I(X1 + 80, Y1 + 90), I(-70, Y1 + 90))} fill="#d3a86c" /><path d={q(I(-52, -52), I(X1 + 62, -52), I(X1 + 62, Y1 + 72), I(-52, Y1 + 72))} fill="#e6c088" />
        <path d={q(I(X1, 0), I(X1 + 150, 60), I(X1 + 150, Y1 + 60), I(X1, Y1))} fill="#6b3a1e" opacity={0.32} />
        {trees(true)}
        <Tower x={0} y={0} />
        {/* badan */}
        <path d={q(I(0, Y1, HW), I(X1, Y1, HW), I(X1, Y1, 0), I(0, Y1, 0))} fill="#c4683c" /><path d={q(I(X1, 0, HW), I(X1, Y1, HW), I(X1, Y1, 0), I(X1, 0, 0))} fill="#8d4227" />
        {arches(NX, (u, z) => I(u, Y1, z), -1)}<g opacity={0.92}>{arches(NY, (u, z) => I(X1, u, z), 3)}</g>
        <path d={`M${I(0, Y1, HW - 12).join(' ')}L${I(X1, Y1, HW - 12).join(' ')}L${I(X1, 0, HW - 12).join(' ')}`} stroke="#f1c48e" strokeWidth={7} fill="none" />
        <path d={q(I(0, 0, HW), I(X1, 0, HW), I(X1, Y1, HW), I(0, Y1, HW))} fill="#d98a58" stroke="#f1c48e" strokeWidth={6} />
        <Tower x={X1} y={0} />
        {Array.from({length: NX + NY - 1}, (_, s) => Array.from({length: NY}, (_, j) => ({i: s - j, j})).filter((c) => c.i >= 0 && c.i < NX)).flat().map(({i, j}) => { const d = Math.hypot(i - 4.5, (j - 3) * 1.1), z = 27 + 27 * Math.sin(TAU * (2 * t - d * 0.135)); return <Dome key={`${i}-${j}`} x={(i + 0.5) * S} y={(j + 0.5) * S} z={z} mid={j === 3} />; })}
        <Tower x={0} y={Y1} /><Tower x={X1} y={Y1} />
        {trees(false)}
        {[0, 1, 2].map((i) => { const c = cs(i); return <ellipse key={i} cx={c.x} cy={[260, 620, 940][i]} rx={300} ry={120} fill="url(#cl)" opacity={c.o} />; })}
        <rect width={W} height={H} fill="url(#sun)" />
      </svg>
    </AbsoluteFill>
  );
};
