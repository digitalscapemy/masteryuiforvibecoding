import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(64), rows = Array.from({length: 6}, (_, k) => Array.from({length: 62 - k * 5}, (_, i, a = 62 - k * 5) => ({x: ((i + 0.5 + (r() - 0.5) * 0.7) / a) * 2060 - 70, h: (150 + k * 62) * (0.85 + r() * 0.3), q: r()})));
const COL = [['#a9cfa0', '#d6e6b4'], ['#8bbf8c', '#e3dfa0'], ['#6aab79', '#f0d88c'], ['#4b9367', '#f2cb73'], ['#317a56', '#efb95a'], ['#1d5f46', '#e7a544']];
export const K364ReedsBow: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k364s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf3dc" /><stop offset="1" stopColor="#d9ebcf" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k364s)" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-100} ${120 + i * 38}` + Array.from({length: 9}, (_, k) => `q120 ${(k % 2 ? 1 : -1) * (22 + 14 * wave(t, 1, k * 0.1 + i * 0.06))} 240 0`).join('')} stroke="#c9dcb8" strokeWidth={5 - i * 0.35} fill="none" opacity={0.75 - i * 0.05} />)}
      {rows.map((row, k) => { const y0 = 640 + k * 92; return (
        <g key={k}><path d={`M-20 ${y0 + 20}Q480 ${y0 - 34} 960 ${y0 + 8}T1940 ${y0}V1100H-20Z`} fill={COL[k][0]} opacity={0.55} />
          {row.map((b, i) => { const w = wave(t, 2, -b.x / 1700 + k * 0.05), bow = Math.pow(0.5 + 0.5 * w, 1.7), an = 0.1 + bow * 1.32 + (b.q - 0.5) * 0.12, y = y0 + 30 - 24 * Math.sin((b.x / 960) * Math.PI), h = b.h, s1 = an * 0.3, x1 = b.x + Math.sin(s1) * h * 0.55, y1 = y - Math.cos(s1) * h * 0.55, x2 = x1 + Math.sin(an) * h * 0.5, y2 = y1 - Math.cos(an) * h * 0.5, dg = (an * 180) / Math.PI + bow * 22, ss = 0.55 + k * 0.17; return (
            <g key={i}><path d={`M${b.x} ${y}Q${b.x + Math.sin(s1 * 0.4) * h * 0.34} ${y - h * 0.34} ${x1.toFixed(1)} ${y1.toFixed(1)}T${x2.toFixed(1)} ${y2.toFixed(1)}`} stroke={COL[k][0]} strokeWidth={3 + k * 1.1} fill="none" strokeLinecap="round" />{i % 2 === 0 && <path d={`M${b.x} ${y}Q${b.x - 14 + bow * 50} ${y - h * 0.3} ${b.x + 24 + bow * 90} ${y - h * 0.42 + bow * 50}Q${b.x + 10 + bow * 40} ${y - h * 0.2} ${b.x + 6} ${y}Z`} fill={COL[k][0]} />}
              <g transform={`translate(${x2.toFixed(1)} ${y2.toFixed(1)}) rotate(${dg.toFixed(1)}) scale(${ss.toFixed(2)})`}><path d="M0 14C-15 0 -13 -44 0 -78C13 -44 15 0 0 14Z" fill={COL[k][1]} /><path d="M0 8L-17 -16M0 -10L-16 -34M0 -28L-12 -50M0 8L17 -16M0 -10L16 -34M0 -28L12 -50" stroke={COL[k][0]} strokeWidth={3} strokeOpacity={0.65} /></g></g>); })}</g>); })}
      {Array.from({length: 22}, (_, i) => { const p = (t * 2 + i / 22) % 1; return <g key={i} transform={`translate(${p * 2100 - 90} ${470 + ((i * 97) % 420) - Math.sin(p * Math.PI) * 90}) rotate(${p * 360 + i * 30}) scale(${Math.min(1, Math.sin(p * Math.PI) * 4)})`}><path d="M0 0V-22M0 -22l-8 -8M0 -22l8 -8M0 -22v-11" stroke="#b98a3a" strokeWidth={2.6} strokeLinecap="round" /></g>; })}<circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
