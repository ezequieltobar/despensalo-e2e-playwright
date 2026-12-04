// login.spec.js — Automatiza CP01: Login con credenciales válidas.
// Ejecutar: npx playwright test login.spec.js --project=chromium

const { test, expect } = require('@playwright/test');
const { login } = require('./helpers');

test('CP01 - Login exitoso con credenciales válidas', async ({ page }) => {
  await login(page);

  // Aserción explícita (además de la que ya hace login() al esperar el texto):
  // confirmamos que el subtítulo del dashboard quedó visible.
  await expect(page.getByText('Tu despensa, siempre a la vista')).toBeVisible();

  // Evidencia de ejecución (captura de pantalla completa)
  await page.screenshot({ path: `evidencia/CP01_login_${Date.now()}.png`, fullPage: true });
});
