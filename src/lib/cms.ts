/**
 * Einzige Schnittstelle zum CMS (Strapi, Ordner ../ag-innsbruck-cms).
 *
 * Mit STRAPI_URL (.env) kommen Fotos, Partner, Team und Beiträge aus Strapi, ohne aus den Dateien
 * in src/. Leere Bildfelder in Strapi fallen immer auf das Bild in src/assets/ zurück.
 * Ist Strapi nicht erreichbar: `npm run dev` nimmt die Dateien (mit Warnung), `npm run build`
 * bricht ab, damit nie unbemerkt alte Inhalte online gehen.
 */
import type { ImageMetadata } from "astro";
import { marked } from "marked";
import { site } from "../config";
import * as team from "../data/team";
import { zahlen as lokaleZahlen } from "../data/partner";

import drohne from "../assets/photos/drohne.jpg";
import treppe from "../assets/photos/gruppe-stufen.jpg";
import heft from "../assets/photos/gutscheinheft-2026.jpg";
import ersti from "../assets/photos/studienstart-2026.jpg";
import gruppe from "../assets/photos/hero.webp";
import bags from "../assets/photos/bag.jpg";
import events from "../assets/photos/lauf.jpg";

export type Bild = ImageMetadata | { remote: true; src: string; width: number; height: number };
type Media = { url: string; width: number | null; height: number | null; ext: string; hash: string; size: number } | null;

const base = (import.meta.env.STRAPI_URL ?? "").replace(/\/$/, "");
const cache = new Map<string, Promise<any>>();

