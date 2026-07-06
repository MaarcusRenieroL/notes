import { type MetadataRoute } from "next";
import { collections, getPublishedNotes } from "~/libs/content";

const baseUrl = "https://notes.maarcus.dev";

export default function sitemap(): MetadataRoute.Sitemap {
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
  const noteRoutes = getPublishedNotes()
    .map((note) => note.href)
    .filter((href) =>
      allowedPrefixes.some((prefix) => href.startsWith(prefix)),
    );

  return [...staticRoutes, ...collectionRoutes, ...noteRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-07-06"),
  }));
}
