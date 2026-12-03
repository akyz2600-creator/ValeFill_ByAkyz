import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeFileName } from '../src/lib/filename.ts';
import { emptyVoucher, isBlank, normalizeVoucher, sampleVoucher } from '../src/lib/defaults.ts';
import { validateVoucher } from '../src/lib/validate.ts';

test('sanitizeFileName: limpia caracteres inválidos y extensiones', () => {
  assert.equal(sanitizeFileName('Vale  noviembre', 'x'), 'Vale noviembre');
  assert.equal(sanitizeFileName('  Vale/2026:11*?  ', 'x'), 'Vale 2026 11');
  assert.equal(sanitizeFileName('Mi vale.pdf', 'x'), 'Mi vale');
  assert.equal(sanitizeFileName('Mi vale.PDF', 'x'), 'Mi vale');
  assert.equal(sanitizeFileName('Vale. ', 'x'), 'Vale');
  assert.equal(sanitizeFileName('..oculto', 'x'), 'oculto');
  assert.equal(sanitizeFileName('', 'respaldo'), 'respaldo');
  assert.equal(sanitizeFileName('///', 'respaldo'), 'respaldo');
  assert.equal(sanitizeFileName('ñandú café', 'x'), 'ñandú café');
  assert.equal(sanitizeFileName('a'.repeat(300), 'x').length, 120);
});

test('la captura es opcional: no genera errores ni avisos y no cuenta como vacío si existe', () => {
  const v = sampleVoucher();
  assert.equal(v.capturaCorreo, undefined);
  assert.equal(validateVoucher(v).filter((i) => i.level === 'error').length, 0);

  const con = { ...emptyVoucher(), capturaCorreo: 'data:image/jpeg;base64,AAAA' };
  assert.equal(isBlank(emptyVoucher()), true);
  assert.equal(isBlank(con), false, 'un comprobante con solo captura no debe tratarse como vacío');
});

test('normalizeVoucher conserva la captura y acepta borradores anteriores sin ella', () => {
  const guardado = { ...sampleVoucher(), capturaCorreo: 'data:image/jpeg;base64,BBBB' };
  assert.equal(normalizeVoucher(guardado).capturaCorreo, 'data:image/jpeg;base64,BBBB');
  const viejo = sampleVoucher();
  assert.equal(normalizeVoucher(viejo).capturaCorreo, undefined);
});
