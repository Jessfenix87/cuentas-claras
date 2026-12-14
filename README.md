# Cuentas Claras

Las cuentas de la casa, claras entre los dos. App web instalable (PWA) para llevar cuentas compartidas y personales entre dos personas.

- **App:** una sola página (`index.html` + `core.js` + `app.js` + `excel.js`), funciona sin internet (`sw.js`).
- **Cerebro en la nube:** Google Apps Script (`apps-script/Codigo.gs`) + Google Sheets + Google Drive.
- **IA:** rotación interna desde el Cerebro; las llaves viven solo en las Propiedades del script.
- **Versiones:** ver `CHANGELOG.md`. Cada cambio se guarda como commit `vX.Y.Z: …` / `vX.Y.Z arreglo N: …` y la versión también va en `core.js` (VERSION) y `sw.js` (nombre de la caché).

Desarrollado por Jeisson Andrés V. S.
