# Pogrebne storitve Slovenija

SPA aplikacija za upravljanje pogrebnimi storitvami, ceniki, lokacijami, naročili in uporabniki.

## Tehnologije
- PHP 8, FlightPHP
- MySQL/MariaDB preko PDO
- JWT avtentikacija
- HTML, CSS, JavaScript, Bootstrap
- OpenStreetMap Nominatim (externi API)

## Namestitev
1. Uvozi `database/schema.sql` v MySQL.
2. Kopiraj `backend/config/config.example.php` v `backend/config/config.php`.
3. Nastavi podatke za bazo in JWT tajni ključ.
4. Namesti odvisnosti: `composer install`.
5. Zaženi strežnik: `php -S localhost:8000 -t public`.
6. Odpri `http://localhost:8000`.

## Testni uporabniki
- admin / `Admin123!`
- uporabnik / `User123!`

## Entitete
Uporabniki, storitve, lokacije, naročila in ceniki. Naročilo je povezano z uporabnikom, storitvijo in lokacijo.

## Dokumentacija
- OpenAPI: `docs/openapi.yaml`
- Swagger UI: `http://localhost:8000/swagger`
- AI navodila: `AGENTS.md`
- AI dnevnik: `docs/AI_LOG.md`
