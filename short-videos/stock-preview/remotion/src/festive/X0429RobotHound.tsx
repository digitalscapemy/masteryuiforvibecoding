import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0429RobotHound: React.FC = () => {
  const t = useT(), L = '#e6f4ff', bob = Math.abs(wave(t, 5)) * 10, pan = mod(t * 5) * 240;
  const leg = (x: number, y: number, ph: number, o: number, k: string) => { const p = TAU * (5 * t + ph), fx = x + Math.cos(p) * 84, fy = 352 - Math.max(0, -Math.sin(p)) * 62 + bob, dx = fx - x, dy = fy - y, d = Math.hypot(dx, dy), l = 176, h = Math.sqrt(Math.max(0, l * l - d * d / 4)), ex = x + dx / 2 - (dy / d) * h * (k[0] === 'h' ? 1 : 1), ey = y + dy / 2 + (dx / d) * h; const seg = (a: number[], b: number[], w: number) => { const n = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = -(b[1] - a[1]) / n * w, uy = (b[0] - a[0]) / n * w; return <path d={poly([[a[0] + ux, a[1] + uy], [b[0] + ux * 0.7, b[1] + uy * 0.7], [b[0] - ux * 0.7, b[1] - uy * 0.7], [a[0] - ux, a[1] - uy]])} fill="#1552a0" />; }; return <g key={k} opacity={o} stroke={L} strokeWidth={4.5}>{seg([x, y], [ex, ey], 26)}{seg([ex, ey], [fx, fy], 17)}{[[x, y, 32], [ex, ey, 23]].map(([a, b, r], i) => <g key={i}><circle cx={f1(a)} cy={f1(b)} r={r} fill="#0f4288" /><circle cx={f1(a)} cy={f1(b)} r={r * 0.42} fill="none" /><path d={`M${f1(a - r - 12)} ${f1(b)}h${2 * r + 24}M${f1(a)} ${f1(b - r - 12)}v${2 * r + 24}`} strokeWidth={1.6} strokeDasharray="10 5" /></g>)}<path d={`M${f1(fx - 26)} ${f1(fy + 14)}a26 20 0 0 1 52 0Z`} fill="#0f4288" /></g>; };
  return (
    <Svg bg="#0f4c96">
      <defs><Rg id="bg" a={[0.45, 0.45, 0.8]} s={[[0, '#1b66bd'], [1, '#0a3270']]} /></defs><Full f="url(#bg)" />
      {ar(49, (i) => <path key={i} d={`M${i * 40} 0V1080`} stroke="#9fd0ff" strokeWidth={i % 5 ? 1 : 2.4} opacity={0.22} />)}{ar(28, (i) => <path key={i} d={`M0 ${i * 40}H1920`} stroke="#9fd0ff" strokeWidth={i % 5 ? 1 : 2.4} opacity={0.22} />)}
      <path d="M40 40H1880V1040H40Z" stroke={L} strokeWidth={4} fill="none" opacity={0.7} /><path d="M1480 900H1880M1480 900V1040M1480 970H1880M1680 900V1040" stroke={L} strokeWidth={3} opacity={0.6} />{ar(4, (i) => <path key={i} d={`M${1504 + (i % 2) * 200} ${936 + Math.floor(i / 2) * 70}h${110 + i * 12}`} stroke={L} strokeWidth={7} opacity={0.35} />)}
      <path d="M40 908H1440" stroke={L} strokeWidth={5} />{ar(8, (i) => <path key={i} d={`M${f1(mod(i * 240 - pan, 1440) + 40 > 1400 ? 1400 : mod(i * 240 - pan, 1440) + 40)} 908l-34 40`} stroke={L} strokeWidth={4} opacity={0.7} />)}{ar(8, (i) => { const x = mod(i * 240 + 120 - pan, 1440) + 40; return x < 1400 ? <path key={i} d={`M${f1(x)} 908l-34 40`} stroke={L} strokeWidth={4} opacity={0.7} /> : null; })}
      <g transform={`translate(660 ${f1(540 - bob)})`}>
        {leg(-180, 30, 0.5, 0.55, 'hb')}{leg(210, 30, 0, 0.55, 'fb')}
        <g stroke={L} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round"><g transform={`rotate(${f1(wave(t, 10) * 24)} -262 -66)`}><path d="M-262 -66C-310 -90 -330 -130 -330 -180" fill="none" strokeWidth={16} /><path d="M-262 -66C-310 -90 -330 -130 -330 -180" fill="none" stroke="#0f4288" strokeWidth={8} strokeDasharray="5 9" /><circle cx={-330} cy={-186} r={13} fill="#0f4288" /></g>
          <path d="M-250 -96H230L280 -40L262 52H-224L-270 0Z" fill="#1552a0" /><path d="M-210 -60H190L226 -26L214 20H-196L-226 -10Z" fill="none" strokeWidth={2.4} />{ar(7, (i) => <path key={i} d={`M${-160 + i * 52} -44v46`} strokeWidth={7} opacity={wave(t, 2, -i / 7) > -0.2 ? 1 : 0.3} />)}{[[-236, -80], [224, -80], [-236, 36], [236, 36]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="none" strokeWidth={3} />)}
          <g transform={`translate(-20 ${f1(wave(t, 10, 0.2) * 4)})`}><path d="M-128 -98V-252H128V-98Z" fill="#1552a0" /><path d="M-146 -252V-296H146V-252Z" fill="#1b66bd" /><path d="M-20 -98V-296M20 -98V-296M-128 -188H128M-128 -160H128" /><path d="M0 -296C-100 -310 -110 -392 -58 -388C-20 -384 -6 -330 0 -296C6 -330 20 -384 58 -388C110 -392 100 -310 0 -296Z" fill="#1552a0" />{ar(8, (i) => <path key={i} d={`M${-120 + i * 13} -106l${i < 7 ? 40 : 20} -40`} strokeWidth={1.8} opacity={0.5} />)}</g>
          <g transform={`translate(-22 52) rotate(${f1(wave(t, 5, 0.1) * 4)} 262 -60)`}><path d="M236 -80L300 -190L348 -170L288 -44Z" fill="#0f4288" /><path d="M270 -290H410L486 -246V-196L400 -166H290L258 -210Z" fill="#1552a0" /><path d="M286 -290L300 -366L342 -290ZM342 -290L366 -354L394 -290" fill="#1b66bd" /><circle cx={368} cy={-238} r={27} fill="#0f4288" /><circle cx={368} cy={-238} r={f1(11 + 3 * wave(t, 4))} fill={L} /><path d="M440 -222h40M420 -192q24 8 46 -4" /></g></g>
        {leg(-180, 30, 0, 1, 'hf')}{leg(210, 30, 0.5, 1, 'ff')}
      </g>
      <g stroke={L} fill="none" strokeWidth={3}><path d="M400 1000H910M400 986v28M910 986v28" opacity={0.8} /><path d="M400 1000l20 -7v14ZM910 1000l-20 -7v14Z" fill={L} /><path d="M200 240V904M186 240h28" opacity={0.8} strokeDasharray="14 8" />
        <g transform="translate(1640 300)"><circle r={130} strokeWidth={4} fill="#0f4288" /><g transform={`rotate(${f1(t * 360)})`}>{ar(12, (i) => <path key={i} d="M-11 -84L-7 -106H7L11 -84" transform={`rotate(${i * 30})`} strokeWidth={4} />)}<circle r={82} strokeWidth={4} />{ar(4, (i) => <circle key={i} cx={48} r={17} transform={`rotate(${i * 90})`} />)}<circle r={20} strokeWidth={4} /></g><path d="M-170 0H170M0 -170V170" strokeWidth={1.8} strokeDasharray="22 6 4 6" /></g>
        <path d={`M868 560L1180 470L1500 330`} strokeWidth={2.4} strokeDasharray="10 8" strokeDashoffset={f1(-t * 180)} /><circle cx={870} cy={560} r={9} fill={L} /></g>
    </Svg>
  );
};
