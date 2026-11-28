# Azakï's Table – Website

Öffentliche Website mit About, Upcoming Events, Event-Detailseiten mit Ticketkauf und Newsletter.
Reines HTML/CSS/JS, kein Build-Schritt, gehostet mit GitHub Pages.

## Events pflegen

Alle Events stehen in `events.js`. Ein neues Event = ein neuer Eintrag in der Liste.
Startseite (nächste 3), `events.html` (alle) und `event.html?id=…` (Detail) werden daraus automatisch gebaut.

## Tickets

Pro Event ein `ticketUrl` eintragen – z. B. ein Stripe Payment Link, Eventbrite oder pretix.
- leer → „Tickets bald verfügbar“ + Newsletter-Hinweis
- gesetzt → Button „Ticket kaufen“ führt zum Shop
- `soldOut: true` oder `sold >= capacity` → „Ausverkauft“

## Newsletter

Wie bei der Landingpage: Endpoint in `config.js` eintragen.

## Lokal starten

```bash
ruby -run -e httpd . -p 8767
```
