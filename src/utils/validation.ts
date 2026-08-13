export const PHONE_REGEX = /^\+?[0-9][0-9 ()\-]{6,20}$/;

export function isValidPhone(phone: string): boolean {
  return PHONE_REGEX.test(phone.trim());
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function generateBookingId(): string {
  return 'PB-REC-' + Math.floor(100000 + Math.random() * 900000);
}

export function normalizeQuery(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
