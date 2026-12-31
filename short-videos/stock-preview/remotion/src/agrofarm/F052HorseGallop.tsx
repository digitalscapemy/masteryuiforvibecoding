import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kuda berlari penuh, gaya cetak lino tiga warna: larian 14 langkah satu loop, tanah bertatah bergerak ke kiri. */
const INK = '#1f1613', RED = '#b8432c', CREAM = '#f0dfbd', OCH = '#d88b45';
const sp = (p: number[][]) => {
  const n = p.length, g = (i: number) => p[(i + n) % n];
  let d = `M${p[0]}`;
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + 'Z';
};
const BODY = sp([[-240, -58], [-190, -104], [-110, -98], [-20, -78], [60, -84], [118, -112], [180, -168], [240, -236], [296, -280], [330, -278], [372, -244], [424, -196], [440, -170], [424, -150], [390, -154], [346, -178], [312, -168], [280, -108], [252, -30], [214, 38], [120, 62], [0, 58], [-90, 34], [-160, 40], [-226, 26], [-256, -14]]);
type P = [number, number];
const limb = (a: P, b: P, wa: number, wb: number) => {
  const an = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, c = Math.cos(an), s = Math.sin(an);
  return `M${a[0] + c * wa} ${a[1] + s * wa}L${b[0] + c * wb} ${b[1] + s * wb}A${wb} ${wb} 0 0 0 ${b[0] - c * wb} ${b[1] - s * wb}L${a[0] - c * wa} ${a[1] - s * wa}A${wa} ${wa} 0 0 0 ${a[0] + c * wa} ${a[1] + s * wa}Z`;
};
const go = (p: P, a: number, l: number): P => [p[0] + Math.sin(a) * l, p[1] + Math.cos(a) * l];
const Leg: React.FC<{hip: P; f: number; hind?: boolean; c: string}> = ({hip, f, hind, c}) => {
  const s = Math.pow((1 + Math.cos(TAU * f)) / 2, 1.6), a = Math.sin(TAU * f);
  const [a1, a2, a3] = hind ? [0.35 + 0.62 * a, -0.42 + 0.62 * a - 0.55 * s, 0.1 + 0.6 * a - 1.1 * s] : [0.12 + 0.8 * a, 0.12 + 0.8 * a - 1.75 * s, 0.3 + 0.75 * a - 2.1 * s];
  const [l1, l2, l3] = hind ? [104, 104, 92] : [118, 100, 34];
  const k = go(hip, a1, l1), h = go(k, a2, l2), e = go(h, a3, l3), q = go(e, a3 + 0.2, 20);
  return <g fill={c}><path d={limb(hip, k, hind ? 62 : 46, hind ? 32 : 24)} /><path d={limb(k, h, hind ? 32 : 23, hind ? 17 : 13)} /><path d={limb(h, e, hind ? 17 : 13, 11)} /><path d={limb(e, q, 13, 19)} /></g>;
};
const r = mulberry32(520);
const CUTS = Array.from({length: 120}, () => ({x: -230 + r() * 470, y: -100 + r() * 150, l: 14 + r() * 40, a: r() * 16 - 8}));
const MARKS = [0, 1, 2, 3].map((k) => Array.from({length: 46 - k * 6}, () => ({x: r() * W, y: r(), l: (20 + r() * 80) * (1 + k * 0.6), w: 2 + r() * 3 + k * 1.6})));
const SKY = Array.from({length: 130}, () => ({x: r() * 2100 - 90, y: 30 + Math.pow(r(), 0.8) * 560, l: 50 + r() * 230, w: 2 + r() * 4}));
const TUFT = Array.from({length: 16}, () => ({x: r() * W, y: r(), s: 0.7 + r() * 0.8}));
const HILL = (y: number, a: number, k: number) => { let d = `M0 ${H}`; for (let x = 0; x <= W * 2; x += 40) d += `L${x} ${y - a * (0.6 * Math.sin((TAU * k * x) / W) + 0.4 * Math.sin((TAU * (k + 2) * x) / W + 1.3))}`; return d + `L${W * 2} ${H}Z`; };

