import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran lino: pemacu USB menusuk port laptop, duri merah menjalar dalam badan laptop dan ke skrin, kemudian surut. */
const INK = '#181310', PAPER = '#f2e7d1', RED = '#d1302a';
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const gouge = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a); return `M${x} ${y}Q${x + c * l / 2 - s * w} ${y + s * l / 2 + c * w} ${x + c * l} ${y + s * l}Q${x + c * l / 2 + s * w} ${y + s * l / 2 - c * w} ${x} ${y}Z`; };
const RAYS = (() => { const r = mulberry32(5); return Array.from({length: 240}, () => { const a = r() * TAU, d = 430 + r() * 1100; return gouge(700 + Math.cos(a) * d, 520 + Math.sin(a) * d * 0.9, a, 50 + r() * 150, 3 + r() * 6); }).join(''); })();
const TABLE = (() => { const r = mulberry32(15); return Array.from({length: 150}, () => gouge(r() * W, 890 + r() * 190, (r() - 0.5) * 0.05, 80 + r() * 260, 2 + r() * 4)).join(''); })();
/** Cabang berduri: titik sepanjang lengkung, dilukis ikut kemajuan g. */
type V = {p: [number, number][]; d: number};
const VINES: V[] = (() => {
  const r = mulberry32(23), out: V[] = [];
  const grow = (x: number, y: number, a: number, n: number, d: number, lv: number) => {
    const p: [number, number][] = [[x, y]];
    for (let i = 0; i < n; i++) {
      a += (r() - 0.5) * 0.65; if (x < 370) a *= 0.6; if (y < 250) a += a > -Math.PI / 2 ? 0.3 : -0.3;
      x += Math.cos(a) * 34; y += Math.sin(a) * 34; if (x < 300 || x > 960 || y < 210 || y > 660) break; p.push([x, y]);
      if (lv < 2 && i > 2 && r() > 0.62) grow(x, y, a + (r() > 0.5 ? 0.9 : -0.9), n - i, d + i * 0.045, lv + 1);
    }
    if (p.length > 2) out.push({p, d});
  };
  grow(900, 640, -2.3, 15, 0, 0); grow(840, 650, -2.0, 14, 0.05, 0); grow(780, 650, -2.7, 14, 0.12, 0); grow(700, 654, -1.8, 13, 0.18, 0); grow(930, 600, -1.7, 12, 0.02, 0);
  return out;
})();
const Vine: React.FC<{v: V; g: number}> = ({v, g}) => {
  const n = Math.min(v.p.length - 1, Math.max(0, (g - v.d) / 0.045)), k = Math.floor(n); if (n <= 0.01) return null;
  const pts = v.p.slice(0, k + 1); if (k < v.p.length - 1) { const a = v.p[k], b = v.p[k + 1], f = n - k; pts.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); }
  return <g>{pts.slice(1).map((q, i) => { const a = pts[i], w = 5 + 9 * (1 - (i + 1) / v.p.length) * Math.min(1, (pts.length - i) / 3), an = Math.atan2(q[1] - a[1], q[0] - a[0]); return <g key={i}><path d={`M${a[0]} ${a[1]}L${q[0]} ${q[1]}`} stroke={RED} strokeWidth={w} strokeLinecap="round" />{i % 2 === 0 && i < pts.length - 2 && <path d={`M${q[0]} ${q[1]}l${Math.cos(an + (i % 4 ? 1.2 : -1.2)) * 24} ${Math.sin(an + (i % 4 ? 1.2 : -1.2)) * 24}l${Math.cos(an) * 9} ${Math.sin(an) * 9}Z`} fill={RED} stroke={RED} strokeWidth={5} strokeLinejoin="round" />}</g>; })}</g>;
};

