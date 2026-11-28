# Fintrack — Finance Dashboard

Dashboard web de finanzas personales para registrar ingresos y gastos, consultar el balance, analizar el flujo mensual de efectivo y exportar movimientos a CSV. La interfaz está en español y utiliza pesos mexicanos (MXN) como moneda predeterminada.

> **Estado del proyecto:** versión demostrativa funcional, frontend estático. No requiere servidor propio, base de datos ni cuenta de usuario. Los registros se guardan en el almacenamiento local del navegador.

## 1. Características principales

- **Resumen financiero:** balance disponible (ingresos menos gastos), ingresos acumulados, gastos acumulados y número de movimientos.
- **Registro de movimientos:** alta de ingresos y gastos con descripción, importe, categoría y fecha.
- **Categorías predefinidas:** categorías diferenciadas para ingresos y egresos, editables directamente en el código.
- **Historial:** tabla de movimientos ordenada por fecha, con tipo, categoría, importe y acción para eliminar un registro.
- **Búsqueda y filtros:** búsqueda por descripción, categoría o fecha; filtro por ingresos, gastos o todos.
- **Gráfica de flujo de efectivo:** comparación mensual de ingresos y gastos por año.
- **Distribución de gastos:** gráfica de dona y leyenda con importes agrupados por categoría.
- **Exportación CSV:** descarga del historial para abrirlo en Excel, LibreOffice o Google Sheets.
- **Persistencia local:** los movimientos permanecen disponibles en el mismo navegador y perfil, incluso después de cerrar la pestaña.
- **Diseño responsive:** adaptación a escritorio, tabletas y teléfonos.
- **Confirmaciones y validaciones:** validación de importes, categorías y fechas; confirmación antes de eliminar registros.

## 2. Vista general de la interfaz

La aplicación se organiza en cuatro áreas:

1. **Barra lateral:** navegación a resumen, movimientos y análisis; indicador de almacenamiento local.
2. **Resumen general:** tarjetas con los principales indicadores financieros.
3. **Análisis:** gráfica de barras mensual y gráfica de dona por categoría.
4. **Movimientos recientes:** tabla con búsqueda, filtro, exportación y eliminación.

El formulario de alta se abre mediante el botón **Nuevo movimiento**. Selecciona el tipo, captura los datos y pulsa **Guardar movimiento**.

## 3. Requisitos

### Para utilizar la aplicación

- Navegador moderno con soporte para JavaScript ES6, HTML5, CSS moderno y `localStorage`.
- JavaScript habilitado.
- Conexión a internet para descargar Chart.js desde jsDelivr y las fuentes tipográficas desde Google Fonts. El registro y consulta de movimientos no requieren llamadas a un backend.
- Espacio disponible en el almacenamiento local del navegador.

### Para desarrollar o modificar el proyecto

- Editor de código, por ejemplo Visual Studio Code.
- Git (opcional, recomendado para control de versiones).
- Navegador moderno: Chrome, Edge, Firefox o Safari actualizado.
- No se requiere Node.js, npm, framework, compilador ni proceso de build para la versión actual.

## 4. Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura semántica, formularios, tablas y accesibilidad básica. |
| CSS3 | Diseño visual, tema oscuro, componentes, estados y media queries responsive. |
| JavaScript (ES6+) | Lógica de negocio, validaciones, filtros, persistencia y exportación. |
| Chart.js 4.4.7 | Gráficas de barras y dona. Se carga desde CDN. |
| Google Fonts | Tipografías DM Sans y Manrope. |
| Web Storage API | Persistencia de movimientos mediante `localStorage`. |
| Blob / URL API | Generación y descarga del archivo CSV en el navegador. |

**Arquitectura:** aplicación frontend estática, sin framework y sin backend. La lógica está encapsulada en una función autoejecutable en `app.js`; los datos se procesan en el cliente.

## 5. Estructura del repositorio

```text
finance-dashboard-demo/
├── index.html       # Documento principal y estructura de la interfaz
├── styles.css       # Estilos, tema oscuro y diseño responsive
├── app.js           # Lógica, validaciones, gráficas y almacenamiento
└── README.md        # Documentación técnica y guía de uso
```

