import { useState } from "react";
import MapaMuscular, { MUSCULOS, type Musculo, type Series } from "./MapaMuscular";

const MAX = 12;
const DIAS: { t: string; s: Series }[] = [
  { t: "Empuje", s: { pecho: 10, hombros: 8, triceps: 7 } },
  { t: "Jalón", s: { dorsales: 10, "espalda-media": 8, biceps: 7, trapecio: 4, antebrazos: 3 } },
  { t: "Pierna", s: { cuadriceps: 11, femorales: 8, gluteos: 8, pantorrillas: 6, aductores: 3 } },
];
const COLORES = ["#a78bfa", "#c6f24e", "#38bdf8", "#fb7185", "#f4f4f5"];

export default function Demo() {
  const [series, setSeries] = useState<Series>(DIAS[0].s);
  const [color, setColor] = useState(COLORES[0]);
  const sumar = (m: Musculo, n: number) => setSeries((s) => ({ ...s, [m]: Math.max(0, (s[m] ?? 0) + n) }));
  const lista = (Object.keys(MUSCULOS) as Musculo[]).filter((m) => series[m]).sort((a, b) => series[b]! - series[a]!);

  return (
    <main>
      <MapaMuscular className="mapa" series={series} max={MAX} color={color} alTocar={(m) => sumar(m, 1)} />
      <section>
        <h1>¿Qué entrenaste?</h1>
        <p className="sub">Toca un músculo y le sumas una serie. Con {MAX} se pinta completo.</p>
        <div className="dias">
          {DIAS.map((d) => <button key={d.t} type="button" aria-pressed={series === d.s} onClick={() => setSeries(d.s)}>{d.t}</button>)}
          <button type="button" onClick={() => setSeries({})}>Borrar</button>
        </div>
        <ul>
          {lista.map((m) => (
            <li key={m}>
              <span>{MUSCULOS[m]}</span>
              <span className="barra"><i style={{ width: `${Math.min(100, (series[m]! / MAX) * 100)}%`, background: color }} /></span>
              <b>{series[m]}</b>
              <button type="button" aria-label={`Quitar una serie de ${MUSCULOS[m]}`} onClick={() => sumar(m, -1)}>−</button>
            </li>
          ))}
          {!lista.length && <li className="nada">Todavía nada. Toca el cuerpo para empezar.</li>}
        </ul>
        <div className="colores">
          {COLORES.map((c) => <button key={c} type="button" aria-label={`Color ${c}`} aria-pressed={c === color} onClick={() => setColor(c)} style={{ background: c }} />)}
        </div>
        <p className="pie"><a href="https://github.com/ZeroFuann-FS/mapa-muscular">Código</a> <a href="https://zerofuann.vercel.app">Hecho por ZeroFuann</a></p>
      </section>
    </main>
  );
}
