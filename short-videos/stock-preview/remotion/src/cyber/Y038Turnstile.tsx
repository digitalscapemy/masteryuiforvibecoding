import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
type P3 = [number, number, number];
const P = (x: number, y: number, z: number): [number, number] => [1100 + (x - y) * 0.866, 596 + (x + y) * 0.5 - z];
const pg = (...p: P3[]) => 'M' + p.map((q) => P(...q).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z = 0, w, d, h, c}) => <g strokeLinejoin="round"><path d={pg([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} /><path d={pg([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} /><path d={pg([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} /></g>;
const WH: [string, string, string] = ['#ffffff', '#d3e0f2', '#a9c0e0'], DB: [string, string, string] = ['#3e6fd6', '#2b54b0', '#1e3d88'];
/** Pagar akses isometrik: lengan tiga cabang berpusing setiap kali panel hijau, anak panah lantai mengalir. */
export const Y038Turnstile: React.FC = () => {
  const t = useT(), lanes = [-330, 0, 330];
  return (
    <AbsoluteFill style={{background: '#dbe8fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef5ff" /><stop offset="1" stopColor="#b9d0f2" /></linearGradient><radialGradient id="gr"><stop offset="0" stopColor="#9dff5a" stopOpacity="0.8" /><stop offset="1" stopColor="#9dff5a" stopOpacity="0" /></radialGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff6a5a" stopOpacity="0.6" /><stop offset="1" stopColor="#ff6a5a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={pg([-560, -560, 0], [560, -560, 0], [560, 560, 0], [-560, 560, 0])} fill="#f7fbff" /><path d={pg([-560, 560, 0], [560, 560, 0], [560, 560, -34], [-560, 560, -34])} fill="#8fb0de" /><path d={pg([560, -560, 0], [560, 560, 0], [560, 560, -34], [560, -560, -34])} fill="#6f94cb" />
        {Array.from({length: 7}, (_, i) => <g key={i} stroke="#d5e3f6" strokeWidth={3}><path d={pg([-560 + (i + 1) * 140, -560, 0], [-560 + (i + 1) * 140, 560, 0])} /><path d={pg([-560, -560 + (i + 1) * 140, 0], [560, -560 + (i + 1) * 140, 0])} /></g>)}
        {/* laluan: x tetap (lorong), bergerak sepanjang y */}
        {lanes.map((lx, i) => { const u = (t * 2 + i / 3) % 1, ok = ss(0.2, 0.26, u) - ss(0.78, 0.84, u); return <g key={i}>
          <path d={pg([lx - 62, -540, 0], [lx + 62, -540, 0], [lx + 62, 540, 0], [lx - 62, 540, 0])} fill={ok > 0.5 ? '#dcffc4' : '#e3edfb'} />
          {Array.from({length: 9}, (_, k) => { const yy = 540 - (((k + t * 4) % 9) / 9) * 1080, e = Math.min(1, (540 - Math.abs(yy)) / 90); return <path key={k} d={pg([lx - 34, yy + 24, 0], [lx, yy - 10, 0], [lx + 34, yy + 24, 0], [lx + 34, yy + 4, 0], [lx, yy - 30, 0], [lx - 34, yy + 4, 0])} fill={ok > 0.5 ? '#6fd62e' : '#9db9e2'} opacity={e} />; })}
        </g>; })}
        {/* kabinet dan lengan, belakang ke depan */}
        {[-495, -165, 165, 495].map((cx, i) => {
          const lane = i, u = lane < 3 ? (t * 2 + lane / 3) % 1 : 0, ok = lane < 3 ? ss(0.2, 0.26, u) - ss(0.78, 0.84, u) : 0, rot = lane < 3 ? ss(0.34, 0.68, u) * (TAU / 3) : 0;
          const hub: P3 = [cx + 44, 60, 150];
          return (
            <g key={i}>
              <path d={pg([cx - 44, -150, 0], [cx + 44, -150, 0], [cx + 44, 150, 0], [cx - 44, 150, 0])} transform="translate(26 18)" fill="#7f9fce" opacity={0.35} />
              <Box x={cx - 40} y={-150} w={80} d={300} h={196} c={WH} /><Box x={cx - 44} y={-154} z={196} w={88} d={308} h={16} c={DB} />
              <path d={pg([cx + 40, -120, 40], [cx + 40, 20, 40], [cx + 40, 20, 150], [cx + 40, -120, 150])} fill="#8fabd3" /><path d={pg([cx - 40, 150, 24], [cx + 40, 150, 24], [cx + 40, 150, 60], [cx - 40, 150, 60])} fill="#3e6fd6" />
              {lane < 3 && <><path d={pg([cx - 26, 70, 213], [cx + 26, 70, 213], [cx + 26, 134, 213], [cx - 26, 134, 213])} fill={ok > 0.5 ? '#8dfa3f' : '#ff6a5a'} /><circle cx={P(cx, 102, 213)[0]} cy={P(cx, 102, 213)[1]} r={90} fill={ok > 0.5 ? 'url(#gr)' : 'url(#rd)'} opacity={0.7 + 0.2 * wave(t, 6)} />
                <path d={pg([cx - 24, 151, 90], [cx + 24, 151, 90], [cx + 24, 151, 150], [cx - 24, 151, 150])} fill="#1e3d88" /><circle cx={P(cx, 151, 120)[0]} cy={P(cx, 151, 120)[1]} r={14} fill={ok > 0.5 ? '#8dfa3f' : '#ff6a5a'} />
                {/* lengan: berputar pada paksi condong; hujung = hub + arah */}
                {[0, 1, 2].map((k) => { const a = rot + (k * TAU) / 3, dx = 118 * (0.62 + 0.38 * Math.cos(a)), dy = 96 * Math.sin(a), dz = -100 * (0.5 - 0.5 * Math.cos(a)); return {k, a, e: [hub[0] + dx, hub[1] + dy, hub[2] + dz] as P3}; }).sort((p, q) => p.e[1] - q.e[1]).map(({k, e}) => { const [x0, y0] = P(...hub), [x1, y1] = P(...e); return <g key={k} strokeLinecap="round"><path d={`M${x0} ${y0}L${x1} ${y1}`} stroke="#1e3d88" strokeWidth={22} /><path d={`M${x0} ${y0}L${x1} ${y1}`} stroke="#e8f0fb" strokeWidth={15} /><path d={`M${x0} ${y0 - 4}L${x1} ${y1 - 4}`} stroke="#fff" strokeWidth={5} /><circle cx={x1} cy={y1} r={11} fill={ok > 0.5 ? '#8dfa3f' : '#3e6fd6'} /></g>; })}
                <circle cx={P(...hub)[0]} cy={P(...hub)[1]} r={24} fill="#1e3d88" /><circle cx={P(...hub)[0] - 3} cy={P(...hub)[1] - 3} r={17} fill="#6d97ea" /></>}
            </g>
          );
        })}
        {/* kad terapung */}
        {lanes.map((lx, i) => { const u = (t * 2 + i / 3) % 1, k = ss(0.02, 0.14, u) - ss(0.3, 0.44, u), [x, y] = P(lx - 165, 102, 300 - 46 * k + 60 * (1 - k)); return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-60 0L0 -35L60 0L0 35Z" fill="#8dfa3f" /><path d="M-60 0L0 35V44L-60 9Z" fill="#5cbf1c" /><path d="M60 0L0 35V44L60 9Z" fill="#469a10" /><path d="M-34 2L-10 -12L4 -4L-20 10Z" fill="#fff" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