### Responsabilidad de cada archivo

- **index.html:** define las secciones, tarjetas, paneles, tabla, formulario modal y carga de dependencias externas.
- **styles.css:** concentra variables de diseño, colores, tipografía, espaciado, componentes y breakpoints.
- **app.js:** administra el estado de movimientos, renderizado, cálculos, eventos, gráficos, filtros, validación, exportación y persistencia.
- **README.md:** describe instalación, uso, arquitectura, mantenimiento y limitaciones.

## 6. Instalación y ejecución

### Opción A — Ejecutar localmente sin instalar dependencias

1. Descarga o clona el repositorio.
2. Abre la carpeta del proyecto.
3. Abre `index.html` con un navegador moderno.

Comando Git:

```bash
git clone https://github.com/luissilva3000/finance-dashboard-demo.git
cd finance-dashboard-demo
```

Después abre `index.html` desde el explorador de archivos.

### Opción B — Ejecutar con servidor local (recomendado para desarrollo)

Un servidor local evita algunas restricciones de los navegadores al trabajar con archivos locales y facilita futuras ampliaciones.

Con Python instalado:

```bash
python -m http.server 8000
```

Abre:

```text
http://localhost:8000
```

También puedes utilizar la extensión **Live Server** de Visual Studio Code: abre la carpeta, instala la extensión, pulsa con el botón derecho en `index.html` y selecciona **Open with Live Server**.

### Publicación con GitHub Pages

