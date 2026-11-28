// Events auf der Website
// Neue Events hier eintragen – sie erscheinen automatisch auf der Startseite, unter "Events" und mit eigener Detailseite.
//
// Felder:
//   id          kurzer, eindeutiger Name für die Adresse (event.html?id=…), nur a-z, 0-9 und -
//   title       Name des Events
//   type        Art, z. B. "Supper Club", "Workshop", "Lesekreis"
//   date        "JJJJ-MM-TT"
//   start, end  "HH:MM"
//   location    Ort (Name), address: Adresse
//   price       Preis in Euro (Zahl), 0 = kostenlos
//   priceNote   optional, z. B. "inkl. 3-Gänge-Menü & Getränk"
//   capacity    Plätze gesamt, sold: bereits verkauft (für "Noch X Plätze")
//   image       Bild aus assets/img/
//   tags        Themen (books, food, art, culture …)
//   teaser      ein Satz für die Karte
//   description Absätze für die Detailseite
//   includes    was im Ticket enthalten ist
//   ticketUrl   Link zum Ticketshop (Stripe Payment Link, Eventbrite, pretix, Tito …).
//               Leer lassen = "Tickets bald verfügbar". soldOut: true = "Ausverkauft".
//   sample      true = Beispiel-Event (wird mit Hinweis angezeigt). Vor dem Livegang löschen oder auf false setzen.
window.AZAKI_EVENTS = [
  {
    id: "winter-supper-club",
    sample: true,
    title: "Winter Supper Club",
    type: "Supper Club",
    date: "2027-01-23",
    start: "19:00",
    end: "23:00",
    location: "Loft in Bielefeld",
    address: "Adresse folgt nach dem Ticketkauf",
    price: 65,
    priceNote: "inkl. 4-Gänge-Menü & Welcome Drink",
    capacity: 24,
    sold: 9,
    image: "assets/img/venue.jpg",
    tags: ["food", "culture"],
    teaser: "Ein langer Tisch, vier Gänge und Menschen, die du noch nicht kennst – aber kennenlernen solltest.",
    description: [
      "Wir decken einen langen Tisch für 24 Kreative und alle, die es werden wollen. Eine Privatköchin kocht ein saisonales Menü in vier Gängen, dazwischen gibt es Zeit für Gespräche, neue Bekanntschaften und vielleicht die nächste gemeinsame Idee.",
      "Du kannst allein kommen – genau dafür ist der Abend gemacht. Bring Neugier mit, den Rest übernehmen wir.",
    ],
    includes: ["4-Gänge-Menü (vegetarisch möglich)", "Welcome Drink", "Tischkarte & kleines Goodie"],
    ticketUrl: "",
  },
  {
    id: "book-club-februar",
    sample: true,
    title: "Book Club & Matcha",
    type: "Lesekreis",
    date: "2027-02-07",
    start: "11:00",
    end: "13:30",
    location: "Café in Bielefeld",
    address: "wird bekannt gegeben",
    price: 18,
    priceNote: "inkl. Matcha & Gebäck",
    capacity: 16,
    sold: 3,
    image: "assets/img/vibe-03.jpg",
    tags: ["books", "food"],
    teaser: "Ein Buch, ein Sonntagvormittag, viele Perspektiven. Gelesen haben ist kein Muss.",
    description: [
      "Wir sprechen über ein Buch, das wir vier Wochen vorher im Newsletter ankündigen. Es geht nicht um richtige Antworten, sondern um gute Gespräche bei Matcha und Gebäck.",
    ],
    includes: ["Matcha oder Kaffee", "Gebäck", "Lesezeichen von Azakï’s Table"],
    ticketUrl: "",
  },
  {
    id: "flower-workshop-maerz",
    sample: true,
    title: "Flower Arrangement Workshop",
    type: "Workshop",
    date: "2027-03-13",
    start: "15:00",
    end: "18:00",
    location: "Studio in Bielefeld",
    address: "wird bekannt gegeben",
    price: 49,
    priceNote: "inkl. Material zum Mitnehmen",
    capacity: 12,
    sold: 12,
    soldOut: true,
    image: "assets/img/vibe-07.jpg",
    tags: ["art", "flowers"],
    teaser: "Mit einer Floristin entsteht dein eigenes Arrangement – und ein Nachmittag voller Farbe.",
    description: [
      "Eine Floristin zeigt dir, wie du mit Saisonblumen ein Arrangement baust, das nach dir aussieht. Alles Material ist dabei, dein Werk nimmst du mit nach Hause.",
    ],
    includes: ["Blumen & Material", "Anleitung durch eine Floristin", "Getränke"],
    ticketUrl: "",
  },
];
