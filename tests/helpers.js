// helpers.js — funciones reutilizables para los 3 scripts de automatización.
// login() se reutiliza en los 3 scripts, parametrizada con tus datos del archivo .env
// (nunca escrita en el código).

require('dotenv').config({ quiet: true });

const EMAIL = process.env.DESPENSALO_EMAIL;
const PASSWORD = process.env.DESPENSALO_PASSWORD;

/**
 * Inicia sesión en despensalo.cl (CP01) usando los selectores reales del formulario.
 * @param {import('@playwright/test').Page} page
 */
async function login(page) {
  if (!EMAIL || !PASSWORD) {
    throw new Error('Faltan DESPENSALO_EMAIL o DESPENSALO_PASSWORD en tu archivo .env');
  }
  await page.goto('/');
  await page.locator('#loginEmail').fill(EMAIL);
  await page.locator('#loginPassword').fill(PASSWORD);
  await page.locator('#btnLogin').click();

  // Confirmación de que el login fue exitoso: el subtítulo del dashboard de Inicio.
  await page.getByText('Tu despensa, siempre a la vista').waitFor({ timeout: 10_000 });
}

/**
 * Navega a una sección del menú lateral usando su atributo data-target.
 * Usa :visible + .first() porque el sitio tiene el mismo botón duplicado en el DOM
 * (menú de escritorio + menú móvil oculto), y sin esto Playwright lanza un error
 * de "strict mode" al encontrar más de un elemento coincidente.
 * @param {import('@playwright/test').Page} page
 * @param {string} target - valor del atributo data-target, ej. "inventorySection"
 */
async function goToSection(page, target) {
  await page.locator(`[data-target="${target}"]:visible`).first().click();
}

module.exports = { login, goToSection };