async function request(path: string): Promise<any> {
  try {
    const res = await fetch(`${base}/api/${path}`, { signal: AbortSignal.timeout(15_000) });
    if (res.status === 404) return { data: null }; // Einzelseite noch nicht veröffentlicht
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (cause) {
    const message = `Strapi (${base}/api/${path}) antwortet nicht.`;
    if (!import.meta.env.DEV) throw new Error(`${message} Läuft das CMS?`, { cause });
    console.warn(`${message} Es werden die Inhalte aus src/ gezeigt.`);
    return undefined;
  }
}

/** Beim Build wird jede Abfrage nur einmal gestellt, in `npm run dev` immer frisch. */
function api(path: string) {
  if (!base) return Promise.resolve(undefined);
  if (import.meta.env.DEV) return request(path);
  if (!cache.has(path)) cache.set(path, request(path));
  return cache.get(path)!;
}

/** Alle Einträge einer Sammlung, oder undefined ohne CMS. */
async function list(name: string, query: string): Promise<any[] | undefined> {
  const out: any[] = [];
  for (let page = 1; ; page++) {
    const res = await api(`${name}?${query}&pagination[page]=${page}&pagination[pageSize]=100`);
    if (!res) return undefined;
    out.push(...(res.data ?? []));
    if (page >= (res.meta?.pagination?.pageCount ?? 1)) return out;
  }
}

const absolut = (url: string) => (url.startsWith("http") ? url : base + url);
const bild = (m: Media | undefined): Bild | undefined =>
  m?.width && m.height ? { remote: true, src: absolut(m.url), width: m.width, height: m.height } : undefined;

/** Das PDF wird unverändert auf die Website kopiert, siehe pages/cms/[file].ts. */
const kopie = (m: NonNullable<Media>) => `/cms/${m.hash}${m.ext}`;

/* ---------- Fotos & Zahlen ---------- */

const website = async () => (await api("website?populate=*"))?.data ?? {};

export async function getFotos() {
  const w = await website();
  return {
    startGross: bild(w.startseiteGross) ?? treppe,
    startTeam: bild(w.startseiteTeam) ?? drohne,
    mitmachen: bild(w.mitmachen) ?? treppe,
    studienstart: bild(w.studienstart) ?? ersti,
    gutscheinheft: bild(w.gutscheinheft) ?? heft,
    kooperation: bild(w.kooperationTeam) ?? gruppe,
    goodieBags: bild(w.goodieBags) ?? bags,
    events: bild(w.events) ?? events,
  } satisfies Record<string, Bild>;
}

export async function getZahlen() {
  const w = await website();
  return {
    follower: (w.instagramFollower || lokaleZahlen.follower) as string,
    auflage: (w.gutscheinheftAuflage || lokaleZahlen.auflage) as string,
  };
}

/** Innsbruck 1×1: PDF aus Strapi, sonst die Datei aus public/downloads/. */
export async function getEinsMalEins() {
  const pdf: Media = (await website()).einsMalEinsPdf;
  if (!pdf) return site.einsMalEins;
  return { ...site.einsMalEins, pdf: kopie(pdf), sizeLabel: `PDF · ${Math.max(1, Math.round(pdf.size / 1000))} MB` };
}

/* ---------- Partner ---------- */

export type Partner = { name: string; url?: string; aktion?: string; imHeft: boolean; logo?: Bild };

export async function getPartner(): Promise<Partner[]> {
  const rows = (await list("partners", "populate=*&sort[0]=reihenfolge:asc&sort[1]=name:asc")) ?? [];
  return rows.map((p) => ({
    name: p.name,
    url: /^https?:\/\//.test(p.website ?? "") ? p.website : undefined,
    aktion: p.aktion || undefined,
    imHeft: p.imGutscheinheft === true,
    logo: bild(p.logo),
  }));
}

/* ---------- Team ---------- */

export type Person = { name: string; role: string; bild?: Bild };
const portraits = import.meta.glob<{ default: ImageMetadata }>("../assets/team/*.{jpg,jpeg,png,webp}", { eager: true });
const lokal = (p: team.Person): Person => ({
  name: p.name,
  role: p.role,
  bild: Object.entries(portraits).find(([path]) => path.split("/").pop()!.replace(/\.\w+$/, "") === p.photo)?.[1].default,
});

export async function getTeam() {
  const rows = await list("personen", "populate=*&sort[0]=reihenfolge:asc&sort[1]=name:asc");
  if (!rows) {
    return {
      vorstand: team.vorstand.map(lokal),
      oehVorsitz: team.oehVorsitz.map(lokal),
      senat: team.senat.map(lokal),
      senatUnten: false,
      fakultaeten: team.fakultaeten.map((g) => ({ title: g.title, people: g.people.map(lokal) })),
      sponsoring: lokal(team.sponsoringKontakt) as Person | undefined,
    };
  }
  const aus = (bereich: string): Person[] =>
    rows.filter((r) => r.bereich === bereich).map((r) => ({ name: r.name, role: r.rolle, bild: bild(r.foto) }));
  const fest = ["Vorstand", "ÖH-Vorsitz", "Senat", "Sponsoring-Kontakt"];
  const gruppen = [...new Set(rows.map((r) => r.bereich as string))].filter((b) => !fest.includes(b));
  // „Reihenfolge“ in Strapi entscheidet, ob der Senat über oder unter den Fakultäten steht.
  const erste = (passt: (bereich: string) => boolean) => rows.findIndex((r) => passt(r.bereich));
  const senatUnten = gruppen.length > 0 && erste((b) => b === "Senat") > erste((b) => gruppen.includes(b));
  return {
    vorstand: aus("Vorstand"),
    oehVorsitz: aus("ÖH-Vorsitz"),
    senat: aus("Senat"),
    senatUnten,
    fakultaeten: gruppen.map((title) => ({ title, people: aus(title) })),
    sponsoring: aus("Sponsoring-Kontakt")[0] as Person | undefined,
  };
}

/* ---------- Beiträge ---------- */

export type Beitrag = { id: string; title: string; date: Date; excerpt: string; image?: Bild; imageAlt: string; html: string };

const md = import.meta.glob<{ frontmatter: Record<string, any>; compiledContent: () => Promise<string> }>(
  "../content/aktuelles/*.md",
  { eager: true },
);
const newsBilder = import.meta.glob<{ default: ImageMetadata }>("../assets/news/*.{jpg,jpeg,png,webp}", { eager: true });

export async function getBeitraege(): Promise<Beitrag[]> {
  const rows = await list("beitraege", "populate=*");
  const posts: Beitrag[] = rows
    ? rows.map((r) => ({
        id: r.slug,
        title: r.titel,
        date: new Date(r.datum),
        excerpt: r.kurztext,
        image: bild(r.bild),
        imageAlt: r.bildbeschreibung ?? "",
        // Bilder im Text liegen auf dem CMS und wären online nicht erreichbar
        html: (marked.parse(r.text ?? "", { async: false }) as string).replace(/<img\b[^>]*>/g, ""),
      }))
    : await Promise.all(
        Object.entries(md).map(async ([path, m]) => ({
          id: path.split("/").pop()!.replace(/\.md$/, ""),
          title: m.frontmatter.title,
          date: new Date(m.frontmatter.date),
          excerpt: m.frontmatter.excerpt,
          image: newsBilder[`../assets/news/${String(m.frontmatter.image ?? "").split("/").pop()}`]?.default,
          imageAlt: m.frontmatter.imageAlt ?? "",
          html: await m.compiledContent(),
        })),
      );
  return posts.sort((a, b) => b.date.getTime() - a.date.getTime());
}

/* ---------- Dateien zum Kopieren ---------- */

export async function getKopien(): Promise<{ file: string; url: string }[]> {
  const pdf: Media = (await website()).einsMalEinsPdf;
  return pdf ? [{ file: `${pdf.hash}${pdf.ext}`, url: absolut(pdf.url) }] : [];
}
