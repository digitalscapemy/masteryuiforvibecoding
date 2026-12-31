import {H, TAU, useT, W, wave} from '../lib';

/** Ombak kertas berlapis; setiap lapis bergerak tepat satu/dua panjang gelombang. */
const L = [{y: 590, a: 34, w: 480, k: 1, c: '#7fa9c9', e: '#a9cbe0'}, {y: 670, a: 52, w: 640, k: 1, c: '#4f82ad', e: '#82b0d2'}, {y: 760, a: 70, w: 960, k: 1, c: '#2f5f90', e: '#5f94c2'}, {y: 868, a: 84, w: 960, k: -1, c: '#1f4672', e: '#4a7cab'}, {y: 984, a: 80, w: 640, k: 2, c: '#122f54', e: '#34608f'}];
const f = (l: (typeof L)[0], x: number, t: number) => { const p = x / l.w - t * l.k; return l.y - l.a * (0.62 * Math.sin(TAU * p) + 0.38 * Math.sin(TAU * p * 2 + 0.7)) - 10 * wave(t, 1, l.y / 300); };
const path = (l: (typeof L)[0], t: number) => 'M-20 1100' + Array.from({length: 99}, (_, i) => `L${i * 20 - 20} ${f(l, i * 20 - 20, t).toFixed(1)}`).join('') + 'V1100Z';
export const K386PaperBoat: React.FC = () => {
  const t = useT(), bx = 760 + wave(t, 1, 0.1) * 60, m = L[2], y = f(m, bx, t), sl = (f(m, bx + 60, t) - f(m, bx - 60, t)) / 120, a = (Math.atan(sl) * 180) / Math.PI;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k386s" cx="0.84" cy="0.3" r="0.95"><stop offset="0" stopColor="#fff6d6" /><stop offset="0.25" stopColor="#ffd9a0" /><stop offset="0.6" stopColor="#8fa9c4" /><stop offset="1" stopColor="#46607f" /></radialGradient><pattern id="k386p" width={11} height={11} patternUnits="userSpaceOnUse"><path d="M1 3h4M7 8h3M4 6l2 1" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.6} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k386s)" />
      <g transform="translate(1610 330)">{Array.from({length: 14}, (_, i) => <path key={i} transform={`rotate(${i * 25.714 + t * 25.714})`} d="M130 -13L2300 -165V165L130 13Z" fill="#fff3cf" opacity={0.15} />)}<circle r={128} fill="#e0a860" opacity={0.3} cx={6} cy={9} /><circle r={124} fill="#fffdf0" /><circle r={94} fill="#ffe9b0" /></g>
      {/* awan ribut di kiri, berundur */}
      {[[140, 150, 1.2, '#2f4766', 0], [430, 90, 1, '#3d587a', 0.2], [40, 300, 0.9, '#4a678b', 0.4], [620, 220, 0.7, '#6482a4', 0.6]].map(([x, yy, s, c, p], i) => <g key={i} transform={`translate(${(x as number) + wave(t, 1, p as number) * 34} ${yy}) scale(${s})`}><path d="M-240 60a62 62 0 0 1 10 -122a100 100 0 0 1 186 -44a88 88 0 0 1 160 40a66 66 0 0 1 60 126Z" fill="#0f2038" opacity={0.25} transform="translate(9 14)" /><path d="M-240 60a62 62 0 0 1 10 -122a100 100 0 0 1 186 -44a88 88 0 0 1 160 40a66 66 0 0 1 60 126Z" fill={c as string} /></g>)}
      {Array.from({length: 26}, (_, i) => { const p = (t * 4 + i * 0.317) % 1, x = 60 + ((i * 83) % 560); return <path key={i} d={`M${x - p * 40} ${250 + p * 330}l-7 40`} stroke="#dcebf5" strokeWidth={6} strokeLinecap="round" opacity={Math.sin(p * Math.PI) * 0.7} />; })}
      {(() => { const p = ((t * 2 + 0.3) % 1) / 0.05; return p < 1 ? <path d="M330 210L290 320L336 312L300 420L392 290L344 296L380 210Z" fill="#fff6d6" opacity={Math.sin(p * Math.PI)} /> : null; })()}
      {L.map((l, i) => { const d = path(l, t); return (
        <g key={i}>{i === 3 && (
          <g transform={`translate(${bx} ${y - 6}) rotate(${a * 0.85 + wave(t, 2, 0.2) * 2})`}><path d="M-190 -30L-120 74H120L190 -30Z" fill="#0f2038" opacity={0.25} transform="translate(12 16)" /><path d="M-78 -26L0 -196L78 -26Z" fill="#fffdf6" /><path d="M0 -196L78 -26H0Z" fill="#d9dfe6" /><path d="M-196 -40L0 -14L-6 76H-122Z" fill="#fffdf6" /><path d="M196 -40L0 -14L-6 76H122Z" fill="#e3e8ee" /><path d="M-196 -40L0 -14L196 -40L0 22Z" fill="#c3ccd8" opacity={0.75} /><path d="M-196 -40L0 22L-122 76Z" fill="#fff" opacity={0.7} /><path d="M0 -196V-14M-122 76L0 22L122 76" stroke="#a9b6c6" strokeWidth={3} fill="none" /><g transform="translate(0 -196)"><path d="M0 4V-50" stroke="#8a5a3c" strokeWidth={6} /><path d={`M0 -50Q34 ${-58 + wave(t, 4) * 7} 66 ${-42 + wave(t, 4, -0.2) * 9}L0 -22Z`} fill="#e8693c" /></g></g>)}
          <path d={d} fill="#0a1c34" opacity={0.24} transform="translate(0 -14)" /><path d={d} fill={l.e} transform="translate(0 -8)" /><path d={d} fill={l.c} /><path d={d} fill="url(#k386p)" />
          {Array.from({length: 7}, (_, k) => { const x = (((k * (l.w * 0.5) + t * l.k * l.w) % 3360) + 3360) % 3360 - 200, yy = f(l, x, t) + 46 + (k % 2) * 26; return x < 1980 && k * l.w * 0.5 < 3360 ? <path key={k} d={`M${x} ${yy}q34 -26 68 0t68 0`} stroke={l.e} strokeOpacity={0.55} strokeWidth={6 + i} fill="none" strokeLinecap="round" /> : null; })}</g>); })}
    </svg>
  );
};
