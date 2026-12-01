# Focus & Brew

Extensión de Chrome (Manifest V3): temporizador de enfoque con descansos. Hecha con TypeScript y CSS, sin frameworks.

Diseño: [Figma](https://www.figma.com/design/sQAatNOQ3mhfV5c3tcCD4z/Sin-t%C3%ADtulo?node-id=0-1)

## Instalar

```bash
npm install
npm run build
```

En `chrome://extensions` (o `brave://extensions`), activa el **modo de desarrollador**, pulsa **Cargar descomprimida** y elige la carpeta `dist/`.

## Desarrollo

- `npm run package`: compila y crea el `.zip` para la Chrome Web Store. Los textos e imágenes de la ficha están en `store/`. Antes de subir una versión nueva, sube el número `version` en `public/manifest.json`.
- `npm run build`: comprueba tipos y genera `dist/`. Después, recarga la extensión en el navegador.
- `npm test`: pruebas de la lógica del temporizador y las estadísticas (Node 24 o superior).

## Estructura

| Carpeta | Responsabilidad |
| --- | --- |
| `src/domain/` | Lógica pura (temporizador, ciclo, estadísticas, mapa de actividad, formatos). No usa APIs del navegador. |
| `src/platform/` | Acceso compartido a Chrome: almacenamiento, mensajes y archivos |
| `src/ui/` | Piezas visuales compartidas: elementos, iconos, anillo, temas y textos |
| `src/background/` | Service worker: órdenes, ciclo de fases, alarma, icono y notificaciones |
| `src/app/` | Lo que comparten las dos ventanas: estado, navegación y redibujado |
| `src/popup/` | Ventana pequeña: solo el temporizador |
| `src/panel/` | Barra lateral (Timers, Estadísticas, Ajustes): plegable dentro de la página; en pestañas especiales, la de Chrome |
| `src/content/` | Lo que se dibuja sobre las páginas: mini reproductor y barra plegable |
| `src/styles/` | Estilos de las dos ventanas |
| `src/offscreen/` | Documento oculto que genera el sonido de aviso |
| `public/` | `manifest.json`, `popup.html`, `sidepanel.html`, iconos |

## Reglas de código

- Cada función tiene una sola responsabilidad.
- `domain/` no importa nada de las demás carpetas ni usa `chrome` o `document`.
- Los archivos `index.ts` y `main.ts` solo arrancan y conectan piezas.
- Solo TypeScript y CSS, sin frameworks. Los textos de la app van en español.
