/** Limpia el nombre que escribe el usuario para usarlo como nombre de archivo (sin extensión). */
export function sanitizeFileName(input: string, fallback: string): string {
  let s = input
    // eslint-disable-next-line no-control-regex
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  s = s.replace(/\.(pdf|png|jpe?g)$/i, '').trim();
  s = s.replace(/^\.+/, '').replace(/[. ]+$/, '');
  if (s.length > 120) s = s.slice(0, 120).trim();
  return s || fallback;
}
