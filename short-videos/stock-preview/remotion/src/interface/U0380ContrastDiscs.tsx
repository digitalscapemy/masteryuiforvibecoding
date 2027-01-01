import {H, pulse, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const art = (t: number) => {
const N = 9, SW = 1920 / N, tn = (x: number) => cl(Math.floor(x / SW) / (N - 1)), YS = [620, 790, 960], rs = [64, 48, 64], tone = (k: number) => mix('#141210', '#faf6ee', k);
return <>{Array.from({length: N}, (_, i) => <B key={i} x={i * SW - 1} y={0} w={SW + 2} h={H} f={tone(i / (N - 1))} />)}{Array.from({length: N}, (_, i) => { const k = pulse(t * 2, i / N, 0.07), h = 340 + 46 * k; return <g key={i}><B x={i * SW} y={0} w={SW + 1} h={h} f={tone(1 - i / (N - 1))} /><circle cx={(i + 0.5) * SW} cy={h - 80} r={30 + 9 * k} fill={tone(i / (N - 1))} /></g>; })}
{YS.map((y, j) => { const x = 960 + 850 * Math.sin(TAU * (t * (j === 1 ? 2 : 1) + j * 0.31)), r = rs[j]; return <g key={j}><path d={`M70 ${y}H1850`} stroke="#8a857c" strokeWidth={3} opacity={0.65} />{Array.from({length: N}, (_, i) => <g key={i}><clipPath id={`q${j}-${i}`}><rect x={i * SW} y={y - 120} width={SW + 1} height={240} /></clipPath><g clipPath={`url(#q${j}-${i})`}><circle cx={x} cy={y} r={r} fill={j === 1 ? '#e2402f' : tone(i / (N - 1) > 0.5 ? 0 : 1)} /><circle cx={x} cy={y} r={r * 0.42} fill={j === 1 ? tone(i / (N - 1) > 0.5 ? 1 : 0) : '#e2402f'} /></g></g>)}<circle cx={x} cy={y} r={r + 13} fill="none" stroke="#e2402f" strokeWidth={4} /></g>; })}</>;
};

export const U0380ContrastDiscs = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
