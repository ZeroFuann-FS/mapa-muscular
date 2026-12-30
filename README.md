# Mapa muscular

El cuerpo de frente y de espalda, que se pinta según lo que entrenaste. Lo hice para [Brío](https://github.com/ZeroFuann-FS/brio), mi app de comida y gym, y aquí está suelto para que lo uses en la tuya.

**[Pruébalo en vivo](https://mapa-muscular-zerofuann.vercel.app)**

![Se tocan el pecho, los hombros, los cuádriceps y los glúteos, y cada uno se pinta más fuerte](img/mapa.gif)

**Hecho con** React y TypeScript. No usa imágenes ni librerías: el cuerpo es SVG.

## Úsalo

Copia [`src/MapaMuscular.tsx`](src/MapaMuscular.tsx) a tu proyecto. Es un solo archivo.

```tsx
<MapaMuscular series={{ pecho: 12, hombros: 8, triceps: 6 }} />
```

Entre más series, más fuerte el color. Con 12 se pinta completo, y eso lo cambias con `max`.

### Que se pueda tocar

```tsx
const [series, setSeries] = useState<Series>({});

<MapaMuscular
  series={series}
  alTocar={(m) => setSeries((s) => ({ ...s, [m]: (s[m] ?? 0) + 1 }))}
/>
```

También funciona con el teclado: Tab para pasar de músculo y Enter para elegirlo.

## Opciones

| Opción | Qué cambia | Normal |
|---|---|---|
| `series` | Series por músculo | obligatoria |
| `max` | Con cuántas se pinta completo | `12` |
| `color` | Color de lo trabajado | `#a78bfa` |
| `vacio`, `piel`, `linea` | Los demás colores | grises oscuros |
| `vista` | `frente`, `espalda` o `ambas` | `ambas` |
| `alTocar` | Qué pasa al tocar un músculo | nada |
| `nombres` | Los nombres en otro idioma | español |

## Los 15 músculos

`trapecio` `hombros` `pecho` `biceps` `triceps` `antebrazos` `abdomen` `dorsales` `espalda-media` `lumbar` `gluteos` `cuadriceps` `femorales` `aductores` `pantorrillas`

El dibujo es una guía sencilla para apps de gym, no una lámina de anatomía.

## Prueba la demo en tu compu

```bash
npm install
npm run dev
```

## Licencia

MIT: úsalo, cámbialo y publícalo. Dirigido por mí, programado con herramientas de IA.
