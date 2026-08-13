import { describe, expect, it } from 'vitest';
import {
  PHONE_REGEX,
  isValidPhone,
  isValidEmail,
  generateBookingId,
  normalizeQuery,
} from './validation';

describe('validation', () => {
  describe('PHONE_REGEX / isValidPhone', () => {
    it.each([
      '+57 300 123 4567',
      '+573001234567',
      '3001234567',
      '300 123 4567',
      '601-123-4567',
    ])('acepta el teléfono válido: %s', (phone) => {
      expect(isValidPhone(phone)).toBe(true);
    });

    it.each(['', 'abc', '123', '12', '(601) 123-4567'])(
      'rechaza el teléfono inválido: %s',
      (phone) => {
        expect(isValidPhone(phone)).toBe(false);
      }
    );

    it('exige al menos 7 caracteres en total', () => {
      expect(PHONE_REGEX.test('+1')).toBe(false);
      expect(PHONE_REGEX.test('+57')).toBe(false);
      expect(PHONE_REGEX.test('+57300')).toBe(false);
      expect(PHONE_REGEX.test('+5730000')).toBe(true);
      expect(PHONE_REGEX.test('3001234')).toBe(true);
    });

    it('recorta espacios al validar (coincide con pattern del input)', () => {
      expect(isValidPhone('  +57 300 123 4567  ')).toBe(true);
      expect(isValidPhone('  3001234  ')).toBe(true);
    });

    it('rechaza teléfonos con más de 21 caracteres', () => {
      expect(isValidPhone('+57' + '3'.repeat(25))).toBe(false);
    });
  });

  describe('isValidEmail', () => {
    it.each(['maria@ejemplo.com', 'a.b@sub.dominio.co', 'x@y.io'])(
      'acepta el correo válido: %s',
      (email) => {
        expect(isValidEmail(email)).toBe(true);
      }
    );

    it.each(['', 'maria', 'maria@', '@ejemplo.com', 'maria@ejemplo'])(
      'rechaza el correo inválido: %s',
      (email) => {
        expect(isValidEmail(email)).toBe(false);
      }
    );

    it('recorta espacios alrededor del correo', () => {
      expect(isValidEmail('  maria@ejemplo.com  ')).toBe(true);
      expect(isValidEmail('  maria@ejemplo  ')).toBe(false);
    });
  });

  describe('generateBookingId', () => {
    it('genera IDs con el prefijo PB-REC- y 6 dígitos', () => {
      for (let i = 0; i < 50; i++) {
        expect(generateBookingId()).toMatch(/^PB-REC-\d{6}$/);
      }
    });

    it('no genera IDs repetidos consecutivos', () => {
      const seen = new Set<string>();
      for (let i = 0; i < 500; i++) {
        seen.add(generateBookingId());
      }
      expect(seen.size).toBe(500);
    });
  });

  describe('normalizeQuery', () => {
    it('convierte a minúsculas y recorta espacios', () => {
      expect(normalizeQuery('  Páramo de Ocetá ')).toBe('paramo de oceta');
    });

    it('elimina diacríticos (insensible a acentos)', () => {
      expect(normalizeQuery('Esmeraldas')).toBe('esmeraldas');
      expect(normalizeQuery('Ráquira')).toBe('raquira');
      expect(normalizeQuery('Almojábana')).toBe('almojabana');
    });

    it('devuelve cadena vacía para entrada vacía', () => {
      expect(normalizeQuery('   ')).toBe('');
    });
  });
});
