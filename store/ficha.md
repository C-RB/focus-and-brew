# Textos para la Chrome Web Store

## Ficha

**Nombre:** Focus & Brew

**Resumen** (sale del manifest): Temporizador de enfoque con pausas para el café.

**Categoría:** Productividad (elige la subcategoría de flujo de trabajo o planificación)

**Idioma:** Español

**Descripción:**

Estudia o trabaja por bloques y descansa a tiempo.

Focus & Brew alterna sesiones de enfoque con descansos cortos y, tras la última ronda, un descanso largo.

• Tres temporizadores listos: Clásico (25/5), Trabajo profundo (50/10) y Sprint rápido (15/3)
• Crea, edita y elimina tus propios temporizadores
• Barra lateral plegable con tus temporizadores, estadísticas y ajustes
• Mini reproductor flotante que puedes arrastrar a donde quieras
• Tiempo restante en el icono de la barra
• Aviso con notificación y sonido suave al cambiar de fase
• Sonido de fondo opcional para concentrarte: cafetería, lluvia o ruido marrón
• Meta diaria de tazas que tú eliges
• Estadísticas con tu tiempo total, la semana, tu racha y un mapa de actividad
• Cuatro colores a elegir

Sin cuentas ni registro. Tus datos se quedan en tu navegador.

## Privacidad (pestaña "Privacidad")

**Propósito único:**
Temporizador que alterna sesiones de enfoque y descansos, y registra el tiempo enfocado.

**Justificación de permisos:**

| Permiso | Texto para el formulario |
| --- | --- |
| `storage` | Guardar en el navegador los temporizadores, los ajustes, el estado del temporizador y las sesiones completadas. |
| `alarms` | Terminar cada fase a su hora aunque el proceso en segundo plano esté detenido. |
| `notifications` | Avisar cuando termina una sesión de enfoque o un descanso. |
| `offscreen` | Reproducir el sonido de aviso y el sonido de fondo opcional desde un documento oculto, porque el service worker no puede reproducir audio. |
| `sidePanel` | Mostrar los temporizadores, las estadísticas y los ajustes en la barra lateral de Chrome en las pestañas donde no se puede dibujar sobre la página, como la pestaña nueva. |
| `scripting` | Activar el mini reproductor en las pestañas que ya estaban abiertas al instalar o actualizar la extensión, sin tener que recargarlas. |
| Acceso a sitios (`http://*/*`, `https://*/*`) | Mostrar en la página que el usuario está viendo la barra lateral plegable de la extensión, cuando la abre desde su ventana, y el mini reproductor flotante, cuando minimiza el temporizador. No se lee ni se envía el contenido de las páginas. |

**¿Usa código remoto?** No. Todo el código va dentro del paquete.

**Uso de datos:** no marques ninguna categoría de datos recopilados (nada sale del navegador) y acepta las tres declaraciones de uso.

## Archivos para subir

| Dónde | Archivo |
| --- | --- |
| Paquete | `focus-and-brew-2.1.0.zip` (raíz del proyecto) |
| Icono de la tienda (128×128) | `public/icons/icon-128.png` |
| Capturas (1280×800) | `store/captura-1…5.png` |
| Imagen promocional pequeña | `store/promo-440x280.png` |
| URL de política de privacidad | La página donde publiques `politica-de-privacidad.md` |
