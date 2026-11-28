# NEXORA Digital — sitio web

Sitio de presentación responsive hecho con HTML, CSS y JavaScript puro.

## Abrir en Visual Studio Code
1. Extrae el ZIP.
2. Abre Visual Studio Code.
3. Selecciona **Archivo → Abrir carpeta** y elige `NEXORA-Digital-Pro`.
4. Abre `index.html` en el navegador. Puedes usar la extensión Live Server, pero no es obligatoria.

## Funciones incluidas
- Navegación adaptable con menú móvil y cierre con Escape.
- Animaciones de entrada respetando la preferencia de movimiento reducido.
- Filtros funcionales para los proyectos de muestra.
- Preguntas frecuentes desplegables.
- Formulario con validación del navegador que prepara un mensaje y abre WhatsApp.
- Enlaces directos de WhatsApp en el contacto y pie de página.
- Diseño responsive, metadatos básicos y favicon SVG.

## Cambiar el teléfono de WhatsApp
Edita `js/config.js`:
- `whatsappNumber`: número internacional solo con dígitos, sin `+`, espacios ni guiones.
- `displayPhone`: número como quieres mostrarlo en pantalla.

Actualmente está configurado como `573234789596` (+57 323 478 9596).

## Importante antes de publicar
- El formulario no guarda datos en una base de datos ni los envía por correo: abre WhatsApp con un mensaje preparado. La persona debe pulsar **Enviar** dentro de WhatsApp.
- Los proyectos del portafolio son conceptos ficticios de demostración. No los presentes como trabajos de clientes reales.
- Revisa el número, textos, servicios, precios, tiempos y condiciones con el adulto responsable antes de publicar o aceptar solicitudes.
- Para publicar con dominio propio, necesitarás contratar/configurar un servicio de hosting y revisar sus condiciones.
- Las fuentes tipográficas se cargan desde Google Fonts; si no hay internet, se usarán fuentes alternativas del sistema.
