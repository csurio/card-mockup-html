# Card Mockup – Static Web App

Abre `index.html` en el navegador (no requiere servidor).  
Si prefieres local sin CDN, coloca `html2canvas.min.js` y `jspdf.umd.min.js` en `/vendor` y ajusta `<script>`.

## Características
- Edición en vivo (frente/reverso, número, nombre, vencimiento, CVV, marca).
- Fondos modernos y color personalizado.
- Exportación a PNG / PDF e impresión.

## Siguientes pasos (opcional)
- **Spring Boot:** servir estáticos desde `src/main/resources/static` y API para guardar plantillas.
- **Angular:** portar a componentes standalone y servicios.
