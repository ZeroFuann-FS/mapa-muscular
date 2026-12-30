# Mapa muscular

El cuerpo de frente y de espalda, que se pinta según lo que entrenaste. Lo hice para [Brío](https://github.com/ZeroFuann-FS/brio), mi app de comida y gym, porque una lista de series no me decía qué estaba dejando de lado y en un dibujo se ve luego luego.

![Se tocan el pecho, los hombros, los cuádriceps y los glúteos, y cada uno se pinta más fuerte](img/mapa.gif)

### [Pruébalo en vivo](https://mapa-muscular-zerofuann.vercel.app)

**Hecho con** React y TypeScript. No usa imágenes ni otras librerías.

[Cómo se lee](#cómo-se-lee) · [Ponlo en tu app](#ponlo-en-tu-app) · [Que se pueda tocar](#que-se-pueda-tocar) · [Los músculos](#los-músculos) · [Opciones](#opciones)

## Cómo se lee

Entre más series lleva un músculo, más fuerte se pinta. Así se ven tres días de entrenamiento:

![Tres mapas: empuje pinta el pecho, los hombros y los tríceps; jalón, la espalda y los bíceps; pierna, los cuádriceps, los femorales y los glúteos](img/dias.png)

Con 12 series llega al color completo, y ese número lo puedes cambiar.

## Ponlo en tu app

Necesitas un proyecto con React.

**1.** Copia el archivo [`src/MapaMuscular.tsx`](src/MapaMuscular.tsx) a tu proyecto. Es el único que necesitas y no hay que instalar nada.

**2.** Dile cuántas series lleva cada músculo:

```tsx
import MapaMuscular from "./MapaMuscular";

<MapaMuscular series={{ pecho: 12, hombros: 8, triceps: 6 }} />
```

Los que no pongas se quedan en gris.

## Que se pueda tocar

Con `alTocar` te avisa qué músculo eligieron, y tú decides qué hacer. Aquí le suma una serie:

```tsx
import MapaMuscular, { type Series } from "./MapaMuscular";

const [series, setSeries] = useState<Series>({});

return (
  <MapaMuscular
    series={series}
    alTocar={(m) => setSeries((s) => ({ ...s, [m]: (s[m] ?? 0) + 1 }))}
  />
);
```

También sirve con el teclado: Tab para pasar de un músculo a otro y Enter para elegirlo.

## Los músculos

Son 15, y estos son los nombres que usas en el código:

![El cuerpo de frente y de espalda con el nombre de cada músculo señalado](img/guia.png)

Van sin acentos: `biceps`, `triceps`, `gluteos` y `cuadriceps`. Los hombros, los antebrazos, el trapecio y las pantorrillas se pintan en las dos vistas.

Es una guía sencilla para apps de gym, no una lámina de anatomía.

## Opciones

| Opción | Qué cambia | Si no la pones |
|---|---|---|
| `series` | Cuántas series lleva cada músculo | es obligatoria |
| `max` | Con cuántas se pinta completo | `12` |
| `color` | El color de lo que ya entrenaste | `#a78bfa` |
| `vacio` | El color de lo que falta | `#3a3a40` |
| `piel` y `linea` | El cuerpo y los contornos | `#232327` y `#0a0a0b` |
| `vista` | `frente`, `espalda` o `ambas` | `ambas` |
| `alTocar` | Qué pasa cuando tocan un músculo | no se puede tocar |
| `nombres` | Los nombres en otro idioma: `{ pecho: "Chest" }` | en español |

Si quieres la misma escala de color en otra parte, como en unas barras, el archivo también trae la función `tono`.

## Prueba la demo en tu compu

```bash
git clone https://github.com/ZeroFuann-FS/mapa-muscular
cd mapa-muscular
npm install
npm run dev
```

## Licencia

MIT: úsalo, cámbialo y publícalo. Si lo pones en tu app, me encantaría verla: estoy en Instagram como [@zerofuann.dev](https://www.instagram.com/zerofuann.dev).

Dirigido por mí, programado con herramientas de IA.
