// Events auf der Website
//
// Es gibt zwei Listen:
//   AZAKI_EVENTS   konkrete Events mit Datum und Tickets  → "Nimm Platz am Tisch" / Upcoming Events
//   AZAKI_FORMATS  Formate ohne festen Termin mit Warteliste → "Bald am Tisch" (Interesse sammeln)
// Sobald ein Format einen Termin bekommt: als Event mit Datum in AZAKI_EVENTS eintragen.
//
// Felder (Events):
//   id          kurzer, eindeutiger Name für die Adresse (event.html?id=…), nur a-z, 0-9 und -
//   title, type Name und Art des Events
//   date        "JJJJ-MM-TT", start/end "HH:MM"
//   location    Ort (Name), address: Adresse
//   price       Preis in Euro (Zahl), 0 = kostenlos; priceNote: z. B. "inkl. Material"
//   capacity    Plätze gesamt, sold: bereits verkauft (für "Noch X Plätze")
//   image       Bild aus assets/img/, imagePos: Bildausschnitt, z. B. "50% 70%"
//   poster      statt Foto einen gestalteten Flyer zeigen (siehe Supper Club)
//   tags, teaser, description, includes
//   ticketUrl   Link zum Ticketshop (Stripe Payment Link, Eventbrite, pretix …). Leer = "Tickets bald".
//   soldOut     true = "Ausverkauft"
//   sample      true = Beispiel (wird mit Hinweis angezeigt). Vor dem Livegang löschen oder auf false setzen.
//
// Felder (Formate): id, title, type, rhythm ("einmal im Monat"), priceHint ("ca. 20 €"),
//   image/imagePos/poster, tags, teaser, description, includes, topics (Themenliste, optional)

