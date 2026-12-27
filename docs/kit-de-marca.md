# Kit de marca de iaS

Copia del documento «Kit de marca y guía de estilos visuales». Quien cambie el diseño de la web, persona o IA, lo lee antes de elegir un color o una letra.

## Tipografía

| Categoría | Fuente | Uso principal |
| --- | --- | --- |
| Títulos | Overpass, sans-serif | Títulos (H1-H6), encabezados y elementos de interfaz destacados |
| Cuerpo | Alegreya, serif | Párrafos continuos, bajadas, textos descriptivos y notas de menor tamaño |

Tamaños (móvil → ordenador), definidos una sola vez en `src/styles/global.css`. No se ponen a mano en los componentes:

| Texto | Tamaño | Clase |
| --- | --- | --- |
| Título de página | 32 → 48 px | `text-pagina` |
| Título de sección | 28 → 36 px | `text-seccion` |
| Subtítulo | 19 → 22 px | `text-subtitulo` |
| Título de tarjeta | 19 → 20 px | `text-tarjeta` |
| Párrafo | 18 px | `text-parrafo` |
| Notas y etiquetas | 14 px | `text-sm` |

Excepciones: el titular de la portada, las cifras grandes, la franja de ponentes de la portada y los títulos de los documentos largos (24 → 30 px).

## Paleta de colores

| Categoría | Color | Código | Aplicación y rol |
| --- | --- | --- | --- |
| Principal | Orange | #ff4500 | Color identitario primario, botones de acción, acentos H4 y hovers |
| Secundario Dark | Dark Charcoal | #333333 | Solo en la versión oscura: fondo. **Prohibido en la versión clara** |
| Secundario Light | Off-White | #f2f2f2 | Solo en la versión oscura: texto. **Prohibido en la versión clara** |
| Secundario Gray | Light Gray | #e3e5e5 | Bordes de tarjetas, divisores y superficies neutras |
| Terciario Green | Lime Green | #aeef0f | Color auxiliar |
| Terciario Blue | Electric Blue | #0b0bf4 | Cuando hacemos cosas con BlueDot |
| Cuartario Yellow | Warm Yellow | #ffc00b | Color auxiliar |
| Cuartario Pink | Vibrant Pink | #ff5fc2 | Color auxiliar |
| Cuartario Purple | Deep Purple | #662d91 | Color auxiliar |
| Label Gray | Muted Gray | #9ca3af | Color auxiliar |

## Prohibido

**Los grises #333333 y #f2f2f2 no se usan en la versión clara**: ni en fondos, ni en textos, ni en bordes, iconos, logos o imágenes. En la versión clara, el texto es negro y el color lo ponen degradados suaves, de blanco a un tono rebajado de la paleta, solo en tarjetas y paneles (ver `global.css`). El fondo de la página es liso (#f7f8fa), nunca un degradado. Las páginas largas van en bloques cortos con «Leer más», no en texto seguido. Nada de tarjetas blancas con borde gris. Los logos de otras organizaciones van siempre en su color. Nada de bloques grandes de color plano ni de fondos amarillos. Tampoco se sustituyen por bloques negros.

En el código, estos colores están en `src/styles/global.css`.
