import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Line art krim dengan satu aksen: kamera fenotaip tergantung pada empat kabel meluncur atas petak ujian; tapak imbasan mewarnakan pokok. */
const INK = '#2a2d34', AC = '#f0532d', PAP = '#f7f0df';
// unjuran perspektif mudah: x lebar, z kedalaman, y tinggi
const P = (x: number, z: number, y = 0): [number, number] => { const k = 1500 / (1500 + z); return [960 + (x + z * 0.16) * k, 330 + (980 - y) * k * 0.82 - 120 * (1 - k)]; };
const L = (...a: [number, number, number][]) => a.map(([x, z, y]) => P(x, z, y).map((v) => v.toFixed(1)).join(' ')).join('L');
const CORN: [number, number][] = [[-880, 40], [880, 40], [880, 1900], [-880, 1900]];
const TH = 790;
const PLOT = (() => { const o: {x: number; z: number; k: number}[] = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 7; i++) o.push({x: -690 + i * 230, z: 170 + j * 300, k: (i * 2 + j * 3) % 4}); return o.sort((a, b) => b.z - a.z); })();
const r0 = mulberry32(395), JIT = Array.from({length: 40}, () => r0());
const Sym: React.FC<{k: number; s: number; f: string; sw: number}> = ({k, s, f, sw}) => (
  <g transform={`scale(${s}) rotate(${sw})`} stroke={INK} strokeWidth={3.4 / Math.max(0.5, s ** 0.3)} strokeLinejoin="round" strokeLinecap="round" fill={f}>
    {k === 0 && <><path d="M0 0V-58" />{[-50, 50, -22, 22].map((a, i) => <path key={a} transform={`translate(0 ${i < 2 ? -14 : -40}) rotate(${a})`} d="M0 0C-12 -10 -11 -32 0 -42C11 -32 12 -10 0 0Z" />)}</>}
    {k === 1 && <><path d="M0 0V-44M-9 0L-15 -40M9 0L15 -40" fill="none" />{[[-15, -40], [0, -44], [15, -40]].map(([x, y]) => <path key={x} d={`M${x} ${y}c-7 -8 -7 -22 0 -32c7 10 7 24 0 32Z`} />)}</>}
    {k === 2 && <path d="M0 0C-34 4 -40 -22 -28 -30C-32 -48 -10 -56 0 -44C10 -56 32 -48 28 -30C40 -22 34 4 0 0ZM0 -2V-34M0 -14L-14 -26M0 -14L14 -26" />}
    {k === 3 && <><path d="M0 0V-46" />{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} rx={6} ry={10} cy={-13} transform={`translate(0 -50) rotate(${a})`} />)}<circle cy={-50} r={6} /></>}
  </g>
);