window.AZAKI_EVENTS = [
  {
    id: "flower-workshop",
    sample: true,
    title: "Flower Arrangement Workshop",
    type: "Workshop",
    date: "2027-01-16",
    start: "15:00",
    end: "18:00",
    location: "Studio in Bielefeld",
    address: "wird bekannt gegeben",
    price: 49,
    priceNote: "inkl. Material zum Mitnehmen",
    capacity: 12,
    sold: 7,
    image: "assets/img/vibe-07.jpg",
    tags: ["art", "flowers"],
    teaser: "Mit einer Floristin entsteht dein eigenes Arrangement – und ein Nachmittag voller Farbe.",
    description: [
      "Eine Floristin zeigt dir, wie du mit Saisonblumen ein Arrangement baust, das nach dir aussieht. Alles Material ist dabei, dein Werk nimmst du mit nach Hause.",
    ],
    includes: ["Blumen & Material", "Anleitung durch eine Floristin", "Getränke"],
    ticketUrl: "",
  },
  {
    id: "ceramics-workshop",
    sample: true,
    title: "Ceramics Workshop: Dein eigenes Geschirr",
    type: "Workshop",
    date: "2027-01-30",
    start: "13:00",
    end: "17:00",
    location: "Keramikstudio in Bielefeld",
    address: "wird bekannt gegeben",
    price: 79,
    priceNote: "inkl. Ton, Glasur & Brand",
    capacity: 10,
    sold: 4,
    image: "assets/img/vibe-04.jpg",
    tags: ["crafts", "ceramics", "art"],
    teaser: "Du formst Teller und Schalen für deinen eigenen Tisch – wir glasieren und brennen sie für dich.",
    description: [
      "Mit einer Keramikerin lernst du die Grundlagen des Aufbauens und formst zwei bis drei Stücke für deinen eigenen Tisch. Wir glasieren und brennen sie, nach etwa drei Wochen kannst du sie abholen.",
    ],
    includes: ["Ton, Glasur & Brand", "Anleitung durch eine Keramikerin", "Kaffee & Snacks"],
    ticketUrl: "",
  },
  {
    id: "vision-board-personal-brand",
    sample: true,
    title: "Vision Board & Personal Brand",
    type: "Workshop",
    date: "2027-02-13",
    start: "14:00",
    end: "18:00",
    location: "Designstudio in Bielefeld",
    address: "wird bekannt gegeben",
    price: 59,
    priceNote: "inkl. Material, Magazine & Drinks",
    capacity: 18,
    sold: 5,
    image: "assets/img/moodboard.jpg",
    tags: ["design", "art", "fashion"],
    teaser: "Erst schneiden und kleben, dann schärfen: Wer bist du, und wie zeigst du das nach außen?",
    description: [
      "Im ersten Teil gestaltest du dein Vision Board für 2027 – mit Magazinen, Fotos, Papier und Typo. Im zweiten Teil übersetzen wir das in deine Personal Brand: Werte, Farben, Tonalität und wie du dich auf Instagram, LinkedIn oder im Portfolio zeigst.",
      "Für Kreative, die sich selbstständig machen wollen, und alle, die ihren eigenen Auftritt klarer haben möchten.",
    ],
    includes: ["Material, Magazine & Board", "Personal-Brand-Worksheet", "Drinks & Snacks"],
    ticketUrl: "",
  },
  {
    id: "poetry-wine-night",
    sample: true,
    title: "Poetry & Wine Night",
    type: "Lesung",
    date: "2027-02-27",
    start: "20:00",
    end: "23:00",
    location: "Weinbar in Bielefeld",
    address: "wird bekannt gegeben",
    price: 25,
    priceNote: "inkl. Weinbegleitung (3 Gläser)",
    capacity: 28,
    sold: 0,
    image: "assets/img/vibe-09.jpg",
    tags: ["poetry", "writing", "wine"],
    teaser: "Texte aus der Community, drei Weine und ein offenes Mikro für alle, die sich trauen.",
    description: [
      "Drei Autor:innen aus der Region lesen eigene Texte, dazwischen gibt es passende Weine. Im zweiten Teil ist das Mikro offen – für ein Gedicht, einen Absatz oder einfach ein paar Zeilen aus deinem Notizbuch.",
    ],
    includes: ["Drei Weine (alkoholfrei möglich)", "Lesungen", "Open Mic"],
    ticketUrl: "",
  },
  {
    id: "analog-photo-walk",
    sample: true,
    title: "Analog Photo Walk",
    type: "Photo Walk",
    date: "2027-03-13",
    start: "10:00",
    end: "13:00",
    location: "Treffpunkt Bielefelder Altstadt",
    address: "genauer Treffpunkt nach dem Ticketkauf",
    price: 35,
    priceNote: "inkl. Einwegkamera & Entwicklung",
    capacity: 15,
    sold: 2,
    image: "assets/img/vibe-11.jpg",
    tags: ["photography", "architecture"],
    teaser: "Ein Vormittag, 27 Bilder, ein neuer Blick auf die Stadt – und danach Kaffee zusammen.",
    description: [
      "Mit einer Fotografin ziehen wir durch die Altstadt, achten auf Licht, Linien und Details. Jede:r bekommt eine analoge Einwegkamera, die Bilder entwickeln wir und schicken sie dir digital zu.",
    ],
    includes: ["Analoge Einwegkamera", "Entwicklung & Scans", "Kaffee zum Abschluss"],
    ticketUrl: "",
  },
];

