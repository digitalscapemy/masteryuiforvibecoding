import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dasar ngarai sempit, mendongak: jalur langit bertukar siang ke malam, sabit melintas, dinding batu pasir berlapis menyala lalu gelap. */
const rn = mulberry32(2651);
const N = 15;
type C = [number, number, number];
const hx = (s: string): C => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)) as C;
const mix = (a: C, b: C, k: number): C => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * k) as C;
const css = (c: C) => `rgb(${c.map((v) => v.toFixed(2)).join(',')})`;
/** warna berkala dari senarai henti [fasa, warna] */
const cyc = (st: [number, C][], t: number): C => {
  const n = st.length; let i = n - 1; for (let j = 0; j < n; j++) if (st[j][0] <= t) i = j;
  const a = st[i], b = st[(i + 1) % n], d = (b[0] - a[0] + 1) % 1 || 1, u = ((t - a[0] + 1) % 1) / d;
  return mix(a[1], b[1], u * u * (3 - 2 * u));
};
const TOP: [number, C][] = [[0, hx('#2f8fd0')], [0.2, hx('#4a6fb8')], [0.36, hx('#151a4a')], [0.66, hx('#121846')], [0.82, hx('#5a6fc0')]];
const BOT: [number, C][] = [[0, hx('#a9e2f0')], [0.2, hx('#ffb27a')], [0.36, hx('#3a2f78')], [0.66, hx('#34307c')], [0.82, hx('#ffc2b0')]];
/** 0 malam, 1 siang */
const LIT: [number, C][] = [[0, [1, 0, 0]], [0.2, [0.72, 0, 0]], [0.36, [0.1, 0, 0]], [0.66, [0.1, 0, 0]], [0.82, [0.66, 0, 0]]];
const DAY = ['#ffd08a', '#ffb066', '#f58a47', '#dd6a38', '#b94a2f', '#8c3329', '#5f2224', '#3d161c'].map(hx);
const NIGHT = ['#8f86c9', '#6f64ad', '#554a92', '#413676', '#30275c', '#231c46', '#191433', '#110d25'].map(hx);
const ramp = (p: C[], u: number) => { const k = Math.min(p.length - 1.001, u * (p.length - 1)), i = Math.floor(k); return mix(p[i], p[i + 1], k - i); };
/** tepi bukaan setiap lapisan: garis tengah berliku, lebar bertambah ke arah kamera */
const LAY = Array.from({length: N}, (_, i) => {
  const u = i / (N - 1), g = 62 + 560 * u ** 1.35, p1 = rn(), p2 = rn(), p3 = rn(), q = rn();
  const edge = (y: number, s: number) => {
    const v = y / H, mid = 1230 + 210 * Math.sin(TAU * (v * 0.62 + 0.08)) - 40 * u + 90 * (v - 0.5);
    const lump = 46 * Math.sin(TAU * (v * 1.1 + p1 * 0.5 + (s > 0 ? 0.35 : 0))) + 24 * Math.sin(TAU * (v * 2.3 + p2)) + 9 * Math.sin(TAU * (v * 5.1 + p3));
    return mid + s * (g + 34 + (lump * (0.55 + u)) * (s > 0 ? 0.9 : 1)) - (s < 0 ? 130 * u * q : -60 * u * q);
  };
  const ys = Array.from({length: 61}, (_, k) => -80 + (k * (H + 160)) / 60);
  const side = (s: number, off: number) => ys.map((y) => `${(edge(y, s) + s * off).toFixed(1)} ${y.toFixed(1)}`);
  const L = side(-1, 0), Rr = side(1, 0);
  return {
    u, l: `M-200 -80L${L.join('L')}L-200 ${H + 80}Z`, r: `M${W + 200} -80L${Rr.join('L')}L${W + 200} ${H + 80}Z`,
    le: 'M' + L.join('L'), re: 'M' + Rr.join('L'),
    st: Array.from({length: 5}, (_, k) => ({d: [`M${side(-1, 9 + k * (11 + 15 * u) + rn() * 6).join('L')}`, `M${side(1, 9 + k * (11 + 15 * u) + rn() * 6).join('L')}`], w: 1.5 + rn() * 5 * (0.5 + u), o: 0.1 + rn() * 0.22, lt: rn() > 0.5})),
  };
});
const STARS = Array.from({length: 900}, () => ({x: 850 + rn() * 800, y: rn() * H, r: 0.7 + rn() ** 4 * 3, o: 0.35 + rn() * 0.65, k: 1 + Math.floor(rn() * 3), p: rn()}));
const MOTE = Array.from({length: 90}, () => ({x: rn(), y: rn(), s: 1.2 + rn() * 3.2, k: 1 + Math.floor(rn() * 2), p: rn(), o: 0.25 + rn() * 0.6}));
const GRAIN = Array.from({length: 150}, () => ({p: rn(), k: 3 + Math.floor(rn() * 3), dx: (rn() - 0.5) * 2, s: 1.2 + rn() * 2.2}));

