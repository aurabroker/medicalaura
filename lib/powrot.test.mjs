import { test } from "node:test";
import assert from "node:assert/strict";
import { bezpiecznyPowrot } from "./powrot.ts";

test("zwraca ścieżkę wewnętrzną bez zmian", () => {
  assert.equal(bezpiecznyPowrot("/placowki"), "/placowki");
  assert.equal(bezpiecznyPowrot("/porownaj?pakiety=1,2"), "/porownaj?pakiety=1,2");
});

test("adres zaczynający się od dwóch ukośników prowadzi na obcą domenę — odrzucony", () => {
  assert.equal(bezpiecznyPowrot("//zly.example/login"), "/porownaj");
});

test("ukośnik wsteczny przeglądarki traktują jak zwykły — odrzucony", () => {
  assert.equal(bezpiecznyPowrot("/\\zly.example/login"), "/porownaj");
  assert.equal(bezpiecznyPowrot("/sciezka\\..\\x"), "/porownaj");
});

test("pełny adres z protokołem — odrzucony", () => {
  assert.equal(bezpiecznyPowrot("https://zly.example/login"), "/porownaj");
  assert.equal(bezpiecznyPowrot("javascript:alert(1)"), "/porownaj");
});

test("znaki sterujące, które przeglądarka wycina z adresu — odrzucone", () => {
  assert.equal(bezpiecznyPowrot("/\t/zly.example"), "/porownaj");
  assert.equal(bezpiecznyPowrot("/\n/zly.example"), "/porownaj");
});

test("brak wartości albo pusty tekst daje stronę domyślną", () => {
  assert.equal(bezpiecznyPowrot(undefined), "/porownaj");
  assert.equal(bezpiecznyPowrot(""), "/porownaj");
});

test("powrót na stronę logowania nie ma sensu — strona domyślna", () => {
  assert.equal(bezpiecznyPowrot("/login"), "/porownaj");
  assert.equal(bezpiecznyPowrot("/login?powrot=/x"), "/porownaj");
});
