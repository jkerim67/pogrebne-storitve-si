# AGENTS.md

## Projekt
Pogrebne storitve Slovenija je PHP/FlightPHP REST SPA aplikacija.

## Pravila
- Backend in frontend morata biti ločena.
- Frontend uporablja AJAX in ne sme vsebovati neposrednih SQL/PDO klicev.
- REST backend mora biti FlightPHP + PDO.
- Rute kličejo service sloj, service kliče DAO.
- Tajni podatki ostanejo izven Git repozitorija.
- Uporabljaj pripravljene PDO izjave.
- Ne izpostavljaj SQL, poti datotek ali stack traceov.
- Odgovori API-ja morajo biti JSON z ustreznimi statusi.
- UI mora ostati Slovenian.
