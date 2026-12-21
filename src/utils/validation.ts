/**
 * Validates common Armenian phone number formats:
 * - Local 9 digits starting with 0 (e.g. 041 000 000, 091-123-456)
 * - International with +374 or 374 followed by 8 digits (e.g. +374 41 000 000)
 */
export function isValidArmenianPhone(raw: string): boolean {
  const cleaned = raw.trim().replace(/[\s\-().]/g, '');
  if (!cleaned) return false;
  return /^(?:0[1-9]\d{7}|\+?374[1-9]\d{7})$/.test(cleaned);
}