window.AZAKI_FORMATS = [
  {
    id: "journal-night",
    title: "Journal Night",
    type: "Journal Night",
    rhythm: "einmal im Monat, abends",
    priceHint: "ca. 20 €",
    image: "assets/img/vibe-03.jpg",
    tags: ["writing", "coffee"],
    teaser: "Kerzenlicht, Tee und Zeit für deine Gedanken – zusammen schreiben, jede:r für sich.",
    description: [
      "Ein ruhiger Abend zum Ankommen. Wir starten mit einer kurzen Runde, danach schreibt jede:r mit Prompts, die wir vorbereitet haben – über Rückblick, Wünsche und das, was dich gerade bewegt.",
      "Teilen ist freiwillig. Bring dein Journal mit oder nimm eins bei uns mit.",
    ],
    includes: ["Journal-Prompts zum Mitnehmen", "Tee & Snacks", "Notizheft, falls du keins hast"],
  },
  {
    id: "table-talk",
    title: "Table Talk",
    type: "Talk-Reihe",
    rhythm: "einmal im Monat, jedes Mal ein neues Thema",
    priceHint: "ca. 15 €",
    image: "assets/img/table-talk.jpg",
    imagePos: "50% 52%",
    tags: ["design", "culture"],
    teaser: "Drei kurze Impulse von Kreativen, danach ein offenes Gespräch – ohne Bühne, mitten am Tisch.",
    description: [
      "Table Talk ist unsere Talk-Reihe rund um die Kreativbranche: Jeden Monat ein neues Thema, drei Kreative erzählen ehrlich aus ihrer Arbeit, danach reden alle mit.",
      "Sag uns auf der Warteliste, welche Themen dich interessieren – die beliebtesten kommen zuerst.",
    ],
    topics: [
      "Selbstständig als Kreative:r",
      "Was ist kreative Arbeit wert? Preise & Pitches",
      "KI in der Kreativbranche",
      "Sichtbar werden: Portfolio & Social Media",
      "Design & Identity",
      "Food & Storytelling",
      "Kreativität & Balance",
    ],
    includes: ["Drei Impuls-Talks", "Offene Fragerunde", "Drinks & Snacks", "Networking"],
  },
  {
    id: "movie-club",
    title: "Movie Club",
    type: "Movie Club",
    rhythm: "einmal im Monat, abends",
    priceHint: "ca. 22 €",
    image: "assets/img/movie-night.jpg",
    imagePos: "50% 72%",
    tags: ["movies", "culture"],
    teaser: "Ein Film, Kerzenlicht an der langen Tafel und danach ein langes Gespräch.",
    description: [
      "Einmal im Monat zeigen wir einen Film, über den man noch Tage später redet – mit einer kurzen Einführung vorab und einer offenen Runde danach.",
      "Kein Filmwissen nötig. Bring deine Lieblingsszene mit, wenn du magst.",
    ],
    includes: ["Filmvorführung mit Einführung", "Popcorn & ein Drink", "Gesprächsrunde danach"],
  },
  {
    id: "book-club",
    title: "Book Club & Matcha",
    type: "Book Club",
    rhythm: "einmal im Monat, sonntags vormittags",
    priceHint: "ca. 18 €",
    image: "assets/img/vibe-01.jpg",
    tags: ["books", "food"],
    teaser: "Ein Buch, ein Sonntagvormittag, viele Perspektiven. Gelesen haben ist kein Muss.",
    description: [
      "Wir sprechen über ein Buch, das wir vier Wochen vorher ankündigen. Es geht nicht um richtige Antworten, sondern um gute Gespräche bei Matcha und Gebäck.",
    ],
    includes: ["Matcha oder Kaffee", "Gebäck", "Lesezeichen von Azakï’s Table"],
  },
  {
    id: "supper-club",
    title: "Supper Club",
    type: "Supper Club",
    rhythm: "alle paar Monate, abends",
    priceHint: "ca. 65 €",
    location: "Loft in Bielefeld",
    image: "assets/img/venue.jpg",
    poster: { vol: "Vol. 1", tagline: ["Seasonal menu in four courses", "long table, candlelight", "and people you have yet to meet."] },
    tags: ["food", "culture"],
    teaser: "Ein langer Tisch, mehrere Gänge und Menschen, die du noch nicht kennst – aber kennenlernen solltest.",
    description: [
      "Wir decken einen langen Tisch für Kreative und alle, die es werden wollen. Eine Privatköchin kocht ein saisonales Menü, dazwischen gibt es Zeit für Gespräche, neue Bekanntschaften und vielleicht die nächste gemeinsame Idee.",
      "Du kannst allein kommen – genau dafür ist der Abend gemacht.",
    ],
    includes: ["Mehrgängiges Menü (vegetarisch möglich)", "Welcome Drink", "Tischkarte & kleines Goodie"],
  },
];