1. En GitHub abre el repositorio y entra a **Settings → Pages**.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/(root)`.
4. Guarda los cambios y espera a que termine el despliegue.
5. GitHub mostrará la URL pública del sitio en la misma sección.

No se necesita un proceso de compilación: `index.html` se encuentra en la raíz del repositorio.

## 7. Guía de uso

### Registrar un ingreso

1. Pulsa **Nuevo movimiento**.
2. Selecciona **Ingreso**.
3. Escribe una descripción, por ejemplo “Nómina”.
4. Captura el importe en MXN.
5. Selecciona una categoría de ingreso.
6. Selecciona la fecha y pulsa **Guardar movimiento**.

### Registrar un gasto

Sigue el mismo procedimiento, pero selecciona **Gasto** y una categoría de egreso, por ejemplo Vivienda, Alimentación o Transporte.

### Consultar el balance

El balance se calcula así:

```text
Balance = Suma de ingresos − Suma de gastos
```

Los indicadores muestran los totales acumulados de todos los movimientos almacenados, no únicamente los del mes seleccionado en la gráfica.

### Analizar el flujo mensual

- Utiliza el selector de año para consultar el comportamiento de cada año que tenga movimientos.
- Las barras verdes representan ingresos.
- Las barras rojas representan gastos.
- La gráfica de dona agrupa los gastos por categoría para mostrar su distribución.

### Buscar y filtrar

- Escribe una palabra en el campo de búsqueda para localizar descripción, categoría o fecha.
- Utiliza el selector para mostrar todos los movimientos, únicamente ingresos o únicamente gastos.
- Los filtros afectan la tabla; no modifican los totales generales ni los datos guardados.

### Eliminar movimientos

Pulsa el icono de eliminación al final de la fila y confirma la operación. Para borrar todo el historial utiliza **Eliminar todos los movimientos**. La aplicación solicita confirmación antes de ejecutar esta acción.

### Exportar información

Pulsa **Exportar CSV**. El navegador descargará un archivo con descripción, tipo, categoría, fecha e importe. El archivo utiliza codificación UTF-8 con BOM para facilitar la apertura de caracteres acentuados en hojas de cálculo.

## 8. Modelo de datos y persistencia

Cada movimiento se representa mediante un objeto JavaScript con esta estructura:

```json
{
  "id": "identificador-unico",
  "description": "Nómina",
  "amount": 18000.00,
  "type": "income",
  "category": "Salario",
  "date": "2026-11-28"
}
```

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | string | Identificador único utilizado para localizar y eliminar el registro. |
| `description` | string | Descripción del movimiento, máximo 80 caracteres. |
| `amount` | number | Importe positivo en pesos mexicanos. |
| `type` | string | `income` o `expense`. |
| `category` | string | Categoría válida para el tipo de movimiento. |
| `date` | string | Fecha en formato ISO `YYYY-MM-DD`. |

La colección completa se serializa como JSON en esta clave:

```text
fintrack.transactions.v1
```

El almacenamiento es específico del navegador, perfil y origen (dominio/puerto). Por ello:

- Los datos no se sincronizan entre dispositivos ni navegadores.
- Borrar los datos del sitio o el almacenamiento del navegador puede eliminar el historial.
- El modo incógnito normalmente elimina los datos al cerrar la sesión privada.
- No existe respaldo remoto ni recuperación automática.
- La exportación CSV es el mecanismo disponible para conservar una copia externa.

**Recomendación:** exporta periódicamente el historial y guarda el CSV en un lugar seguro.

## 9. Lógica técnica relevante

### Cálculo de totales

La función `totals()` recorre los movimientos y acumula importes en dos grupos: ingresos y gastos. El balance se obtiene restando ambos valores. Los importes se presentan con `Intl.NumberFormat` usando la configuración regional `es-MX` y moneda `MXN`.

### Validación de entradas

Antes de guardar, el formulario verifica:

- Descripción no vacía y de máximo 80 caracteres.
- Importe numérico, finito, mayor que cero y dentro del límite definido.
- Tipo y categoría pertenecientes a las listas permitidas.
- Fecha con formato `YYYY-MM-DD`.

La carga desde `localStorage` también filtra registros con estructura básica inválida. Los textos insertados en la tabla se escapan mediante `escapeHtml()` para reducir el riesgo de inyección de HTML.

### Gráficas

Chart.js recibe arreglos agregados por mes y por categoría. El selector de año afecta a la gráfica de flujo mensual; la gráfica de categorías muestra la distribución acumulada de todos los gastos registrados. Si el CDN de Chart.js no está disponible, los movimientos y cálculos siguen funcionando, aunque las gráficas no podrán dibujarse.

### Exportación CSV

El archivo se crea en el navegador con `Blob`, se genera una URL temporal y se inicia una descarga. Los campos se entrecomillan y las comillas internas se duplican para mantener la estructura CSV.

## 10. Personalización y mantenimiento

### Cambiar categorías

Edita el objeto `CATEGORIES` al inicio de `app.js`:

```javascript
const CATEGORIES = {
  income: ["Salario", "Freelance", "Inversiones", "Ventas", "Otros ingresos"],
  expense: ["Vivienda", "Alimentación", "Transporte", "Servicios", "Salud",
    "Educación", "Entretenimiento", "Compras", "Ahorro", "Otros gastos"]
};
```

Mantén las categorías como cadenas únicas y descriptivas. Los registros existentes conservan el texto de categoría que tenían al momento de guardarse.

### Cambiar moneda

La moneda está centralizada en el formateador `money` de `app.js`. Para adaptar el proyecto a otra moneda, cambia el código ISO `MXN` y revisa las etiquetas del HTML y README. La aplicación actual no realiza conversión cambiaria.

### Cambiar colores y estilos

Las variables CSS están declaradas en `:root` dentro de `styles.css`. Ajusta allí fondo, superficies, bordes, tipografía y colores semánticos. Los colores de las gráficas se administran mediante `PALETTE` y las configuraciones de Chart.js en `app.js`.

### Actualizar dependencias externas

Chart.js está fijado a la versión 4.4.7 en el CDN de jsDelivr. Para actualizarlo, cambia la URL del script en `index.html`, prueba las gráficas y documenta la nueva versión. Las fuentes de Google Fonts son opcionales: si no cargan, se utilizan fuentes sans-serif de respaldo.

## 11. Seguridad y privacidad

- Los datos financieros permanecen en el almacenamiento local del navegador y no se envían a un servidor de esta aplicación.
- No se implementan autenticación, cifrado de datos en reposo, control de acceso ni sincronización.
- Cualquier persona con acceso al mismo perfil de navegador puede consultar los movimientos.
- No introduzcas contraseñas, números completos de tarjetas, credenciales bancarias ni información altamente sensible.
- Para un uso multiusuario o con información financiera sensible se requiere una arquitectura backend, autenticación robusta, autorización, cifrado, copias de seguridad y revisión de seguridad.
- Chart.js y las fuentes se descargan desde servicios externos (CDN); la aplicación necesita internet para esos recursos.

Esta versión es una herramienta personal/demostrativa y no sustituye un sistema contable, bancario ni asesoría financiera.

## 12. Pruebas manuales recomendadas

Antes de publicar cambios, comprueba al menos lo siguiente:

1. Abrir la aplicación sin movimientos y verificar que los indicadores inicien en cero.
2. Registrar un ingreso y verificar balance e ingresos.
3. Registrar un gasto y verificar que el balance disminuya.
4. Recargar la página y confirmar que los registros persistan.
5. Buscar por descripción y filtrar por tipo.
6. Cambiar el año de la gráfica y verificar los datos mensuales.
7. Verificar que la gráfica por categoría agrupe correctamente los gastos.
8. Exportar CSV y abrirlo en una hoja de cálculo.
9. Eliminar un movimiento y comprobar el recálculo.
10. Eliminar todo el historial y verificar la confirmación.
11. Revisar el diseño en escritorio y en un teléfono.
12. Desconectar internet y comprobar que el registro y los totales continúen funcionando, aunque las gráficas y fuentes externas podrían no estar disponibles.

## 13. Limitaciones conocidas y posibles mejoras

La versión actual es deliberadamente ligera. No incluye:

- Backend, API ni base de datos central.
- Inicio de sesión, perfiles o roles.
- Sincronización entre dispositivos.
- Presupuestos mensuales con alertas o límites por categoría.
- Cuentas bancarias, tarjetas, transferencias o conciliación.
- Movimientos recurrentes ni programación de pagos.
- Conversión de divisas.
- Importación de CSV.
- Edición de movimientos existentes.
- Paginación del historial.

Posibles siguientes etapas: edición de registros, presupuestos por categoría y periodo, filtros por rango de fechas, importación CSV, respaldo/restauración JSON, pruebas automatizadas y backend con autenticación si se necesita sincronización.

## 14. Solución de problemas

| Problema | Qué revisar |
|---|---|
| La gráfica no aparece | Comprueba conexión a internet, carga de Chart.js y consola del navegador. |
| Los datos desaparecieron | Verifica que uses el mismo navegador, perfil y origen; revisa si se borraron los datos del sitio. |
| No descarga el CSV | Revisa los permisos de descarga y bloqueadores del navegador. |
| La fuente se ve diferente | Google Fonts puede estar bloqueado; se aplicará la fuente de respaldo. |
| El sitio no abre en GitHub Pages | Verifica que Pages publique la rama `main`, carpeta raíz y que `index.html` exista en ella. |
| Los cambios no se reflejan | Recarga sin caché y confirma que el commit se haya publicado en la rama correcta. |

## 15. Flujo de trabajo Git

Para proponer cambios localmente:

```bash
git checkout -b feature/nombre-del-cambio
# Edita y prueba los archivos
git status
git add index.html styles.css app.js README.md
git commit -m "Describe el cambio realizado"
git push -u origin feature/nombre-del-cambio
```

Después abre un Pull Request hacia `main`, revisa el diff y fusiona cuando las pruebas estén completas.

## 16. Licencia y uso

Este repositorio es un proyecto demostrativo de finanzas personales. Si deseas distribuirlo o reutilizarlo públicamente, agrega un archivo `LICENSE` con la licencia elegida y revisa las condiciones de las dependencias externas y recursos de terceros.

---

**Repositorio:** https://github.com/luissilva3000/finance-dashboard-demo  
**Aplicación:** Fintrack — Finance Dashboard  
**Idioma:** Español (México) · **Moneda:** MXN  
**Arquitectura:** frontend estático · **Persistencia:** localStorage  
