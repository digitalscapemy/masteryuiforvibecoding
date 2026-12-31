import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Lorong malam basah: tanda neon kepala lembu jantan merah biru, cahaya mengejar sepanjang tiub, pantulan lantai beriak. */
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
const X = 660, Y = 400, FL = 760;
const RED = [curve([[0, -150], [62, -146], [104, -100], [112, -30], [84, 60], [66, 130], [82, 186], [52, 232], [0, 246], [-52, 232], [-82, 186], [-66, 130], [-84, 60], [-112, -30], [-104, -100], [-62, -146]]), curve([[-60, 168], [0, 140], [60, 168]], false)];
const HORN = [-1, 1].map((s) => curve([[s * 60, -140], [s * 150, -144], [s * 236, -190], [s * 282, -282], [s * 286, -170], [s * 220, -96], [s * 108, -88]], false));
const EAR = [-1, 1].map((s) => curve([[s * 112, -66], [s * 176, -74], [s * 232, -40], [s * 180, -16], [s * 112, -34]], false));
const EYE = [-1, 1].map((s) => `M${s * 34} -14L${s * 78} -40`), NOS = [-1, 1].map((s) => curve([[s * 22, 196], [s * 40, 180], [s * 48, 200]], false));
const RAIN = (() => { const r = mulberry32(3); return Array.from({length: 90}, () => [r() * 2000 - 40, r(), 40 + r() * 70, 2 + Math.floor(r() * 3), r()]); })();
const BR = (() => { const r = mulberry32(6); return Array.from({length: 13 * 26}, () => r()); })();
export const K091NeonBull: React.FC = () => {
  const t = useT(), fl = 1 - 0.55 * Math.max(pulse(t, 0.31, 0.006), pulse(t, 0.335, 0.004), pulse(t, 0.78, 0.006)), bl = 0.9 + 0.1 * wave(t, 4);
  const tube2 = (d: string, c: string, o: number, w = 13) => <g key={d + c}><path d={d} stroke={c} strokeWidth={w * 4.4} opacity={0.13 * o} /><path d={d} stroke={c} strokeWidth={w * 2.3} opacity={0.28 * o} /><path d={d} stroke={c} strokeWidth={w} opacity={0.35 + 0.65 * o} /><path d={d} stroke="#fff" strokeWidth={w * 0.36} opacity={0.9 * o} /></g>;
  const chase = (d: string, n: number, p: number, w = 15) => <path key={'c' + d} d={d} pathLength={1200} stroke="#fff" strokeWidth={w} strokeDasharray="70 330" strokeDashoffset={f1(-t * 400 * n - p)} opacity={0.75} />;
  const sign = (hi: boolean) => <g fill="none" strokeLinecap="round" strokeLinejoin="round">{RED.map((d) => tube2(d, '#ff2f4f', fl))}{HORN.map((d) => tube2(d, '#2fb4ff', bl))}{EAR.map((d) => tube2(d, '#ff2f4f', fl))}{EYE.map((d) => tube2(d, '#2fb4ff', bl, 12))}{NOS.map((d) => tube2(d, '#2fb4ff', bl, 9))}<circle cy={262} r={30} stroke="#ffc22f" strokeWidth={11} /><circle cy={262} r={30} stroke="#ffc22f" strokeWidth={30} opacity={0.25} /><circle cy={262} r={30} stroke="#fff" strokeWidth={4} />{hi && <>{chase(RED[0], 3, 0)}{chase(HORN[0], 3, 100)}{chase(HORN[1], 3, 100)}</>}</g>;
  return (
    <AbsoluteFill style={{background: '#07060f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="g1"><stop offset="0" stopColor="#ff2f4f" stopOpacity=".55" /><stop offset=".5" stopColor="#a01a5a" stopOpacity=".22" /><stop offset="1" stopColor="#a01a5a" stopOpacity="0" /></radialGradient><radialGradient id="st"><stop offset="0" stopColor="#b08fd0" /><stop offset="1" stopColor="#b08fd0" stopOpacity="0" /></radialGradient><radialGradient id="g2"><stop offset="0" stopColor="#2f8fff" stopOpacity=".5" /><stop offset="1" stopColor="#2f8fff" stopOpacity="0" /></radialGradient><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0a18" stopOpacity=".1" /><stop offset="1" stopColor="#07060f" stopOpacity=".88" /></linearGradient><linearGradient id="wd" x1="0" x2="1"><stop offset="0" stopColor="#07060f" stopOpacity=".5" /><stop offset=".3" stopColor="#07060f" stopOpacity="0" /><stop offset=".62" stopColor="#07060f" stopOpacity=".1" /><stop offset="1" stopColor="#07060f" stopOpacity=".75" /></linearGradient>
          <g id="sg">{sign(true)}</g>{Array.from({length: 20}, (_, i) => <clipPath key={i} id={`s${i}`}><rect x={-600} y={f1(FL + i * 16)} width={3200} height={14.6} /></clipPath>)}</defs>
        <rect width={W} height={FL} fill="#1a1730" />
        {/* bata */}
        {Array.from({length: 13 * 26}, (_, i) => { const r = Math.floor(i / 26), c = i % 26, x = c * 80 - (r % 2) * 40 - 20, y = r * 59; const d = Math.hypot(x + 38 - X, (y + 27 - Y) * 1.2), k = Math.max(0, 1 - d / 760), db = Math.max(0, 1 - Math.hypot(Math.abs(x + 38 - X) - 260, y - 190) / 420); return <rect key={i} x={x} y={y} width={74} height={53} rx={4} fill={`rgb(${Math.round(24 + BR[i] * 12 + k * k * 118 * (0.6 + 0.4 * fl))},${Math.round(20 + BR[i] * 8 + k * 14 + db * 22)},${Math.round(42 + BR[i] * 12 + k * 26 + db * 84)})`} />; })}
        <circle cx={X} cy={Y} r={620} fill="url(#g1)" opacity={(0.7 + 0.3 * fl).toFixed(3)} /><circle cx={X - 260} cy={Y - 200} r={330} fill="url(#g2)" opacity={bl * 0.8} /><circle cx={X + 260} cy={Y - 200} r={330} fill="url(#g2)" opacity={bl * 0.8} />
        {/* paip, kotak elektrik, tangga */}
        <path d="M1290 0V760M1290 250H1920" stroke="#0c0b18" strokeWidth={30} /><path d="M1281 0V760M1290 241H1920" stroke="#4a3a78" strokeWidth={5} /><rect x={1244} y={420} width={92} height={24} fill="#0c0b18" /><rect x={1560} y={360} width={210} height={400} fill="#0d0c1a" /><rect x={1578} y={378} width={174} height={382} fill="#15132a" /><rect x={1594} y={398} width={142} height={130} fill="#23407a" opacity={(0.55 + 0.1 * wave(t, 2)).toFixed(3)} /><path d="M1665 398V528M1594 463H1736" stroke="#0d0c1a" strokeWidth={9} /><circle cx={1734} cy={590} r={8} fill="#ffc22f" /><rect x={60} y={560} width={150} height={200} fill="#0d0c1a" /><path d="M50 560H220" stroke="#4a3a78" strokeWidth={12} /><path d="M100 590V740M136 590V740M172 590V740" stroke="#221c3c" strokeWidth={8} />
        <path d={`M${X} ${Y + 290}C${X + 20} ${Y + 350} ${X + 380} ${Y + 300} 1244 432`} stroke="#0c0b18" strokeWidth={9} fill="none" /><path d={`M${X - 270} 0V${Y - 270}M${X + 270} 0V${Y - 270}`} stroke="#0c0b18" strokeWidth={7} />
        {/* bayang tiub pada dinding + tanda */}
        <use href="#sg" transform={`translate(${X} ${Y})`} />
        {/* lantai basah: pantulan berhiris */}
        <rect y={FL} width={W} height={H - FL} fill="#0f0d20" /><g transform={`translate(0 ${FL * 2}) scale(1 -1)`}><ellipse cx={X} cy={FL - 60} rx={620} ry={260} fill="url(#g1)" /><rect x={1594} y={528} width={142} height={230} fill="#23407a" opacity={0.2} /></g>
        {Array.from({length: 20}, (_, i) => { const a = 3 + i * 1.5, o = a * (Math.sin(TAU * (t * 3 - i * 0.17)) + 0.6 * Math.sin(TAU * (t * 2 + i * 0.29))); return <g key={i} clipPath={`url(#s${i})`} opacity={(0.8 - i * 0.022).toFixed(3)}><use href="#sg" transform={`translate(${f1(X + o)} ${FL + (FL - Y) * 0.62 - 22}) scale(1 -.62)`} /></g>; })}
        <rect y={FL} width={W} height={H - FL} fill="url(#fg)" /><path d={`M0 ${FL}H${W}`} stroke="#05040c" strokeWidth={10} />
        {/* lopak: gelang riak hujan */}
        {Array.from({length: 26}, (_, i) => { const u = (t * (4 + (i % 3)) + i * 0.618) % 1, x = (i * 389) % 1880 + 20, y = 800 + ((i * 67) % 260), s = 0.5 + (y - 760) / 260; return <ellipse key={i} cx={x} cy={y} rx={f1(u * 46 * s)} ry={f1(u * 12 * s)} fill="none" stroke={Math.abs(x - X) < 300 ? '#ff9aa8' : '#8fb4ff'} strokeWidth={2.6} opacity={((1 - u) * 0.75).toFixed(3)} />; })}
        {/* wap */}
        {Array.from({length: 10}, (_, i) => { const u = (t * 2 + i / 10) % 1; return <ellipse key={i} cx={f1(1180 + Math.sin(u * 5 + i) * 40 + u * 60)} cy={f1(770 - u * 420)} rx={f1(40 + u * 100)} ry={f1(30 + u * 70)} fill="url(#st)" opacity={(Math.sin(Math.PI * u) * 0.2).toFixed(4)} />; })}
        {RAIN.map(([x, y, l, k, c], i) => { const u = (y + t * k * 2) % 1; return <path key={i} d={`M${f1(x - u * 40)} ${f1(-120 + u * 1300)}l${f1(-l * 0.045)} ${f1(l)}`} stroke={c < 0.4 ? '#ff9ab0' : '#a8c4ff'} strokeWidth={2.2} opacity={0.34} strokeLinecap="round" />; })}
        <rect width={W} height={H} fill="url(#wd)" />
      </svg>
    </AbsoluteFill>
  );
};
