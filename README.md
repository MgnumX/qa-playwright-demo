# qa-playwright-demo

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![Node](https://img.shields.io/badge/Node-18%2B-339933?logo=node.js&logoColor=white)
![Tests](https://img.shields.io/badge/tests-4%2F4%20green-2EAD33)
![License](https://img.shields.io/badge/license-MIT-blue)

Cuatro tests E2E con Playwright sobre dos sitios de prueba estándar: **SauceDemo**
y **The Internet**. Selectores estables, cero páginas productivas, reporte en verde
siempre.

## Ejecutar

```bash
npm install
npm test
```

## Resultado

![Tests en verde](assets/tests-verdes.png)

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
