# Komunikator

Prosta klawiatura ekranowa (PWA) ułatwiająca komunikację pacjentów z trudnościami mowy i koordynacji ruchowej z opiekunami.

- Czysty HTML/CSS/JS, bez zależności i bez budowania.
- Hosting: GitHub Pages (gałąź `main`, katalog główny).
- Działa offline po pierwszym otwarciu (service worker, strategia network-first).

## Wydanie nowej wersji

1. Zmień `APP_VERSION` w `index.html` **oraz** `version` w `version.json` (ta sama wartość).
2. `git commit` + `git push` – po ok. minucie nowa wersja jest pod tym samym linkiem.
   Otwarte aplikacje pokażą baner „Dostępna nowa wersja”.

## Test lokalny

```
python3 -m http.server 8000
```
i otwórz http://localhost:8000 (w Chrome: F12 → ikona urządzenia, aby zasymulować tablet).