export const Y305UsbPlunge: React.FC = () => {
  const t = useT(), inn = ss(0.06, 0.14, t) - ss(0.84, 0.96, t), x = 1330 - 224 * inn - (t < 0.06 ? 0 : 0) + 14 * wave(t, 2) * (1 - inn);
  const g = 1.0 * ss(0.14, 0.52, t) * (1 - ss(0.66, 0.86, t)), hit = t > 0.12 && t < 0.26 ? (t - 0.12) / 0.14 : -1, sh = hit >= 0 ? Math.sin(hit * 30) * 7 * (1 - hit) : 0;
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={PAPER} /><path d={RAYS} fill={INK} transform={`rotate(${1.4 * wave(t, 1)} 700 520)`} />
        <path d="M0 872Q500 860 1000 870T1920 866V1080H0Z" fill={INK} /><path d={TABLE} fill={PAPER} />
        <g transform={`translate(${-sh} 0)`}>
          {/* skrin */}
          <path d="M262 176Q262 158 280 158H986Q1004 158 1004 176V690H262Z" fill={INK} /><path d="M286 188H980V676H286Z" fill={PAPER} />
          {Array.from({length: 11}, (_, i) => <path key={i} d={gouge(300 + (i * 61) % 330, 218 + i * 42, 0, 120 + ((i * 97) % 210), 4)} fill={INK} opacity={0.32} />)}
          {VINES.map((v, i) => <Vine key={i} v={v} g={g} />)}
          {/* tengkorak pepijat terbentuk bila penuh */}
          <g transform={`translate(630 420) scale(${ss(0.42, 0.52, t) * (1 - ss(0.64, 0.7, t)) * (1 + 0.05 * wave(t, 8))})`}>
            <circle r={118} fill={RED} stroke={INK} strokeWidth={13} />
            <g stroke={PAPER} strokeWidth={13} strokeLinecap="round" fill="none">{[-1, 1].map((s) => <path key={s} d={`M${s * 24} -16L${s * 66} -42M${s * 28} 12H${s * 76}M${s * 24} 36L${s * 62} 66M${s * 10} -50L${s * 28} -78`} />)}</g><ellipse cy={14} rx={36} ry={50} fill={PAPER} /><path d="M0 -34V62" stroke={RED} strokeWidth={9} /><circle cy={-44} r={22} fill={PAPER} />
          </g>
          {/* badan */}
          <path d="M176 690H1062Q1086 690 1092 712L1112 800Q1116 846 1080 850H158Q122 846 126 800L146 712Q152 690 176 690Z" fill={INK} />
          <path d="M196 710H1040L1052 742H184Z" fill={PAPER} />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${212 + i * 32} 713L${207 + i * 32.6} 740`} stroke={INK} strokeWidth={7} />)}<path d="M190 726H1048" stroke={INK} strokeWidth={6} />
          {Array.from({length: 20}, (_, i) => <path key={i} d={gouge(160 + i * 44, 772 + (i % 3) * 22, 0, 34 + (i % 4) * 9, 4)} fill={PAPER} />)}
          <path d="M1036 764H1112V826H1036Z" fill={PAPER} /><path d="M1048 776H1116V814H1048Z" fill={INK} />
        </g>
        {/* USB */}
        <g transform={`translate(${x} 795)`}>
          <clipPath id="u"><path d={`M${1112 - x} -60H700V60H${1112 - x}Z`} /></clipPath>
          <g clipPath="url(#u)"><path d="M0 -30H130V30H0Z" fill={PAPER} stroke={INK} strokeWidth={10} /><path d="M26 -14H52V2H26ZM78 -14H104V2H78Z" fill={INK} /></g>
          <path d="M126 -62H400Q442 -62 442 -20V20Q442 62 400 62H126Q112 62 112 48V-48Q112 -62 126 -62Z" fill={INK} /><path d="M146 -42H390Q420 -42 420 -14V14Q420 42 390 42H146Z" fill={RED} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={gouge(168 + i * 20, -30, Math.PI / 2, 60, 5)} fill={INK} />)}<circle cx={362} r={22} fill={PAPER} stroke={INK} strokeWidth={8} /><circle cx={362} r={9 + 4 * wave(t, 6)} fill={INK} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={gouge(270 + i * 6, -28 + i * 18, 0, 56, 3.5)} fill={PAPER} />)}
          {inn < 0.9 && [0, 1, 2].map((i) => <path key={i} d={gouge(500 + i * 30, -34 + i * 34, 0, (1 - inn) * (110 + 40 * wave(t, 4, i / 3)), 7)} fill={INK} />)}
        </g>
        {hit >= 0 && Array.from({length: 11}, (_, i) => { const a = -Math.PI * 0.95 + i * 0.19; return <path key={i} d={gouge(1112 + Math.cos(a) * (80 + hit * 130), 790 + Math.sin(a) * (80 + hit * 130), a, 90 * (1 - hit), 9)} fill={i % 2 ? RED : INK} />; })}
        <path d="M0 0H1920V1080H0ZM32 38L1884 30L1892 1048L26 1054Z" fill={PAPER} fillRule="evenodd" /><path d="M32 38L1884 30L1892 1048L26 1054Z" fill="none" stroke={INK} strokeWidth={7} />
      </svg>
    </AbsoluteFill>
  );
};
