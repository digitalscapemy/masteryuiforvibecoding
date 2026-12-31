import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rabung pasir berkelok dari depan ke ufuk; u 0 dekat, 1 jauh. */
const R = (u: number): [number, number, number] => { const k = Math.pow(1 - u, 1.7), y = 430 + 690 * k, x = 1130 + Math.sin(u * 5.4 + 0.5) * (60 + 420 * k) * (1 - u * 0.4) - 160 * k; return [x, y, 0.07 + 0.93 * k]; };
const N = 30, S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); }, r = mulberry32(54), gr = Array.from({length: 60}, () => [r(), r(), r()]), st = Array.from({length: 70}, () => [r() * W, r() * 380, r()]);
const ridge = Array.from({length: 61}, (_, i) => R(i / 60)), P = (a: [number, number, number][]) => a.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
export const K354DuneFootprints: React.FC = () => {
  const t = useT(), u = (t + 0.4) % 1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k354s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2a5e" /><stop offset="0.6" stopColor="#6a5a9a" /><stop offset="1" stopColor="#f2a98a" /></linearGradient><linearGradient id="k354l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3bd8c" /><stop offset="1" stopColor="#e29a5c" /></linearGradient><linearGradient id="k354d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a9617a" /><stop offset="1" stopColor="#6a3a62" /></linearGradient><radialGradient id="k354g"><stop offset="0" stopColor="#fff8dc" /><stop offset="0.12" stopColor="#fff0c0" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={470} fill="url(#k354s)" />{st.map(([x, y, p], i) => <circle key={i} cx={x} cy={y} r={1 + p * 1.8} fill="#fff" opacity={0.35 + 0.35 * wave(t, 2, p)} />)}
      <g transform={`translate(${ridge[60][0]} 210)`}><circle r={250} fill="url(#k354g)" opacity={0.75 + 0.15 * wave(t, 2)} /><path transform={`scale(${1 + 0.08 * wave(t, 2)}) rotate(${wave(t, 1) * 3})`} d="M0 -92L10 -13L62 -30L18 2L92 12L18 20L38 62L8 30L0 104L-8 30L-38 62L-18 20L-92 12L-18 2L-62 -30L-10 -13Z" fill="#fffbe8" /></g>
      <path d="M0 440Q300 360 620 420T1200 430T1920 390V560H0Z" fill="#c9808a" /><path d="M0 470Q420 410 900 450T1920 440V620H0Z" fill="#dc9a86" />
      <path d="M0 520Q500 420 1130 432Q1500 440 1920 500V1080H0Z" fill="url(#k354l)" />
      <path d={`M${P(ridge)}L1130 430Q1500 436 1920 500V1080H${ridge[0][0]}Z`} fill="url(#k354d)" /><path d={`M${P(ridge)}`} stroke="#ffe2b8" strokeWidth={5} fill="none" strokeLinecap="round" />
      {Array.from({length: 16}, (_, i) => { const y = 560 + i * i * 2.3 + i * 5, k = (y - 430) / 650; return <path key={i} d={`M-20 ${y}Q${220 * k + 120} ${y - 40 * k + wave(t, 1, i * 0.08) * 8} ${460 * k + 280} ${y + 6}T${900 * k + 100} ${y - 10}`} stroke="#c97a48" strokeOpacity={0.3} strokeWidth={2 + k * 5} fill="none" />; })}
      {Array.from({length: 9}, (_, i) => { const y = 640 + i * 52; return <path key={i} d={`M${1360 + i * 24} ${y}Q${1600} ${y - 26 + wave(t, 1, i * 0.1) * 6} 1940 ${y + 10}`} stroke="#4a2550" strokeOpacity={0.3} strokeWidth={4} fill="none" />; })}
      {/* jejak muncul satu demi satu, kemudian pudar */}
      {Array.from({length: N}, (_, i) => { const q = 0.02 + (i / N) * 0.93, [x, y, k] = R(q), [x2, y2] = R(q + 0.012), a = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 90, on = S((u - i * 0.018) / 0.02) * (1 - S((u - 0.68 - i * 0.007) / 0.09)), s = i % 2 ? 1 : -1, w = 1.5 * k; return on > 0 ? <g key={i} transform={`translate(${x + s * 30 * k} ${y + 10 * k}) scale(${w} ${w * 0.62}) rotate(${a * 0.5 + s * 5})`} opacity={on}><path d="M-10 -32C-14 -10 -10 -6 -9 4C-11 22 -8 32 0 32C9 32 11 22 9 4C11 -6 15 -12 10 -32C6 -42 -6 -42 -10 -32Z" fill="#8a4a3a" opacity={0.75} /><path d="M-9 -30C-13 -10 -9 -6 -8 4" stroke="#5a2a30" strokeWidth={3} fill="none" /><path d="M10 -30C14 -12 10 -6 9 4C10 22 8 30 1 32" stroke="#ffe0b4" strokeWidth={2.6} fill="none" opacity={0.8} /></g> : null; })}
      {gr.map(([a, b, c], i) => { const p = (t * 2 + a) % 1, y = 520 + b * 540, k = (y - 430) / 650; return <path key={i} d={`M${p * 2100 - 90} ${y + wave(t, 2, c) * 9}h${30 + 60 * k}`} stroke="#fff0d2" strokeOpacity={Math.sin(p * Math.PI) * 0.5} strokeWidth={1.5 + k * 2} strokeLinecap="round" />; })}<circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