export const F052HorseGallop: React.FC = () => {
  const t = useT(), K = 14, f = t * K, up = Math.sin(TAU * (f + 0.12)) * 20, pit = Math.sin(TAU * (f + 0.38)) * 4;
  const roll = (n: number) => -((t * n) % 1) * W;
  const hair = (x: number, y: number, len: number, a: number, i: number, w: number) => {
    const s = (q: number) => Math.sin(TAU * (f - q * 0.55 + i * 0.05)) * 26 * q;
    const p = (q: number): P => [x - Math.cos(a) * len * q, y + Math.sin(a) * len * q * q + s(q)];
    const [b, c, d] = [p(0.35), p(0.7), p(1)];
    return `M${x} ${y - w}C${b[0]} ${b[1] - w} ${c[0]} ${c[1] - w * 0.7} ${d[0]} ${d[1]}C${c[0]} ${c[1] + w * 0.7} ${b[0]} ${b[1] + w} ${x} ${y + w}Z`;
  };
  return (
    <AbsoluteFill style={{background: CREAM}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={OCH} />
        <path d="M0 0H1920V430C1500 520 900 380 0 470Z" fill={CREAM} />
        {SKY.map((s, i) => <path key={i} d={`M${s.x + wave(t, 1, i * 0.07) * 14} ${s.y}q${s.l * 0.5} ${-7 - (i % 3) * 3} ${s.l} 0q${-s.l * 0.5} ${s.w} ${-s.l} 0Z`} fill={s.y > 440 ? CREAM : OCH} opacity={s.y > 440 ? 0.9 : 0.55} stroke={s.y > 440 ? CREAM : OCH} strokeWidth={1.5} />)}
        <g transform={`translate(${roll(1)} 0)`}><path d={HILL(610, 60, 2)} fill={RED} />
          {[0, 1].map((k) => MARKS[0].map((m, i) => <path key={`${k}${i}`} d={`M${m.x + k * W} ${640 + m.y * 130}l${m.l} ${-m.l * 0.28}`} stroke={OCH} strokeWidth={m.w} strokeLinecap="round" />))}</g>
        <g transform={`translate(${roll(2)} 0)`}><path d={HILL(745, 34, 3)} fill={INK} />
          {[0, 1].map((k) => MARKS[1].map((m, i) => <path key={`${k}${i}`} d={`M${m.x + k * W} ${775 + m.y * 90}q${m.l * 0.5} -8 ${m.l} 0`} stroke={RED} strokeWidth={m.w} fill="none" strokeLinecap="round" />))}</g>
        <rect y={842} width={W} height={260} fill={RED} />
        <path d={`M0 846${Array.from({length: 49}, (_, i) => `L${i * 40} ${846 + (i % 2 ? 5 : -4)}`).join('')}V880H0Z`} fill={INK} />
        <g transform={`translate(${roll(6)} 0)`}>{[0, 1].map((k) => MARKS[2].map((m, i) => <path key={`${k}${i}`} d={`M${m.x + k * W} ${862 + m.y * 120}h${m.l}`} stroke={i % 3 ? INK : CREAM} strokeWidth={m.w} strokeLinecap="round" />))}
          {[0, 1].map((k) => TUFT.map((m, i) => <g key={`t${k}${i}`} transform={`translate(${m.x + k * W} ${930 + m.y * 40}) scale(${m.s * 0.8})`} fill={INK}><path d="M-34 0Q-30 -40 -48 -66Q-14 -42 -12 0ZM-14 0Q-10 -60 2 -92Q12 -50 10 0ZM8 0Q16 -40 46 -60Q36 -24 30 0Z" /></g>))}</g>
        <g transform={`translate(930 ${572 + up}) scale(1.24) rotate(${pit})`}>
          <ellipse cx={20} cy={(872 - 572 - up) / 1.24} rx={250 + up * 2} ry={14} fill={INK} transform={`rotate(${-pit})`} />
          <Leg hip={[-150, 0]} f={f + 0.12} hind c="#4a2a20" /><Leg hip={[190, 10]} f={f + 0.62} c="#4a2a20" />
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={hair(-236, -62 + i * 5, 190 + (i % 3) * 46, 0.1 + i * 0.13, i, 15)} fill={i % 2 ? INK : '#3a231b'} />)}
          <path d={BODY} fill={INK} />
          <path d="M296 -276L300 -326Q322 -308 328 -274ZM316 -278L332 -322Q346 -300 344 -266Z" fill={INK} />
          <Leg hip={[-172, -14]} f={f} hind c={INK} /><Leg hip={[178, -6]} f={f + 0.5} c={INK} />
          {CUTS.map((c, i) => { const lit = c.y < -34 + Math.abs(c.x) * 0.05; return <path key={i} d={`M${c.x} ${c.y}q${c.l * 0.5} ${-5 + c.a * 0.3} ${c.l} ${c.a * 0.4}`} stroke={lit ? OCH : RED} strokeWidth={lit ? 4 : 2.6} opacity={c.y < -76 || (c.x > 150 && c.y > 0) ? 0 : 1} fill="none" strokeLinecap="round" />; })}
          <path d="M196 -160C232 -190 262 -226 300 -252M214 -130C250 -160 280 -200 312 -214M226 -96C256 -120 276 -150 300 -176M352 -236L404 -190M250 -40C262 -70 274 -96 284 -120" stroke={OCH} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M348 -242q12 -8 20 4q-10 6 -20 -4Z" fill={CREAM} /><path d="M420 -176q10 -2 10 8" stroke={CREAM} strokeWidth={4} fill="none" />
          {Array.from({length: 11}, (_, i) => { const q = i / 10; return <path key={i} d={hair(302 - q * 180, -284 + q * 172, 96 + (i % 3) * 30, 0.25, i, 13)} fill={INK} />; })}
          {[0, 3, 6, 9].map((i) => { const q = i / 10; return <path key={i} d={hair(296 - q * 180, -284 + q * 172, 84, 0.25, i, 1.6)} fill={OCH} />; })}
        </g>
        {Array.from({length: 26}, (_, i) => { const p = (f + i / 26) % 1, a = ((i * 37) % 11) / 11; return <circle key={i} cx={760 - p * 380 - a * 90} cy={866 - Math.sin(p * Math.PI) * (40 + a * 120)} r={(5 + a * 12) * Math.sin(p * Math.PI)} fill={i % 3 ? INK : CREAM} />; })}
        <g transform={`translate(${roll(9)} 0)`}>{[0, 1].map((k) => MARKS[3].map((m, i) => <path key={`${k}${i}`} d={`M${m.x + k * W} ${985 + m.y * 90}h${m.l * 1.6}`} stroke={i % 2 ? INK : OCH} strokeWidth={m.w * 1.4} strokeLinecap="round" />))}</g>
      </svg>
    </AbsoluteFill>
  );
};
