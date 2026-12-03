/** Lado máximo (px) de la captura guardada: suficiente para leer un correo sin inflar el almacenamiento. */
export const MAX_CAPTURE_SIDE = 3000;
const MAX_FILE_BYTES = 30 * 1024 * 1024;

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    img.src = src;
  });
}

/**
 * Convierte la imagen elegida (galería o cámara) en un JPEG optimizado (data URL) para guardarlo
 * con el comprobante. Respeta la orientación EXIF y rellena de blanco las transparencias de PNG.
 */
export async function fileToCapture(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('El archivo seleccionado no es una imagen.');
  if (file.size > MAX_FILE_BYTES) throw new Error('La imagen es demasiado grande (máximo 30 MB).');
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const nw = img.naturalWidth || img.width;
    const nh = img.naturalHeight || img.height;
    if (!nw || !nh) throw new Error('No se pudo leer la imagen.');
    const scale = Math.min(1, MAX_CAPTURE_SIDE / Math.max(nw, nh));
    const w = Math.max(1, Math.round(nw * scale));
    const h = Math.max(1, Math.round(nh * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D no disponible en este dispositivo.');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL('image/jpeg', 0.88);
  } finally {
    URL.revokeObjectURL(url);
  }
}
