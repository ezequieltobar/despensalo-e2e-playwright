# Pruebas E2E automatizadas – despensalo.cl (Playwright)

Este proyecto evalúa la calidad de [despensalo.cl](https://despensalo.cl), una aplicación web de inventario del hogar que gestiona despensa, botiquín, compras y gastos. Incluye **pruebas manuales, testing exploratorio y automatización E2E con Playwright**, y termina en un informe de calidad con los defectos priorizados.

> Proyecto académico, desarrollado en la asignatura *Testing Aplicado al Desarrollo de Sistemas* de Ingeniería en Informática del Instituto Profesional San Sebastián (2026).

## Resultados

| Indicador | Resultado |
|---|---|
| Casos de prueba manuales | 10 ejecutados · **9 aprobados (90 %)** |
| Sesiones de testing exploratorio | 3 (Botiquín, Gastos, Ajustes) |
| Defectos encontrados y documentados | **5** (3 de severidad media, 2 de severidad baja) |
| Scripts automatizados | 3 flujos críticos |
| Ejecuciones automatizadas | **18 de 18 exitosas** (3 scripts × 2 navegadores × 3 repeticiones) |

**Hallazgo principal:** la aplicación tiene **fallos silenciosos en la validación numérica**. Acepta o recalcula valores límite de stock y precios sin avisar al usuario (BUG-04 y BUG-05). Esto afecta justo lo más importante del producto: que el control de stock y gastos sea confiable.

## Qué se automatizó

| Script | Caso manual | Flujo automatizado |
|---|---|---|
| `tests/login.spec.js` | CP01 | Inicia sesión con credenciales válidas y verifica que se muestre el dashboard |
| `tests/agregar_producto.spec.js` | CP03 | Crea un producto con un nombre único por ejecución y verifica que aparezca en el inventario |
| `tests/buscar_producto.spec.js` | CP09 | Crea su propio producto y comprueba que la búsqueda parcial y sin distinguir mayúsculas lo encuentra |

### Decisiones de diseño
- **Funciones reutilizables** (`tests/helpers.js`): los tres scripts comparten `login()` y `goToSection()`.
- **Credenciales fuera del código:** se leen desde `.env` con `dotenv`. El repositorio solo incluye la plantilla `.env.example`.
- **Pruebas independientes:** cada script crea sus propios datos, con nombres únicos basados en `Date.now()`, así no depende del orden de ejecución ni de datos previos.
- **Locators robustos:** se resolvieron dos problemas comunes en sitios responsivos.
  - El menú está duplicado en el DOM (escritorio y móvil). Se resolvió con `:visible` y `.first()`.
  - El nombre de un producto aparece en tres lugares a la vez. Se resolvió acotando la búsqueda al contenedor `#productList`.
- **Evidencia automática:** cada ejecución guarda una captura de pantalla completa en `evidencia/`. Si una prueba falla, también se guardan el *trace* y la captura del error.
- **Dos navegadores:** Chromium (el mismo motor que Chrome y Brave) y Firefox.

## Defectos encontrados

| ID | Defecto | Severidad | Prioridad |
|---|---|---|---|
| BUG-04 | La alerta "Stock bajo" no se limpia si el stock objetivo es menor o igual al mínimo | Media | Alta |
| BUG-05 | Un precio unitario negativo se reinicia a 0 sin avisar (Gastos) | Media | Alta |
| BUG-01 | Las categorías del Botiquín no corresponden a medicamentos | Media | Media |
| BUG-02 | Se acepta una fecha de vencimiento muy antigua sin advertencia | Baja | Baja |
| BUG-03 | El mensaje de error del login aparece en inglés ("Invalid login credentials") | Baja | Baja |

El detalle de cada defecto (pasos para reproducirlo, resultado esperado y obtenido, evidencia y ambiente) está en la [matriz de pruebas y defectos](docs/Matriz_pruebas_y_defectos.xlsx).

## Instalación y ejecución

Requisitos: **Node.js 18 o superior** y una cuenta de prueba en despensalo.cl.

```bash
git clone https://github.com/ezequieltobar/despensalo-e2e-playwright
cd despensalo-e2e-playwright

npm install
npx playwright install chromium firefox

# Configurar credenciales de la cuenta de prueba
cp .env.example .env        # en PowerShell: Copy-Item .env.example .env
# edita .env con tu correo y contraseña de prueba
```

| Comando | Qué hace |
|---|---|
| `npm test` | Ejecuta los 3 scripts en Chromium y Firefox |
| `npm run test:chromium` | Solo Chromium |
| `npm run test:firefox` | Solo Firefox |
| `npm run test:repeat` | Repite cada prueba 3 veces para comprobar repetibilidad (18 ejecuciones) |
| `npm run report` | Abre el reporte HTML de la última ejecución |

## Estructura

```
despensalo-e2e-playwright/
├── tests/
│   ├── helpers.js                 # login() y goToSection() reutilizables
│   ├── login.spec.js              # CP01
│   ├── agregar_producto.spec.js   # CP03
│   └── buscar_producto.spec.js    # CP09
├── docs/
│   ├── Informe_Calidad_despensalo.pdf      # informe completo de calidad
│   ├── Presentacion_Ejecutiva.pdf          # resumen para quien decide
│   ├── Matriz_pruebas_y_defectos.xlsx      # casos, defectos y registro de automatización
│   └── evidencias/                         # capturas manuales y automáticas
├── playwright.config.js
├── .env.example
└── package.json
```

## Evidencias

| Login automatizado (CP01) | Alta de producto automatizada (CP03) |
|---|---|
| ![CP01](docs/evidencias/automatizacion/CP01_login.png) | ![CP03](docs/evidencias/automatizacion/CP03_agregar_producto.png) |

En [`docs/evidencias/manuales`](docs/evidencias/manuales) están las capturas de los casos manuales y de los defectos.

## Alcance y ética

Todas las pruebas se hicieron con una cuenta de prueba propia y solo sobre funciones disponibles para un usuario registrado. **No** se hicieron pruebas de carga, escaneos de vulnerabilidades ni acciones que pudieran afectar la operación real de la plataforma.

## Autor

**Ezequiel Tobar** · [LinkedIn](https://www.linkedin.com/in/ezequiel-tobar-1b24bb238) · [GitHub](https://github.com/ezequieltobar)
