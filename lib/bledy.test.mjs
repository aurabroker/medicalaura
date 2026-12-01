import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { komunikatBledu, komunikatBleduAdmina } from "./bledy.ts";

const cicho = () => mock.method(console, "error", () => {});

test("użytkownik dostaje komunikat ogólny, a nie treść błędu bazy", () => {
  const log = cicho();
  const wynik = komunikatBledu(
    { code: "42P01", message: 'relation "public.pakiety_specjalizacje" does not exist' },
    "Nie udało się pobrać zakresu pakietów.",
  );
  assert.equal(wynik, "Nie udało się pobrać zakresu pakietów.");
  assert.equal(log.mock.callCount(), 1, "szczegóły mają trafić do logu serwera");
  log.mock.restore();
});

test("panel admina pokazuje komunikat, który funkcja bazy napisała dla człowieka", () => {
  const log = cicho();
  assert.equal(
    komunikatBleduAdmina({ code: "42501", message: "Nie mozna odebrac uprawnien wlasnemu kontu" }),
    "Nie mozna odebrac uprawnien wlasnemu kontu",
  );
  assert.equal(
    komunikatBleduAdmina({ code: "P0002", message: "Nie znaleziono uzytkownika" }),
    "Nie znaleziono uzytkownika",
  );
  log.mock.restore();
});

test("panel admina nie pokazuje pozostałych błędów bazy", () => {
  const log = cicho();
  assert.equal(
    komunikatBleduAdmina({ code: "23503", message: 'violates foreign key constraint "members_user_id_fkey"' }),
    "Nie udało się zapisać zmian.",
  );
  log.mock.restore();
});
