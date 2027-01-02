/**
 * Personen auf „Wer wir sind“ und „Kooperation“.
 * `photo` ist der Dateiname (ohne Endung) in src/assets/team/. Ohne Foto erscheinen Initialen.
 */
export type Person = { name: string; role: string; photo?: string };
export type Group = { title: string; intro?: string; people: Person[] };

export const vorstand: Person[] = [
  { name: "Julian Herb", role: "Obmann", photo: "herb" },
  { name: "Gabriela Crnov", role: "1. Obmann-Stellvertreterin", photo: "crnov" },
  { name: "Emma Heinzle", role: "Generalsekretärin", photo: "heinzle" },
  { name: "Benjamin Ebner", role: "Finanzreferent", photo: "ebner" },
  { name: "Kim Schneider", role: "Medienreferentin", photo: "schneider" },
  { name: "Hanna Türk", role: "Organisationsreferentin", photo: "tuerk" },
  { name: "Jonas Ratzenböck", role: "Sponsoringreferent", photo: "ratzenboeck" },
  { name: "Linda Dörn", role: "ÖH-Vorsitzende", photo: "doern" },
  { name: "Jesse Kuhn", role: "2. Stv. ÖH-Vorsitzender", photo: "kuhn" },
];

export const oehVorsitz: Person[] = [
  { name: "Linda Dörn", role: "ÖH-Vorsitzende", photo: "doern" },
  { name: "Jesse Kuhn", role: "2. Stv. ÖH-Vorsitzender", photo: "kuhn" },
];

export const senat: Person[] = [
  { name: "Lukas Plattner", role: "2. Stv. Vorsitzender", photo: "plattner" },
];

export const fakultaeten: Group[] = [
  {
    title: "FV SoWi",
    people: [
      { name: "Hannah Wiedemann", role: "Vorsitzende", photo: "wiedemann" },
      { name: "Ana-Larisa Sasu", role: "1. Stv. Vorsitzende", photo: "sasu" },
      { name: "Luk Holzner", role: "2. Stv. Vorsitzender", photo: "holzner" },
    ],
  },
  {
    title: "FV Jus",
    people: [
      { name: "Alexander Gasteiger", role: "Vorsitzender", photo: "gasteiger" },
      { name: "Jan Bruckbauer", role: "1. Stv. Vorsitzender", photo: "bruckbauer" },
      { name: "Alois Schmidinger", role: "2. Stv. Vorsitzender", photo: "schmidinger" },
    ],
  },
  {
    title: "FV NatWi Technik",
    people: [
      { name: "Claus Schwendinger", role: "Vorsitzender", photo: "schwendinger" },
      { name: "Elias Walder", role: "1. Stv. Vorsitzender", photo: "walder" },
    ],
  },
  {
    title: "StV Pharmazie",
    people: [
      { name: "Sebastian Bedzieszak", role: "Vorsitzender", photo: "bedzieszak" },
      { name: "Sofie Flaggl", role: "1. Stv. Vorsitzende", photo: "flaggl" },
      { name: "Vanessa Scharmer", role: "2. Stv. Vorsitzende", photo: "scharmer" },
    ],
  },
  {
    title: "FV PoWi-Soz",
    people: [{ name: "Tobias Gasser", role: "Vorsitzender", photo: "gasser" }],
  },
];

/** Ansprechperson auf der Seite Kooperation. */
export const sponsoringKontakt: Person = {
  name: "Jonas Ratzenböck",
  role: "Sponsoringreferent",
  photo: "ratzenboeck",
};
