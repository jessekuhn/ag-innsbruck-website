/** Die neuesten Newsletter der ÖH Innsbruck. Werden bei jedem Build von oehweb.at geholt. */
import { site } from "../config";

export type Newsletter = { title: string; url: string; date: Date };

export async function getNewsletter(anzahl = 4): Promise<Newsletter[]> {
  try {
    const res = await fetch(`${site.oeh.url}wp-json/wp/v2/posts?search=newsletter&per_page=10&_fields=date,link,title`, {
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const posts: { date: string; link: string; title: { rendered: string } }[] = await res.json();
    return posts
      .filter((p) => /newsletter/i.test(p.title.rendered) && p.link.startsWith(site.oeh.url))
      .slice(0, anzahl)
      .map((p) => ({ title: p.title.rendered.replace(/<[^>]*>/g, ""), url: p.link, date: new Date(p.date) }));
  } catch (e) {
    // Die Seite zeigt dann nur den Link zu allen News der ÖH.
    console.warn("Newsletter der ÖH konnten nicht geladen werden:", e);
    return [];
  }
}
