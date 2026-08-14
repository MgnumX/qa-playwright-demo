# qa-playwright-demo

Cuatro tests E2E con Playwright (Node.js) sobre dos sitios de prueba estándar:
SauceDemo y The Internet. Los selectores no cambian y el reporte sale en verde sin
depender de páginas productivas.

## Ejecutar

```bash
npm install
npm test
```

Salida esperada:

```
Running 4 tests using 1 worker

  ✓  1 SauceDemo — login › login correcto muestra el inventario (1.2s)
  ✓  2 SauceDemo — login › login inválido muestra error y no entra (1.4s)
  ✓  3 The Internet — formularios de QA › login válido entra al área segura (2.8s)
  ✓  4 The Internet — formularios de QA › selector desplegable permite elegir opción (1.6s)

4 passed (7.8s)
```

## Casos

| Caso | Sitio | Valida |
|---|---|---|
| Login correcto, inventario con 6 items | SauceDemo | flujo feliz y render del catálogo |
| Login inválido con mensaje de error | SauceDemo | credenciales rechazadas, no navega |
| Login válido al área segura | The Internet | autenticación de formulario |
| Selector desplegable | The Internet | interacción con select nativo |

## Estructura

```
playwright.config.js  # chromium headless, baseURL de SauceDemo
tests/e2e.spec.js     # los cuatro casos
```
