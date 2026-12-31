import React, {useMemo} from 'react';
import {f1, H, Lg, lit, mix, mod, mulberry32, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Voxel isometrik: ksar tanah merah bertingkat atas bukit, sungai kubus mengalir bergelombang, pokok kurma kubus, bangau melintas. */
const U = 26, CX = 1130, CY = 330, iso = (x: number, y: number, z: number): [number, number] => [CX + (x - y) * U * 0.866, CY + (x + y) * U * 0.5 - z * U];
/** satu balok w×d×h pada x,y,z — tiga muka */
const box = (x: number, y: number, z: number, w: number, d: number, h: number) => { const P = (a: number, b: number, c: number) => iso(a, b, c).map(f1).join(' '); return {t: `M${P(x, y, z + h)}L${P(x + w, y, z + h)}L${P(x + w, y + d, z + h)}L${P(x, y + d, z + h)}Z`, l: `M${P(x, y + d, z + h)}L${P(x + w, y + d, z + h)}L${P(x + w, y + d, z)}L${P(x, y + d, z)}Z`, r: `M${P(x + w, y, z + h)}L${P(x + w, y + d, z + h)}L${P(x + w, y + d, z)}L${P(x + w, y, z)}Z`}; };
const Bx: React.FC<{b: ReturnType<typeof box>; c: string}> = ({b, c}) => <g><path d={b.l} fill={c} stroke={c} strokeWidth={0.7} /><path d={b.r} fill={lit(c, -0.26)} stroke={lit(c, -0.26)} strokeWidth={0.7} /><path d={b.t} fill={lit(c, 0.24)} stroke={lit(c, 0.24)} strokeWidth={0.7} /></g>;
type It = {k: number; n: React.ReactNode};
export const K468AitKsar: React.FC = () => {
  const t = useT();
  const st = useMemo(() => {
    const r = mulberry32(29), o: It[] = [], hill = (x: number, y: number) => Math.max(0, Math.round(7.5 - Math.hypot(x - 7, y - 6) * 0.62));
    for (let x = 0; x < 20; x++) for (let y = 0; y < 26; y++) { if (y > 19 && y < 24) continue; const h = hill(x, y), c = h > 0 ? mix('#c98a5a', '#dca878', r() * 0.6) : y >= 17 ? mix('#7fa84a', '#97bb58', r()) : mix('#d9b07c', '#e6c494', r()); o.push({k: x + y, n: <Bx b={box(x, y, -1, 1, 1, h + 1)} c={c} />}); }
    const tw = (x: number, y: number, w: number, d: number, h: number, cr: boolean) => { const z = Math.min(hill(x, y), hill(x + w - 1, y + d - 1)), c = mix('#b8623a', '#cf7e4e', r()); const nodes: React.ReactNode[] = [<Bx key="b" b={box(x, y, z, w, d, h)} c={c} />]; const T = z + h;
      if (cr) for (const [a, b] of [[0, 0], [w - 0.6, 0], [0, d - 0.6], [w - 0.6, d - 0.6]]) nodes.push(<Bx key={`c${a}${b}`} b={box(x + a, y + b, T, 0.6, 0.6, 0.9)} c={lit(c, 0.08)} />);
      for (let f = 0; f < Math.floor(h / 2.2); f++) for (let i = 0; i < Math.floor(w / 1.4); i++) { const wx = x + 0.45 + i * 1.4, wz = T - 1.6 - f * 2.1; nodes.push(<path key={`l${f}${i}`} d={`M${iso(wx, y + d, wz + 0.9).map(f1).join(' ')}L${iso(wx + 0.55, y + d, wz + 0.9).map(f1).join(' ')}L${iso(wx + 0.55, y + d, wz).map(f1).join(' ')}L${iso(wx, y + d, wz).map(f1).join(' ')}Z`} fill={(f + i + x) % 3 ? '#4a2216' : '#ffd37a'} />); }
      for (let f = 0; f < Math.floor(h / 2.2); f++) for (let i = 0; i < Math.floor(d / 1.4); i++) { const wy = y + 0.45 + i * 1.4, wz = T - 1.6 - f * 2.1; nodes.push(<path key={`r${f}${i}`} d={`M${iso(x + w, wy, wz + 0.9).map(f1).join(' ')}L${iso(x + w, wy + 0.55, wz + 0.9).map(f1).join(' ')}L${iso(x + w, wy + 0.55, wz).map(f1).join(' ')}L${iso(x + w, wy, wz).map(f1).join(' ')}Z`} fill="#3a1a10" />); }
      o.push({k: x + y + w / 2 + d / 2 + 0.6, n: <g>{nodes}</g>}); };
    tw(6, 5, 3, 3, 8, true); tw(10, 5, 3, 3, 6, true); tw(3, 6, 3, 3, 6.5, true); tw(6, 9, 3, 3, 6.4, true); tw(10, 9, 3, 3, 7, true); tw(2, 10, 3, 3, 5.2, true); tw(14, 7, 3, 3, 5, true); tw(6, 13, 3, 2, 5, false); tw(10, 13, 2, 2, 6, true); tw(14, 11, 3, 3, 4.6, true); tw(2, 14, 3, 2, 4, false); tw(13, 15, 3, 2, 3.6, false); tw(6, 1, 3, 3, 5, true); tw(2, 2, 3, 3, 5, true); tw(11, 1, 3, 3, 4.6, true);
    return o.sort((a, b) => a.k - b.k);
  }, []);
  const water = times(20 * 4, (n) => { const x = n % 20, y = 20 + Math.floor(n / 20), h = 0.28 + 0.2 * wave(t, 2, -(x * 0.1 + y * 0.13)), c = mix('#2f8fa8', '#8fd8dc', 0.5 + 0.5 * wave(t, 2, -(x * 0.1 + y * 0.13))); return {k: x + y, n: <Bx b={box(x, y, -1, 1, 1, h + 0.4)} c={c} />}; }).sort((a, b) => a.k - b.k);
  const palm = (x: number, y: number, h: number, ph: number) => { const s = 0.16 * wave(t, 1, ph); return {k: x + y + 0.8, n: <g>{times(h, (i) => <Bx key={i} b={box(x + 0.3 + (s * i) / h, y + 0.3, i, 0.42, 0.42, 1)} c="#8a5a34" />)}{[[-1, 0, 0], [0, -1, 0], [-2, 0, -0.5], [0, -2, -0.5], [0, 0, 0.5], [1, 0, 0], [0, 1, 0], [2, 0, -0.5], [0, 2, -0.5]].map(([a, b, z], i) => <Bx key={`l${i}`} b={box(x + a + s, y + b, h + z + 0.12 * wave(t, 2, i * 0.11 + ph), 1, 1, 0.42)} c={i % 2 ? '#4f9a4a' : '#6fb455'} />)}</g>}; };
  const front = [...st.filter((q) => q.k >= 0), ...water, palm(3, 18, 4, 0.1), palm(8, 18, 5, 0.4), palm(13, 18, 4, 0.7), palm(17, 17, 5, 0.2), palm(18, 13, 4, 0.55), palm(5, 24, 4, 0.8), palm(11, 24, 5, 0.3), palm(16, 24, 4, 0.6)].sort((a, b) => a.k - b.k);
  return (
    <Svg bg="#f3c99a">
      <defs><Lg id="sk" s={[[0, '#5f9fd0'], [0.5, '#c9dcd9'], [0.85, '#fbd9a4']]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {times(3, (k) => <path key={k} d={`M0 ${H}V${460 + k * 90}` + times(25, (i) => { const y = 440 + k * 96 + Math.round((70 - k * 14) * Math.sin(i * 0.5 + k * 2) / 20) * 20; return `H${i * 80}V${y}`; }).join('') + `H${W}V${H}Z`} fill={['#d9a88a', '#e0b184', '#e9c08e'][k]} />)}
      {times(4, (i) => { const x = mod(i * 600 + t * 2400, 2400) - 260, y = 90 + (i % 3) * 66; return <g key={i} transform={`translate(${f1(x)} ${y})`} fill="#ffffff" opacity={0.9}><rect x={0} y={24} width={210} height={26} /><rect x={30} y={0} width={104} height={26} /><rect x={104} y={12} width={76} height={14} /><rect y={44} width={210} height={6} fill="#dfe8ea" /></g>; })}
      {front.map((q, i) => <g key={i}>{q.n}</g>)}
      {times(5, (i) => { const x = mod(i * 0.09 + t + 0.1) * 2300 - 200, y = 210 + i * 26 + 10 * wave(t, 2, i * 0.2), w = wave(t, 8, i * 0.17); return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(0.8)`}><rect x={-26} y={-5} width={52} height={10} fill="#ffffff" /><rect x={24} y={-9} width={26} height={7} fill="#ffffff" /><rect x={48} y={-8} width={18} height={5} fill="#e2703a" /><rect x={-60} y={-3} width={34} height={4} fill="#e2703a" /><rect x={-18} y={f1(w > 0 ? -5 - 30 * w : 5)} width={30} height={f1(Math.abs(w) * 30 + 2)} fill="#eef3f5" /><rect x={-18} y={f1(w > 0 ? -5 - 30 * w : 5 + 30 * -w - 8)} width={30} height={8} fill="#2b2b33" /></g>; })}
      <Vig c="#4a200e" o={0.3} />
    </Svg>
  );
};
