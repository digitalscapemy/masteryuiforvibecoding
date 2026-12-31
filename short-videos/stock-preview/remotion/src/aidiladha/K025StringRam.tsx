import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Seni benang: kepala biri-biri di papan walnut; benang bertukar titik paku perlahan, cahaya berlari sepanjang benang. */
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
const X = 680, Y = 560;
const lp = (p: Pt[], n: number): Pt[] => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return Array.from({length: n}, (_, k) => { const s = (k / (n - 1)) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * u, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * u]; }); };
const HEAD = lp([[0, -170], [70, -160], [104, -120], [112, -50], [88, 50], [64, 150], [58, 210], [30, 246], [0, 252], [-30, 246], [-58, 210], [-64, 150], [-88, 50], [-112, -50], [-104, -120], [-70, -160], [0, -170]], 61).slice(0, 60);
const sp = (r0: number, k: number, off: number): Pt[] => Array.from({length: 34}, (_, i) => { const a = -2.62 + i * 0.17, r = r0 - i * k; return [236 + off + Math.cos(a) * r, -92 + Math.sin(a) * r]; });
const OUT = sp(206, 3.5, 0), INN = sp(104, 2.4, 0), EAR: Pt[] = lp([[108, -20], [180, -16], [262, 40], [190, 56], [98, 30], [108, -20]], 21).slice(0, 20);
const flip = (p: Pt[], s: number): Pt[] => p.map(([x, y]) => [x * s, y]);
export const K025StringRam: React.FC = () => {
  const t = useT(), R = mulberry32(2);
  const chords = (N: Pt[], step: number, c: string, w: number, key: string, o: number) => {
    // hujung benang bergerak antara dua paku secara berkala (0..1..0), jadi corak sentiasa menganyam semula
    const n = N.length; return N.map((p, i) => { const f = i + step + 5 * wave(t, 1, i / n), j = Math.floor(f), u = f - j, a = N[((j % n) + n) % n], b = N[(((j + 1) % n) + n) % n], q: Pt = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; const gl = Math.max(0, wave(t, 2, -i / n)) ** 5; return <path key={key + i} d={`M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}`} stroke={c} strokeWidth={w + gl * 1.4} opacity={Math.min(1, o + gl * 0.5)} />; });
  };
  const bridge = (s: number) => OUT.flatMap((p, i) => [0, 3, 6].map((d) => { const f = Math.max(0, Math.min(33, i + d - 3 + 1.5 * wave(t, 1, i / 34 + d * 0.1))), j = Math.min(32, Math.floor(f)), u = f - j, a = INN[j], b = INN[j + 1], gl = Math.max(0, wave(t, 2, -i / 34 + 0.2)) ** 5; return <path key={`${s}-${i}-${d}`} d={`M${f1(p[0] * s)} ${f1(p[1])}L${f1((a[0] + (b[0] - a[0]) * u) * s)} ${f1(a[1] + (b[1] - a[1]) * u)}`} stroke={i % 2 ? '#58e0d2' : '#2fb8b4'} strokeWidth={2.1 + gl * 1.6} opacity={0.75 + gl * 0.25} />; }));
  const nails = (p: Pt[], k: string) => p.map(([x, y], i) => <g key={k + i}><circle cx={x + 4} cy={y + 6} r={5.5} fill="#1a0d06" opacity={0.6} /><circle cx={x} cy={y} r={5.4} fill="#c9ced2" /><circle cx={x - 1.5} cy={y - 1.7} r={2} fill="#fff" /></g>);
  const border = Array.from({length: 72}, (_, i): Pt => [Math.cos((i / 72) * TAU) * 492, Math.sin((i / 72) * TAU) * 492 - 20]);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6b4128" /><stop offset=".5" stopColor="#4f2e1b" /><stop offset="1" stopColor="#331b0f" /></linearGradient><radialGradient id="lt" cx=".35" cy=".4" r=".75"><stop offset="0" stopColor="#ffd9a3" stopOpacity=".34" /><stop offset="1" stopColor="#1a0c05" stopOpacity=".45" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#wd)" />
        {Array.from({length: 5}, (_, j) => <g key={j}><rect y={j * 216} width={W} height={216} fill={j % 2 ? '#fff' : '#000'} opacity={0.05} />{Array.from({length: 15}, (_, i) => { const y = j * 216 + 8 + i * 14 + R() * 6, a = R() * 16 - 8, b = R() * 22 - 11; return <path key={i} d={`M0 ${f1(y)}C${f1(400 + R() * 200)} ${f1(y + a)} ${f1(900 + R() * 300)} ${f1(y + b)} 1920 ${f1(y + a * 0.5)}`} stroke={i % 3 ? '#2a1409' : '#96633f'} strokeWidth={1.4 + R() * 2.4} fill="none" opacity={0.42} />; })}<path d={`M0 ${j * 216}H1920`} stroke="#1a0c05" strokeWidth={6} /><path d={`M0 ${j * 216 + 5}H1920`} stroke="#96633f" strokeWidth={2} opacity={0.6} /></g>)}
        {[[330, 330], [1540, 760], [1230, 130]].map(([x, y], i) => <g key={i}>{[34, 24, 15, 7].map((r) => <ellipse key={r} cx={x} cy={y} rx={r * 1.7} ry={r} fill="none" stroke="#2a1409" strokeWidth={3} opacity={0.55} />)}</g>)}
        <rect width={W} height={H} fill="url(#lt)" />
        <g transform={`translate(${X} ${Y})`} fill="none" strokeLinecap="round">
          <g>{border.map((p, i) => { const f = i + 26 + 2.4 * wave(t, 1, i / 72 * 2), a = (f / 72) * TAU; return <path key={i} d={`M${f1(p[0])} ${f1(p[1])}L${f1(Math.cos(a) * 492)} ${f1(Math.sin(a) * 492 - 20)}`} stroke="#f0b45a" strokeWidth={1.6} opacity={0.34 + 0.3 * Math.max(0, wave(t, 2, -i / 72)) ** 3} />; })}</g>
          <g transform="translate(7 11)" opacity={0.35} stroke="#140904" strokeWidth={5}><path d={curve(HEAD)} /><path d={curve(OUT, false)} /><path d={curve(flip(OUT, -1), false)} /></g>
          <circle cy={0} r={0} />
          {bridge(1)}{bridge(-1)}
          {[1, -1].map((s) => <g key={s}>{chords(flip(EAR, s), 7, '#ff9d86', 2, 'e' + s, 0.7)}<path d={'M' + flip(EAR, s).map((p) => p.map(f1).join(' ')).join('L') + 'Z'} stroke="#ffc2b0" strokeWidth={3} /></g>)}
          <path d={'M' + HEAD.map((p) => p.map(f1).join(' ')).join('L') + 'Z'} fill="#3a2012" stroke="#fff" strokeWidth={4} />
          {[-7, 0, 7].flatMap((d, z) => HEAD.map((p, i) => { const f = (60 - i + d + 3 * wave(t, 1, i / 60) + 120) % 60, k = Math.floor(f), u = f - k, a = HEAD[k], b = HEAD[(k + 1) % 60], gl = Math.max(0, wave(t, 2, -p[1] / 420 + z * 0.1)) ** 5; return <path key={d + '-' + i} d={`M${f1(p[0])} ${f1(p[1])}L${f1(a[0] + (b[0] - a[0]) * u)} ${f1(a[1] + (b[1] - a[1]) * u)}`} stroke={z === 1 ? '#ffffff' : '#ffe9cf'} strokeWidth={2 + gl} opacity={0.62 + gl * 0.38} />; }))}{chords(HEAD, 9, '#ffd9b0', 2, 'c', 0.6)}
          {[1, -1].map((s) => <g key={s}><circle cx={s * 58} cy={-50} r={19} fill="#1a0c05" stroke="#58e0d2" strokeWidth={4} />{[0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * Math.PI + t * TAU * s; return <path key={i} d={`M${f1(s * 58 + Math.cos(a) * 18)} ${f1(-50 + Math.sin(a) * 18)}L${f1(s * 58 - Math.cos(a) * 18)} ${f1(-50 - Math.sin(a) * 18)}`} stroke="#58e0d2" strokeWidth={2} />; })}</g>)}
          <path d="M-26 196L0 218L26 196M0 218V240" stroke="#ff9d86" strokeWidth={6} />
          {nails(border, 'b')}{nails(OUT, 'o')}{nails(flip(OUT, -1), 'p')}{nails(INN, 'i')}{nails(flip(INN, -1), 'j')}{nails(EAR, 'e')}{nails(flip(EAR, -1), 'f')}{nails(HEAD, 'h')}
          {/* cahaya berlari di sepanjang garis luar */}
          {[OUT, flip(OUT, -1)].map((p, k) => [0, 0.5].map((o) => { const u = (t * 2 + o) % 1, i = u * 33, j = Math.min(32, Math.floor(i)), v = i - j; return <circle key={k + '' + o} cx={p[j][0] + (p[j + 1][0] - p[j][0]) * v} cy={p[j][1] + (p[j + 1][1] - p[j][1]) * v} r={10 * Math.sin(Math.PI * u)} fill="#fff" opacity={0.9} />; }))}
        </g>
        {/* gulung benang & tukul paku di kanan */}
        <g transform="translate(1660 890) rotate(-12)"><ellipse cx={14} cy={78} rx={104} ry={26} fill="#140904" opacity={0.5} /><rect x={-62} y={-66} width={124} height={128} rx={14} fill="#1f9d98" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M-62 ${-58 + i * 12}Q0 ${-46 + i * 12} 62 ${-60 + i * 12}`} stroke={i % 2 ? '#58e0d2' : '#167a77'} strokeWidth={6} fill="none" />)}<rect x={-78} y={-90} width={156} height={28} rx={8} fill="#d9a066" /><rect x={-78} y={58} width={156} height={28} rx={8} fill="#b97a48" /><ellipse cy={-90} rx={22} ry={7} fill="#4a2a18" /></g>
        <path d={`M1600 872C1480 ${900 + wave(t, 1) * 14} 1380 ${820 - wave(t, 1) * 14} ${X + 486} ${Y + 80}`} stroke="#58e0d2" strokeWidth={3.4} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};
