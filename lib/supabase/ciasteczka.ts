import type { CookieOptions } from "@supabase/ssr";

/**
 * Flagi ciasteczek sesji.
 *
 * Domyślnie biblioteka ustawia je bez HttpOnly i bez Secure, więc tokeny
 * dostępu i odświeżania były czytelne dla JavaScriptu na stronie. Aplikacja
 * nie korzysta z klienta Supabase w przeglądarce — sesję czyta i odświeża
 * wyłącznie serwer — więc HttpOnly niczego nie psuje.
 *
 * Secure tylko na produkcji: lokalne `next dev` działa po http.
 */
export const OPCJE_CIASTECZEK: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};
