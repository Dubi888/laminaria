# Laminaria

Landing page para Laminaria: cuadernos y cuadros de diseño artesanal inspirados en el mar, con reserva de talleres y encargos.

## Contenido

- `index.html` — estructura de la página (hero, sobre mí, talleres, tienda, formulario de reserva, footer)
- `css/style.css` — estilos (paleta marina/minimalista, tipografía, responsive)
- `js/script.js` — menú móvil, animaciones al hacer scroll y lógica del formulario de reserva
- `assets/` — favicon e imágenes

## Cómo verla

Es un sitio estático, no requiere build. Basta con abrir `index.html` en el navegador, o servirlo con cualquier servidor estático, por ejemplo:

```bash
python3 -m http.server 8000
```

y visitar `http://localhost:8000`.

## Formulario de reserva

El formulario (`#bookingForm`) actualmente valida los campos y muestra un mensaje de confirmación en el navegador, pero **no envía el email todavía** — no hay backend conectado. Para recibir las reservas de verdad hay dos opciones sencillas:

1. **Servicio de formularios** (recomendado, sin backend propio): [Formspree](https://formspree.io), [Getform](https://getform.io) o similar. Solo hay que cambiar el `action` del `<form>` en `index.html` y añadir `method="POST"`.
2. **Backend propio**: un endpoint que reciba el `FormData` (ver `js/script.js`, evento `submit`) y envíe el email o lo guarde en una base de datos.

## Personalización

- Colores y tipografía: variables en la parte superior de `css/style.css` (`:root`).
- Talleres y productos: tarjetas en `index.html`, secciones `#talleres` y `#tienda`.
- Imágenes reales: sustituir los bloques `.card-media` (actualmente degradados de color) por `<img>` dentro de cada tarjeta.
