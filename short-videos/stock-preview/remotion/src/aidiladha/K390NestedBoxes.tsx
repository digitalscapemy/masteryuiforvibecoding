import {H, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
type P3 = [number, number, number]; const CX = 1120, CY = 800;
/** Kamera: pandang serong dari atas (putar 34 darjah, condong 32). */
const ca = Math.cos(0.62), sa = Math.sin(0.62), cp = Math.cos(0.58), sp = Math.sin(0.58);
const pr = ([x, y, z]: P3): [number, number] => { const X = x * ca + z * sa, Z = -x * sa + z * ca, k = 2300 / (2300 + Z * cp * 0.9 - y * sp); return [CX + X * k, CY - (y * cp + Z * sp) * k]; };
const pl = (p: P3[]) => 'M' + p.map((q) => pr(q).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const COL = [['#8a5a38', '#6a4028', '#a8714a', '#4a2a18'], ['#b07a48', '#8a5a30', '#cf9860', '#5f3c1e'], ['#d3a368', '#ab7c44', '#eac08a', '#7a5228'], ['#f0d3a0', '#cfa868', '#fbe8c4', '#9a7238']];
export const K390NestedBoxes: React.FC = () => {
  const t = useT(), u = (t + 0.52) % 1, N = 4, op = (i: number) => S((u - 0.05 - i * 0.11) / 0.13) * (1 - S((u - 0.72 - (3 - i) * 0.05) / 0.12)), light = op(3), sz = [270, 194, 134, 84], ht = [250, 180, 126, 80];
  const box = (i: number) => {
    const s = sz[i], h = ht[i], o = op(i), [c1, c2, c3, c4] = COL[i], a = o * 2.05, th = 15, inner = i < N - 1 && o > 0.02, L = s + 7;
    // penutup berengsel pada tepi belakang (z=+s)
    const lid = (e: number, y0: number): P3[] => { const f = (d: number, y: number): [number, number] => [h + 2 + Math.sin(a) * d + Math.cos(a) * y, L - Math.cos(a) * d + Math.sin(a) * y]; return [[-L, ...f(0, y0)], [L, ...f(0, y0)], [L, ...f(2 * L, y0)], [-L, ...f(2 * L, y0)]].map(([x, y, z]) => [x, y, z] as P3).map((p) => (e ? p : p)); };
    const lidTop = lid(1, 46), lidBot = lid(0, 0), side = (k: number): P3[] => [lidBot[k], lidBot[(k + 1) % 4], lidTop[(k + 1) % 4], lidTop[k]], lidG = <g>{o > 0.5 ? <><path d={pl(lidTop)} fill={c2} />{[0, 1, 3, 2].map((k) => <path key={k} d={pl(side(k))} fill={k === 1 || k === 3 ? c1 : c2} />)}<path d={pl(lidBot)} fill={c4} /><path d={pl(lid(0, 0).map((p) => p))} fill="#ffd98a" opacity={light * 0.45} stroke={c3} strokeWidth={4} /></> : <><path d={pl(side(1))} fill={c2} /><path d={pl(side(2))} fill={c1} /><path d={pl(side(3))} fill={c2} /><path d={pl(lidTop)} fill={c3} />{(() => { const q = lidTop, m = (f: number, g: number): P3 => [0, 1, 2].map((j) => q[0][j] + (q[1][j] - q[0][j]) * f + (q[3][j] - q[0][j]) * g) as P3; return <><path d={pl([m(0.14, 0.14), m(0.86, 0.14), m(0.86, 0.86), m(0.14, 0.86)])} fill="none" stroke={c1} strokeWidth={5} /><path d={pl([m(0.5, 0.3), m(0.7, 0.5), m(0.5, 0.7), m(0.3, 0.5)])} fill={c1} opacity={0.55} /></>; })()}</>}</g>;
    return (
      <g key={i}>
        {o > 0.5 && lidG}
        {/* dalam: dinding belakang + kanan */}
        <path d={pl([[-s, 0, s], [s, 0, s], [s, h, s], [-s, h, s]])} fill={c4} /><path d={pl([[-s, 0, -s], [-s, 0, s], [-s, h, s], [-s, h, -s]])} fill={c2} opacity={0.85} /><path d={pl([[s, 0, -s], [s, 0, s], [s, h, s], [s, h, -s]])} fill={c4} /><path d={pl([[-s, 2, -s], [s, 2, -s], [s, 2, s], [-s, 2, s]])} fill={c4} /><path d={pl([[-s, 0, s], [s, 0, s], [s, h, s], [-s, h, s]])} fill="#ffd98a" opacity={light * 0.4} />
        {inner && <g transform={`translate(0 ${-S(o * 1.4 - 0.4) * (h * 0.5)})`}>{i === N - 2 && light > 0.01 && <circle cx={CX} cy={CY - 60} r={420} fill="url(#k390g)" opacity={light * 0.5} />}{box(i + 1)}</g>}
        {i === N - 1 && o > 0.02 && <g transform={`translate(${pr([0, h * 0.6, 0]).join(' ')})`}><circle r={440} fill="url(#k390g)" opacity={light} /><g transform={`translate(0 ${-150 * light}) rotate(${t * 180}) scale(${light})`}><path d={'M' + Array.from({length: 16}, (_, k) => { const q = (k / 16) * TAU, R = k % 2 ? 34 : 80; return `${Math.cos(q) * R} ${Math.sin(q) * R}`; }).join('L') + 'Z'} fill="#fffbe6" stroke="#ffd98a" strokeWidth={6} strokeLinejoin="round" /></g></g>}
        {/* luar: hadapan dan kiri/kanan yang menghadap kamera */}
        <path d={pl([[-s, 0, -s], [s, 0, -s], [s, h, -s], [-s, h, -s]])} fill={c1} /><path d={pl([[s, 0, -s], [s, 0, s], [s, h, s], [s, h, -s]])} fill={c2} />{[0.3, 0.55, 0.8].map((f) => <path key={f} d={`M${pr([-s, h * f, -s]).join(' ')}L${pr([s, h * f + 6, -s]).join(' ')}L${pr([s, h * f, s]).join(' ')}`} stroke={c4} strokeOpacity={0.35} strokeWidth={4} fill="none" />)}
        <path d={`M${pr([-s, h, -s]).join(' ')}L${pr([s, h, -s]).join(' ')}L${pr([s, h, s]).join(' ')}`} stroke={c3} strokeWidth={th * (s / 330) + 3} strokeLinejoin="round" fill="none" />{(() => { const q = pr([0, h * 0.86, -s - 2]); return <circle cx={q[0]} cy={q[1]} r={s * 0.06 + 4} fill="#e8b84e" stroke={c4} strokeWidth={4} />; })()}
        {o <= 0.5 && lidG}
      </g>);
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k390b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6e0d4" /><stop offset="1" stopColor="#bdb29e" /></linearGradient><radialGradient id="k390g"><stop offset="0" stopColor="#fff6cf" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ffd87a" stopOpacity="0.45" /><stop offset="1" stopColor="#ffc24a" stopOpacity="0" /></radialGradient><radialGradient id="k390s"><stop offset="0.3" stopColor="#3a2a18" stopOpacity="0.55" /><stop offset="1" stopColor="#3a2a18" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k390b)" /><path d="M0 700L1920 560V1080H0Z" fill="#cfc4b0" opacity={0.7} /><path d="M0 0H900L300 760H0Z" fill="#fff" opacity={0.22} /><rect width={W} height={H} fill="#2a1c10" opacity={light * 0.35} />
      <ellipse cx={CX + 30} cy={CY + 40} rx={620} ry={250} fill="url(#k390s)" />{box(0)}
      {light > 0 && Array.from({length: 18}, (_, i) => { const p = (t * 2 + i / 18) % 1; return <circle key={i} cx={CX + Math.sin(i * 4.1) * (60 + p * 260)} cy={480 - p * 430} r={(2 + (i % 4) * 1.6) * Math.sin(p * Math.PI)} fill="#fff3bd" opacity={light} />; })}<circle r={TAU + wave(t, 1)} cx={-20} cy={-20} />
    </svg>
  );
};
