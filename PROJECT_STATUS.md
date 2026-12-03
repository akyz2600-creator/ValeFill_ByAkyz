# PROJECT_STATUS — ValeFill By Akyz

Última actualización: 2026-12-03

## Resumen honesto

El código, la calibración, el workflow y la documentación están en `main`, y la plantilla real está en `public/vale-azul.jpg` (4096×3184). **El workflow ya compiló con éxito en GitHub Actions** (ejecución 47017337050, commit `2e82919`): dependencias, pruebas, typecheck con los tipos reales, build de Vite, Capacitor, `assembleDebug` y publicación del artefacto `ValeFill-debug-apk` (~3.9 MB).

Lo que **no** se ha hecho: instalar y probar el APK en un teléfono. La apariencia final del texto, IndexedDB, exportar, compartir y el pellizco para zoom siguen sin verificarse en dispositivo.

## Pendiente

1. Descargar `ValeFill-debug-apk` desde Actions → Artifacts, instalarlo y probarlo en un teléfono.
2. Afinar posiciones en la pestaña *Calibrar* si algún texto no cae exacto en su casilla (las posiciones por defecto se midieron sobre la imagen real y se revisaron en una maqueta, no en el dispositivo).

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
| Captura del correo (opcional, una): subir desde galería/cámara, vista previa, cambiar/quitar, se guarda con el comprobante | Implementado; no probado en dispositivo |
| PDF de 2 páginas (captura primero, vale después) y diálogo para renombrar el PDF antes de exportar/compartir | Implementado; no probado en dispositivo |
| Exportar PNG / JPEG / PDF | Implementado; no probado en ejecución |
| Compartir desde Android (Capacitor Share) y descargar | Implementado; no probado en dispositivo |
| Funcionamiento sin conexión (assets empaquetados en el APK, sin fuentes ni CDNs externos) | Por diseño; no probado en dispositivo |
| Identidad visual (azul oscuro / azul eléctrico / blanco), ícono de la app, sin publicidad | Implementado |
| Workflow de GitHub Actions que compila y publica el APK debug | **Verificado**: ejecución en verde y artefacto publicado |

## Qué se verificó y qué no

Verificado en el entorno de desarrollo:

- 17 pruebas automáticas (`npm test`) en verde: parseo/formato de importes, conversión a letra (incluye barrido de 0 a 20,000), validaciones, ajuste de texto, filas dinámicas, avisos, recorte, reducción de imágenes grandes, mezcla de ajustes.
- `npm install`, `tsc --noEmit`, `vite build`, `cap sync` y `gradlew assembleDebug` en verde en GitHub Actions (tipos reales).
- Bundle con esbuild de toda la app (sintaxis, JSX e imports correctos).

NO verificado:

- Instalación y arranque del APK en un teléfono Android.
- Comportamiento en un teléfono: render real en canvas, IndexedDB, compartir, guardar en Documentos, pellizco.
- Apariencia final del texto en el teléfono (la maqueta usó otra tipografía de referencia).

## Limitaciones y decisiones conocidas

- **Proyecto `android/` generado en CI** (`npx cap add android`) en lugar de escribirse a mano: sin acceso a npm no se podía generar con garantías. Se puede generar y confirmar localmente con `npm run android:add`.
- **Sin `package-lock.json`**; el workflow usa `npm install`, por lo que las versiones dentro de los rangos pueden variar entre ejecuciones. Conviene generar y confirmar el lockfile.
- **Solo APK debug** (sin firma de release ni publicación en Play Store).
- **Capacitor 6 / Java 17** fijados deliberadamente por ser la combinación conocida; no se migró a versiones posteriores.
- **Descargar en Android** intenta escribir en `Documentos/ValeFill/`; si el sistema lo impide, abre el menú de compartir (desde donde se puede guardar). Comportamiento por versión de Android sin confirmar.
- El `$` ya viene impreso en la plantilla, por eso `dollarPrefix` está desactivado por defecto.
- **Fecha**: se dibuja como un solo texto `dd/mm/aaaa`. Si el vale tiene casillas separadas de día/mes/año, habría que dividir el campo.
- **Captura del correo**: se guarda como JPEG (lado máximo 3000 px) dentro del comprobante. En PNG/JPEG no se incluye (solo en PDF). Una captura muy larga se ajusta entera a la hoja A4 conservando proporción, por lo que puede quedar con letra pequeña; no se divide en varias páginas.
- **PDF sin captura**: una página A4 con la imagen ajustada y centrada (orientación según proporción de la plantilla).
- El tamaño máximo del canvas de exportación es de 3200 px por lado (la imagen se reduce proporcionalmente si es mayor); la vista previa usa 2400 px.
- Los íconos se generan con `@capacitor/assets` en CI; si ese paso falla, el APK usa el ícono por defecto.
