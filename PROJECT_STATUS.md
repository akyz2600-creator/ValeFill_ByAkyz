# PROJECT_STATUS — ValeFill By Akyz

Última actualización: 2026-12-02

## Resumen honesto

El código de la aplicación, el modo de calibración, el workflow de CI y la documentación están en el repositorio. La plantilla ya está en `public/vale-azul.jpg` (4096×3184, renombrada desde `IMG-20261124-WA0460.jpg`) y las posiciones por defecto se midieron sobre ella. **Todavía no se ha confirmado un APK**: el entorno de desarrollo no permitía instalar paquetes, así que no se pudo compilar con Vite ni con Gradle aquí. El APK se obtiene de la primera ejecución del workflow; hasta revisar esa ejecución, no se da por terminado.

## Pendiente

1. Ejecutar/revisar el workflow *Build Android APK* y descargar `ValeFill-debug-apk` desde Artifacts. Si falla, corregir según el log.
2. Probar en un teléfono y afinar posiciones en la pestaña *Calibrar* si algún texto no cae exactamente en su casilla (se validó con una maqueta sobre la imagen real, no en el dispositivo).

## Funcionalidades implementadas

| Funcionalidad | Estado |
|---|---|
| Formulario (importe, letra, concepto, filas dinámicas, fecha, autorizado, recibido) | Implementado |
| Filas «Cárguese a» agregar/eliminar sin límite; reparto en el espacio, tamaño de letra automático y aviso si no caben | Implementado; lógica probada con canvas simulado |
| Importe a letra en español / pesos mexicanos | Implementado y probado (límite: 999,999,999,999.99) |
| Validación de campos y cantidades (incluye suma de filas vs. importe) | Implementado y probado |
| Vista previa en tiempo real con zoom (botones, deslizador, pellizco) | Implementado; no probado en dispositivo |
| Coordenadas relativas a la imagen + modo Calibrar (tocar/ajustar, copiar/pegar JSON, restablecer) | Implementado; posiciones por defecto medidas sobre la plantilla real y revisadas en una maqueta; no probado en dispositivo |
| Borrador automático y recuperación al reabrir (IndexedDB; guarda también al pasar a segundo plano) | Implementado; no probado en dispositivo |
| Historial: guardar, editar, duplicar, eliminar; «Nuevo» conserva el comprobante anterior | Implementado; no probado en dispositivo |
| Exportar PNG / JPEG / PDF | Implementado; no probado en ejecución |
| Compartir desde Android (Capacitor Share) y descargar | Implementado; no probado en dispositivo |
| Funcionamiento sin conexión (assets empaquetados en el APK, sin fuentes ni CDNs externos) | Por diseño; no probado en dispositivo |
| Identidad visual (azul oscuro / azul eléctrico / blanco), ícono de la app, sin publicidad | Implementado |
| Workflow de GitHub Actions que compila y publica el APK debug | Escrito; **nunca ejecutado** |

## Qué se verificó y qué no

Verificado en el entorno de desarrollo:

- 17 pruebas automáticas (`npm test`) en verde: parseo/formato de importes, conversión a letra (incluye barrido de 0 a 20,000), validaciones, ajuste de texto, filas dinámicas, avisos, recorte, reducción de imágenes grandes, mezcla de ajustes.
- `tsc --noEmit` sin errores **contra declaraciones mínimas simuladas** de React, Capacitor y jsPDF (no contra los tipos reales).
- Bundle con esbuild de toda la app (sintaxis, JSX e imports correctos).

NO verificado:

- `npm install`, `vite build` y la verificación de tipos con las dependencias reales.
- Todo el pipeline Android (Capacitor, Gradle, APK, instalación).
- Comportamiento en un teléfono: render real en canvas, IndexedDB, compartir, guardar en Documentos, pellizco.
- Apariencia final del texto en el teléfono (la maqueta usó otra tipografía de referencia).

## Limitaciones y decisiones conocidas

- **Proyecto `android/` generado en CI** (`npx cap add android`) en lugar de escribirse a mano: sin acceso a npm no se podía generar con garantías. Se puede generar y confirmar localmente con `npm run android:add`.
- **Sin `package-lock.json`** (no se pudo generar sin red); el workflow usa `npm install`. Conviene confirmar el lockfile tras la primera ejecución.
- **Typecheck no bloquea el APK** en CI (`continue-on-error`) porque no se pudo validar con los tipos reales; el fallo quedaría visible como anotación. Quitar el flag cuando esté en verde.
- **Solo APK debug** (sin firma de release ni publicación en Play Store).
- **Capacitor 6 / Java 17** fijados deliberadamente por ser la combinación conocida; no se migró a versiones posteriores.
- **Descargar en Android** intenta escribir en `Documentos/ValeFill/`; si el sistema lo impide, abre el menú de compartir (desde donde se puede guardar). Comportamiento por versión de Android sin confirmar.
- El `$` ya viene impreso en la plantilla, por eso `dollarPrefix` está desactivado por defecto.
- **Fecha**: se dibuja como un solo texto `dd/mm/aaaa`. Si el vale tiene casillas separadas de día/mes/año, habría que dividir el campo.
- **PDF**: una página A4 con la imagen ajustada y centrada (orientación según proporción de la plantilla).
- El tamaño máximo del canvas de exportación es de 3200 px por lado (la imagen se reduce proporcionalmente si es mayor); la vista previa usa 2400 px.
- Los íconos se generan con `@capacitor/assets` en CI; si ese paso falla, el APK usa el ícono por defecto.
