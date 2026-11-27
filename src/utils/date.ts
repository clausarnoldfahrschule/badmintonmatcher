/**
 * Liefert das aktuelle (oder übergebene) Datum als lokalen String im Format YYYY-MM-DD.
 * Verhindert den UTC-Mitternachtsversatz von toISOString() nach 22:00 / 23:00 Uhr deutscher Zeit.
 */
export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
