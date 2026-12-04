// agregar_producto.spec.js — Automatiza CP03: Agregar un producto al Inventario con datos válidos.
// Reutiliza login() y goToSection() de helpers.js.
// Ejecutar: npx playwright test agregar_producto.spec.js --project=chromium

const { test, expect } = require('@playwright/test');
const { login, goToSection } = require('./helpers');

test('CP03 - Agregar producto al Inventario con datos válidos', async ({ page }) => {
  await login(page);

  // Ir a Inventario
  await goToSection(page, 'inventorySection');

  // Nombre único por ejecución: evita duplicados idénticos al correr el test 3+ veces,
  // y nos deja verificar exactamente ESTE producto (no "uno cualquiera" de la lista).
  const nombreUnico = `Producto Automatizado ${Date.now()}`;

  await page.locator('#btnAddManual').click();
  await page.locator('#pName').fill(nombreUnico);
  await page.locator('#pStock').fill('5');
  await page.locator('#btnSaveProduct').click();

  // Aserción 1 (best-effort): el toast "Producto guardado" aparece y desaparece rápido,
  // por eso no la usamos como única prueba — si no llega a capturarse, no falla el test por eso.
  await page.getByText(/producto guardado/i).waitFor({ timeout: 3000 }).catch(() => {});

  // Aserción 2 (principal y estable): el producto recién creado queda visible en el listado.
  // Se acota la búsqueda al contenedor #productList porque el nombre también aparece en
  // #lastResult y en el Historial — sin acotar, Playwright no sabría a cuál de los 3 referirse.
  await expect(page.locator('#productList').getByText(nombreUnico)).toBeVisible({ timeout: 10_000 });

  await page.screenshot({ path: `evidencia/CP03_agregar_producto_${Date.now()}.png`, fullPage: true });
});
