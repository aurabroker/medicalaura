/**
 * Komunikaty błędów pokazywane użytkownikowi.
 *
 * Treść błędu z bazy (nazwy tabel, kolumn, ograniczeń, polityk) trafia tylko
 * do logu serwera. Użytkownik widzi komunikat ogólny — szczegóły schematu to
 * gotowa mapa dla kogoś, kto szuka słabego punktu.
 */
type BladBazy = { code?: string; message?: string } | null | undefined;

export function komunikatBledu(blad: BladBazy, dlaUzytkownika: string): string {
  console.error("[baza]", blad?.code ?? "-", blad?.message ?? blad);
  return dlaUzytkownika;
}

/**
 * Kody, pod którymi funkcje `med_*` zgłaszają błędy napisane dla człowieka
 * („Nie mozna odebrac uprawnien wlasnemu kontu", „Nie znaleziono uzytkownika").
 * Te komunikaty admin ma zobaczyć; każdy inny błąd dostaje treść ogólną.
 */
const KODY_DLA_ADMINA = new Set(["42501", "P0002"]);

export function komunikatBleduAdmina(blad: BladBazy): string {
  if (blad?.code && KODY_DLA_ADMINA.has(blad.code) && blad.message) {
    console.error("[baza]", blad.code, blad.message);
    return blad.message;
  }
  return komunikatBledu(blad, "Nie udało się zapisać zmian.");
}
