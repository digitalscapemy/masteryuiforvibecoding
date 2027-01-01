import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumah kelab berbumbung curam waktu senja; tingkap menyala satu demi satu, asap cerobong naik. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const on = (t: number, i: number) => 0.18 + 0.82 * ss(0, 0.05, fr(t) - 0.04 - i * 0.035) * (1 - ss(0.86, 0.96, fr(t)));
const Win: React.FC<{x: number; y: number; w: number; h: number; k: number; arch?: boolean}> = ({x, y, w, h, k, arch}) => { const d = arch ? `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z` : `M${x} ${y}H${x + w}V${y + h}H${x}Z`; return <g><path d={d} fill="#2b3157" stroke="#f0e2cf" strokeWidth={8} /><path d={d} fill="url(#wi)" opacity={k} /><path d={`M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.5}H${x + w}`} stroke="#f0e2cf" strokeWidth={4} /></g>; };
const STAR = (() => { const r = mulberry32(8); return A(90, () => [r() * W, r() * 460, 1 + r() * 2, r()]); })();

export const P0006ClubhouseDusk: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1d2550'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#141a42', '#3d3b78', '#b76a86', '#ffb878']} o={[0, 0.4, 0.75, 1]} /><LG id="wi" c={['#fff0b8', '#ffbc58']} /><LG id="wl" c={['#6b4f63', '#8d6669']} /><LG id="rf" c={['#3b2c48', '#5e3f55']} /><LG id="lw" c={['#3d6a4a', '#16372f']} /><RG id="gl" c={['#ffcf7acc', '#ffb04a00']} /></defs>
        <rect width={W} height={760} fill="url(#s)" />{STAR.map(([x, y, r, p], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={(1 - y / 480) * (0.5 + 0.5 * wave(t, 1 + (i % 3), p))} />)}
        {A(24, (i) => <path key={i} d={blob(i + 60, i * 88 - 20, 690 + (i % 2) * 10, 86, 110 + (i % 4) * 22, 9, 0.35)} fill={i % 2 ? '#2a2c55' : '#333463'} />)}
        {A(9, (i) => { const u = fr(t + i / 9); return <circle key={i} cx={1302 + 46 * u + 20 * Math.sin(u * 7 + TAU * t)} cy={238 - u * 190} r={12 + u * 34} fill="#d9c4d6" opacity={0.3 * Math.sin(Math.PI * u)} />; })}
        <rect x={1270} y={240} width={64} height={160} fill="#7a4c50" /><rect x={1260} y={232} width={84} height={18} fill="#a06a64" /><rect x={1640} y={290} width={54} height={130} fill="#6c444c" />
        <path d="M860 470H1860V770H860Z" fill="url(#wl)" /><path d="M830 480L940 330H1780L1890 480Z" fill="url(#rf)" />{A(9, (i) => <path key={i} d={`M${934 - i * 11} ${342 + i * 15}H${1786 + i * 11}`} stroke="#2b1f38" strokeWidth={2.5} opacity={0.6} />)}
        <path d="M1160 770V420L1330 250L1500 420V770Z" fill="#a07a74" /><path d="M1132 440L1330 236L1528 440L1500 446L1330 276L1160 446Z" fill="#2f2340" />{[[1210, 0], [1330, 1], [1450, 0]].map(([x], i) => <path key={i} d={`M${x} ${i === 1 ? 290 : 400}V500`} stroke="#4b2f3e" strokeWidth={9} />)}<path d="M1160 500H1500M1210 500L1330 390L1450 500" stroke="#4b2f3e" strokeWidth={9} fill="none" />
        <Win x={1292} y={400} w={76} h={78} k={on(t, 9)} arch />{[[900, 0], [990, 1], [1080, 2], [1540, 3], [1630, 4], [1720, 5]].map(([x, i]) => <Win key={x} x={x} y={560} w={62} h={130} k={on(t, i)} arch />)}{[1196, 1412].map((x, i) => <Win key={x} x={x} y={560} w={54} h={120} k={on(t, 6 + i)} />)}
        <path d="M1284 770V600A46 46 0 0 1 1376 600V770Z" fill="#4a2b2b" stroke="#f0e2cf" strokeWidth={8} /><path d="M1330 556V770" stroke="#2c1719" strokeWidth={4} /><circle cx={1320} cy={682} r={5} fill="#ffcf7a" />
        {[1262, 1398].map((x) => <g key={x}><circle cx={x} cy={620} r={74} fill="url(#gl)" opacity={0.7 + 0.15 * wave(t, 3, x)} /><path d={`M${x - 10} 604H${x + 10}L${x + 7} 636H${x - 7}Z`} fill="#fff0b8" stroke="#2b1f38" strokeWidth={4} /></g>)}
        <path d="M0 760H1920V1080H0Z" fill="url(#lw)" />{[[930, 0], [1020, 1], [1110, 2], [1226, 6], [1440, 7], [1570, 3], [1660, 4], [1750, 5]].map(([x, i]) => <path key={x} d={`M${x - 32} 772H${x + 32}L${x + (x - 1330) * 0.4 + 90} 960H${x + (x - 1330) * 0.4 - 90}Z`} fill="#ffc96a" opacity={0.17 * on(t, i)} />)}
        <path d="M1284 770H1376L1470 1080H1130Z" fill="#c2a58c" opacity={0.75} />{A(7, (i) => <path key={i} d={`M${1284 - i * i * 3.1} ${775 + i * i * 6.2}H${1376 + i * i * 1.9}`} stroke="#6d5560" strokeWidth={2 + i * 0.6} opacity={0.6} />)}
        <path d="M860 744H1270V772H860ZM1390 744H1860V772H1390Z" fill="#284f3f" />{A(28, (i) => <circle key={i} cx={872 + i * 15 + (i > 26 ? 0 : 0)} cy={744} r={12} fill={i % 2 ? '#31604a' : '#284f3f'} />)}{A(31, (i) => <circle key={i} cx={1400 + i * 15} cy={744} r={12} fill={i % 2 ? '#31604a' : '#284f3f'} />)}
        <ellipse cx={520} cy={930} rx={430} ry={92} fill="#2c6a48" /><ellipse cx={520} cy={922} rx={386} ry={76} fill="#4f9a62" /><ellipse cx={610} cy={908} rx={200} ry={32} fill="#7fbf7a" opacity={0.4} /><ellipse cx={520} cy={916} rx={15} ry={6} fill="#0f2a22" /><rect x={517} y={716} width={6} height={200} fill="#f6eee0" /><path d={flagD(104, 58, t, 2, 9)} transform="translate(523 718)" fill="#ffb04a" />
        <ellipse cx={372} cy={946} rx={16} ry={5} fill="#16372f" opacity={0.7} /><circle cx={370} cy={936} r={11} fill="#ffe9d2" /><path d={blades(3, 150, -10, 1930, 1090, 60, t, 7, 4)} fill="#0f2a26" />
      </svg>
    </AbsoluteFill>
  );
};
