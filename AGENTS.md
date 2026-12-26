## Marca

Antes de cambiar un color, una letra o el diseño de una página, lee `docs/kit-de-marca.md`.

- **PROHIBIDO usar los grises `#333333` y `#f2f2f2` en la versión clara.** Solo van en la oscura (`.dark`). En la clara, texto negro y degradados suaves en tarjetas y paneles (ver `global.css`), fondo de página liso, texto largo en bloques cortos con «Leer más», logos en su color, sin bloques negros ni bloques grandes de color plano.
- El azul `#0b0bf4` es solo para lo que se hace con BlueDot.
- No se usan colores que no estén en el kit.
- Contraste mínimo: 4,5:1 en texto normal; 3:1 en texto grande y en gráficos.

## Despliegues

Vercel limita los despliegues diarios. Los cambios se juntan y se prueban en local (`astro build` y capturas en ordenador, móvil y versión oscura) y se suben una sola vez: **un commit y una PR**. Vercel solo despliega `main` (ver `git.deploymentEnabled` en `vercel.json`), así que las PR no tienen vista previa. No se fusiona sin permiso.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
