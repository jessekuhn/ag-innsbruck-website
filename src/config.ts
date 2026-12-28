/**
 * Zentrale Einstellungen der Website. Hier werden Links, Adressen und Termine gepflegt.
 * Alles, was auf mehreren Seiten vorkommt, steht nur hier.
 */
export const site = {
  name: "AktionsGemeinschaft Innsbruck",
  short: "AG Innsbruck",
  description:
    "Die AktionsGemeinschaft Innsbruck ist die größte unabhängige Studierendenfraktion an der Universität Innsbruck – deine Vertretung in ÖH, Fakultäten und Studienvertretungen.",
  url: "https://ag-innsbruck.at",

  /** Kontaktadresse im Kontaktblock aller Seiten. */
  email: "innsbruck@aktionsgemeinschaft.at",
  /** Adresse für Sponsoring/Gutscheinheft (Seite Kooperation). */
  sponsoringEmail: "sponsoring@ag-innsbruck.at",

  instagram: {
    handle: "ag_innsbruck",
    url: "https://www.instagram.com/ag_innsbruck/",
  },

  /** ÖH Innsbruck: Links auf Startseite, Wahlseite und Aktuelles. */
  oeh: {
    url: "https://www.oehweb.at/",
    news: "https://www.oehweb.at/news/",
    vertretungen: "https://www.oehweb.at/fakultaetsvertretungen-fv/",
    instagram: "https://www.instagram.com/oeh_innsbruck/",
  },

  /** Innsbruck 1×1 für Erstsemestrige. Die Datei liegt unter public/downloads/. */
  einsMalEins: {
    title: "Innsbruck 1×1",
    pdf: "/downloads/Innsbruck-1x1.pdf",
    sizeLabel: "PDF · 14 MB",
  },

  /** ÖH-Wahl. Start/Ende als ISO-Zeit in Wiener Zeit (Sommerzeit = +02:00). */
  election: {
    year: 2027,
    label: "11.–13. Mai 2027",
    longLabel: "11. bis 13. Mai 2027",
    start: "2027-05-11T00:00:00+02:00",
    end: "2027-05-13T23:59:59+02:00",
  },
} as const;

/** Hauptnavigation. Reihenfolge = Reihenfolge im Menü. */
export const nav = [
  { href: "/ersti-1x1/", label: "Studienstart" },
  { href: "/oeh-wahl/", label: "Wahl 2027" },
  { href: "/was-wir-tun/", label: "Was wir tun" },
  { href: "/wer-wir-sind/", label: "Team" },
  { href: "/aktuelles/", label: "Aktuelles" },
  { href: "/kooperation/", label: "Kooperation" },
] as const;