export const F395CableCamera: React.FC = () => {
  const t = useT();
  const cx = 600 * Math.sin(TAU * t), cz = 900 + 560 * Math.sin(TAU * t * 2), cy = 430 + 26 * wave(t, 2, 0.2);
  const [px, py] = P(cx, cz, cy), k = 1500 / (1500 + cz), s = 0.6 + k * 0.95;
  const near = (x: number, z: number) => Math.exp(-(((x - cx) / 190) ** 2) - ((z - cz) / 250) ** 2);
  const mast = (i: number) => { const [x, z] = CORN[i], q = 1500 / (1500 + z), [a, b] = P(x, z), [, d] = P(x, z, TH), w = 26 * q; return <g key={i} stroke={INK} strokeWidth={Math.max(2.6, 5 * q)} fill="none" strokeLinejoin="round"><path d={`M${a - w} ${b}L${a - w * 0.5} ${d}H${a + w * 0.5}L${a + w} ${b}`} fill={PAP} />{Array.from({length: 9}, (_, n) => { const u = n / 9, v = (n + 1) / 9, y0 = b + (d - b) * u, y1 = b + (d - b) * v, w0 = w * (1 - u * 0.5), w1 = w * (1 - v * 0.5); return <path key={n} d={n % 2 ? `M${a - w0} ${y0}L${a + w1} ${y1}H${a - w1}` : `M${a + w0} ${y0}L${a - w1} ${y1}H${a + w1}`} strokeWidth={Math.max(1.8, 3 * q)} />; })}<g transform={`translate(${a} ${d - 10 * q})`}><circle r={17 * q} fill={AC} strokeWidth={4 * q + 1} /><g transform={`rotate(${wave(t, 1, i * 0.25) * 300})`}><path d={`M${-13 * q} 0H${13 * q}M0 ${-13 * q}V${13 * q}`} strokeWidth={3 * q + 0.6} /></g></g></g>; };
  const cable = (i: number) => { const [x, z] = CORN[i], [a, b] = P(x, z, TH), mx = (a + px) / 2, my = (b + py) / 2 + 26 + 8 * wave(t, 4, i * 0.25); return <path key={i} d={`M${a} ${b}Q${mx} ${my} ${px} ${py - 30 * s}`} stroke={INK} strokeWidth={3} fill="none" />; };
  const f = 210, foot = `M${L([cx - f, cz - f * 1.2, 0], [cx + f, cz - f * 1.2, 0], [cx + f, cz + f * 1.2, 0], [cx - f, cz + f * 1.2, 0])}Z`;
  const fp = [[cx - f, cz - f * 1.2], [cx + f, cz - f * 1.2], [cx + f, cz + f * 1.2], [cx - f, cz + f * 1.2]].map(([a, b]) => P(a, b));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="cn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={AC} stopOpacity="0.4" /><stop offset="1" stopColor={AC} stopOpacity="0.07" /></linearGradient></defs>
      <rect width={W} height={H} fill={PAP} />
      {/* horizon + bukit garis */}
      <g stroke={INK} strokeWidth={3} fill="none" opacity={0.75}><path d="M0 470C180 420 330 410 470 446C620 386 800 380 960 430C1140 378 1330 386 1480 440C1640 400 1800 412 1920 450" /><path d="M0 500H1920" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${40 + i * 74} 500v${-14 - JIT[i] * 22}m0 0a${9 + JIT[i] * 5} ${12 + JIT[i] * 6} 0 1 1 0.1 0`} />)}</g>
      {[[420, 170, 1], [1500, 130, 0.8]].map(([x, y, q], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.5) * 36} ${y}) scale(${q})`} d="M-120 30H130M-90 30C-130 10 -90 -30 -56 -12C-46 -56 20 -58 34 -18C62 -40 110 -16 92 16" stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />)}
      {mast(3)}{mast(2)}
      {/* petak */}
      {PLOT.map((p, i) => { const w = 88, d = 112, n = near(p.x, p.z), j = i % 40; return <g key={i}><path d={`M${L([p.x - w, p.z - d, 0], [p.x + w, p.z - d, 0], [p.x + w, p.z + d, 0], [p.x - w, p.z + d, 0])}Z`} fill={n > 0.03 ? AC : 'none'} fillOpacity={n * 0.28} stroke={INK} strokeWidth={Math.max(1.8, 4 * (1500 / (1500 + p.z)))} strokeLinejoin="round" />
        {[1, 0].map((r) => [-54, 0, 54].map((dx, q) => { const z = p.z - 56 + r * 112, [a, b] = P(p.x + dx, z), kk = 1500 / (1500 + z), nn = near(p.x + dx, z); return <g key={`${r}${q}`} transform={`translate(${a} ${b})`}><Sym k={p.k} s={kk * 1.12 * (1 + nn * 0.16)} f={nn > 0.25 ? AC : PAP} sw={wave(t, 2, JIT[j] + q * 0.1) * 4} /></g>; }))}</g>; })}
      {/* kon imbasan */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${px} ${py + 34 * s}L${fp[i]}L${fp[(i + 1) % 4]}Z`} fill="url(#cn)" opacity={0.55} />)}<path d={foot} fill="none" stroke={AC} strokeWidth={6} strokeLinejoin="round" strokeDasharray="26 14" strokeDashoffset={-t * 40 * 12} />
      {(() => { const u = (t * 6) % 1, z = cz - f * 1.2 + u * f * 2.4; return <path d={`M${L([cx - f, z, 0], [cx + f, z, 0])}`} stroke={AC} strokeWidth={7} strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; })()}
      {[3, 2].map(cable)}
      {/* kamera */}
      <g transform={`translate(${px} ${py}) scale(${s}) rotate(${wave(t, 1, 0.25) * 5})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round"><path d="M-46 -30H46L34 -12H-34Z" fill={PAP} /><circle cx={-46} cy={-30} r={7} fill={AC} /><circle cx={46} cy={-30} r={7} fill={AC} /><path d="M-12 -12V0M12 -12V0" /><rect x={-52} y={0} width={104} height={44} rx={10} fill={PAP} /><path d="M-26 44H26L20 64H-20Z" fill={INK} /><circle cx={-32} cy={22} r={8} fill={wave(t, 5) > 0 ? AC : PAP} /><path d="M-10 14H38M-10 28H24" strokeWidth={4} /></g>
      {[0, 1].map(cable)}{mast(0)}{mast(1)}
    </svg>
  );
};
