import {H, pulse, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const arc = (x: number, y: number, r: number, a: number, b: number) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)); return 'M' + Array.from({length: n + 1}, (_, i) => pol(x, y, r, lerp(a, b, i / n)).map((v) => v.toFixed(1)).join(' ')).join('L'); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -0.25) => 'M' + Array.from({length: n * 2}, (_, i) => pol(x, y, i % 2 ? r : R, rot + i / n / 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;

const art = (t: number) => {
const k = seg(mod(t), 0.1, 0.24) * (1 - seg(mod(t), 0.86, 0.94)), b = 1 + 0.09 * pulse(t, 0.25, 0.03) - 0.06 * pulse(t, 0.1, 0.03), L = 620;
return <><defs><LG id="bg" c={['#ffffff', '#dff5e8']} x2={1} /><radialGradient id="g" cx={0.36} cy={0.26} r={0.9}><stop offset={0} stopColor="#a9f5c4" /><stop offset={0.4} stopColor="#35cf78" /><stop offset={0.8} stopColor="#12994f" /><stop offset={1} stopColor="#0a7038" /></radialGradient><LG id="gs" c={['rgba(255,255,255,.75)', 'rgba(255,255,255,0)']} /><LG id="ck" c={['#ffffff', '#e1f7ea']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />{[0, 1, 2].map((i) => <circle key={i} cx={1290} cy={520} r={330 + i * 120} fill="#35cf78" opacity={0.05} />)}
{[0, 1, 2].map((i) => { const q = cl((mod(t) - 0.22 - i * 0.05) / 0.3); return q > 0 && q < 1 && <circle key={i} cx={1290} cy={520} r={250 + 330 * es(q)} fill="none" stroke="#35cf78" strokeWidth={26 * (1 - q)} opacity={0.6 * (1 - q)} />; })}
<Sh x={1290} y={860} rx={280} ry={40} o={0.32} c="#0a5a30" /><g transform={`translate(1290 520) scale(${b})`}><circle r={262} fill="#fff" /><circle r={262} fill="none" stroke="#c5ecd4" strokeWidth={4} /><circle r={232} fill="url(#g)" /><path d="M-196 -60A206 206 0 0 1 196 -60Q0 -20 -196 -60Z" fill="url(#gs)" /><path d={arc(0, 0, 212, 0.08, 0.42)} fill="none" stroke="#7af0a6" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><path d="M-106 10L-30 88L116 -78" fill="none" stroke="#0a7038" strokeOpacity={0.45} strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L - L * k} transform="translate(4 14)" opacity={k > 0.01 ? 1 : 0} /><path d="M-106 10L-30 88L116 -78" fill="none" stroke="url(#ck)" strokeWidth={50} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L - L * k} opacity={k > 0.01 ? 1 : 0} /></g>
{Array.from({length: 16}, (_, i) => { const q = cl((mod(t) - 0.22 - (i % 4) * 0.02) / 0.36), p = pol(1290, 520, 270 + 250 * (1 - (1 - q) ** 3) + (i % 3) * 40, i / 16 + 0.02), s = Math.sin(Math.PI * q); return q > 0 && q < 1 && (i % 2 ? <circle key={i} cx={p[0]} cy={p[1]} r={15 * s} fill={['#ffcf4a', '#35cf78', '#4ab8ff'][i % 3]} /> : <path key={i} d={star(p[0], p[1], 32 * s, 12 * s, 4, q * 0.3)} fill={['#ffcf4a', '#35cf78', '#ff8fa3'][i % 3]} />); })}</>;
};

export const U0266SuccessTick = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.36) % 1)}</svg>;
