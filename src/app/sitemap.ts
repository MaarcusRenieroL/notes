import { type MetadataRoute } from "next";
import { getCollections, getPublishedNotes } from "~/server/content/queries";

const baseUrl = "https://notes.maarcus.dev";

// Reads live content from the DB, which isn't reachable during a Docker
// image build; render per-request instead of prerendering at build time.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [collections, notes] = await Promise.all([
    getCollections(),
    getPublishedNotes(),
  ]);

  const staticRoutes = [
    "",
    "/technologies",
    "/dsa",
    "/problems",
    "/roadmaps",
    "/cheatsheets",
    "/search",
  ];

  const allowedPrefixes = [
    "/technologies",
    "/dsa",
    "/problems",
    "/roadmaps",
    "/cheatsheets",
  ];
  const collectionRoutes = collections
    .map((collection) => collection.href)
    .filter((href) =>
      allowedPrefixes.some((prefix) => href.startsWith(prefix)),
    );
  const noteRoutes = notes
    .map((note) => note.href)
    .filter((href) =>
      allowedPrefixes.some((prefix) => href.startsWith(prefix)),
    );

  const routes = [
    ...new Set([...staticRoutes, ...collectionRoutes, ...noteRoutes]),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
