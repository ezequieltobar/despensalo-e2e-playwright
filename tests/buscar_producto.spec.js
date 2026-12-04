// buscar_producto.spec.js — Automatiza CP09: Buscar un producto por nombre en Inventario.
// Reutiliza login() y goToSection() de helpers.js.
// Ejecutar: npx playwright test buscar_producto.spec.js --project=chromium

const { test, expect } = require('@playwright/test');
const { login, goToSection } = require('./helpers');

test('CP09 - Buscar un producto por nombre en Inventario', async ({ page }) => {
  await login(page);
  await goToSection(page, 'inventorySection');

  // Este test es independiente de agregar_producto.spec.js: crea su propio producto
  // conocido antes de buscarlo, para no depender del orden de ejecución de otros scripts.
  const nombreUnico = `Producto Busqueda ${Date.now()}`;
  await page.locator('#btnAddManual').click();
  await page.locator('#pName').fill(nombreUnico);
  await page.locator('#btnSaveProduct').click();
  await expect(page.locator('#productList').getByText(nombreUnico)).toBeVisible({ timeout: 10_000 });

  // Búsqueda parcial y en minúsculas (replica el hallazgo manual de CP09:
  // la búsqueda no distingue mayúsculas/minúsculas ni requiere el nombre completo).
  const terminoBusqueda = nombreUnico.split(' ')[1].toLowerCase(); // ej: "busqueda"
  await page.locator('#inventorySearch').fill(terminoBusqueda);

  // Aserción: el producto sigue visible después de filtrar (la búsqueda automática funcionó,
  // sin necesitar Enter ni botón adicional).
  await expect(page.locator('#productList').getByText(nombreUnico)).toBeVisible({ timeout: 5_000 });

  await page.screenshot({ path: `evidencia/CP09_busqueda_${Date.now()}.png`, fullPage: true });
});