export const M265SlotCanyonSky: React.FC = () => {
  const t = useT(), lit = cyc(LIT, t)[0], top = cyc(TOP, t), bot = cyc(BOT, t), night = Math.max(0, 1 - lit * 1.5);
  const mu = Math.min(1, Math.max(0, (t - 0.24) / 0.56)), mo = Math.sin(Math.PI * mu) ** 0.6 * (mu > 0 && mu < 1 ? 1 : 0), my = -60 + mu * 1130, mx = 1262 + 190 * Math.sin(TAU * ((my / H) * 0.62 + 0.08)) + 90 * (my / H - 0.5);
  return (
    <AbsoluteFill style={{background: '#1a0c12'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={css(top)} /><stop offset="1" stopColor={css(bot)} /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff3cf" stopOpacity="0.85" /><stop offset="0.3" stopColor="#ffe3a6" stopOpacity="0.28" /><stop offset="1" stopColor="#ffe3a6" stopOpacity="0" /></radialGradient>
          <linearGradient id="ray" x1="0.75" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#fff0c4" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd28a" stopOpacity="0" /></linearGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0c0509" stopOpacity="0.72" /><stop offset="0.42" stopColor="#0c0509" stopOpacity="0" /><stop offset="0.86" stopColor="#0c0509" stopOpacity="0" /><stop offset="1" stopColor="#0c0509" stopOpacity="0.6" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <g opacity={night}>{STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff8e6" opacity={s.o * (0.72 + 0.28 * wave(t, s.k, s.p))} />)}</g>
        {mo > 0 && <g transform={`translate(${mx} ${my})`} opacity={mo}><circle r={250} fill="url(#gl)" /><path d="M-14 -52A54 54 0 1 0 50 22A44 44 0 1 1 -14 -52Z" fill="#fff6da" /></g>}
        {LAY.map((l, i) => {
          const c = mix(ramp(NIGHT, l.u), ramp(DAY, l.u), lit), e = mix(c, mix(hx('#b9b4ff'), hx('#fff0c0'), lit), 0.62 * (1 - l.u) + 0.12), d = mix(c, hx('#14060c'), 0.6);
          const sx = wave(t, 1, 0.1) * 16 * l.u, sy = wave(t, 1, 0.35) * 9 * l.u;
          return <g key={i} transform={`translate(${sx} ${sy})`}>
            {[l.le, l.re].map((p, k) => <path key={k} d={p} fill="none" stroke="#16060c" strokeWidth={10 + 40 * l.u} opacity={0.16} />)}
            {[l.le, l.re].map((p, k) => <path key={k} d={p} fill="none" stroke="#16060c" strokeWidth={5 + 16 * l.u} opacity={0.22} />)}
            {[l.l, l.r].map((p, k) => <path key={k} d={p} fill={css(c)} />)}
            {l.st.map((s, j) => s.d.map((p, k) => <path key={`${j}-${k}`} d={p} fill="none" stroke={css(s.lt ? e : d)} strokeWidth={s.w} opacity={s.o} />))}
            {[l.le, l.re].map((p, k) => <path key={k} d={p} fill="none" stroke={css(e)} strokeWidth={2.5 + 2 * l.u} opacity={k ? 0.9 : 0.55} />)}
          </g>;
        })}
        {/* pancaran matahari dan debu terapung */}
        <g opacity={Math.max(0, lit - 0.35) * 0.62}>{Array.from({length: 14}, (_, i) => { const k = i / 13; return <path key={i} d={`M${1100 + 150 * k} -40L${1420 - 150 * k} -40L${1060 - 330 * k} 1120L${220 + 470 * k} 1120Z`} fill="url(#ray)" opacity={0.13} />; })}</g>
        {MOTE.map((m, i) => { const v = (m.y + t * m.k) % 1, y = -20 + v * 1120, x = 1240 - v * 560 + (m.x - 0.5) * (240 + 420 * v) + wave(t, m.k, m.p) * 22; return <circle key={i} cx={x} cy={y} r={m.s} fill={css(mix(hx('#c9c6ff'), hx('#ffe9b8'), lit))} opacity={m.o * (0.25 + 0.6 * lit) * Math.sin(Math.PI * v)} />; })}
        {/* pasir halus mencurah dari birai */}
        {GRAIN.map((g, i) => { const v = (g.p + t * g.k) % 1; return <circle key={i} cx={1618 + g.dx * (3 + 26 * v) - 50 * v} cy={200 + 900 * v ** 1.6} r={g.s} fill={css(mix(hx('#a79fe0'), hx('#ffd79a'), lit))} opacity={0.8 * Math.min(1, v * 8)} />; })}
        <rect width={W} height={H} fill="url(#dk)" />
      </svg>
    </AbsoluteFill>
  );
};
