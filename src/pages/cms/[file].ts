/** Kopiert das Innsbruck-1×1-PDF aus Strapi auf die Website. Das CMS selbst muss dadurch nicht öffentlich sein. */
import type { APIRoute } from "astro";
import { getKopien } from "../../lib/cms";

export async function getStaticPaths() {
  return (await getKopien()).map(({ file, url }) => ({ params: { file }, props: { url } }));
}

export const GET: APIRoute = async ({ props }) => {
  const res = await fetch(props.url);
  if (!res.ok) throw new Error(`Datei aus Strapi nicht ladbar: ${props.url} (HTTP ${res.status})`);
  return new Response(await res.arrayBuffer(), {
    headers: { "content-type": res.headers.get("content-type") ?? "application/octet-stream" },
  });
};
