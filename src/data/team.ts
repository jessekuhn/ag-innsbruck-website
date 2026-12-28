/**
 * Personen auf „Wer wir sind“ und „Kooperation“.
 * `photo` ist der Dateiname (ohne Endung) in src/assets/team/. Ohne Foto erscheinen Initialen.
 */
export type Person = { name: string; role: string; photo?: string };
export type Group = { title: string; intro?: string; people: Person[] };

export const vorstand: Person[] = [
  { name: "Julian Herb", role: "Obmann", photo: "herb" },
  { name: "Gabriela Crnov", role: "1. Obmann-Stellvertreterin", photo: "crnov" },
  { name: "Tobias Rungg", role: "2. Obmann-Stellvertreter", photo: "rungg" },
  { name: "Lukas Plattner", role: "Generalsekretär", photo: "plattner" },
  { name: "Benjamin Ebner", role: "Finanzreferent", photo: "ebner" },
  { name: "Kim Schneider", role: "Medienreferentin", photo: "schneider" },
  { name: "Andreas Regele", role: "Organisationsreferent", photo: "regele" },
  { name: "Claus Schwendinger", role: "Sponsoringreferent", photo: "schwendinger" },
];

export const oehVorsitz: Person[] = [
  { name: "Julian Herb", role: "ÖH Vorsitzender", photo: "herb" },
  { name: "Gabriela Crnov", role: "Stellvertretende Vorsitzende", photo: "crnov" },
];

export const fakultaeten: Group[] = [
  {
    title: "FV SoWi",
    people: [
      { name: "Hannah Wiedemann", role: "Vorsitzende" },
      { name: "Jesse Kuhn", role: "1. Stv. Vorsitzender" },
      { name: "Ana-Larisa Sasu", role: "2. Stv. Vorsitzende" },
    ],
  },
  {
    title: "FV Jus",
    people: [
      { name: "Alexander Gasteiger", role: "Vorsitzender", photo: "gasteiger" },
      { name: "Jan Bruckbauer", role: "1. Stv. Vorsitzender", photo: "bruckbauer" },
      { name: "Veronika Stüger", role: "2. Stv. Vorsitzende", photo: "stueger" },
    ],
  },
  {
    title: "FV NatWi Technik",
    people: [
      { name: "Claus Schwendinger", role: "Vorsitzender", photo: "schwendinger" },
      { name: "Christopher Kelter", role: "1. Stv. Vorsitzender", photo: "kelter" },
      { name: "Elias Walder", role: "2. Stv. Vorsitzender", photo: "walder" },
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
