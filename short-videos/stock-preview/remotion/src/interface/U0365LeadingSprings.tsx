import {H, TAU, useT, W} from '../lib';
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const art = (t: number) => {
const e = 0.5 + 0.5 * Math.sin(TAU * t * 2), gp = [0, 1, 2, 3, 4].map((i) => 64 + 62 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 - i * 0.09)))), BW = [620, 540, 600, 470, 580, 360], ys = gp.reduce((a, g) => [...a, a[a.length - 1] + g + 54], [0]), T = ys[5], y0 = 540 - T / 2 - 20, Spg = ({x, y, h, w = 54}: any) => { const n = 5, P = Array.from({length: n * 2 + 1}, (_, i) => [x + (i === 0 || i === n * 2 ? 0 : i % 2 ? w / 2 : -w / 2), y + h * i / (n * 2)]), bk = P.filter((_, i) => i % 1 === 0); return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={'M' + bk.map((p) => p.join(' ')).join('L')} stroke="#1f5f58" strokeWidth={13} /><path d={'M' + bk.map((p) => p.join(' ')).join('L')} stroke="#dff3ee" strokeWidth={7} /></g>; };
return <><B x={0} y={0} w={W} h={H} f="#8fdcc6" /><B x={0} y={0} w={1120} h={H} f="#a6e6d3" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M0 ${i * 80 + 20}H1120`} stroke="#8fdcc6" strokeWidth={4} />)}
<B x={250} y={60} w={26} h={960} r={13} f="#1f5f58" /><B x={820} y={60} w={26} h={960} r={13} f="#1f5f58" opacity={0} /><B x={200} y={1006} w={740} h={30} r={15} f="#1f5f58" /><B x={200} y={44} w={740} h={30} r={15} f="#1f5f58" />
{gp.map((g, i) => <g key={i}><Spg x={380} y={y0 + ys[i] + 48} h={g + 12} /><Spg x={Math.min(BW[i], BW[i + 1]) + 180} y={y0 + ys[i] + 48} h={g + 12} /></g>)}{ys.map((y, i) => <g key={i}><B x={238} y={y0 + y + 9} w={BW[i] + 60} h={54} r={27} f="#14403c" opacity={0.25} /><B x={230} y={y0 + y} w={BW[i] + 60} h={54} r={27} f={i === 0 ? '#ff7a5c' : '#22302f'} /><B x={262} y={y0 + y + 12} w={BW[i] - 40} h={9} r={4} f="#fff" opacity={0.28} /><circle cx={263} cy={y0 + y + 27} r={15} fill="#dff3ee" /></g>)}
<g stroke="#1f5f58" strokeWidth={8} strokeLinecap="round" fill="none"><path d={`M1010 ${y0 + 27}V${y0 + ys[5] + 27}M984 ${y0 + 27}H1036M984 ${y0 + ys[5] + 27}H1036`} />{ys.slice(1, 5).map((y, i) => <path key={i} d={`M996 ${y0 + y + 27}H1024`} />)}</g><circle cx={1010} cy={lerp(y0 + 120, y0 + ys[5] - 70, e)} r={25} fill="#ff7a5c" stroke="#1f5f58" strokeWidth={8} /></>;
};

export const U0365LeadingSprings = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
