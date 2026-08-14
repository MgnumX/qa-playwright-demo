# qa-playwright-demo

Demo de automatización E2E con Playwright (Node.js) sobre plataformas de prueba
estándar — casos deterministas que siempre pasan en verde: **SauceDemo**
(`saucedemo.com`) y **The Internet** (`the-internet.herokuapp.com`).

## Requisitos

- Node.js 18+
- `npm install`

## Ejecutar

```bash
npm test
```

El reporte corre en headless y lista el resultado de cada caso (`list` reporter):

```
Running 4 tests using 1 worker

  ✓  1 SauceDemo — login › login correcto muestra el inventario (1.2s)
  ✓  2 SauceDemo — login › login inválido muestra error y no entra (1.4s)
  ✓  3 The Internet — formularios de QA › login válido entra al área segura (2.8s)
  ✓  4 The Internet — formularios de QA › selector desplegable permite elegir opción (1.6s)

4 passed (7.8s)
```

## Casos cubiertos

| Caso | Plataforma | Qué valida |
|---|---|---|
| Login correcto → inventario (6 items) | SauceDemo | Flujo feliz de login + render del catálogo |
| Login inválido → mensaje de error | SauceDemo | Validación de credenciales + no navega |
| Login válido → área segura | The Internet | Autenticación de formulario clásico |
| Selector desplegable → opción elegida | The Internet | Interacción con `<select>` nativo |

## Estructura

```
playwright.config.js  # configuración (chromium, headless, baseURL)
tests/e2e.spec.js     # casos E2E
```
