/** Strona, na którą trafia użytkownik po zalogowaniu, gdy nie ma dokąd wrócić. */
const DOMYSLNA = "/porownaj";

/**
 * Adres powrotu po zalogowaniu — wyłącznie ścieżka wewnątrz aplikacji.
 *
 * Parametr `powrot` przychodzi z adresu strony logowania, więc może go
 * spreparować każdy, kto wyśle komuś link. Samo sprawdzenie „zaczyna się od /"
 * nie wystarcza: `//obca.domena` to dla przeglądarki adres na innym serwerze,
 * a `/\obca.domena` większość przeglądarek traktuje tak samo. Prawdziwe
 * logowanie kończyłoby się wtedy na cudzej stronie udającej naszą.
 */
export function bezpiecznyPowrot(powrot: string | undefined | null): string {
  if (!powrot) return DOMYSLNA;
  // jeden ukośnik na początku, dalej nie ukośnik i nie ukośnik wsteczny
  if (!/^\/(?![/\\])/.test(powrot)) return DOMYSLNA;
  // ukośnik wsteczny i znaki sterujące przeglądarka normalizuje albo wycina
  if (/[\\\u0000-\u001f\u007f]/.test(powrot)) return DOMYSLNA;
  if (powrot === "/login" || powrot.startsWith("/login?") || powrot.startsWith("/login/")) {
    return DOMYSLNA;
  }
  return powrot;
}
