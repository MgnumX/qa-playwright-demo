// @ts-check
const { test, expect } = require("@playwright/test");

// Demo QA E2E sobre plataformas de prueba estándar (deterministas):
//   - SauceDemo (saucedemo.com): login + catálogo de una tienda demo de Swag Labs.
//   - The Internet (the-internet.herokuapp.com): casos de la "sandbox" clásica de QA.
// Cero sitios productivos: los selectores y los estados son estables.

test.describe("SauceDemo — login", () => {
  test("login correcto muestra el inventario", async ({ page }) => {
    await page.goto("/");
    await page.fill("#user-name", "standard_user");
    await page.fill("#password", "secret_sauce");
    await page.click("#login-button");

    await expect(page.locator('[data-test="inventory-container"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-container"] .inventory_item')).toHaveCount(6);
  });

  test("login inválido muestra error y no entra", async ({ page }) => {
    await page.goto("/");
    await page.fill("#user-name", "usuario_invalido");
    await page.fill("#password", "clave_incorrecta");
    await page.click("#login-button");

    await expect(page.locator('[data-test="error"]')).toContainText(
      "Username and password do not match"
    );
    await expect(page.locator("#inventory_container")).toHaveCount(0);
  });
});

test.describe("The Internet — formularios de QA", () => {
  test("login válido entra al área segura", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/login");
    await page.fill("#username", "tomsmith");
    await page.fill("#password", "SuperSecretPassword!");
    await page.click("button[type=submit]");

    await expect(page.locator(".flash.success")).toContainText("You logged into a secure area!");
  });

  test("selector desplegable permite elegir opción", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/dropdown");
    await page.selectOption("#dropdown", "2");

    await expect(page.locator("#dropdown option:checked")).toHaveText("Option 2");
  });
});
